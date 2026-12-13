import { useState } from 'react'
import styles from './Integrations.module.css'

type Integration = {
    id: string
    name: string
    description: string
    icon: string        // placeholder; swap for the official logo file
    optional?: boolean
    enabled: boolean
}

const initialIntegrations: Integration[] = [
    {
        id: 'google',
        name: 'Google Business Profile',
        description: 'Sync your Google Business Profile to manage and reply to reviews',
        icon: '📍',
        enabled: true,
    },
    {
        id: 'resend',
        name: 'Resend — Email sender',
        description: 'Reliable transactional emails for review invites and notifications',
        icon: '✉️',
        enabled: true,
    },
    {
        id: 'twilio',
        name: 'Twilio SMS — Optional',
        description: 'Send SMS review requests via Twilio. Optional add-on for high-volume messaging',
        icon: '💬',
        optional: true,
        enabled: false,
    },
    {
        id: 'lemonsqueezy',
        name: 'LemonSqueezy — Billing',
        description: 'Handle payments and billing, trigger reviews after purchase',
        icon: '💳',
        enabled: true,
    },
]

const Integrations = () => {
    const [integrations, setIntegrations] = useState(initialIntegrations)

    const connected = integrations.filter((item) => item.enabled).length
    const optional = integrations.filter((item) => item.optional).length

    const toggle = (id: string) => {
        setIntegrations((items) =>
            items.map((item) =>
                item.id === id ? { ...item, enabled: !item.enabled } : item
            )
        )
    }

    return (
        <div className={styles.container}>
            <section className={styles.banner}>
                <h1 className={styles.title}>
                    <span className={styles.sparkle} aria-hidden="true">✦</span>
                    Integrations
                </h1>
                <p className={styles.subtitle}>
                    Manage and connect your tools to automate reviews, grow trust, and
                    delight customers — all from one place
                </p>

                <ul className={styles.stats}>
                    <li>
                        <span aria-hidden="true">🔌</span>
                        {integrations.length} integrations
                    </li>
                    <li>
                        <span className={styles.connectedDot} aria-hidden="true" />
                        {connected} connected
                    </li>
                    <li>
                        <span className={styles.optionalDot} aria-hidden="true" />
                        {optional} optional
                    </li>
                </ul>

                <svg className={styles.art} viewBox="0 0 300 220" aria-hidden="true">
                    <path
                        className={styles.blob}
                        d="M20 190C10 120 80 80 140 80C190 75 200 20 250 25C300 40 290 150 235 220H170C140 160 70 220 20 190Z"
                    />
                    <path
                        className={styles.lines}
                        d="M110 70L135 120L90 155M135 120L200 135L245 150L205 195"
                    />
                    <g className={styles.dots}>
                        <circle cx="110" cy="70" r="3" />
                        <circle cx="135" cy="120" r="3" />
                        <circle cx="90" cy="155" r="3" />
                        <circle cx="200" cy="135" r="3" />
                        <circle cx="245" cy="150" r="3" />
                        <circle cx="205" cy="195" r="3" />
                    </g>
                </svg>
            </section>

            <div className={styles.grid}>
                {integrations.map((item) => (
                    <article key={item.id} className={styles.card}>
                        <div className={styles.cardHeader}>
                            <div className={styles.icon} aria-hidden="true">{item.icon}</div>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={item.enabled}
                                aria-label={item.name}
                                className={styles.toggle}
                                onClick={() => toggle(item.id)}
                            >
                                <span className={styles.knob} />
                            </button>
                        </div>
                        <h2 className={styles.cardTitle}>{item.name}</h2>
                        <p className={styles.description}>{item.description}</p>
                        <span className={item.enabled ? styles.badgeOn : styles.badgeOff}>
                            {item.enabled ? 'Connected' : 'Not connected'}
                        </span>
                    </article>
                ))}
            </div>
        </div>
    )
}

export default Integrations