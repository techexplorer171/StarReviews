'use client'

import { useMemo, useState } from 'react'
import styles from './Help.module.css'

const supportEmail = 'support@star-reviews.com'

const quickHelp = [
    {
        icon: '🔗',
        title: 'Connect Google',
        description: 'Connect your Google Business Profile.',
        content: [
            'Open Integrations from your sidebar.',
            'Select Connect Google.',
            'Sign in with the Google account that manages your Business Profile.',
            'Approve access and select your business location.',
        ],
    },
    {
        icon: '✉️',
        title: 'Send review requests',
        description: 'Start collecting Google reviews.',
        content: [
            'Open the Requests page.',
            'Select New Request.',
            'Choose a customer or enter their details.',
            'Choose your delivery channel: email, SMS or WhatsApp.',
            'Preview your message and send the request.',
        ],
    },
    {
        icon: '📊',
        title: 'Track your results',
        description: 'Understand how customers respond.',
        content: [
            'Open your Dashboard or Analytics page.',
            'See how many requests have been sent.',
            'Track opens and link clicks.',
            'See which customers have completed a review.',
            'Use your conversion funnel to understand performance.',
        ],
    },
    {
        icon: '💳',
        title: 'Plans & billing',
        description: 'Manage your subscription and payments.',
        content: [
            'Open Settings and navigate to Billing.',
            'Review your current subscription and available plans.',
            'Choose a new plan if you want to upgrade or downgrade.',
            'Update your payment method when necessary.',
            'Review your billing details before confirming changes.',
        ],
    },
]

const gettingStarted = [
    {
        number: '01',
        title: 'Connect your Google Business Profile',
        description:
            'Connect the Google account that manages your business so customers can leave reviews on the correct profile.',
        href: '/integrations',
        link: 'Connect Google',
    },
    {
        number: '02',
        title: 'Add your customers',
        description:
            'Import your customer list using CSV or add customers individually from the Customers page.',
        href: '/customers',
        link: 'Manage customers',
    },
    {
        number: '03',
        title: 'Send your first review request',
        description:
            'Create a request, choose email, SMS or WhatsApp, and send your customer their magic link.',
        href: '/requests',
        link: 'Create a request',
    },
    {
        number: '04',
        title: 'Monitor your results',
        description:
            'Follow request activity, link clicks, completed reviews and your overall conversion rate.',
        href: '/analytics',
        link: 'View analytics',
    },
]

const faqs = [
    {
        category: 'Getting started',
        question: 'How do I send my first review request?',
        answer: (
            <>
                <p>Getting started is simple:</p>
                <ol>
                    <li>Connect your Google Business Profile.</li>
                    <li>Open the Requests page.</li>
                    <li>Select New Request.</li>
                    <li>Choose a customer and delivery channel.</li>
                    <li>Preview your message and send it.</li>
                </ol>
                <p>
                    Your customer receives a magic link that takes them directly to
                    your Google review page.
                </p>
            </>
        ),
    },
    {
        category: 'Review requests',
        question: 'What is a magic link?',
        answer: (
            <p>
                A magic link is a simple, personalized link that takes your customer
                directly to your Google review page. They do not need to create an
                account, download an app or log in to StarReviews.
            </p>
        ),
    },
    {
        category: 'Review requests',
        question: 'Can I send requests through SMS and WhatsApp?',
        answer: (
            <p>
                Yes. StarReviews supports email, SMS and WhatsApp delivery.
                Available channels depend on your account configuration and
                connected integrations.
            </p>
        ),
    },
    {
        category: 'Review requests',
        question: 'Can I send a request to multiple customers?',
        answer: (
            <p>
                Yes. You can add customers individually or import your customer
                list using a CSV file, then manage your outreach from the Requests
                and Customers pages.
            </p>
        ),
    },
    {
        category: 'Tracking',
        question: 'What do Sent, Opened and Clicked mean?',
        answer: (
            <>
                <ul>
                    <li><strong>Sent:</strong> The request was sent.</li>
                    <li><strong>Opened:</strong> The email was detected as opened.</li>
                    <li><strong>Clicked:</strong> The customer clicked the review link.</li>
                    <li><strong>Reviewed:</strong> A review completion was recorded.</li>
                </ul>
                <p>
                    Opens and clicks are tracking indicators, not absolute proof
                    of customer activity. Email privacy features and automated
                    security scanners can affect tracking.
                </p>
            </>
        ),
    },
    {
        category: 'Tracking',
        question: 'Does clicking the link mean the customer left a review?',
        answer: (
            <p>
                No. Clicking means the customer opened the review destination.
                It does not automatically mean a review was published. Review
                completion should only be displayed when it can be reliably
                confirmed.
            </p>
        ),
    },
    {
        category: 'Google reviews',
        question: 'Is StarReviews compliant with Google review policies?',
        answer: (
            <>
                <p>
                    StarReviews is designed to help businesses request genuine
                    customer feedback without review gating.
                </p>
                <ul>
                    <li>Do not offer rewards in exchange for reviews.</li>
                    <li>Do not ask only satisfied customers to leave reviews.</li>
                    <li>Do not pressure customers to leave positive ratings.</li>
                    <li>Allow customers to share their honest experiences.</li>
                </ul>
                <a
                    href="https://support.google.com/business/answer/3474122"
                    target="_blank"
                    rel="noreferrer"
                >
                    Read Google's review guidelines →
                </a>
            </>
        ),
    },
    {
        category: 'Billing',
        question: 'How do I change my subscription?',
        answer: (
            <p>
                Open Settings and navigate to Billing. From there, you can
                review available plans and change your subscription according
                to your account's available options.
            </p>
        ),
    },
    {
        category: 'Billing',
        question: 'How are subscription price differences calculated?',
        answer: (
            <p>
                When you change plans during a billing period, any applicable
                price difference may be calculated based on the remaining time
                in your current billing cycle. The exact amount should be shown
                before you confirm the change.
            </p>
        ),
    },
    {
        category: 'Billing',
        question: 'How do I update my payment method?',
        answer: (
            <p>
                Navigate to Settings and open Billing. Select your payment
                method to update your card details, if this option is available
                for your subscription.
            </p>
        ),
    },
    {
        category: 'Billing',
        question: 'How do I cancel my subscription?',
        answer: (
            <p>
                Open Settings, navigate to Billing and select the cancellation
                option. Review the confirmation details to understand when
                your subscription will end.
            </p>
        ),
    },
    {
        category: 'Privacy & security',
        question: 'Is my customer data protected?',
        answer: (
            <p>
                StarReviews is designed with GDPR and CAN-SPAM considerations
                in mind. Businesses remain responsible for having an appropriate
                legal basis and permissions for contacting their customers.
                For data access or deletion requests, contact our support team.
            </p>
        ),
    },
]

const Help = () => {
    const [search, setSearch] = useState('')
    const [activeCategory, setActiveCategory] = useState('All')

    const categories = [
        'All',
        'Getting started',
        'Review requests',
        'Tracking',
        'Google reviews',
        'Billing',
        'Privacy & security',
    ]

    const filteredFaqs = useMemo(() => {
        const query = search.trim().toLowerCase()

        return faqs.filter((faq) => {
            const matchesCategory =
                activeCategory === 'All' || faq.category === activeCategory

            const matchesSearch =
                !query ||
                faq.question.toLowerCase().includes(query) ||
                faq.category.toLowerCase().includes(query)

            return matchesCategory && matchesSearch
        })
    }, [search, activeCategory])

    const filteredQuickHelp = useMemo(() => {
        const query = search.trim().toLowerCase()

        if (!query) return quickHelp

        return quickHelp.filter(
            (item) =>
                item.title.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.content.join(' ').toLowerCase().includes(query)
        )
    }, [search])

    const emailSupport = () => {
        const subject = encodeURIComponent('StarReviews - Support Request')
        const body = encodeURIComponent(
            'Hello StarReviews Support,\n\n' +
            'Account email: \n' +
            'What can we help you with?\n\n' +
            'Steps to reproduce the issue:\n\n' +
            'Thank you.'
        )

        window.location.href = `mailto:${supportEmail}?subject=${subject}&body=${body}`
    }

    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
        <span className={styles.eyebrow}>
          HELP CENTER
        </span>

                <h1>
                    How can we help <span>you?</span>
                </h1>

                <p>
                    Find answers, learn how to use StarReviews and get the
                    most out of your customer reviews.
                </p>

                <div className={styles.searchBox}>
                    <span className={styles.searchIcon}>⌕</span>

                    <input
                        type="search"
                        placeholder="Search for help, articles or questions..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        aria-label="Search help articles"
                    />

                    {search && (
                        <button
                            type="button"
                            className={styles.clearSearch}
                            onClick={() => setSearch('')}
                            aria-label="Clear search"
                        >
                            ×
                        </button>
                    )}

                    <span className={styles.searchHint}>SEARCH</span>
                </div>

                <div className={styles.popular}>
                    <span>Popular:</span>
                    <button onClick={() => setSearch('first review request')}>
                        First review
                    </button>
                    <button onClick={() => setSearch('tracking')}>
                        Tracking
                    </button>
                    <button onClick={() => setSearch('billing')}>
                        Billing
                    </button>
                    <button onClick={() => setSearch('Google')}>
                        Google integration
                    </button>
                </div>
            </section>

            {/* Quick help */}
            <section className={styles.quickSection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <span className={styles.eyebrow}>QUICK HELP</span>
                        <h2>What do you need help with?</h2>
                    </div>
                    <span className={styles.sectionNote}>
            Simple answers to common questions
          </span>
                </div>

                <div className={styles.quickGrid}>
                    {filteredQuickHelp.map((item) => (
                        <details className={styles.quickCard} key={item.title}>
                            <summary>
                                <span className={styles.quickIcon}>{item.icon}</span>
                                <span className={styles.quickTitle}>
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                </span>
                                <span className={styles.arrow}>↗</span>
                            </summary>

                            <div className={styles.quickContent}>
                                <ol>
                                    {item.content.map((step, index) => (
                                        <li key={index}>{step}</li>
                                    ))}
                                </ol>
                            </div>
                        </details>
                    ))}
                </div>

                {filteredQuickHelp.length === 0 && search && (
                    <p className={styles.empty}>
                        No quick-help topics match your search.
                    </p>
                )}
            </section>

            {/* Getting started */}
            <section className={styles.startSection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <span className={styles.eyebrow}>GETTING STARTED</span>
                        <h2>Your first steps with StarReviews</h2>
                    </div>
                    <span className={styles.sectionNote}>
            Four steps to get started
          </span>
                </div>

                <div className={styles.steps}>
                    {gettingStarted.map((step) => (
                        <div className={styles.step} key={step.number}>
                            <span className={styles.stepNumber}>{step.number}</span>

                            <div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                                <a href={step.href}>
                                    {step.link} <span>→</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <section className={styles.faqSection}>
                <div className={styles.faqMain}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <span className={styles.eyebrow}>SUPPORT ARTICLES</span>
                            <h2>Frequently asked questions</h2>
                            <p>
                                Everything you need to know about using StarReviews.
                            </p>
                        </div>
                    </div>

                    <div className={styles.categories}>
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={
                                    activeCategory === category ? styles.activeCategory : ''
                                }
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className={styles.faqList}>
                        {filteredFaqs.map((faq) => (
                            <details className={styles.faqItem} key={faq.question}>
                                <summary>
                                    <span>{faq.question}</span>
                                    <span className={styles.faqPlus}>+</span>
                                </summary>

                                <div className={styles.faqAnswer}>
                                    {faq.answer}
                                </div>
                            </details>
                        ))}

                        {filteredFaqs.length === 0 && (
                            <div className={styles.empty}>
                                <span>⌕</span>
                                <h3>No results found</h3>
                                <p>
                                    Try a different keyword or choose another category.
                                </p>
                                <button
                                    onClick={() => {
                                        setSearch('')
                                        setActiveCategory('All')
                                    }}
                                >
                                    Clear filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Contact support */}
                <aside className={styles.contactCard}>
                    <div className={styles.contactIcon}>✳</div>

                    <span className={styles.eyebrow}>NEED A HAND?</span>

                    <h2>Still have questions?</h2>

                    <p>
                        Can't find what you're looking for? Our support team
                        is here to help you get things sorted.
                    </p>

                    <button
                        className={styles.contactButton}
                        onClick={emailSupport}
                    >
                        Contact support <span>↗</span>
                    </button>

                    <a
                        href={`mailto:${supportEmail}`}
                        className={styles.supportEmail}
                    >
                        {supportEmail}
                    </a>

                    <div className={styles.contactDivider} />

                    <div className={styles.contactTip}>
                        <span>💡</span>
                        <div>
                            <strong>Help us help you faster</strong>
                            <p>
                                Include your account email, a description of the
                                problem and a screenshot if possible.
                            </p>
                        </div>
                    </div>
                </aside>
            </section>

            {/* Bottom banner */}
            <section className={styles.bottomBanner}>
                <div>
                    <span className={styles.eyebrow}>STARREVIEWS</span>
                    <h2>Every honest review makes a difference.</h2>
                    <p>
                        Make it easier for customers to share their experience.
                    </p>
                </div>

                <a href="/dashboard">
                    Back to dashboard <span>→</span>
                </a>
            </section>
        </div>
    )
}

export default Help
