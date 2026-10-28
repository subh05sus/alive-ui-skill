---
description: "Make a page, component or the whole app feel alive: rounds of UI choices with layout mocks, then build"
argument-hint: "[page | component | area | app] [notes]"
---
Use the `alive-ui` skill on this project.

Target and notes: $ARGUMENTS

If no target was given, first ask what to work on: one question listing the pages and areas found in the project,
plus "The whole app".

Then run the skill's rounds of choices before changing anything. Size them to the job: 1–2 rounds for a component,
2–4 for a page, up to 6 for the app. Ask up to 4 questions a round, with an ASCII layout mock on every option and the
recommended option first. Ask the motion level in round 1. Write the answers into the project's decisions file after
each round.

Then start building: the foundations first if the project doesn't have them yet (with the design guard in lint), then
the target, then motion at the chosen level, then QA proportional to the change. Finish with what changed, screenshots
of each page touched, and what wasn't run.
