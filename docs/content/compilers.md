Status: WIP
Last-Updated: 2026-12-30
Owner: @unassigned

# Optional compilers

## Overview

[`lang.js`](../../lang.js) exports `compilers` so applications can register
their own transforms once and call them by name. Registrations are shared by
callers using the same copy of `lang-tools`.

## Dependencies and example

The application supplies the compiler. This example uses its own installation
of `@babel/core`.

```js
const { compilers } = require('lang-tools');
const babel = require('@babel/core');

compilers.load('babel', babel.transformSync);
const result = compilers.compile('babel', 'const n = 1;', {
  babelrc: false,
  configFile: false,
  compact: true
});
console.log(result.code); // const n=1;
```

## Validation and results

- `load(name, transform)` requires a non-blank string and a function. Names
  are case-sensitive. Loading a name twice throws and keeps the first function.
- `compile(name, source, options)` throws for an unknown name. For a registered
  name it calls `transform(source, options)` directly. Options are optional.
- The compiler controls input validation. Results, promises, thrown errors and
  rejections pass through unchanged. The registry emits no events.

## Status

[Issue #1](https://github.com/metabench/lang-tools/issues/1) covers optional
compiler support. The application handles installation and configuration.
See [focused tests](../workflows/tests.md) for verification.
