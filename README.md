# Gym Tracer

**AII005 — Internet Programming | Team project**

Gym Tracer is a workout planning and progress tracking website. Users will find exercises by muscle group, build a training program, and record the weight and repetitions they complete in each set. The same workout log will power the dashboard, progress charts, and weekly training streak.

For example, if a user records one more back exercise set, the weekly back total should increase from five to six. Selecting that total should show the exercise and date behind each set.

## Team responsibilities

The team will build 15 HTML pages using HTML, CSS, and JavaScript. Each member owns three pages and will be ready to explain how their HTML and JavaScript work together.

| Member | Pages to build | What the user should be able to do |
| --- | --- | --- |
| Judith | Home (`index.html`), Dashboard (`dashboard.html`), Profile & Goals (`profile.html`) | Set a weekly training goal, reopen the dashboard and see progress toward it. |
| Assel | Muscle Map (`map.html`), Exercise Library (`exercises.html`), Exercise Details (`exercise.html`) | Select Back on the body map, filter by cable equipment and open Lat Pulldown. |
| Civan | Program Library (`programs.html`), Program Details (`program.html`), Program Builder (`builder.html`) | Choose a sample program, change an exercise or set target, and save a personal copy. |
| Ahmet | My Programs (`my-programs.html`), Active Workout (`workout.html`), Workout History (`history.html`) | Start a saved program, enter different reps for each set, and reopen the completed workout. |
| Arda | Muscle Analytics (`muscles.html`), Exercise Progress (`progress.html`), Streak Calendar (`streak.html`) | Inspect weekly set totals by muscle, compare performance over time and see consecutive weeks meeting the training goal. |

## Working together

1. Share this repository link with the class. Anyone with the link can read the project plan. To push a branch here, send your GitHub username to Arda and accept the collaborator invitation from GitHub.
2. Clone the repository and create a branch for your first change. For example, Assel could use the following commands.

```bash
git clone https://github.com/ardatzn/AII005-Gym-Tracer.git
cd AII005-Gym-Tracer
git switch -c assel/muscle-map
```

3. Add your pages, test them in a browser and commit your changes. For example, after creating the muscle map page:

```bash
git add map.html
git commit -m "Add the muscle map page"
git push -u origin HEAD
```

4. On GitHub, open a pull request from your branch into `main`. Describe what you changed and how a teammate can test it. If your page passes data to another member’s page, ask that member to try the full flow before merging.
