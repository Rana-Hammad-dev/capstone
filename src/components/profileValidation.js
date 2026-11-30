export const BIO_MAX_LENGTH = 200
export const DISPLAY_NAME_MIN_LENGTH = 2

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateProfile({ displayName = '', email = '', bio = '' }) {
  const errors = {}
  const trimmedName = displayName.trim()
  const trimmedEmail = email.trim()
  const trimmedBio = bio.trim()

  if (!trimmedName) {
    errors.displayName = 'Display name is required.'
  } else if (trimmedName.length < DISPLAY_NAME_MIN_LENGTH) {
    errors.displayName = 'Display name must be at least 2 characters.'
  }

  if (!trimmedEmail) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.'
  }

  if (trimmedBio.length > BIO_MAX_LENGTH) {
    errors.bio = `Bio must be ${BIO_MAX_LENGTH} characters or fewer.`
  }

  return errors
}
