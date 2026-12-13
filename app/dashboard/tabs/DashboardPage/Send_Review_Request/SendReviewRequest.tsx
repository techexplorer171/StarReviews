import { useState } from 'react'
import styles from './SendReviewRequest.module.css'

const SendReviewRequest = () => {
    const [name, setName] = useState('')
    const [contact, setContact] = useState('')
    const [includeGdpr, setIncludeGdpr] = useState(true)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log({ name, contact, includeGdpr })
    }

    return (
        <div className={styles.container}>
            <form className={styles.card} onSubmit={handleSubmit}>
                <h1 className={styles.title}>Send Review Request</h1>
                <p className={styles.subtitle}>Send a magic link in seconds. No login needed for the customer.</p>

                <div className={styles.field}>
                    <label htmlFor="customerName" className={styles.label}>Customer Name</label>
                    <input
                        id="customerName"
                        className={styles.input}
                        type="text"
                        placeholder="e.g. Ana Hoxha"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        required
                    />
                </div>

                <div className={styles.field}>
                    <label htmlFor="contact" className={styles.label}>Email / Phone</label>
                    <input
                        id="contact"
                        className={styles.input}
                        type="text"
                        placeholder="ana@email.com or +355 69 ..."
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        autoComplete="email"
                        inputMode="email"
                        required
                    />
                </div>

                <label className={styles.checkRow}>
                    <input
                        type="checkbox"
                        className={styles.checkInput}
                        checked={includeGdpr}
                        onChange={(e) => setIncludeGdpr(e.target.checked)}
                    />
                    <span className={styles.checkBox} aria-hidden="true" />
                    <span className={styles.checkCopy}>
            <strong>Include GDPR notice for EU customers</strong>
            <span>Adds a short consent + privacy line to the message.</span>
          </span>
                </label>

                <button type="submit" className={styles.button}>Send Review Request</button>

                <p className={styles.footnote}>Magic link redirects to Google • No review gating • CAN-SPAM footer auto</p>
            </form>
        </div>
    )
}

export default SendReviewRequest