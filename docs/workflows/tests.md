Status: WIP
Last-Updated: 2026-12-30
Owner: @unassigned

# Testing the compiler registry

From the repository root, use the local Jest CLI to check the selected files
before running them. The compiler tests use functions supplied by the test suite
and require no additional compiler packages.

```sh
npx jest --runInBand --silent --no-cache --runTestsByPath test/data_value.test.js --listTests
npx jest --runInBand --silent --no-cache --runTestsByPath test/data_value.test.js
npx jest --runInBand --silent --no-cache --runTestsByPath test/compilers.test.js --listTests
npx jest --runInBand --silent --no-cache --runTestsByPath test/compilers.test.js
```

Reviewers can compare the suite list and failures against the base revision
using the same runtime dependencies. Run the legacy Node harness separately.

```sh
npx jest --runInBand --silent --no-cache --listTests
npx jest --runInBand --silent --no-cache --json --outputFile=report.json
node test/test-all.js
```

Compare the Jest totals in `report.json` and the failing test names in the
Node output. Keep generated reports outside the patch.

## Verification

Each list selected just the requested file. With Node 22 and Jest 30, the
47 Data_Value tests passed before and after the change. The six compiler tests
failed on the original entry point because `compilers` was undefined, then
passed with the registry exported.

The default Jest run went from 316 passing tests to 322, with eight skipped
in each run. The legacy harness passed 15 of 18 tests on both revisions.
The same three cases failed in both runs (rapid Data_Value sync, Collection
insert/remove and Collection swap).
