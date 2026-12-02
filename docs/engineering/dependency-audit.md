# Dependency Audit

CI runs `npm audit --audit-level=moderate` and blocks pull requests when moderate or higher findings remain. The frontend constrains PostCSS to a patched release across the dependency tree. Do not use `npm audit fix --force` without reviewing major-version changes and the dependency path.