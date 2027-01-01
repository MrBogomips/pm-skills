#!/usr/bin/env bash
# Self-test for tests/validate.sh: builds throwaway repositories and checks
# that the validator accepts the good ones and rejects each kind of drift.
set -euo pipefail

TESTS_DIR="$(cd "$(dirname "$0")" && pwd)"
VALIDATE="$TESTS_DIR/validate.sh"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
FAILURES=0

# --- fixture builders -------------------------------------------------------

# new_repo <name>: a repository with one plugin folder, plugins/test-skills/; prints that folder. repo_of gives the root.
new_repo() {
    local dir="$WORK/$1/plugins/test-skills"
    mkdir -p "$dir/.claude-plugin"
    printf '%s\n' "$dir"
}

repo_of() { printf '%s\n' "${1%/plugins/test-skills}"; }

write_plugin() {
    local dir="$1" name="${2:-test-skills}" version="${3:-0.1.0}" extra="${4:-}"
    printf '{"name":"%s","version":"%s","description":"d"%s}\n' "$name" "$version" "$extra" \
        > "$dir/.claude-plugin/plugin.json"
}

write_skill() {
    local dir="$1" folder="$2" name="${3:-$2}" description="${4:-Does a thing. Use when testing.}"
    mkdir -p "$dir/skills/$folder"
    printf -- '---\nname: %s\ndescription: %s\n---\n\n# %s\n\n## Extension points\n\nNone.\n' "$name" "$description" "$name" \
        > "$dir/skills/$folder/SKILL.md"
    printf '# %s\n' "$name" > "$dir/skills/$folder/README.md"
}

# --- assertions -------------------------------------------------------------

# expect_pass and expect_fail run in the background, a few at a time; their results are printed at the end. A case
# must not change its repository after them.
MAX_JOBS=8
CASES=0
mkdir -p "$WORK/results"

queue() {
    CASES=$((CASES + 1))
    "$@" > "$WORK/results/$(printf '%03d' "$CASES")" 2>&1 &
    if [[ $((CASES % MAX_JOBS)) -eq 0 ]]; then wait; fi
}

expect_pass() { queue check_pass "$@"; }
expect_fail() { queue check_fail "$@"; }

check_pass() {
    local label="$1" dir="$2" out
    if out="$(bash "$VALIDATE" "$(repo_of "$dir")" 2>&1)"; then
        echo "PASS: $label"
    else
        echo "FAIL: $label (expected success)"; echo "$out" | sed 's/^/    /'
    fi
}

check_fail() {
    local label="$1" dir="$2" pattern="$3" out
    if out="$(bash "$VALIDATE" "$(repo_of "$dir")" 2>&1)"; then
        echo "FAIL: $label (expected failure)"
    elif ! grep -qE "$pattern" <<< "$out"; then
        echo "FAIL: $label (no line matching /$pattern/)"; echo "$out" | sed 's/^/    /'
    else
        echo "PASS: $label"
    fi
}

# --- cases ------------------------------------------------------------------

d="$(new_repo empty)"; write_plugin "$d"
expect_pass "plugin with no skills" "$d"

d="$(new_repo valid)"; write_skill "$d" alpha; write_skill "$d" beta-two; write_plugin "$d" test-skills 1.2.3
expect_pass "two valid skills" "$d"

d="$(new_repo folded)"; mkdir -p "$d/skills/folded"
printf -- '---\nname: folded\ndescription: >\n  Spans two lines.\n  Use when testing.\n---\n\n## Extension points\n\n- `terms`: words.\n' > "$d/skills/folded/SKILL.md"
printf '# folded\n' > "$d/skills/folded/README.md"
write_plugin "$d"
expect_pass "folded multi-line description" "$d"

d="$(new_repo missing)"; mkdir -p "$d/skills/ghost"; write_plugin "$d"
expect_fail "skill directory without SKILL.md" "$d" "MISSING"

d="$(new_repo mismatch)"; write_skill "$d" alpha renamed; write_plugin "$d"
expect_fail "frontmatter name differs from directory" "$d" "NAME MISMATCH"

d="$(new_repo badname)"; write_skill "$d" Bad_Name; write_plugin "$d"
expect_fail "skill name not lowercase-hyphen" "$d" "lowercase letters"



d="$(new_repo longdesc)"; write_skill "$d" alpha alpha "$(printf 'x%.0s' $(seq 1 401))"; write_plugin "$d"
expect_fail "description over 400 characters" "$d" "description is 401 characters"

d="$(new_repo noreadme)"; write_skill "$d" alpha; rm "$d/skills/alpha/README.md"; write_plugin "$d"
expect_fail "skill without README.md" "$d" "MISSING plugins/test-skills/skills/alpha/README.md"

d="$(new_repo nopoints)"; mkdir -p "$d/skills/alpha"; printf '# alpha\n' > "$d/skills/alpha/README.md"
printf -- '---\nname: alpha\ndescription: Does a thing.\n---\n\n# alpha\n' > "$d/skills/alpha/SKILL.md"; write_plugin "$d"
expect_fail "skill without Extension points" "$d" "no '## Extension points' section"

d="$(new_repo badpoint)"; write_skill "$d" alpha
printf -- '---\nname: alpha\ndescription: Does a thing.\n---\n\n## Extension points\n\n- `colors`: x\n\n## After\n\n- `fine`: not a point\n' > "$d/skills/alpha/SKILL.md"; write_plugin "$d"
expect_fail "unknown extension point" "$d" "unknown extension point 'colors'"

d="$(new_repo emptypoints)"; write_skill "$d" alpha
printf -- '---\nname: alpha\ndescription: Does a thing.\n---\n\n## Extension points\n\nSome text.\n' > "$d/skills/alpha/SKILL.md"; write_plugin "$d"
expect_fail "Extension points with no point and no None" "$d" "lists no point"

d="$(new_repo nocolon)"; write_skill "$d" alpha
printf -- '---\nname: alpha\ndescription: Does a thing.\n---\n\n## Extension points\n\n- `terms` the words\n' > "$d/skills/alpha/SKILL.md"; write_plugin "$d"
expect_fail "extension point without a colon" "$d" "lists no point"

d="$(new_repo nodesc)"; mkdir -p "$d/skills/alpha"
printf -- '---\nname: alpha\n---\n' > "$d/skills/alpha/SKILL.md"; write_plugin "$d"
expect_fail "missing description" "$d" "description missing"

d="$(new_repo longplain)"; write_skill "$d" alpha alpha "$(printf 'Short start.\n  %s' "$(printf 'x%.0s' $(seq 1 400))")"; write_plugin "$d"
expect_fail "long description on a continuation line" "$d" "description is 413 characters"

d="$(new_repo longfolded)"; write_skill "$d" alpha alpha "$(printf '>\n  Short.\n\n  %s' "$(printf 'x%.0s' $(seq 1 400))")"; write_plugin "$d"
expect_fail "long folded description after a blank line" "$d" "description is 407 characters"

d="$(new_repo unclosed)"; write_skill "$d" alpha; write_plugin "$d"
printf -- '---\nname: alpha\ndescription: Does a thing.\n\n## Extension points\n\nNone.\n' > "$d/skills/alpha/SKILL.md"
expect_fail "frontmatter never closed" "$d" "skills/alpha/SKILL.md: frontmatter not closed"

d="$(new_repo mixedpoints)"; write_skill "$d" alpha; write_plugin "$d"
printf -- '---\nname: alpha\ndescription: Does a thing.\n---\n\n## Extension points\n\n- `terms`: x\n  and more.\n- rules: z\n' > "$d/skills/alpha/SKILL.md"
expect_fail "malformed extension point next to a good one" "$d" "malformed extension point '- rules: z'"

d="$(new_repo nonepoints)"; write_skill "$d" alpha; write_plugin "$d"
printf -- '- `terms`: x\n' >> "$d/skills/alpha/SKILL.md"
expect_fail "None. together with extension points" "$d" "says 'None.' and lists points"

d="$(new_repo version)"; write_skill "$d" alpha; write_plugin "$d" test-skills v1
expect_fail "non-semver plugin version" "$d" "is not semver"

d="$(new_repo pluginname)"; write_skill "$d" alpha; write_plugin "$d" Test_Skills
expect_fail "plugin name not lowercase-hyphen" "$d" "plugin.json: name 'Test_Skills'"

d="$(new_repo reserved)"; write_skill "$d" alpha; write_plugin "$d" claude-tools
expect_fail "plugin name with a reserved prefix" "$d" "reserved prefix"

d="$(new_repo skillsfield)"; write_skill "$d" alpha; write_plugin "$d" test-skills 0.1.0 ',"skills":["./skills/alpha"]'
expect_fail "plugin.json declares skills" "$d" "remove the skills field"

d="$(new_repo stray)"; write_skill "$d" alpha; write_plugin "$d"
printf '{"name":"m","owner":{"name":"o"},"plugins":[]}\n' > "$d/.claude-plugin/marketplace.json"
expect_fail "marketplace.json next to the plugin" "$d" "STRAY plugins/test-skills/.claude-plugin/marketplace.json"

d="$(new_repo nomanifest)"; write_skill "$d" alpha
expect_fail "missing plugin.json" "$d" "missing .*plugin.json"

d="$(new_repo badjson)"; printf '{ not json' > "$d/.claude-plugin/plugin.json"
expect_fail "invalid plugin.json" "$d" "not valid JSON"

# --- the plugin in plugins/<name>/, and only there ---------------------------

d="$(new_repo rootplugin)"; write_plugin "$d"; r="$(repo_of "$d")"; mkdir -p "$r/.claude-plugin"
cp "$d/.claude-plugin/plugin.json" "$r/.claude-plugin/plugin.json"
expect_fail "plugin at the repository root" "$d" "PLUGIN OUTSIDE plugins/ .claude-plugin/plugin.json"

d="$(new_repo oldlayout)"; r="$(repo_of "$d")"; write_skill "$r" alpha; mv "$d/.claude-plugin" "$r/"; rm -r "$r/plugins"; write_plugin "$r"
expect_fail "the whole repository as the plugin" "$d" "PLUGIN OUTSIDE plugins/ .claude-plugin/plugin.json"

d="$(new_repo beside)"; write_plugin "$d"; r="$(repo_of "$d")"; mkdir -p "$r/extra/.claude-plugin"
cp "$d/.claude-plugin/plugin.json" "$r/extra/.claude-plugin/plugin.json"
expect_fail "plugin beside plugins/" "$d" "PLUGIN OUTSIDE plugins/ extra/.claude-plugin/plugin.json"

d="$(new_repo rootmarket)"; write_plugin "$d"; r="$(repo_of "$d")"; mkdir -p "$r/.claude-plugin"
printf '{}' > "$r/.claude-plugin/marketplace.json"
expect_fail "marketplace.json at the repository root" "$d" "STRAY .claude-plugin/marketplace.json"

for folder in skills agents hooks shared; do
    d="$(new_repo "root$folder")"; write_plugin "$d"; mkdir -p "$(repo_of "$d")/$folder"; : > "$(repo_of "$d")/$folder/a.md"
    expect_fail "$folder/ at the repository root" "$d" "OUTSIDE plugins/ $folder/"
done

d="$(new_repo leftcache)"; write_plugin "$d"; r="$(repo_of "$d")"; mkdir -p "$r/shared/scripts/__pycache__"; : > "$r/shared/scripts/__pycache__/a.pyc"
expect_pass "a root folder left with compiled Python only" "$d"

d="$(new_repo second)"; write_plugin "$d"; r="$(repo_of "$d")"; mkdir -p "$r/plugins/other/.claude-plugin"
cp "$d/.claude-plugin/plugin.json" "$r/plugins/other/.claude-plugin/plugin.json"
expect_fail "a second plugin" "$d" "one plugin expected in plugins/"

d="$(new_repo foldername)"; write_plugin "$d" other-skills
expect_fail "plugin name differs from its folder" "$d" "NAME MISMATCH .*'other-skills' differs from the folder 'test-skills'"

for extra in tests/ docs/ AGENTS.md; do
    d="$(new_repo "ships${extra%%[/.]*}")"; write_plugin "$d"
    if [[ "$extra" == */ ]]; then mkdir -p "$d/$extra"; else : > "$d/$extra"; fi
    expect_fail "$extra inside the plugin" "$d" "NOT SHIPPED plugins/test-skills/${extra%/}"
done

# --- agents -----------------------------------------------------------------

write_agent() {
    local dir="$1" file="$2" name="${3-$2}" description="${4-Collects things. Use when testing.}"
    mkdir -p "$dir/agents"
    {
        printf -- '---\n'
        [[ -n "$name" ]] && printf 'name: %s\n' "$name"
        [[ -n "$description" ]] && printf 'description: %s\n' "$description"
        printf -- '---\n\nBody.\n'
    } > "$dir/agents/$file.md"
}

d="$(new_repo agentok)"; write_plugin "$d"; write_agent "$d" scout
expect_pass "valid agent" "$d"

d="$(new_repo agentnoname)"; write_plugin "$d"; write_agent "$d" scout ""
expect_fail "agent without name" "$d" "agents/scout.md: frontmatter name missing"

d="$(new_repo agentnodesc)"; write_plugin "$d"; write_agent "$d" scout scout ""
expect_fail "agent without description" "$d" "agents/scout.md: frontmatter description missing"

d="$(new_repo agentmismatch)"; write_plugin "$d"; write_agent "$d" scout other
expect_fail "agent name differs from file" "$d" "NAME MISMATCH plugins/test-skills/agents/scout.md"

# --- hooks ------------------------------------------------------------------

d="$(new_repo hooksok)"; write_plugin "$d"; mkdir -p "$d/hooks"
printf '{"hooks":{"SessionStart":[{"hooks":[{"type":"command","command":"true"}]}]}}\n' > "$d/hooks/hooks.json"
expect_pass "valid hooks.json" "$d"

d="$(new_repo hooksbad)"; write_plugin "$d"; mkdir -p "$d/hooks"; printf '{ not json' > "$d/hooks/hooks.json"
expect_fail "invalid hooks.json" "$d" "hooks/hooks.json: not valid JSON"

d="$(new_repo hooksprompt)"; write_plugin "$d"; mkdir -p "$d/hooks"
printf '{"hooks":{"UserPromptSubmit":[{"hooks":[{"type":"command","command":"true"}]}]}}\n' > "$d/hooks/hooks.json"
expect_fail "UserPromptSubmit hook" "$d" "UserPromptSubmit"

d="$(new_repo hooksempty)"; write_plugin "$d"; mkdir -p "$d/hooks"; : > "$d/hooks/hooks.json"
expect_fail "empty hooks.json" "$d" "hooks/hooks.json: no hooks object"

d="$(new_repo hooksscript)"; write_plugin "$d"; mkdir -p "$d/hooks"; : > "$d/hooks/here.py"
printf '%s\n' '{"hooks":{"SessionStart":[{"hooks":[{"type":"command","command":"python3 \"${CLAUDE_PLUGIN_ROOT}\"/hooks/here.py"}]}]}}' > "$d/hooks/hooks.json"
expect_pass "hook script that exists" "$d"
d="$(new_repo hooksnoscript)"; write_plugin "$d"; mkdir -p "$d/hooks"
cp "$WORK/hooksscript/plugins/test-skills/hooks/hooks.json" "$d/hooks/hooks.json"
expect_fail "hook script that does not exist" "$d" "hooks/hooks.json: no such script hooks/here.py"

d="$(new_repo hooksfolder)"; write_plugin "$d"; mkdir -p "$d/hooks"; : > "$d/hooks/a.py"
printf '%s\n' '{"hooks":{"SessionStart":[{"hooks":[{"type":"command","command":"cd \"${CLAUDE_PLUGIN_ROOT}/hooks\" && python3 a.py"}]}]}}' > "$d/hooks/hooks.json"
expect_pass "hook command that names a folder of the plugin" "$d"

d="$(new_repo hookspyz)"; write_plugin "$d"; mkdir -p "$d/hooks"; : > "$d/hooks/t.pyz"
printf '%s\n' '{"hooks":{"SessionStart":[{"hooks":[{"type":"command","command":"python3 ${CLAUDE_PLUGIN_ROOT}/hooks/t.pyz"}]}]}}' > "$d/hooks/hooks.json"
expect_pass "hook script with a longer extension" "$d"

# --- glossaries -------------------------------------------------------------

write_glossary() {
    mkdir -p "$1/shared/glossary"
    printf '# Glossary\n\n| English | Italian | Note |\n|---|---|---|\n%s' "$2" > "$1/shared/glossary/it.md"
}

d="$(new_repo glossaryok)"; write_plugin "$d"; write_glossary "$d" $'| risk | rischio | |\n| sprint | Sprint | kept |\n'
expect_pass "valid glossary" "$d"

d="$(new_repo glossarycells)"; write_plugin "$d"; write_glossary "$d" $'| risk | rischio |\n'
expect_fail "glossary row with two cells" "$d" "line 5: a row needs three cells"

d="$(new_repo glossaryempty)"; write_plugin "$d"; write_glossary "$d" $'| risk |  | |\n'
expect_fail "glossary row without translation" "$d" "must both be filled"

d="$(new_repo glossarydup)"; write_plugin "$d"; write_glossary "$d" $'| risk | rischio | |\n| risk | pericolo | |\n'
expect_fail "glossary term twice" "$d" "\"risk\" appears twice"

d="$(new_repo glossarynoline)"; write_plugin "$d"; write_skill "$d" alpha; write_glossary "$d" $'| risk | rischio | |\n'
expect_fail "skill not pointing to the glossary" "$d" "no Italian line pointing to shared/glossary/it.md"

d="$(new_repo glossaryline)"; write_plugin "$d"; write_skill "$d" alpha; write_glossary "$d" $'| risk | rischio | |\n'
printf 'Read `shared/glossary/it.md`.\n' >> "$d/skills/alpha/SKILL.md"
expect_pass "skill pointing to the glossary" "$d"

d="$(new_repo glossarynotable)"; write_plugin "$d"; mkdir -p "$d/shared/glossary"; printf '# Glossary\n' > "$d/shared/glossary/it.md"
expect_fail "glossary without a table" "$d" "no table headed"

# --- forbidden terms (client names kept out of the public repository) -------

TERMS="$WORK/terms.txt"; printf 'globex\n' > "$TERMS"

d="$(new_repo termshit)"; write_plugin "$d"; write_skill "$d" alpha
printf 'Line one.\nWorks for Globex too.\n' > "$d/skills/alpha/notes.md"
out="$(PM_SKILLS_FORBIDDEN_TERMS="$TERMS" bash "$VALIDATE" "$(repo_of "$d")" 2>&1)" && rc=0 || rc=$?
if [[ $rc -ne 0 ]] && grep -qE 'FORBIDDEN TERM .*skills/alpha/notes.md:2' <<< "$out"; then
    echo "PASS: forbidden term found"
else
    echo "FAIL: forbidden term found (rc=$rc)"; echo "$out" | sed 's/^/    /'; FAILURES=$((FAILURES + 1))
fi

d="$(new_repo termsclean)"; write_plugin "$d"; write_skill "$d" alpha
out="$(PM_SKILLS_FORBIDDEN_TERMS="$TERMS" bash "$VALIDATE" "$(repo_of "$d")" 2>&1)" && rc=0 || rc=$?
if [[ $rc -eq 0 ]]; then echo "PASS: no forbidden term"; else echo "FAIL: no forbidden term"; echo "$out" | sed 's/^/    /'; FAILURES=$((FAILURES + 1)); fi

d="$(new_repo termsoutside)"; write_plugin "$d"; mkdir -p "$(repo_of "$d")/tests"; printf 'For Globex.\n' > "$(repo_of "$d")/tests/notes.md"
out="$(PM_SKILLS_FORBIDDEN_TERMS="$TERMS" bash "$VALIDATE" "$(repo_of "$d")" 2>&1)" && rc=0 || rc=$?
if [[ $rc -ne 0 ]] && grep -qE 'FORBIDDEN TERM .* in tests/notes.md:1' <<< "$out"; then
    echo "PASS: forbidden term outside the plugin"
else
    echo "FAIL: forbidden term outside the plugin (rc=$rc)"; echo "$out" | sed 's/^/    /'; FAILURES=$((FAILURES + 1))
fi

d="$(new_repo termspath)"; write_plugin "$d"; write_skill "$d" alpha; printf 'Nothing here.\n' > "$d/skills/alpha/Globex-notes.md"
out="$(PM_SKILLS_FORBIDDEN_TERMS="$TERMS" bash "$VALIDATE" "$(repo_of "$d")" 2>&1)" && rc=0 || rc=$?
if [[ $rc -ne 0 ]] && grep -qE 'FORBIDDEN TERM .*in the path plugins/test-skills/skills/alpha/Globex-notes.md' <<< "$out"; then
    echo "PASS: forbidden term in a file name"
else
    echo "FAIL: forbidden term in a file name (rc=$rc)"; echo "$out" | sed 's/^/    /'; FAILURES=$((FAILURES + 1))
fi

printf 'globex \r\n \r\n' > "$WORK/terms-crlf.txt"
out="$(PM_SKILLS_FORBIDDEN_TERMS="$WORK/terms-crlf.txt" bash "$VALIDATE" "$WORK/termshit" 2>&1)" && rc=0 || rc=$?
if [[ $rc -ne 0 ]] && grep -qE "FORBIDDEN TERM 'globex'" <<< "$out" && ! grep -q "TERM ''" <<< "$out"; then
    echo "PASS: terms file with CRLF and trailing spaces"
else
    echo "FAIL: terms file with CRLF and trailing spaces (rc=$rc)"; echo "$out" | sed 's/^/    /'; FAILURES=$((FAILURES + 1))
fi

d="$(new_repo termsunset)"; write_plugin "$d"
out="$(env -u PM_SKILLS_FORBIDDEN_TERMS bash "$VALIDATE" "$(repo_of "$d")" 2>&1)" && rc=0 || rc=$?
if [[ $rc -eq 0 ]] && grep -q '^WARN: PM_SKILLS_FORBIDDEN_TERMS' <<< "$out"; then
    echo "PASS: forbidden-term check skipped with a warning"
else
    echo "FAIL: forbidden-term check skipped with a warning (rc=$rc)"; echo "$out" | sed 's/^/    /'; FAILURES=$((FAILURES + 1))
fi

# --- one register, one keeper ------------------------------------------------

write_register() {
    local dir="$1" keeper="$2"
    mkdir -p "$dir/shared/registers"
    printf -- '# Risk register format\n\nKept by: `%s`.\n\n## Validation\n\n    python3 "${CLAUDE_PLUGIN_ROOT}/shared/scripts/risks_register.py" validate <path>\n' "$keeper" \
        > "$dir/shared/registers/risks.md"
}

d="$(new_repo keeperok)"; write_plugin "$d"; write_skill "$d" risk-register; write_register "$d" risk-register
printf '\nRun python3 "${CLAUDE_PLUGIN_ROOT}/shared/scripts/risks_register.py" validate <path>\n' >> "$d/skills/risk-register/SKILL.md"
write_skill "$d" status-report
expect_pass "only the keeper runs its register's validator" "$d"

d="$(new_repo keeperbreach)"; write_plugin "$d"; write_skill "$d" risk-register; write_register "$d" risk-register
write_skill "$d" status-report
printf '\nRun python3 "${CLAUDE_PLUGIN_ROOT}/shared/scripts/risks_register.py" validate <path>\n' >> "$d/skills/status-report/SKILL.md"
expect_fail "another skill runs a register's validator" "$d" "status-report/SKILL.md runs risks_register.py"

d="$(new_repo keepermissing)"; write_plugin "$d"; write_skill "$d" status-report; write_register "$d" risk-register
expect_fail "keeper is not a skill" "$d" "keeper 'risk-register' is not a skill"

d="$(new_repo keepernoscript)"; write_plugin "$d"; write_skill "$d" alpha; mkdir -p "$d/shared/registers"
printf '# X\n\nKept by: `alpha`.\n' > "$d/shared/registers/x.md"
expect_pass "register format that names no script" "$d"

# --- user guide ---------------------------------------------------------------

write_guide() {
    local dir="$1" area="${2:-plugin}" type="${3:-concept}" docs
    docs="$(repo_of "$dir")/docs"; mkdir -p "$docs"
    printf -- '---\ntitle: Overview\ndescription: What it does\narea: %s\ntype: %s\n---\n' "$area" "$type" > "$docs/overview.md"
    printf '# Plugin\n\n- `alpha`\n' > "$dir/README.md"
}

d="$(new_repo guideok)"; write_plugin "$d"; write_skill "$d" alpha; write_guide "$d"
expect_pass "user guide with every skill in the README" "$d"

d="$(new_repo guidemissing)"; write_plugin "$d"; write_skill "$d" alpha; write_skill "$d" beta; write_guide "$d"
expect_fail "skill missing from the README" "$d" "skill 'beta' is not listed"

d="$(new_repo guidearea)"; write_plugin "$d"; write_skill "$d" alpha; write_guide "$d" marketing
expect_fail "user guide page with an unknown area" "$d" "area 'marketing'"

d="$(new_repo guidetype)"; write_plugin "$d"; write_skill "$d" alpha; write_guide "$d" plugin tutorial
expect_fail "user guide page with an unknown type" "$d" "type 'tutorial'"

d="$(new_repo guidenofm)"; write_plugin "$d"; write_skill "$d" alpha; write_guide "$d"
printf '# No frontmatter\n' > "$(repo_of "$d")/docs/other.md"
expect_fail "user guide page without frontmatter" "$d" "docs/other.md: no frontmatter"

d="$(new_repo guidenodesc)"; write_plugin "$d"; write_skill "$d" alpha; write_guide "$d"
printf -- '---\ntitle: Other\narea: plugin\ntype: concept\n---\n' > "$(repo_of "$d")/docs/other.md"
expect_fail "user guide page without description" "$d" "docs/other.md: frontmatter description missing"

wait
cat "$WORK"/results/*
if [[ "$(ls "$WORK/results" | wc -l)" -ne $CASES ]]; then echo "FAIL: a case left no result"; FAILURES=$((FAILURES + 1)); fi
for result in "$WORK"/results/*; do
    if ! grep -q '^PASS: ' "$result"; then FAILURES=$((FAILURES + 1)); fi
done

echo ""
if [[ $FAILURES -gt 0 ]]; then
    echo "selftest: $FAILURES case(s) failed"
    exit 1
fi
echo "selftest: all cases passed"
