# Factory test

This file exists so the factory orchestrator has a PR to review.
It can be closed without merging.

When the factory claims a PR, it removes the `agent:review` and
`agent:blocked` labels and adds `agent:in-progress`, which it removes again
when the run ends.
The factory adds `agent:blocked` to a PR only when its review run fails or
its push of fixes is rejected. Once the review run posts a real verdict, pass
or fail, the factory marks the PR ready for review. If the run fails or
produces no verdict, the PR stays a draft.

This PR can be reviewed more than once.

The factory never force-pushes.
