'use client';

import React, { useMemo, useState } from 'react';
import styles from './PerformanceOverTime.module.css';

export interface PerformancePoint {
    dateLabel: string;
    requestsSent: number;
    reviews: number;
}

type Granularity = 'Daily' | 'Weekly' | 'Monthly';

interface PerformanceOverTimeProps {
    data?: Record<Granularity, PerformancePoint[]>;
    onGranularityChange?: (granularity: Granularity) => void;
}

const DEFAULT_DATA: Record<Granularity, PerformancePoint[]> = {
    Daily: [
        { dateLabel: 'Apr 17', requestsSent: 350, reviews: 120 },
        { dateLabel: '', requestsSent: 430, reviews: 170 },
        { dateLabel: '', requestsSent: 465, reviews: 185 },
        { dateLabel: 'Apr 20', requestsSent: 530, reviews: 235 },
        { dateLabel: '', requestsSent: 600, reviews: 280 },
        { dateLabel: '', requestsSent: 575, reviews: 270 },
        { dateLabel: 'Apr 23', requestsSent: 580, reviews: 295 },
        { dateLabel: '', requestsSent: 600, reviews: 320 },
        { dateLabel: '', requestsSent: 590, reviews: 305 },
        { dateLabel: 'Apr 26', requestsSent: 665, reviews: 305 },
        { dateLabel: '', requestsSent: 720, reviews: 360 },
        { dateLabel: '', requestsSent: 710, reviews: 345 },
        { dateLabel: 'Apr 29', requestsSent: 750, reviews: 340 },
        { dateLabel: '', requestsSent: 820, reviews: 375 },
        { dateLabel: '', requestsSent: 805, reviews: 370 },
        { dateLabel: 'May 2', requestsSent: 885, reviews: 410 },
        { dateLabel: '', requestsSent: 950, reviews: 470 },
        { dateLabel: '', requestsSent: 890, reviews: 440 },
        { dateLabel: 'May 5', requestsSent: 875, reviews: 435 },
        { dateLabel: 'May 8', requestsSent: 910, reviews: 455 },
        { dateLabel: 'May 11', requestsSent: 960, reviews: 480 },
        { dateLabel: 'May 14', requestsSent: 920, reviews: 460 },
    ],
    Weekly: [
        { dateLabel: 'Apr 17', requestsSent: 420, reviews: 150 },
        { dateLabel: 'Apr 24', requestsSent: 590, reviews: 285 },
        { dateLabel: 'May 1', requestsSent: 760, reviews: 350 },
        { dateLabel: 'May 8', requestsSent: 890, reviews: 445 },
        { dateLabel: 'May 14', requestsSent: 940, reviews: 470 },
    ],
    Monthly: [
        { dateLabel: 'Jan', requestsSent: 510, reviews: 210 },
        { dateLabel: 'Feb', requestsSent: 640, reviews: 290 },
        { dateLabel: 'Mar', requestsSent: 780, reviews: 370 },
        { dateLabel: 'Apr', requestsSent: 890, reviews: 430 },
        { dateLabel: 'May', requestsSent: 950, reviews: 475 },
    ],
};

function buildSmoothLinePath(coords: { x: number; y: number }[]) {
    if (coords.length === 0) return '';
    if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;

    let path = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
        const p0 = coords[i === 0 ? i : i - 1];
        const p1 = coords[i];
        const p2 = coords[i + 1];
        const p3 = coords[i + 2 < coords.length ? i + 2 : i + 1];

        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;

        path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
    }
    return path;
}

const PerformanceOverTime = ({
                                 data = DEFAULT_DATA,
                                 onGranularityChange,
                             }: PerformanceOverTimeProps) => {
    const [granularity, setGranularity] = useState<Granularity>('Daily');
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const handleGranularityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const next = e.target.value as Granularity;
        setGranularity(next);
        setHoveredIndex(null);
        onGranularityChange?.(next);
    };

    const points = data[granularity] ?? [];

    const svgWidth = 760;
    const svgHeight = 230;
    const padLeft = 44;
    const padRight = 14;
    const padTop = 14;
    const padBottom = 28;

    const plotW = svgWidth - padLeft - padRight;
    const plotH = svgHeight - padTop - padBottom;
    const maxY = 1000;
    const yTicks = [0, 250, 500, 750, 1000];

    const chartGeometry = useMemo(() => {
        const count = points.length;
        const stepX = count > 1 ? plotW / (count - 1) : 0;

        const sentCoords = points.map((pt, idx) => ({
            x: Number((padLeft + idx * stepX).toFixed(2)),
            y: Number((padTop + plotH - (Math.min(pt.requestsSent, maxY) / maxY) * plotH).toFixed(2)),
        }));

        const reviewCoords = points.map((pt, idx) => ({
            x: Number((padLeft + idx * stepX).toFixed(2)),
            y: Number((padTop + plotH - (Math.min(pt.reviews, maxY) / maxY) * plotH).toFixed(2)),
        }));

        const sentLine = buildSmoothLinePath(sentCoords);
        const reviewLine = buildSmoothLinePath(reviewCoords);

        const baselineY = padTop + plotH;
        const sentArea =
            sentCoords.length > 0
                ? `${sentLine} L ${sentCoords[sentCoords.length - 1].x} ${baselineY} L ${sentCoords[0].x} ${baselineY} Z`
                : '';
        const reviewArea =
            reviewCoords.length > 0
                ? `${reviewLine} L ${reviewCoords[reviewCoords.length - 1].x} ${baselineY} L ${reviewCoords[0].x} ${baselineY} Z`
                : '';

        return { sentCoords, reviewCoords, sentLine, reviewLine, sentArea, reviewArea };
    }, [points, plotW, plotH, padLeft, padTop]);

    const hoveredPoint = hoveredIndex !== null ? points[hoveredIndex] : null;
    const hoveredCoord = hoveredIndex !== null ? chartGeometry.sentCoords[hoveredIndex] : null;

    return (
        <section className={styles.card} aria-labelledby="performance-over-time-title">
            <div className={styles.header}>
                <div className={styles.titleGroup}>
                    <svg
                        className={styles.trendIcon}
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                        <polyline points="16 7 22 7 22 13" />
                    </svg>
                    <h2 id="performance-over-time-title" className={styles.title}>
                        Performance Over Time
                    </h2>
                </div>

                <div className={styles.controls}>
                    <div className={styles.legend}>
            <span className={styles.legendItem}>
              <span className={`${styles.legendDot} ${styles.blueDot}`} />
              <span>Requests Sent</span>
            </span>
                        <span className={styles.legendItem}>
              <span className={`${styles.legendDot} ${styles.purpleDot}`} />
              <span>Reviews</span>
            </span>
                    </div>

                    <div className={styles.selectWrapper}>
                        <select
                            aria-label="Select chart interval"
                            className={styles.select}
                            value={granularity}
                            onChange={handleGranularityChange}
                        >
                            <option value="Daily">Daily</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Monthly">Monthly</option>
                        </select>
                        <svg
                            className={styles.chevron}
                            viewBox="0 0 24 24"
                            width="14"
                            height="14"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className={styles.chartWrapper}>
                <svg
                    viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                    className={styles.chartSvg}
                    role="img"
                    aria-label="Performance over time line chart"
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    <defs>
                        <linearGradient id="requestsSentAreaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.14" />
                            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                        </linearGradient>
                        <linearGradient id="reviewsAreaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.14" />
                            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.01" />
                        </linearGradient>
                    </defs>

                    {/* Horizontal gridlines & Y-axis labels */}
                    {yTicks.map((tick) => {
                        const y = Number((padTop + plotH - (tick / maxY) * plotH).toFixed(2));
                        return (
                            <g key={tick}>
                                <line
                                    x1={padLeft}
                                    y1={y}
                                    x2={svgWidth - padRight}
                                    y2={y}
                                    className={styles.gridLine}
                                />
                                <text
                                    x={padLeft - 10}
                                    y={y + 4}
                                    textAnchor="end"
                                    className={styles.axisText}
                                >
                                    {tick === 1000 ? '1,000' : tick}
                                </text>
                            </g>
                        );
                    })}

                    {/* Vertical gridlines & X-axis labels */}
                    {points.map((pt, idx) => {
                        const coord = chartGeometry.sentCoords[idx];
                        if (!coord) return null;
                        const showVerticalLine = Boolean(pt.dateLabel);
                        return (
                            <g key={idx}>
                                {showVerticalLine && (
                                    <line
                                        x1={coord.x}
                                        y1={padTop}
                                        x2={coord.x}
                                        y2={padTop + plotH}
                                        className={styles.verticalGridLine}
                                    />
                                )}
                                {pt.dateLabel && (
                                    <text
                                        x={coord.x}
                                        y={svgHeight - 6}
                                        textAnchor="middle"
                                        className={styles.axisText}
                                    >
                                        {pt.dateLabel}
                                    </text>
                                )}
                            </g>
                        );
                    })}

                    {/* Area fills */}
                    <path d={chartGeometry.sentArea} fill="url(#requestsSentAreaGrad)" />
                    <path d={chartGeometry.reviewArea} fill="url(#reviewsAreaGrad)" />

                    {/* Smooth lines */}
                    <path
                        d={chartGeometry.sentLine}
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d={chartGeometry.reviewLine}
                        fill="none"
                        stroke="#8B5CF6"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {/* Data point markers */}
                    {chartGeometry.sentCoords.map((pt, idx) => (
                        <circle
                            key={`sent-${idx}`}
                            cx={pt.x}
                            cy={pt.y}
                            r={hoveredIndex === idx ? 4.5 : 3}
                            fill="#2563EB"
                            className={styles.dot}
                        />
                    ))}
                    {chartGeometry.reviewCoords.map((pt, idx) => (
                        <circle
                            key={`rev-${idx}`}
                            cx={pt.x}
                            cy={pt.y}
                            r={hoveredIndex === idx ? 4.5 : 3}
                            fill="#8B5CF6"
                            className={styles.dot}
                        />
                    ))}

                    {/* Invisible hover columns for smooth scrubbing */}
                    {chartGeometry.sentCoords.map((pt, idx) => {
                        const colWidth = points.length > 1 ? plotW / (points.length - 1) : plotW;
                        return (
                            <rect
                                key={`hover-${idx}`}
                                x={pt.x - colWidth / 2}
                                y={padTop}
                                width={Math.max(colWidth, 12)}
                                height={plotH}
                                fill="transparent"
                                onMouseEnter={() => setHoveredIndex(idx)}
                            />
                        );
                    })}
                </svg>

                {hoveredPoint && hoveredCoord && (
                    <div
                        className={styles.tooltip}
                        style={{
                            left: `${(hoveredCoord.x / svgWidth) * 100}%`,
                            top: '12px',
                        }}
                    >
                        <div className={styles.tooltipTitle}>
                            {hoveredPoint.dateLabel || `Point ${hoveredIndex! + 1}`}
                        </div>
                        <div className={styles.tooltipRow}>
                            <span className={`${styles.legendDot} ${styles.blueDot}`} />
                            <span>Requests Sent: <strong>{hoveredPoint.requestsSent.toLocaleString()}</strong></span>
                        </div>
                        <div className={styles.tooltipRow}>
                            <span className={`${styles.legendDot} ${styles.purpleDot}`} />
                            <span>Reviews: <strong>{hoveredPoint.reviews.toLocaleString()}</strong></span>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default PerformanceOverTime;