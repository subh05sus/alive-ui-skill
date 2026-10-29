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

You need [Claude Code](https://claude.com/claude-code). Pick one of the ways below, then restart Claude Code so it
picks up the skill and the `/alive` command.

### For every project (symlink, recommended)

Clone the repo once and link it into your Claude folder. A `git pull` later updates it everywhere.

```bash
git clone https://github.com/subh05sus/alive-ui-skill.git ~/alive-ui-skill
mkdir -p ~/.claude/skills ~/.claude/commands
ln -s ~/alive-ui-skill/skills/alive-ui ~/.claude/skills/alive-ui
ln -s ~/alive-ui-skill/commands/alive.md ~/.claude/commands/alive.md
```

### For every project (copy)

Use this on systems without symlinks, or if you want a frozen copy. Re-run it to update.

```bash
git clone https://github.com/subh05sus/alive-ui-skill.git /tmp/alive-ui-skill
mkdir -p ~/.claude/skills ~/.claude/commands
cp -R /tmp/alive-ui-skill/skills/alive-ui ~/.claude/skills/
cp /tmp/alive-ui-skill/commands/alive.md ~/.claude/commands/
```

### For one project only

Run this from the project's root. The skill then ships with the repo, so teammates get it too once it is committed.

```bash
git clone https://github.com/subh05sus/alive-ui-skill.git /tmp/alive-ui-skill
mkdir -p .claude/skills .claude/commands
cp -R /tmp/alive-ui-skill/skills/alive-ui .claude/skills/
cp /tmp/alive-ui-skill/commands/alive.md .claude/commands/
```

### With the skills CLI

```bash
npx skills add subh05sus/alive-ui-skill
```

This installs the skill only. Add the `/alive` command with one of the `commands/alive.md` steps above, or ask for the
skill in plain words ("make this page feel alive").

### Dependency: apple-glass

It builds on the **apple-glass** skill (`~/.claude/skills/apple-glass`): its kit supplies the glass layer, the lens,
the Apple palette and the base components. Install it the same way, next to `alive-ui`.

### Check it works

In Claude Code, type `/alive`. It should ask what to work on. You can also run `/skills` and look for `alive-ui`.

### Update and remove

```bash
cd ~/alive-ui-skill && git pull                                      # symlink install
rm ~/.claude/skills/alive-ui ~/.claude/commands/alive.md             # remove a symlink install
rm -rf ~/.claude/skills/alive-ui && rm ~/.claude/commands/alive.md   # remove a copy install
```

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
