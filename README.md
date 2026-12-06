# Rubik's Cube solver

Two-phase solver for the [make.fun](https://make.fun) bounty
[Build the best Rubik's Cube solver](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206).

`main.ts` reads every `/input/<id>/cube.txt`, solves it with min2phase
(bounded by deterministic probe budgets), validates the answer on the cube
itself, and writes `/output/<id>/solution.txt`.
