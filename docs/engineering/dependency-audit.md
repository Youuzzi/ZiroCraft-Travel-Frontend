# Dependency Audit

CI currently emits a structured npm audit summary as a non-blocking diagnostic while the initial dependency baseline is being reviewed. Direct and transitive findings must be triaged before production release. Do not use `npm audit fix --force` without reviewing breaking changes and the dependency path.