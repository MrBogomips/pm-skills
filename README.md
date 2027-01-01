# pm-skills

The repository of `pm-skills`, a Claude Code plugin for project managers, optimized for software. Your project keeps small
Markdown registers under git, and the plugin's skills read them to draft the recurring project documents, compute metrics
and forecasts, and suggest who should take or review work.

**[What it does and how to use it](plugins/pm-skills/README.md)** · [Website](https://mrbogomips.github.io/pm-skills/) ·
[User guide](docs/overview.md)

## Install

In Claude Code, type these two commands, one at a time:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install pm-skills@mrbogomips
```

An installation receives `plugins/pm-skills/` and nothing else of this repository.

## What is where

| Path | Content |
|---|---|
| [`plugins/pm-skills/`](plugins/pm-skills/README.md) | The plugin: skills, agents, hooks, register and document formats, scripts |
| [`docs/`](docs/overview.md) | The user guide, which the website publishes |
| [`site/`](site/README.md) | The website, in English and Italian |
| `tests/` | The structure checks, the unit tests and the manual scenarios |
| [`DESIGN.md`](DESIGN.md) | Goals, principles and patterns behind every skill, agent and hook |
| [`AGENTS.md`](AGENTS.md) | The rules for working in this repository, with the commands that check it |

## License

[MIT](LICENSE)
