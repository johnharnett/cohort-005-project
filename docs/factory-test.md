# Factory test

This file exists so the factory orchestrator has a PR to review.
It can be closed without merging.

The factory removes the `agent:review` label when it claims a PR.
The factory adds `agent:blocked` to a PR only when its review run fails or
its push of fixes is rejected. Once the review run posts a real verdict, pass
or fail, the factory marks the PR ready for review. If the run fails or
produces no verdict, the PR stays a draft.

This PR can be reviewed more than once.

The factory never force-pushes.
