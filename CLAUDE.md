# Editing this skill

- **Keep it product-neutral.** Never name the app this system was first built in, its domain or its people, anywhere:
  text, examples, code comments, storage keys, paths, commit messages. Examples use neutral nouns (projects, tasks,
  messages, orders) and neutral people ("Dana").
- When code comes in from an app, scrub its comments (decision-log references, product nouns, dates tied to a
  person) and rename storage keys to the `alive:` prefix before committing.
- Mocks in `references/choice-rounds.md`: every line of a mock the same width; box-drawing characters and plain
  symbols only, no emoji.
- Plain English, sentence case, short sentences. Keep `SKILL.md` lean; detail goes in `references/`.
- `assets/kit/README.md` lists every file; update it when adding or changing one.
