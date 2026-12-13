import { useState } from 'react';
import type { ChangeEvent } from 'react';
import styles from './Settings.module.css';

type Template = 'Friendly (Default)' | 'Professional' | 'Short';

const Settings = () => {
    const [business, setBusiness] = useState({
        name: 'Sunset Café',
        email: 'hello@sunsetcafe.com',
        address: '142 Sunset Boulevard, Suite 4B, Los Angeles, CA 90028',
    });

    const [emailSettings, setEmailSettings] = useState<{
        fromName: string;
        replyTo: string;
        template: Template;
    }>({
        fromName: 'Sunset Café',
        replyTo: 'reviews@sunsetcafe.com',
        template: 'Friendly (Default)',
    });

    const handleBusinessChange =
        (field: keyof typeof business) =>
            (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                setBusiness((prev) => ({ ...prev, [field]: e.target.value }));

    const handleEmailChange =
        (field: 'fromName' | 'replyTo') => (e: ChangeEvent<HTMLInputElement>) =>
            setEmailSettings((prev) => ({ ...prev, [field]: e.target.value }));

    const handleTemplateChange = (e: ChangeEvent<HTMLSelectElement>) =>
        setEmailSettings((prev) => ({
            ...prev,
            template: e.target.value as Template,
        }));

    return (
        <div className={styles.container}>
            {/* Business Profile */}
            <section className={styles.card}>
                <h2 className={styles.title}>Business Profile</h2>
                <p className={styles.subtitle}>
                    Update your public business information and logo.
                </p>

                <div className={styles.profileGrid}>
                    <div className={styles.logoBox}>
                        <div className={styles.logoCircle}>
                            <span className={styles.logoEmoji}>☕</span>
                            <span className={styles.logoText}>Sunset Café</span>
                        </div>
                        <button type="button" className={styles.btnOutline}>
                            Change photo
                        </button>
                        <button type="button" className={styles.btnOutline}>
                            Remove
                        </button>
                    </div>

                    <div className={styles.fields}>
                        <div className={styles.row}>
                            <div className={styles.field}>
                                <label className={styles.label} htmlFor="businessName">
                                    Business Name
                                </label>
                                <input
                                    id="businessName"
                                    className={styles.input}
                                    value={business.name}
                                    onChange={handleBusinessChange('name')}
                                />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label} htmlFor="businessEmail">
                                    Business Email
                                </label>
                                <input
                                    id="businessEmail"
                                    type="email"
                                    className={styles.input}
                                    value={business.email}
                                    onChange={handleBusinessChange('email')}
                                />
                            </div>
                        </div>

                        <div className={styles.field}>
                            <label className={styles.label} htmlFor="businessAddress">
                                Business Address (GDPR compliant)
                            </label>
                            <textarea
                                id="businessAddress"
                                className={styles.textarea}
                                rows={3}
                                value={business.address}
                                onChange={handleBusinessChange('address')}
                            />
                        </div>

                        <div className={styles.fieldFooter}>
              <span className={styles.hint}>
                Used in email footers and sidebar branding for compliance.
              </span>
                            <button type="button" className={styles.btnPrimary}>
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Google Connection */}
            <section className={styles.card}>
                <h2 className={styles.title}>
                    <span className={styles.googleIcon}>G</span>
                    Google Connection
                </h2>
                <p className={styles.subtitle}>
                    Linked Google Business Profile for collecting reviews.
                </p>

                <div className={styles.connectionBox}>
                    <div className={styles.connectionInfo}>
                        <div className={styles.miniLogo}>☕</div>
                        <div>
                            <div className={styles.connectionName}>Sunset Café</div>
                            <div className={styles.rating}>
                                <span className={styles.stars}>★★★★★</span>
                                <span className={styles.ratingText}>4.8 ★ (127 reviews)</span>
                            </div>
                        </div>
                        <span className={styles.badgeConnected}>
              <span className={styles.badgeDot}>✔</span> Connected
            </span>
                    </div>

                    <div className={styles.actions}>
                        <button type="button" className={styles.btnDanger}>
                            Disconnect
                        </button>
                        <button type="button" className={styles.btnOutline}>
                            Reconnect
                        </button>
                    </div>
                </div>
            </section>

            {/* Email Settings */}
            <section className={styles.card}>
                <h2 className={styles.title}>Email Settings</h2>
                <p className={styles.subtitle}>
                    Configure how review request emails appear to customers.
                </p>

                <div className={styles.emailRow}>
                    <div className={styles.field}>
                        <label className={styles.label} htmlFor="fromName">
                            From Name
                        </label>
                        <input
                            id="fromName"
                            className={styles.input}
                            value={emailSettings.fromName}
                            onChange={handleEmailChange('fromName')}
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label} htmlFor="replyTo">
                            Reply-to Email
                        </label>
                        <input
                            id="replyTo"
                            type="email"
                            className={styles.input}
                            value={emailSettings.replyTo}
                            onChange={handleEmailChange('replyTo')}
                        />
                    </div>
                    <div className={styles.field}>
                        <label className={styles.label} htmlFor="template">
                            Template
                        </label>
                        <select
                            id="template"
                            className={styles.select}
                            value={emailSettings.template}
                            onChange={handleTemplateChange}
                        >
                            <option value="Friendly (Default)">Friendly (Default)</option>
                            <option value="Professional">Professional</option>
                            <option value="Short">Short</option>
                        </select>
                        <span className={styles.hintSmall}>
              Friendly / Professional / Short
            </span>
                    </div>
                </div>

                <div className={styles.footerRow}>
                    <div className={styles.footerField}>
                        <span className={styles.label}>Footer Text</span>
                        <div className={styles.footerPreview}>
                            You received this because you visited {business.name}.{' '}
                            <a href="#unsubscribe">Unsubscribe</a> |{' '}
                            <a href="#privacy">View Privacy Policy</a>.
                            <br />
                            {business.address}
                        </div>
                    </div>
                    <button type="button" className={styles.btnPrimary}>
                        Save Email Settings
                    </button>
                </div>
            </section>

            {/* Billing & Subscription */}
            <section className={styles.card}>
                <div className={styles.billingHeader}>
                    <span className={styles.cardIcon}>💳</span>
                    <h2 className={styles.titleInline}>Billing &amp; Subscription</h2>
                    <span className={styles.provider}>🍋 LemonSqueezy</span>
                </div>

                <div className={styles.billingBody}>
                    <div>
                        <div className={styles.plan}>
                            <span>Current Plan: Pro ($19/mo)</span>
                            <span className={styles.badgeActive}>Active</span>
                        </div>
                        <div className={styles.nextPayment}>
                            Next payment: January 12, 2027
                        </div>
                    </div>
                    <div className={styles.actions}>
                        <button type="button" className={styles.btnPrimary}>
                            Manage Subscription
                        </button>
                        <button type="button" className={styles.btnOutline}>
                            Upgrade to Pro
                        </button>
                    </div>
                </div>
            </section>

            {/* Danger Zone */}
            <section className={`${styles.card} ${styles.dangerCard}`}>
                <div className={styles.dangerHeader}>
                    <span className={styles.dangerIcon}>⚠</span>
                    <h2 className={styles.titleInline}>Danger Zone</h2>
                </div>
                <div className={styles.dangerBody}>
                    <p className={styles.dangerText}>
                        Delete Account: Permanently delete your StarReviews account and all
                        review data.
                    </p>
                    <button type="button" className={styles.btnDanger}>
                        Delete Account
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Settings;