import { useEffect, useId, useState } from 'react'
import './ProfileSettings.css'

const STORAGE_KEY = 'capstone.profile'
const BIO_MAX_LENGTH = 280
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const DEFAULT_PROFILE = {
  displayName: '',
  email: '',
  bio: '',
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PROFILE
    const parsed = JSON.parse(raw)
    return {
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      bio: typeof parsed.bio === 'string' ? parsed.bio : '',
    }
  } catch {
    return DEFAULT_PROFILE
  }
}

function validate(values) {
  const errors = {}
  const displayName = values.displayName.trim()
  const email = values.email.trim()
  const bio = values.bio.trim()

  if (!displayName) {
    errors.displayName = 'Display name is required.'
  } else if (displayName.length < 2) {
    errors.displayName = 'Display name must be at least 2 characters.'
  }

  if (!email) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (bio.length > BIO_MAX_LENGTH) {
    errors.bio = `Bio must be ${BIO_MAX_LENGTH} characters or fewer.`
  }

  return errors
}

function initialsFromName(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export default function ProfileSettings() {
  const formId = useId()
  const [saved, setSaved] = useState(DEFAULT_PROFILE)
  const [values, setValues] = useState(DEFAULT_PROFILE)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const profile = loadProfile()
    setSaved(profile)
    setValues(profile)
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (status !== 'saved') return undefined
    const timer = window.setTimeout(() => setStatus('idle'), 2800)
    return () => window.clearTimeout(timer)
  }, [status])

  const isDirty =
    values.displayName !== saved.displayName ||
    values.email !== saved.email ||
    values.bio !== saved.bio

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
    if (status === 'saved') setStatus('idle')
  }

  function handleReset() {
    setValues(saved)
    setErrors({})
    setStatus('idle')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      const firstField = Object.keys(nextErrors)[0]
      const field = event.currentTarget.elements.namedItem(firstField)
      field?.focus()
      return
    }

    const nextProfile = {
      displayName: values.displayName.trim(),
      email: values.email.trim(),
      bio: values.bio.trim(),
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProfile))
    setSaved(nextProfile)
    setValues(nextProfile)
    setStatus('saved')
  }

  const displayNameId = `${formId}-displayName`
  const emailId = `${formId}-email`
  const bioId = `${formId}-bio`
  const displayNameErrorId = `${displayNameId}-error`
  const emailErrorId = `${emailId}-error`
  const bioErrorId = `${bioId}-error`
  const bioHelpId = `${bioId}-help`

  return (
    <section className="profile-settings" aria-labelledby={`${formId}-title`}>
      <header className="profile-settings__header">
        <div className="profile-settings__avatar" aria-hidden="true">
          {initialsFromName(values.displayName)}
        </div>
        <div>
          <p className="profile-settings__eyebrow">Account</p>
          <h1 id={`${formId}-title`}>Profile settings</h1>
          <p className="profile-settings__lede">
            Update how your name, email, and bio appear across the app.
          </p>
        </div>
      </header>

      <form className="profile-settings__form" onSubmit={handleSubmit} noValidate>
        <div className="profile-settings__field">
          <label htmlFor={displayNameId}>Display name</label>
          <input
            id={displayNameId}
            name="displayName"
            type="text"
            autoComplete="name"
            value={values.displayName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={errors.displayName ? displayNameErrorId : undefined}
            placeholder="Ada Lovelace"
            disabled={!hydrated}
          />
          {errors.displayName ? (
            <p id={displayNameErrorId} className="profile-settings__error" role="alert">
              {errors.displayName}
            </p>
          ) : null}
        </div>

        <div className="profile-settings__field">
          <label htmlFor={emailId}>Email</label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? emailErrorId : undefined}
            placeholder="ada@example.com"
            disabled={!hydrated}
          />
          {errors.email ? (
            <p id={emailErrorId} className="profile-settings__error" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="profile-settings__field">
          <div className="profile-settings__label-row">
            <label htmlFor={bioId}>Bio</label>
            <span
              id={bioHelpId}
              className={
                values.bio.length > BIO_MAX_LENGTH
                  ? 'profile-settings__count profile-settings__count--over'
                  : 'profile-settings__count'
              }
            >
              {values.bio.length}/{BIO_MAX_LENGTH}
            </span>
          </div>
          <textarea
            id={bioId}
            name="bio"
            rows={5}
            value={values.bio}
            onChange={handleChange}
            aria-invalid={Boolean(errors.bio)}
            aria-describedby={`${bioHelpId}${errors.bio ? ` ${bioErrorId}` : ''}`}
            placeholder="A short introduction about yourself"
            disabled={!hydrated}
          />
          {errors.bio ? (
            <p id={bioErrorId} className="profile-settings__error" role="alert">
              {errors.bio}
            </p>
          ) : (
            <p className="profile-settings__hint">Optional. Keep it under 280 characters.</p>
          )}
        </div>

        <div className="profile-settings__actions">
          <button type="submit" className="profile-settings__submit" disabled={!hydrated}>
            Save changes
          </button>
          <button
            type="button"
            className="profile-settings__reset"
            onClick={handleReset}
            disabled={!hydrated || !isDirty}
          >
            Discard
          </button>
          <p
            className="profile-settings__status"
            role="status"
            aria-live="polite"
          >
            {status === 'saved' ? 'Profile saved.' : isDirty ? 'Unsaved changes' : ''}
          </p>
        </div>
      </form>
    </section>
  )
}
