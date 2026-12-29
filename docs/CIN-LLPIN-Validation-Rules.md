# CIN and LLPIN Validation Rules

## Purpose and scope

This document describes the structural validation rules used by the React, JavaScript, and Vite based CIN/LLPIN Checker project.

This is a technical specification for client-side input normalization, format checking, and result classification. It does not provide an official MCA database lookup or registration verification.

**Terminology**

- **Confirmed rule:** A format rule used as the project's baseline.
- **Project assumption:** A rule chosen for this project that must be reviewed before release.
- **Official verification:** A check performed through an authorized MCA service or other official source.

The project must not treat a format-valid result as proof that a company or LLP exists, is active, or has a valid MCA record.

## 1. Project objective

The project should help users enter a Corporate Identification Number (CIN) or Limited Liability Partnership Identification Number (LLPIN) and determine whether the entered value follows the structural format defined in this document.

The intended behavior is:

- normalize common spacing and separator styles;
- automatically distinguish CIN and LLPIN where the format is clear;
- validate the selected identifier according to its structural pattern;
- extract basic information from a structurally valid CIN; and
- return a clear valid, invalid, or unrecognized result.

The React interface should present this result in simple language and should not imply official MCA approval.

## 2. What is CIN?

A **Corporate Identification Number (CIN)** is the identification number assigned to a company registered under the Companies Act framework. A CIN is a 21-character alphanumeric identifier.

This document does not use CIN to mean the existence or legal status of a company. A synthetic identifier can match the format even when no company exists.

## 3. What is LLPIN?

A **Limited Liability Partnership Identification Number (LLPIN)** is the identification number associated with a Limited Liability Partnership. It is a 7-character identifier in the project baseline: three uppercase letters followed by four digits.

The LLPIN format alone does not prove that an LLP exists or is active.

## 4. CIN structure and character positions

The project uses the following 21-character structure as its baseline. Positions are counted from left to right and start at 1.

| Positions | Length | Project field | Expected characters | Rule status |
|---|---:|---|---|---|
| 1 | 1 | Listing or registration status indicator | `U` or `L` | Project baseline; official semantics require review |
| 2-6 | 5 | Industry or activity code | Digits `0-9` | Structural rule; values are not checked against a NIC or MCA list |
| 7-10 | 4 | Year of incorporation or formation | Digits `0-9` | Four-digit structural value; validity of the year is not assumed |
| 11-12 | 2 | State or union territory code | Uppercase letters `A-Z` | Project format rule; codes are not checked against an official list |
| 13-15 | 3 | Company category or type segment | Uppercase letters `A-Z` | Project format rule; allowed values require official verification |
| 16-21 | 6 | Registration or registrar serial segment | Digits `0-9` | Project baseline; exact MCA semantics require review |

Example format:

```text
U123452026ABPTC000001
```

This example is synthetic. It is not a real CIN.

### Important note

The meanings of the five-digit industry code, state code, company type, and registration segment must be confirmed against an authoritative MCA or legal source before any value is used to decide company type or location. The table above describes a structural model, not a guarantee of official company records.

## 5. CIN validation rules

A value is structurally valid as a CIN only when all of the following conditions are true:

1. The normalized value is exactly 21 characters.
2. Character 1 is `U` or `L`, using uppercase after normalization.
3. Characters 2-6 are digits.
4. Characters 7-10 are digits.
5. Characters 11-12 are letters `A-Z`.
6. Characters 13-15 are letters `A-Z`.
7. Characters 16-21 are digits.

The project baseline does not validate:

- whether the industry code exists;
- whether the year is a real or acceptable incorporation year;
- whether the state code exists;
- whether the company type segment is an officially valid value;
- whether the registration serial is assigned;
- whether the CIN belongs to an active or inactive company.

### Project assumption

Whether `L` is valid in all current CIN contexts and whether all CIN registration segments are numeric requires official confirmation. Some historical or official formats may differ from the baseline.

## 6. LLPIN structure and validation rules

The LLPIN baseline is:

| Positions | Length | Field | Expected characters |
|---|---:|---|---|
| 1-3 | 3 | LLPIN prefix | Uppercase letters `A-Z` |
| 4-7 | 4 | Numeric sequence | Digits `0-9` |

Example:

```text
ABC1234
```

This example is synthetic. It is not a real LLPIN.

A value is structurally valid as an LLPIN only when:

- it contains exactly 7 characters after normalization;
- characters 1-3 are letters `A-Z`; and
- characters 4-7 are digits.

Display forms with a hyphen, such as `ABC-1234`, are accepted only as input if normalization removes the separator. The normalized value is `ABC1234`.

Hyphen handling and whether the current MCA format contains or omits separators require final product confirmation.

## 7. Input normalization rules

Normalization should happen before automatic detection and validation.

| Rule | Example input | Normalized result |
|---|---|---|
| Remove leading and trailing whitespace | `  ABC1234  ` | `ABC1234` |
| Convert letters to uppercase | `abc1234` | `ABC1234` |
| Remove hyphens | `ABC-1234` | `ABC1234` |
| Remove spaces | `U 12345 2026 AB PTC 000001` | `U123452026ABPTC000001` |
| Remove common separator characters | `U12345-2026-AB-PTC-000001` | `U123452026ABPTC000001` |

Recommended safe scope:

- trim whitespace;
- uppercase ASCII letters;
- remove hyphens and ordinary spaces;
- optionally remove tabs and line breaks.

Do not silently remove letters or numbers. If an input contains unexpected punctuation, symbols, Unicode characters, or embedded text, the result should remain invalid or unrecognized rather than being cleaned into a different identifier.

## 8. CIN and LLPIN automatic detection rules

Detection uses the normalized value.

| Normalized length | Other detected evidence | Detection result |
|---:|---|---|
| 21 | Starts with `U` or `L` | Attempt CIN validation |
| 7 | First three characters are letters and final four characters are digits | Attempt LLPIN validation |
| 21 | Does not start with `U` or `L` | Invalid CIN candidate or unrecognized input |
| 7 | Any character shape conflict | Invalid LLPIN candidate or unrecognized input |
| Other | No clear format match | Unrecognized input |

The priority for a 21-character value is CIN, and the priority for a 7-character value is LLPIN. The application should not guess a format if the shape is unclear.

For example:

- `U123452026ABPTC000001` is a CIN candidate.
- `ABC1234` is an LLPIN candidate.
- `HELLO-WORLD` is unrecognized if no target format can be determined.

Automatic detection is structural only. It does not confirm whether the detected identifier is assigned by MCA.

## 9. Valid, invalid and unrecognized result categories

| Category | Meaning | Example |
|---|---|---|
| Valid | The value matches the complete structural format for CIN or LLPIN and passes category-specific checks defined by the project | `U123452026ABPTC000001` or `ABC1234` |
| Invalid | The input appears to be an attempt at CIN or LLPIN, but it violates the selected format | `L1234X2026ABPTC000001` |
| Unrecognized | The input is empty, contains unsupported text or separators, or is not clearly a CIN or LLPIN candidate | `hello`, `123456` |

The UI should show the identifier type for valid and invalid CIN/LLPIN candidates. An unrecognized input should not claim that it is an incorrect CIN or LLPIN unless the user selected a specific type.

### Confirmation boundary

Valid means **structurally valid**. It must be labeled as such in the interface or documentation. It does not mean registered, active, dissolved, or otherwise valid under MCA records.

## 10. Error messages

Use consistent, short, and specific messages.

| Situation | Suggested message |
|---|---|
| Empty input | `Please enter a CIN or LLPIN.` |
| Unrecognized text | `The entered value is not in a recognizable CIN or LLPIN format.` |
| CIN has the wrong length | `CIN must contain exactly 21 characters.` |
| CIN does not start with `U` or `L` | `CIN must start with U or L.` |
| CIN industry or year segment is invalid | `CIN positions 2-10 must contain the required digits.` |
| CIN state segment is invalid | `CIN positions 11-12 must contain letters only.` |
| CIN type segment is invalid | `CIN positions 13-15 must contain letters only.` |
| CIN serial segment is invalid | `CIN positions 16-21 must contain digits only.` |
| LLPIN has the wrong length | `LLPIN must contain exactly 7 characters.` |
| LLPIN prefix is invalid | `LLPIN must start with 3 letters.` |
| LLPIN sequence is invalid | `LLPIN must end with 4 digits.` |
| Identifier is valid in format only | `The format is valid, but official MCA registration is not confirmed.` |

Messages should not say `CIN is invalid` when the actual problem is unknown text, and they should not say `company is registered` for any structural match.

## 11. JavaScript regular expressions for validation

The following expressions are documentation examples for JavaScript and assume that normalization has already been performed.

### CIN baseline

```javascript
/^[LU][0-9]{5}[0-9]{4}[A-Z]{2}[A-Z]{3}[0-9]{6}$/
```

This expression means:

- exactly `U` or `L`;
- five digits;
- four digits;
- two letters;
- three letters;
- six digits.

### LLPIN baseline

```javascript
/^[A-Z]{3}[0-9]{4}$/
```

This expression means:

- exactly three letters; then
- exactly four digits.

### JavaScript full comparison example

```javascript
const cinPattern = /^[LU][0-9]{5}[0-9]{4}[A-Z]{2}[A-Z]{3}[0-9]{6}$/;
const llpinPattern = /^[A-Z]{3}[0-9]{4}$/;
```

These are validation examples, not application implementation code. They do not check official registration lists or MCA status.

If a future project requirement adds `i` case-insensitive matching, letters must still be normalized to uppercase before extraction or display.

## 12. CIN information extraction rules

The project may extract the following visible segments after a CIN passes the structural CIN regex:

| Segment | Character positions | Extracted value |
|---|---|---|
| Listing or status indicator | 1 | Character 1 |
| Industry or activity code | 2-6 | Characters 2 through 6 |
| Year | 7-10 | Characters 7 through 10 |
| State or union territory code | 11-12 | Characters 11 through 12 |
| Company type segment | 13-15 | Characters 13 through 15 |
| Registration or serial segment | 16-21 | Characters 16 through 21 |

The UI may show these segments only as structural fields. It should use labels such as `Year segment` and `State code segment`, not `Official incorporation state` or `Confirmed company category`, unless a supported official lookup has supplied that information.

The CIN's first character should not be translated into a registration-status statement without a verified mapping.

## 13. Test cases with expected results

All CIN and LLPIN values in this section are synthetic examples for testing. They must not be sent to users as real identifiers.

| Input | Normalized input | Expected category | Expected extracted or validation result |
|---|---|---|---|
| `U123452026ABPTC000001` | `U123452026ABPTC000001` | Valid CIN structure | CIN: L/U segment `U`, industry `12345`, year `2026`, state `AB`, type `PTC`, serial `000001` |
| `  U123452026ABPTC000001  ` | `U123452026ABPTC000001` | Valid CIN structure | Same as the previous CIN test |
| `U12345-2026-AB-PTC-000001` | `U123452026ABPTC000001` | Valid CIN structure | Same as the previous CIN test |
| `ABC1234` | `ABC1234` | Valid LLPIN structure | LLPIN prefix `ABC`, sequence `1234` |
| `abc-1234` | `ABC1234` | Valid LLPIN structure | LLPIN prefix `ABC`, sequence `1234` |
| `L1234X2026ABPTC000001` | `L1234X2026ABPTC000001` | Invalid CIN | Character 6 is not a digit |
| `U12345202612PTC000001` | `U12345202612PTC000001` | Invalid CIN | Positions 11-12 are digits, not letters |
| `U123452026ABP1C000001` | `U123452026ABP1C000001` | Invalid CIN | Position 14 is not a letter |
| `U123452026ABPTC00001` | `U123452026ABPTC00001` | Invalid CIN | CIN is 20 characters |
| `ABC123` | `ABC123` | Invalid LLPIN | LLPIN has 6 characters |
| `AB1234` | `AB1234` | Invalid LLPIN | LLPIN has 2 prefix letters instead of 3 |
| `ABC12X4` | `ABC12X4` | Invalid LLPIN | Character 6 is not a digit |
| `hello` | `HELLO` | Unrecognized | It is neither a recognized CIN nor LLPIN candidate |
| `` | `` | Unrecognized | Empty input |

## 14. Limitations of structural validation

Structural validation cannot determine:

- whether a CIN or LLPIN was issued;
- whether a company or LLP is still registered;
- whether a company or LLP has been dissolved or struck off;
- whether a company is active or inactive;
- whether a company is public or private;
- whether a state or industry code is officially valid;
- whether the owner or registered office details are correct;
- whether the year segment represents a real incorporation year;
- whether the input belongs to the intended organization.

The project can detect a plausible format only. It must not convert this format check into legal, compliance, or MCA verification claims.

## 15. Difference between structural validation and official MCA verification

| Structural validation | Official MCA verification |
|---|---|
| Runs locally in the React/JavaScript application | Requires an authoritative MCA service or authorized data source |
| Checks length, character positions, and regular expressions | Confirms records or status from an official source |
| Is deterministic and does not require network access | May require network access, access control, fees, or permitted API use |
| Can classify a value as valid format, invalid format, or unrecognized | Can confirm whether an identifier exists and may provide record data |
| Cannot prove registration or active status | Is the appropriate process for registration or status confirmation |
| Produces testable client-side behavior | Depends on source availability and official response |

### Required UI wording

Use wording such as:

- `The CIN format is structurally valid.`
- `The LLPIN format is structurally valid.`
- `This result does not confirm an official MCA record or active status.`

Avoid wording such as:

- `CIN verified`;
- `Company registered`;
- `LLP is active`;
- `MCA record found`;

unless the application has made a real official verification and the UI accurately reports the source and response.
