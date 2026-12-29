export const CIN_PATTERN = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/
export const LLPIN_PATTERN = /^[A-Z]{3}[0-9]{4}$/

export function normalizeIdentifier(value) {
  if (typeof value !== 'string') {
    return ''
  }

  return value
    .trim()
    .toUpperCase()
    .replace(/[ -]/g, '')
}

export function detectIdentifierType(identifier) {
  if (/^[LU]/.test(identifier) || identifier.length === 21) {
    return 'CIN'
  }

  if (/^[A-Z]{2,3}[0-9]/.test(identifier) && /^[A-Z0-9]+$/.test(identifier)) {
    return 'LLPIN'
  }

  return null
}

export function validateIdentifier(value) {
  const identifier = normalizeIdentifier(value)

  if (!identifier) {
    return {
      identifier: '',
      type: null,
      status: 'Unrecognized',
      errorMessage: 'Please enter a CIN or LLPIN.',
    }
  }

  const type = detectIdentifierType(identifier)

  if (type === 'CIN') {
    if (identifier.length !== 21) {
      return {
        identifier,
        type,
        status: 'Invalid',
        errorMessage: 'CIN must contain exactly 21 characters.',
      }
    }

    if (!/^[LU]/.test(identifier)) {
      return {
        identifier,
        type,
        status: 'Invalid',
        errorMessage: 'CIN must start with U or L.',
      }
    }

    if (!CIN_PATTERN.test(identifier)) {
      if (!/^[LU][0-9]{5}/.test(identifier)) {
        return {
          identifier,
          type,
          status: 'Invalid',
          errorMessage: 'CIN positions 2-6 must contain digits only.',
        }
      }

      if (!/^[LU][0-9]{5}[A-Z]{2}/.test(identifier)) {
        return {
          identifier,
          type,
          status: 'Invalid',
          errorMessage: 'CIN positions 7-8 must contain letters only.',
        }
      }

      if (!/^[LU][0-9]{5}[A-Z]{2}[0-9]{4}/.test(identifier)) {
        return {
          identifier,
          type,
          status: 'Invalid',
          errorMessage: 'CIN positions 9-12 must contain digits only.',
        }
      }

      if (!/^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}/.test(identifier)) {
        return {
          identifier,
          type,
          status: 'Invalid',
          errorMessage: 'CIN positions 13-15 must contain letters only.',
        }
      }

      return {
        identifier,
        type,
        status: 'Invalid',
        errorMessage: 'CIN positions 16-21 must contain digits only.',
      }
    }

    return {
      identifier,
      type,
      status: 'Valid',
      errorMessage: '',
    }
  }

  if (type === 'LLPIN') {
    if (identifier.length !== 7) {
      return {
        identifier,
        type,
        status: 'Invalid',
        errorMessage: 'LLPIN must contain exactly 7 characters.',
      }
    }

    if (!LLPIN_PATTERN.test(identifier)) {
      if (!/^[A-Z]{3}/.test(identifier)) {
        return {
          identifier,
          type,
          status: 'Invalid',
          errorMessage: 'LLPIN must start with 3 letters.',
        }
      }

      return {
        identifier,
        type,
        status: 'Invalid',
        errorMessage: 'LLPIN must end with 4 digits.',
      }
    }

    return {
      identifier,
      type,
      status: 'Valid',
      errorMessage: '',
    }
  }

  return {
    identifier,
    type: null,
    status: 'Unrecognized',
    errorMessage: 'The entered value is not in a recognizable CIN or LLPIN format.',
  }
}

export function validateIdentifiers(input) {
  if (typeof input !== 'string') {
    return []
  }

  const results = []
  const seenIdentifiers = new Set()

  for (const line of input.split(/\r?\n/)) {
    const identifier = normalizeIdentifier(line)

    if (!identifier) {
      continue
    }

    if (seenIdentifiers.has(identifier)) {
      continue
    }

    seenIdentifiers.add(identifier)
    results.push(validateIdentifier(identifier))
  }

  return results
}
