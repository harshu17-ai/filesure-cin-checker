# FileSure – CIN/LLPIN Checker

FileSure is a browser-based checker for the structural format of Indian Corporate Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN). Enter identifiers one per line to review their format, see validation results, and export the results as a CSV file.

> **Important:** FileSure performs format validation only. It does not verify actual MCA registration, company existence, or current registration status.

## Features

- Accepts multiple CIN and LLPIN identifiers, one per line.
- Normalizes input by trimming surrounding whitespace, converting letters to uppercase, and removing ordinary spaces and hyphens.
- Skips blank lines and removes duplicate identifiers after normalization.
- Detects CIN and LLPIN candidates and reports valid, invalid, or unrecognized formats.
- Shows total, valid, and invalid result counts with a per-identifier results table.
- Exports the displayed results to `FileSure-Validation-Results.csv`.
- Provides responsive layouts for desktop, tablet, and mobile screens.

## Technologies

- React.js
- JavaScript (ES modules)
- CSS
- Vite

## Project structure

```text
.
├── docs/
│   └── CIN-LLPIN-Validation-Rules.md
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Results.jsx
│   │   ├── Results.css
│   │   ├── Validator.jsx
│   │   └── Validator.css
│   ├── utils/
│   │   ├── validation.js
│   │   └── validation.test.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Installation and setup

1. Install Node.js and npm if they are not already available.
2. Clone or download this repository.
3. Open a terminal in the project directory.
4. Install the project dependencies:

   ```bash
   npm install
   ```

## Run locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser. To create and preview a production build:

```bash
npm run build
npm run preview
```

Run the configured linter with:

```bash
npm run lint
```

Run the validation utility tests with Node.js:

```bash
node --test src/utils/validation.test.js
```

## CIN and LLPIN format validation

FileSure uses client-side structural patterns defined in [`src/utils/validation.js`](./src/utils/validation.js). It does not look up identifiers in an MCA database.

### CIN

After normalization, the CIN must have exactly 21 characters and match this structure:

| Positions | Expected characters |
|---|---|
| 1 | `L` or `U` |
| 2–6 | Five digits |
| 7–8 | Two uppercase letters |
| 9–12 | Four digits |
| 13–15 | Three uppercase letters |
| 16–21 | Six digits |

Pattern:

```regex
^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$
```

### LLPIN

After normalization, the LLPIN must contain three uppercase letters followed by four digits. A hyphenated input such as `AAB-4321` is normalized to `AAB4321` before checking.

Pattern:

```regex
^[A-Z]{3}[0-9]{4}$
```

### Input processing and results

Each non-empty line is normalized and checked independently. Duplicate identifiers that normalize to the same value are included only once. Results are classified as:

- **Valid:** Matches the complete structural pattern.
- **Invalid:** Is recognized as a CIN or LLPIN candidate but does not match that type's required structure.
- **Unrecognized:** Does not clearly match a CIN or LLPIN candidate format.

Structural checks do not confirm whether identifier segments correspond to official codes or assigned records. See [`docs/CIN-LLPIN-Validation-Rules.md`](./docs/CIN-LLPIN-Validation-Rules.md) for the project's detailed rules and limitations.

## CSV export

The **Export CSV** button downloads the current results table as `FileSure-Validation-Results.csv`. It includes the identifier, detected type, status, and error message for each displayed result. CSV values are escaped so commas and quotation marks are preserved correctly. The button is disabled when there are no results.

## Validation disclaimer

FileSure performs format validation only. It does not verify actual MCA registration, company existence, or current registration status. A format-valid result must not be interpreted as proof that a company or LLP is registered, active, or present in official records.

## Future improvements

Potential improvements, not currently provided by this project, include:

- expanding automated tests for normalization, detection, and malformed inputs;
- adding clearer accessibility feedback for validation results;
- supporting an authorized official verification source, if one becomes available and its use is permitted;
- adding optional filters or sorting for larger result sets.
