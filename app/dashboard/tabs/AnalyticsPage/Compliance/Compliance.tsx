import styles from "./Compliance.module.css";

const iconProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
};

const stats = [
    {
        value: "406 of 412",
        label: "Consent recorded",
        note: "98.5% of contacts",
        icon: (
            <svg {...iconProps}>
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="m8 12.5 3 3 5.5-6" />
            </svg>
        ),
    },
    {
        value: "7",
        label: "Opt-outs",
        note: "All suppressed instantly",
        icon: (
            <svg {...iconProps}>
                <circle cx="12" cy="12" r="10" />
                <path d="M5 19 19 5" />
            </svg>
        ),
    },
    {
        value: "1",
        label: "Max reminder",
        note: "Per request, no spam",
        badge: "1",
        icon: (
            <svg {...iconProps}>
                <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9" />
                <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
            </svg>
        ),
    },
    {
        value: "9pm - 8am",
        label: "Quiet hours",
        note: "No SMS or WhatsApp",
        icon: (
            <svg {...iconProps}>
                <path d="M12 3a6.5 6.5 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
        ),
    },
];

const Compliance = () => {
    return (
        <div className={styles.contaner}>
            <header className={styles.header}>
                <span className={styles.shield}>
                    <svg {...iconProps}>
                        <path d="M12 22s8-3.5 8-10V5.5L12 2 4 5.500V12c0 6.5 8 10 8 10Z" />
                    </svg>
                </span>

                <div className={styles.heading}>
                    <h2 className={styles.title}>Consent &amp; Compliance</h2>
                    <p className={styles.subtitle}>
                        Every request is tracked and suppressions are enforced automatically.
                    </p>
                </div>

                <a href="#" className={styles.logLink}>
                    View consent log <span aria-hidden="true">→</span>
                </a>
            </header>

            <ul className={styles.stats}>
                {stats.map((stat) => (
                    <li key={stat.label} className={styles.stat}>
                        <span className={styles.iconBox}>
                            {stat.icon}
                            {stat.badge && <span className={styles.badge}>{stat.badge}</span>}
                        </span>
                        <strong className={styles.value}>{stat.value}</strong>
                        <span className={styles.label}>{stat.label}</span>
                        <span className={styles.note}>{stat.note}</span>
                    </li>
                ))}
            </ul>

            <footer className={styles.footer}>
                <p className={styles.records}>
                    <span className={styles.check}>
                        <svg {...iconProps} strokeWidth={3}>
                            <path d="m5 12.5 4.5 4.5L19 7.5" />
                        </svg>
                    </span>
                    GDPR &amp; CAN-SPAM records kept for every contact
                </p>
                <span className={styles.tag}>No review gating</span>
            </footer>
        </div>
    );
};

export default Compliance;