# Dependency Audit

CI records the resolved PostCSS dependency tree and npm audit findings. The frontend pins a patched PostCSS-compatible range and applies an npm override so nested dependency resolution cannot retain the vulnerable release. All remaining findings must be reviewed before production use. Avoid `npm audit fix --force` without reviewing major-version changes.