# TODO (Prioritized)

1. [P0] Implement habit storage layer (`data/habits.json`) with safe read/write helpers.
2. [P0] Add `init` command to create default data file if missing.
3. [P0] Add `add <habit-name>` command to create new habits.
4. [P0] Add `done <habit-name>` command to mark completion for current date.
5. [P0] Add `today` command to print completion status for all habits.
6. [P1] Implement streak calculation utility and unit tests.
7. [P1] Add `streaks` command to print current streak per habit.
8. [P1] Add `week` command to output weekly summary report.
9. [P1] Improve CLI help/usage and argument validation.
10. [P2] Add integration smoke test for command flow (`init -> add -> done -> today`).
