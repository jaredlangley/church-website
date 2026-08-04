# ADR: GitHub and Workspace Strategy

**Status:** Draft — GitHub and command execution blocked

The proposed Stage B model assigns one isolated worktree and one branch to each approved task. A lease prevents concurrent writers. The recorded head SHA guards against stale revisions. Changed files and pull-request state will come from a least-privilege GitHub integration.

Commands must run in an allowlisted sandbox with explicit workspace containment, bounded time/output and cancellation. Authentication and Supabase paths remain protected unless separately authorized. Merge requires Gate 3; it does not publish. Production requires Gate 4.

Unresolved: GitHub App permissions, branch naming, protected-branch rules, sandbox technology, artifact limits, cleanup policy and Windows/Linux execution parity. The current fake adapter creates no branch, worktree, PR or command.
