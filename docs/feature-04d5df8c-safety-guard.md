# Feature: SDLC Safety Guard

**ADW ID:** `04d5df8c`  
**Task ID:** `ad57edfa-5f1e-4ffd-bee4-5fc711e71c3a`

## Overview

The Safety Guard feature is an onboarding checkpoint that confirms the project's initial setup phase is complete. It appends a marker line (`Safety guard completed.`) to `README.md` and validates its presence via an automated test. Passing this guard signals that the environment is ready for further development.

## What Was Built

A minimal validation mechanism consisting of:

- **Safety line in `README.md`** — A single line appended to the existing content that serves as a completion marker.
- **Test script (`test.js`)** — Reads `README.md` and fails unless the exact string `Safety guard completed.` is found.
- **npm test integration** — The `test` script in `package.json` runs `node test.js`.

## Technical Implementation

### Files

| File | Role |
|---|---|
| `README.md` | Project readme; must contain `Safety guard completed.` |
| `test.js` | Node.js script that validates the marker line |
| `package.json` | Defines `npm test` → `node test.js` |

### test.js

```js
const fs = require('fs');
if (!fs.readFileSync('README.md', 'utf8').includes('Safety guard completed.')) {
  throw new Error('missing safety guard line');
}
console.log('safety guard passed');
```

The test reads `README.md` synchronously and does a simple string inclusion check. If the marker is missing, it throws an error and exits with a non-zero code.

### README.md Final State

```markdown
# SDLC Safety Guard

Initial content.
Safety guard completed.
```

## How to Use

There are no commands to run beyond the initial activation. The workflow is:

1. **Verify the marker line exists** in `README.md`:
   ```bash
   cat README.md
   ```

2. **Run the validation test**:
   ```bash
   npm test
   ```
   Expected output:
   ```
   > test
   > node test.js
   
   safety guard passed
   ```

3. **Confirm exit code 0** — Any non-zero exit indicates the guard is incomplete.

## Configuration

No configuration is required. The project uses:

- **Node.js** v22.22.2
- **npm** 10.9.7
- No linter, type checker, or formatter

## Idempotency

The safety guard line should only be appended once. If `README.md` already contains the marker, appending again would duplicate the line. The test checks for *inclusion* of the string, so duplicates would still pass but are not intended.

## Testing Notes

- The test suite is a single `test.js` file with no dependencies.
- No new unit tests were introduced; the existing `test.js` covers validation.
- The test must exit with code 0 and print `safety guard passed`.
- Edge cases considered:
  - **Idempotency**: The guard line should not be appended if already present.
  - **Trailing newline**: The line should end with a POSIX newline.

## Acceptance Criteria

1. `README.md` contains `Safety guard completed.` on its own line after `Initial content.`
2. `npm test` passes with exit code 0 and prints `safety guard passed`.
3. Existing `Initial content.` is preserved.
4. No other files are modified.
