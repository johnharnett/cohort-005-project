# Factory test

This file exists so the factory orchestrator has a PR to review.
It can be closed without merging.

The factory removes the `agent:review` label when it claims a PR.
The factory adds `agent:blocked` to a PR only when its review run fails or
its push of fixes is rejected. A successful review marks the PR ready instead.

It can be reviewed more than once.
