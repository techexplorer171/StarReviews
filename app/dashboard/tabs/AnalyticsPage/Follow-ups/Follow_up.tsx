import { useState } from 'react';
import styles from './Follow_up.module.css';

type Review = {
    id: string;
    name: string;
    initials: string;
    color: string;
    stars: number;
    date: string;
    dayLabel: string;
    text: string;
    tags: string[];
    status: 'waiting' | 'replied';
};

const REVIEWS: Review[] = [
    {
        id: '01',
        name: 'Ava Chen',
        initials: 'AC',
        color: '#2e1a8a',
        stars: 3,
        date: 'Today · 10:42am',
        dayLabel: 'Today',
        text: 'Package arrived damaged and box was torn on corner. Customer support was responsive but resolution took too long. Would like refund options discussed.',
        tags: ['Shipping', 'Product Quality'],
        status: 'waiting',
    },
    {
        id: '02',
        name: 'Marcus Lee',
        initials: 'ML',
        color: '#2ec4a6',
        stars: 4,
        date: 'Today · 09:15am',
        dayLabel: 'Yesterday',
        text: 'Love the product overall but delivery was delayed by 3 days. No tracking update until it arrived. Packaging was fine though.',
        tags: ['Delivery', 'Tracking'],
        status: 'waiting',
    },
    {
        id: '03',
        name: 'Priya Patel',
        initials: 'PP',
        color: '#7b61e8',
        stars: 4,
        date: 'Yesterday · 4:22pm',
        dayLabel: 'Yesterday',
        text: 'The item quality is excellent, exactly as described. Only issue was customer service was slow to respond to my sizing question.',
        tags: ['Product Quality', 'Customer Service'],
        status: 'waiting',
    },
    {
        id: '04',
        name: 'Jordan Wu',
        initials: 'JW',
        color: '#2ec4a6',
        stars: 5,
        date: 'Yesterday · 2:01pm',
        dayLabel: 'Yesterday',
        text: 'Follow-up: Issue was resolved quickly after my call. Appreciate the quick refund and clear communication. All good now.',
        tags: ['Refund', 'Support'],
        status: 'replied',
    },
];

const Follow_up = () => {
    const [filter, setFilter] = useState<'All' | 'Waiting' | 'Replied' | 'Flagged'>('All');
    const [resolved, setResolved] = useState<string[]>(['04']);
    const [replyingTo, setReplyingTo] = useState<string | null>(null);
    const [replyText, setReplyText] = useState('');

    const filtered = REVIEWS.filter((r) => {
        if (filter === 'All') return true;
        if (filter === 'Waiting') return r.status === 'waiting' && !resolved.includes(r.id);
        if (filter === 'Replied') return r.status === 'replied' || resolved.includes(r.id);
        return false; // Flagged - placeholder, no flagged reviews yet
    });

    const waitingCount = REVIEWS.filter((r) => r.status === 'waiting' && !resolved.includes(r.id)).length;
    const repliedCount = REVIEWS.filter((r) => r.status === 'replied' || resolved.includes(r.id)).length;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Latest Reviews</h1>
                <div className={styles.filters}>
                    {(['All', 'Waiting', 'Replied', 'Flagged'] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`${styles.filterBtn} ${styles[f.toLowerCase()]} ${filter === f ? styles.active : ''}`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.summary}>
                <span className={styles.waitingText}>{waitingCount} waiting</span>
                <span className={styles.dot} />
                <div className={styles.progress}>
                    <span className={styles.barWaiting} />
                    <span className={styles.barReplied} />
                    <span className={styles.barLight} />
                    <span className={styles.barLight} />
                </div>
                <span className={styles.dotGreen} />
                <span className={styles.repliedText}>{repliedCount} replied</span>
            </div>

            <div className={styles.list}>
                {filtered.map((review) => {
                    const isResolved = resolved.includes(review.id);
                    return (
                        <div key={review.id} className={styles.row}>
                            <div className={styles.timeline}>
                                <span className={styles.ghostNumber}>{review.id}</span>
                                <span className={styles.dayLabel}>• {review.dayLabel}</span>
                            </div>

                            <span className={`${styles.timelineDot} ${isResolved ? styles.dotResolved : ''}`} />

                            <div className={styles.avatar} style={{ background: review.color }}>
                                {review.initials}
                            </div>

                            <div className={styles.main}>
                                <div className={styles.name}>{review.name}</div>
                                <div className={styles.stars}>
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <span key={i} className={i < review.stars ? styles.starFilled : styles.starEmpty}>★</span>
                                    ))}
                                </div>
                                <div className={styles.date}>{review.date}</div>
                            </div>

                            <div className={styles.content}>
                                <p>{review.text}</p>
                                <div className={styles.tags}>
                                    {review.tags.map((tag) => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>

                                {replyingTo === review.id && !isResolved && (
                                    <div className={styles.replyBox}>
                    <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder={`Reply to ${review.name}...`}
                    />
                                        <div className={styles.replyActions}>
                                            <button className={styles.sendBtn} onClick={() => { setReplyingTo(null); setReplyText(''); }}>
                                                Send Reply
                                            </button>
                                            <button className={styles.cancelBtn} onClick={() => setReplyingTo(null)}>Cancel</button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className={styles.actions}>
                                {!isResolved ? (
                                    <>
                                        <button className={styles.replyBtn} onClick={() => setReplyingTo(review.id)}>
                                            <span>↩</span> Reply
                                        </button>
                                        <button className={styles.resolveBtn} onClick={() => setResolved([...resolved, review.id])}>
                                            <span>✓</span> Resolve
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button className={styles.replyBtnDisabled} disabled>↩</button>
                                        <button className={styles.resolvedBtn}>✓ Resolved</button>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}

                {filtered.length === 0 && (
                    <div className={styles.empty}>No reviews in this filter yet.</div>
                )}
            </div>
        </div>
    );
};

export default Follow_up;