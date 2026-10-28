# Alive UI

A Claude Code skill that makes a web app's interface feel alive and app-like, in the app's own brand:
- Apple's materials, type and springs on the floating layer;
- crisp product surfaces, with every state designed and honest, instant feedback;
- a calm kit of micro-interactions: presses, rows that travel, heights that glide, self-drawing checks, charts that
  draw in, pages that rise, icons that act out their job, quiet celebrations.

Every run starts with rounds of multiple-choice questions, each option with an ASCII layout mock, and then builds with
bundled working code.

## Use

```
/alive                 asks what to work on (the pages and areas it finds, or the whole app)
/alive settings page   2–4 rounds of choices, then builds the page
/alive stat card       1–2 rounds, then builds the component
/alive app             up to 6 rounds, then the whole app
```

Claude also picks the skill by itself for requests like "make this page feel alive", "add micro-interactions" or
"polish this page".

## Install

```bash
ln -s "$PWD/skills/alive-ui" ~/.claude/skills/alive-ui
ln -s "$PWD/commands/alive.md" ~/.claude/commands/alive.md
```

It builds on the **apple-glass** skill (`~/.claude/skills/apple-glass`): its kit supplies the glass layer, the lens,
the Apple palette and the base components.

## Inside

```
commands/alive.md                 the /alive command
skills/alive-ui/SKILL.md          the run: read, target, rounds of choices, build, QA, report
skills/alive-ui/references/       choice rounds and the question bank, foundations, shell, patterns,
                                  states and feedback, motion, words and accessibility, gotchas, QA
skills/alive-ui/assets/kit/       working code: tokens, motion styles, the motion kit, Select mode,
                                  celebrations, page rise, chart draw-in, feedback components, and
                                  newer versions of several apple-glass kit files
skills/alive-ui/scripts/          design-guard.mjs, added to a project's lint
```
