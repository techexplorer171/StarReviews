'use client';

import { Fragment } from 'react';
import styles from './ConversionFunnel.module.css';

export interface FunnelStep {
    id: string;
    count: number;
    label: string;
    color: string;
}

interface ConversionFunnelProps {
    steps?: FunnelStep[];
    onViewDetails?: () => void;
}

const DEFAULT_STEPS: FunnelStep[] = [
    { id: 'sent', count: 1248, label: 'Sent', color: '#2563EB' },
    { id: 'opened', count: 892, label: 'Opened', color: '#60A5FA' },
    { id: 'clicked', count: 623, label: 'Clicked', color: '#34D399' },
    { id: 'reviewed', count: 317, label: 'Reviewed', color: '#FBBF24' },
];

// All widths are percentages of the funnel column, so they can never overflow it.
const MIN_WIDTH = 20; // keeps tiny or zero values visible
const MAX_WIDTH = 88; // leaves room for the leader line
const LAST_TAPER = 0.8; // bottom edge of the final tier, relative to its top

const ConversionFunnel = ({
                              steps = DEFAULT_STEPS,
                              onViewDetails,
                          }: ConversionFunnelProps) => {
    const maxCount = Math.max(1, ...steps.map((step) => step.count));
    const firstCount = steps[0]?.count ?? 0;

    const widths = steps.map(
        (step) =>
            MIN_WIDTH +
            (MAX_WIDTH - MIN_WIDTH) * (Math.max(0, step.count) / maxCount),
    );

    return (
        <section className={styles.card} aria-labelledby="conversion-funnel-title">
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <svg
                        className={styles.funnelIcon}
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                    </svg>
                    <h2 id="conversion-funnel-title" className={styles.title}>
                        Conversion Funnel
                    </h2>
                </div>

                <button
                    type="button"
                    onClick={onViewDetails}
                    className={styles.viewDetailsBtn}
                >
                    <span>View Details</span>
                    <span aria-hidden="true">→</span>
                </button>
            </div>

            {/* One grid for everything, so shapes and text always share rows and columns */}
            <div className={styles.funnel}>
                {steps.map((step, index) => {
                    const top = widths[index];
                    const bottom = widths[index + 1] ?? top * LAST_TAPER;
                    // Right edge of the trapezoid at mid-height
                    const midRight = 50 + (top + bottom) / 4;
                    const percentage = firstCount > 0
                        ? Math.round((step.count / firstCount) * 100)
                        : 0;

                    return (
                        <Fragment key={step.id}>
                            <div className={styles.shapeCell} aria-hidden="true">
                                <svg
                                    viewBox="0 0 100 100"
                                    preserveAspectRatio="none"
                                    className={styles.shape}
                                >
                                    <polygon
                                        points={`${50 - top / 2},0 ${50 + top / 2},0 ${50 + bottom / 2},100 ${50 - bottom / 2},100`}
                                        fill={step.color}
                                        stroke={step.color}
                                        strokeWidth="4"
                                        strokeLinejoin="round"
                                        vectorEffect="non-scaling-stroke"
                                    />
                                </svg>
                                {/* Leader line starts at the shape's edge and ends at the text */}
                                <span
                                    className={styles.leaderLine}
                                    style={{ left: `calc(${midRight}% + 4px)` }}
                                >
                                    <span className={styles.line} />
                                    <span className={styles.arrow}>›</span>
                                </span>
                            </div>

                            <div className={styles.metricInfo}>
                                <span className={styles.count}>
                                    {step.count.toLocaleString('en-US')}
                                </span>
                                <span className={styles.label}>{step.label}</span>
                            </div>

                            <span className={styles.percentage}>
                                {percentage}%
                            </span>
                        </Fragment>
                    );
                })}
            </div>
        </section>
    );
};

export default ConversionFunnel;