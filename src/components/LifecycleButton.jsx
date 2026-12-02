import { useRef, useState } from 'react'
import './LifecycleButton.css'

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export default function LifecycleButton({
    mode = 'random',
    label = 'Send message',
}) {
    const [status, setStatus] = useState('idle')
    const requestRef = useRef(false)

    const handleClick = async () => {
        // Prevent multiple requests
        if (requestRef.current) return

        requestRef.current = true
        setStatus('loading')

        try {
            // Simulate API response delay
            const delay = Math.floor(Math.random() * 1200) + 800
            await sleep(delay)

            // Determine request result
            const shouldFail =
                mode === 'error' ||
                (mode === 'random' && Math.random() < 0.2)

            if (shouldFail) {
                throw new Error('Message could not be sent.')
            }

            setStatus('success')
            await sleep(1800)
        } catch {
            setStatus('error')
            await sleep(2200)
        } finally {
            setStatus('idle')
            requestRef.current = false
        }
    }

    const content = {
        idle: label,
        loading: 'Sending...',
        success: 'Sent successfully',
        error: 'Try again',
    }

    return (
        <button
            type="button"
            className={`lifecycle-button ${status}`}
            onClick={handleClick}
            disabled={status === 'loading'}
            aria-live="polite"
            aria-busy={status === 'loading'}
        >
            <span className="lifecycle-button__icon" aria-hidden="true">
                {status === 'loading' && <span className="lifecycle-spinner" />}
                {status === 'success' && '✓'}
                {status === 'error' && '!'}
                {status === 'idle' && '➤'}
            </span>

            <span className="lifecycle-button__label">
                {content[status]}
            </span>
        </button>
    )
}
