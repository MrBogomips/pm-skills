#!/usr/bin/env bash
# Structural validation of the pm-skills plugin. Catches what `claude plugin validate --strict`
# does not: a skill directory without a SKILL.md, skill or agent names that differ from their
# directory or file, a `skills` field that would stop Claude Code from loading every skill, a
# stray marketplace.json, an invalid hooks.json or a UserPromptSubmit hook, a skill that runs the validator of a
# register it does not keep, a user guide page without its frontmatter or a skill missing from README.md, a
# skill without its README.md or its
# Extension points section, a description over the design limit, a malformed glossary or a skill that does not
# point to it, and (when PM_SKILLS_FORBIDDEN_TERMS names a local file of terms) client names in the public
# repository. The plugin lives in plugins/<name>/, because an install copies its whole folder: a plugin, or a folder
# of one, anywhere else is an error, and so is anything in the plugin's folder that it does not ship.
#
# Usage: bash tests/validate.sh [repo-root]    (requires jq; bash 3.2 compatible)
set -euo pipefail

ROOT="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
RESERVED_PREFIX_RE='^(claude|anthropic|anthropics|cc-plugin)-'
NAME_RE='^[a-z0-9]+(-[a-z0-9]+)*$'
SEMVER_RE='^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?(\+[0-9A-Za-z.-]+)?$'
MAX_NAME=64
MAX_DESCRIPTION=400
EXTENSION_POINTS_RE='^(format|scale|rules|steps|terms)$'
GUIDE_AREA_RE='^(plugin|governance|scope|schedule|finance|stakeholders|resources|risk)$'
SHIPPED_RE='^(\.claude-plugin|skills|agents|hooks|shared|README\.md|LICENSE)$'
ERRORS=0

error() { echo "ERROR: $*"; ERRORS=$((ERRORS + 1)); }
fatal() { echo "ERROR: $*"; exit 1; }

# Prints a top-level scalar from a Markdown file's frontmatter; the lines of a block or of a value that goes on over
# several lines are joined.
frontmatter_value() {
    local key="$1" file="$2"
    awk -v key="$key" -v q="'" '
        NR == 1 { if ($0 != "---") exit; next }
        /^---[ \t]*$/ { exit }
        on && /^[ \t]*$/ { next }
        on && /^[ \t]/ { sub(/^[ \t]+/, ""); sub(/[ \t]+$/, ""); out = out (out == "" ? "" : " ") $0; next }
        on { exit }
        index($0, key ":") == 1 {
            on = 1
            out = substr($0, length(key) + 2); sub(/^[ \t]+/, "", out); sub(/[ \t]+$/, "", out)
            if (out ~ /^[>|][-+]?$/) { block = 1; out = "" }
        }
        END { if (on) { if (!block) gsub("^[\"" q "]|[\"" q "]$", "", out); print out } }
    ' "$file"
}

frontmatter_closed() { awk 'NR > 1 && /^---[ \t]*$/ { found = 1; exit } END { exit !found }' "$1"; }

# check_component <file> <rel> <expected-name> <label>: frontmatter name and description.
check_component() {
    local file="$1" rel="$2" expected="$3" name description
    if [[ "$(head -1 "$file")" != "---" ]]; then error "$rel: no YAML frontmatter"; return; fi
    if ! frontmatter_closed "$file"; then error "$rel: frontmatter not closed with ---"; return; fi
    name="$(frontmatter_value name "$file")"
    description="$(frontmatter_value description "$file")"
    if [[ -z "$name" ]]; then
        error "$rel: frontmatter name missing"
    elif [[ "$name" != "$expected" ]]; then
        error "NAME MISMATCH $rel: name '$name' differs from '$expected'"
    fi
    if [[ -n "$name" ]] && { ! [[ "$name" =~ $NAME_RE ]] || [[ ${#name} -gt $MAX_NAME ]]; }; then
        error "$rel: name '$name' must be lowercase letters, digits and single hyphens, max $MAX_NAME"
    fi
    if [[ -z "$description" ]]; then
        error "$rel: frontmatter description missing"
    elif [[ ${#description} -gt $MAX_DESCRIPTION ]]; then
        error "$rel: description is ${#description} characters (max $MAX_DESCRIPTION)"
    fi
}

# The plugin is the only folder in plugins/. Sets PLUGIN_DIR, REL (its path in the repository) and MANIFEST.
find_plugin() {
    local m d entry count=0
    for m in "$ROOT"/.claude-plugin/plugin.json "$ROOT"/*/.claude-plugin/plugin.json; do
        if [[ -f "$m" ]]; then error "PLUGIN OUTSIDE plugins/ ${m#"$ROOT"/}: move the plugin to plugins/<name>/, because its whole folder is installed"; fi
    done
    for m in "$ROOT"/.claude-plugin/marketplace.json "$ROOT"/*/.claude-plugin/marketplace.json "$ROOT"/plugins/*/.claude-plugin/marketplace.json; do
        if [[ -f "$m" ]]; then error "STRAY ${m#"$ROOT"/}: the marketplace lives in its own repository"; fi
    done
    # A clone that pulls the move may keep folders with nothing but the compiled Python that git ignores.
    for d in skills agents hooks shared; do
        if [[ -d "$ROOT/$d" && -n "$(find "$ROOT/$d" -name __pycache__ -prune -o -type f ! -name .DS_Store -print)" ]]; then error "OUTSIDE plugins/ $d/: the plugin does not ship it, move it to plugins/<name>/$d/"; fi
    done
    for d in "$ROOT"/plugins/*/; do
        [[ -d "$d" ]] || continue
        count=$((count + 1)); PLUGIN_DIR="${d%/}"
    done
    [[ $count -eq 1 ]] || fatal "one plugin expected in plugins/, found $count"
    REL="${PLUGIN_DIR#"$ROOT"/}"
    MANIFEST="$PLUGIN_DIR/.claude-plugin/plugin.json"
    for entry in "$PLUGIN_DIR"/* "$PLUGIN_DIR"/.[!.]*; do
        [[ -e "$entry" ]] || continue
        entry="$(basename "$entry")"
        if [[ "$entry" == .DS_Store || "$entry" =~ $SHIPPED_RE ]]; then continue; fi
        error "NOT SHIPPED $REL/$entry: an install would copy it; keep it outside the plugin, or add it to SHIPPED_RE"
    done
}

check_plugin() {
    local name version
    name="$(jq -r '.name // empty' "$MANIFEST")"
    version="$(jq -r '.version // empty' "$MANIFEST")"
    PLUGIN="$name@$version"
    if [[ -z "$name" ]]; then
        error "plugin.json: name missing"
    elif ! [[ "$name" =~ $NAME_RE ]]; then
        error "plugin.json: name '$name' must be lowercase letters, digits and single hyphens"
    elif [[ "$name" =~ $RESERVED_PREFIX_RE ]]; then
        error "plugin.json: name '$name' starts with a reserved prefix (claude-, anthropic-, anthropics-, cc-plugin-)"
    fi
    if [[ -n "$name" && "$name" != "$(basename "$PLUGIN_DIR")" ]]; then
        error "NAME MISMATCH $REL: the plugin's name '$name' differs from the folder '$(basename "$PLUGIN_DIR")'"
    fi
    if ! [[ "$version" =~ $SEMVER_RE ]]; then error "plugin.json: version '$version' is not semver"; fi
    if [[ -z "$(jq -r '.description // empty' "$MANIFEST")" ]]; then error "plugin.json: description missing"; fi
    if jq -e 'has("skills")' "$MANIFEST" >/dev/null; then
        error "plugin.json: remove the skills field, so Claude Code loads every skill under skills/"
    fi
}

# Every skill ends with an "## Extension points" section: lines "- `<point>`: ..." from the fixed vocabulary, or "None.".
check_extension_points() {
    local file="$1" rel="$2" points point names line
    if ! grep -q '^## Extension points[[:space:]]*$' "$file"; then
        error "$rel: no '## Extension points' section"; return
    fi
    points="$(awk '/^## /{ on = ($0 ~ /^## Extension points[ \t]*$/); next } on' "$file")"
    if grep -q '^None\.' <<< "$points"; then
        if grep -q '^- ' <<< "$points"; then error "$rel: Extension points says 'None.' and lists points"; fi
        return
    fi
    names="$(printf '%s\n' "$points" | sed -n 's/^- `\([^`]*\)`[[:space:]]*:.*/\1/p')"
    if [[ -z "$names" ]]; then
        error "$rel: Extension points lists no point as '- \`<point>\`: ...' and does not say 'None.'"; return
    fi
    while IFS= read -r point; do
        [[ -n "$point" ]] || continue
        if ! [[ "$point" =~ $EXTENSION_POINTS_RE ]]; then
            error "$rel: unknown extension point '$point' (format, scale, rules, steps, terms)"
        fi
    done <<< "$names"
    while IFS= read -r line; do
        if [[ -n "$line" ]]; then error "$rel: malformed extension point '$line' (- \`<point>\`: ...)"; fi
    done <<< "$(printf '%s\n' "$points" | grep '^- ' | grep -v '^- `[^`]*`[[:space:]]*:' || true)"
}

check_skills() {
    local d
    SKILLS=0
    for d in "$PLUGIN_DIR"/skills/*/; do
        [[ -d "$d" ]] || continue
        d="${d%/}"
        SKILLS=$((SKILLS + 1))
        if [[ ! -f "$d/SKILL.md" ]]; then error "MISSING $REL/skills/$(basename "$d")/SKILL.md"; continue; fi
        check_component "$d/SKILL.md" "$REL/skills/$(basename "$d")/SKILL.md" "$(basename "$d")"
        check_extension_points "$d/SKILL.md" "$REL/skills/$(basename "$d")/SKILL.md"
        if [[ ! -f "$d/README.md" ]]; then error "MISSING $REL/skills/$(basename "$d")/README.md"; fi
        if [[ -f "$PLUGIN_DIR/shared/glossary/it.md" ]] && ! grep -qF 'shared/glossary/it.md' "$d/SKILL.md"; then
            error "$REL/skills/$(basename "$d")/SKILL.md: no Italian line pointing to shared/glossary/it.md"
        fi
    done
}

check_agents() {
    local f
    AGENTS=0
    for f in "$PLUGIN_DIR"/agents/*.md; do
        [[ -f "$f" ]] || continue
        AGENTS=$((AGENTS + 1))
        check_component "$f" "$REL/agents/$(basename "$f")" "$(basename "$f" .md)"
    done
}

check_hooks() {
    local f="$PLUGIN_DIR/hooks/hooks.json" script
    [[ -f "$f" ]] || return 0
    if ! jq empty "$f" 2>/dev/null; then error "$REL/hooks/hooks.json: not valid JSON"; return; fi
    if ! jq -e '.hooks | type == "object"' "$f" >/dev/null 2>&1; then error "$REL/hooks/hooks.json: no hooks object"; return; fi
    if jq -e '.hooks | has("UserPromptSubmit")' "$f" >/dev/null 2>&1; then
        error "$REL/hooks/hooks.json: no UserPromptSubmit hook, it would run on every prompt"
    fi
    while IFS= read -r script; do
        if [[ -n "$script" && ! -f "$PLUGIN_DIR/$script" ]]; then error "$REL/hooks/hooks.json: no such script $script"; fi
    done <<< "$(jq -r '.. | objects | .command // empty | strings' "$f" \
        | grep -oE 'CLAUDE_PLUGIN_ROOT\}?"?/[A-Za-z0-9_./-]+' | sed 's|^[^/]*/||' | grep -E '\.(py|sh)$' || true)"
}

# Each shared/glossary/<language>.md: tables headed "| English | <Language> | Note |", rows of three cells with the
# first two filled, and no English term twice in the same file.
check_glossaries() {
    local f rel problems
    for f in "$PLUGIN_DIR"/shared/glossary/*.md; do
        [[ -f "$f" ]] || continue
        rel="$REL/shared/glossary/$(basename "$f")"
        problems="$(awk '
            function trim(s) { gsub(/^[ \t]+|[ \t]+$/, "", s); return s }
            /^\|/ {
                n = split($0, c, "|")
                if (n != 5 || trim(c[5]) != "") { printf "line %d: a row needs three cells\n", NR; next }
                a = trim(c[2]); b = trim(c[3])
                if (a ~ /^-+$/) next
                if (a == "English") { tables++; next }
                if (a == "" || b == "") { printf "line %d: English and translation must both be filled\n", NR; next }
                if (seen[a]++) printf "line %d: English term \"%s\" appears twice\n", NR, a
            }
            END { if (!tables) print "no table headed | English | ... | Note |" }
        ' "$f")"
        while IFS= read -r line; do
            if [[ -n "$line" ]]; then error "$rel: $line"; fi
        done <<< "$problems"
    done
}

# One register, one keeper: each shared/registers/<x>.md names its keeper on a "Kept by: `<skill>`" line; the keeper
# must exist, and no other skill's SKILL.md may run that register's validator (project_register.py is exempt: every
# keeper adds its own declaration line to PROJECT.md).
check_keepers() {
    local f rel keeper script s
    for f in "$PLUGIN_DIR"/shared/registers/*.md; do
        [[ -f "$f" ]] || continue
        rel="$REL/shared/registers/$(basename "$f")"
        keeper="$(sed -n 's/^Kept by: `\([a-z0-9-]*\)`.*/\1/p' "$f" | head -1)"
        [[ -n "$keeper" ]] || continue
        if [[ ! -d "$PLUGIN_DIR/skills/$keeper" ]]; then error "$rel: keeper '$keeper' is not a skill of the plugin"; fi
        script="$(grep -oE 'shared/scripts/[a-z_]+_register\.py' "$f" | head -1 | sed 's|.*/||' || true)"
        if [[ -z "$script" || "$script" == "project_register.py" ]]; then continue; fi
        for s in "$PLUGIN_DIR"/skills/*/SKILL.md; do
            [[ -f "$s" ]] || continue
            if [[ "$(basename "$(dirname "$s")")" == "$keeper" ]]; then continue; fi
            if grep -qE "${script//./\\.}\"? validate" "$s"; then
                error "$REL/skills/$(basename "$(dirname "$s")")/SKILL.md runs $script, but only '$keeper' keeps that register: hand off (shared/handoff.md)"
            fi
        done
    done
}

# The user guide in docs/: every page has a frontmatter with title, description, area and type, and the plugin's README.md, which
# gives the site its list of skills, names every skill of the plugin. Skipped when the repository has no docs/ folder.
check_user_guide() {
    local f rel title description area type d name
    [[ -d "$ROOT/docs" ]] || return 0
    while IFS= read -r f; do
        [[ -n "$f" ]] || continue
        rel="${f#"$ROOT"/}"
        if [[ "$(head -1 "$f")" != "---" ]]; then error "$rel: no frontmatter (title, description, area, type)"; continue; fi
        if ! frontmatter_closed "$f"; then error "$rel: frontmatter not closed with ---"; continue; fi
        title="$(frontmatter_value title "$f")"; description="$(frontmatter_value description "$f")"; area="$(frontmatter_value area "$f")"; type="$(frontmatter_value type "$f")"
        area="${area%%#*}"; area="${area%"${area##*[! ]}"}"; type="${type%%#*}"; type="${type%"${type##*[! ]}"}"
        if [[ -z "$title" ]]; then error "$rel: frontmatter title missing"; fi
        if [[ -z "$description" ]]; then error "$rel: frontmatter description missing"; fi
        if ! [[ "$area" =~ $GUIDE_AREA_RE ]]; then
            error "$rel: area '$area' must be plugin, governance, scope, schedule, finance, stakeholders, resources or risk"
        fi
        if ! [[ "$type" =~ ^(concept|operational)$ ]]; then error "$rel: type '$type' must be concept or operational"; fi
    done <<< "$(find "$ROOT/docs" -name '*.md' -type f | sort)"
    if [[ ! -f "$PLUGIN_DIR/README.md" ]]; then error "MISSING $REL/README.md: it lists every skill"; return; fi
    for d in "$PLUGIN_DIR"/skills/*/; do
        [[ -d "$d" ]] || continue
        name="$(basename "$d")"
        if ! grep -qF "\`$name\`" "$PLUGIN_DIR/README.md"; then error "$REL/README.md: skill '$name' is not listed"; fi
    done
}

# Client names must never reach the public repository; the list itself lives outside it.
check_forbidden_terms() {
    local terms="${PM_SKILLS_FORBIDDEN_TERMS:-}" term hits paths
    if [[ -z "$terms" ]]; then
        echo "WARN: PM_SKILLS_FORBIDDEN_TERMS is not set: forbidden-term check skipped"
        return 0
    fi
    [[ -f "$terms" ]] || fatal "PM_SKILLS_FORBIDDEN_TERMS: no such file $terms"
    paths="$(cd "$ROOT" && find . \( -name .git -o -name .superpowers -o -name __pycache__ -o -path ./site/node_modules \
        -o -path ./site/dist -o -path ./site/.astro \) -prune -o -print)"
    while IFS= read -r term || [[ -n "$term" ]]; do
        # Surrounding spaces and the carriage return of a CRLF file are not part of a term.
        term="${term#"${term%%[![:space:]]*}"}"; term="${term%"${term##*[![:space:]]}"}"
        if [[ -z "$term" || "$term" == \#* ]]; then continue; fi
        # site/node_modules, site/dist and site/.astro hold the documentation site's installed packages
        # and build output, not files of the repository.
        hits="$(cd "$ROOT" && grep -RniF --exclude-dir=.git --exclude-dir=.superpowers --exclude-dir=__pycache__ -- "$term" . \
            | grep -vE '^(Binary file )?\./site/(node_modules|dist|\.astro)/' || true)"
        while IFS= read -r line; do
            if [[ -n "$line" ]]; then error "FORBIDDEN TERM '$term' in ${line#./}"; fi
        done <<< "$hits"
        while IFS= read -r line; do
            if [[ -n "$line" ]]; then error "FORBIDDEN TERM '$term' in the path ${line#./}"; fi
        done <<< "$(printf '%s\n' "$paths" | grep -iF -- "$term" || true)"
    done < "$terms"
}

command -v jq >/dev/null 2>&1 || fatal "jq is required (brew install jq / apt-get install jq)"
find_plugin
[[ -f "$MANIFEST" ]] || fatal "missing $MANIFEST"
jq empty "$MANIFEST" 2>/dev/null || fatal "plugin.json is not valid JSON"
jq -e 'type == "object"' "$MANIFEST" >/dev/null || fatal "plugin.json must be a JSON object"

check_plugin
check_skills
check_agents
check_hooks
check_glossaries
check_keepers
check_user_guide
check_forbidden_terms

if [[ $ERRORS -gt 0 ]]; then
    echo "FAILED: $ERRORS error(s)"
    exit 1
fi
echo "OK: plugin $PLUGIN with $SKILLS skill(s) and $AGENTS agent(s)"
