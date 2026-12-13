'use client';

import React, { useMemo, useState } from 'react';
import styles from './EngagementHeatmap.module.css';

export type HeatmapTimeframe = '7d' | '30d' | '90d' | '1y';
export type ChannelKey = 'email' | 'sms' | 'whatsapp';
export type MetricKey = 'sent' | 'opened' | 'clicked' | 'reviewed';

export interface ChannelRowData {
    id: ChannelKey;
    label: string;
    values: Record<MetricKey, number>;
}

interface EngagementHeatmapProps {
    dataByRange?: Record<HeatmapTimeframe, ChannelRowData[]>;
    defaultRange?: HeatmapTimeframe;
    onRangeChange?: (range: HeatmapTimeframe) => void;
}

const TIMEFRAMES: HeatmapTimeframe[] = ['7d', '30d', '90d', '1y'];

const COLUMNS: { key: MetricKey; label: string; accent: string }[] = [
    { key: 'sent', label: 'Requests Sent', accent: '#2563EB' },
    { key: 'opened', label: 'Opened', accent: '#7C3AED' },
    { key: 'clicked', label: 'Clicked', accent: '#10B981' },
    { key: 'reviewed', label: 'Left a Review', accent: '#F59E0B' },
];

const DEFAULT_DATA: Record<HeatmapTimeframe, ChannelRowData[]> = {
    '7d': [
        { id: 'email', label: 'Email', values: { sent: 310, opened: 224, clicked: 158, reviewed: 82 } },
        { id: 'sms', label: 'SMS', values: { sent: 165, opened: 128, clicked: 92, reviewed: 49 } },
        { id: 'whatsapp', label: 'WhatsApp', values: { sent: 120, opened: 91, clicked: 66, reviewed: 37 } },
    ],
    '30d': [
        { id: 'email', label: 'Email', values: { sent: 1240, opened: 892, clicked: 623, reviewed: 317 } },
        { id: 'sms', label: 'SMS', values: { sent: 620, opened: 478, clicked: 342, reviewed: 189 } },
        { id: 'whatsapp', label: 'WhatsApp', values: { sent: 480, opened: 360, clicked: 261, reviewed: 142 } },
    ],
    '90d': [
        { id: 'email', label: 'Email', values: { sent: 3580, opened: 2540, clicked: 1790, reviewed: 915 } },
        { id: 'sms', label: 'SMS', values: { sent: 1840, opened: 1410, clicked: 1025, reviewed: 560 } },
        { id: 'whatsapp', label: 'WhatsApp', values: { sent: 1420, opened: 1065, clicked: 775, reviewed: 418 } },
    ],
    '1y': [
        { id: 'email', label: 'Email', values: { sent: 14200, opened: 10150, clicked: 7180, reviewed: 3690 } },
        { id: 'sms', label: 'SMS', values: { sent: 7350, opened: 5620, clicked: 4080, reviewed: 2240 } },
        { id: 'whatsapp', label: 'WhatsApp', values: { sent: 5690, opened: 4280, clicked: 3110, reviewed: 1685 } },
    ],
};

function renderChannelIcon(id: ChannelKey) {
    switch (id) {
        case 'email':
            return (
                <span className={`${styles.channelBadge} ${styles.emailBadge}`} aria-hidden="true">
          <svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor">
            <path d="M2.5 4.5A1.5 1.5 0 0 1 4 3h12a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 16 17H4a1.5 1.5 0 0 1-1.5-1.5v-11zm1.8.5 5.7 4.28L15.7 5H4.3zm11.7 1.74-5.25 3.94a.75.75 0 0 1-.9 0L4.5 6.74V15h11.5V6.74z" />
          </svg>
        </span>
            );
        case 'sms':
            return (
                <span className={`${styles.channelBadge} ${styles.smsBadge}`} aria-hidden="true">
          <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 4.5h12a1.5 1.5 0 0 1 1.5 1.5v7.5A1.5 1.5 0 0 1 16 15H7.5L4 17.5V6A1.5 1.5 0 0 1 4 4.5z"
            />
          </svg>
        </span>
            );
        case 'whatsapp':
            return (
                <span className={`${styles.channelBadge} ${styles.whatsappBadge}`} aria-hidden="true">
          <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 2.5a7.2 7.2 0 0 0-6.25 10.8L2.8 17.2l4-.95A7.2 7.2 0 1 0 10 2.5z"
            />
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7.6 7.3c.2-.45.4-.46.6-.47h.5c.16 0 .4.06.6.52.2.46.7 1.7.76 1.82.06.12.1.27.02.43-.08.16-.12.26-.24.4-.12.14-.25.31-.36.42-.12.12-.24.25-.1.49.14.24.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.18.46.28.06.1.06.58-.14 1.14-.2.56-1.16 1.07-1.62 1.14-.42.06-.95.09-1.53-.1-.35-.11-.8-.26-1.38-.51-2.43-1.05-4.02-3.51-4.14-3.67-.12-.16-.99-1.32-.99-2.52 0-1.2.63-1.79.85-2.03z"
            />
          </svg>
        </span>
            );
    }
}

function renderColumnIcon(key: MetricKey, color: string) {
    switch (key) {
        case 'sent':
            return (
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke={color} strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 2.5L9.5 10.5M17.5 2.5l-5.5 15-2.5-7-7-2.5 15-5.5z" />
                </svg>
            );
        case 'opened':
            return (
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke={color} strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M1.75 10s3-5.5 8.25-5.5S18.25 10 18.25 10s-3 5.5-8.25 5.5S1.75 10 1.75 10z" />
                    <circle cx="10" cy="10" r="2.25" />
                </svg>
            );
        case 'clicked':
            return (
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke={color} strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 3.5l11 5.5-5 1.5-1.5 5-4.5-12z" />
                    <path strokeLinecap="round" d="M13.5 3.5v2M15.5 5.5h2M14.8 4.2l1.2-1.2" />
                </svg>
            );
        case 'reviewed':
            return (
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke={color} strokeWidth="1.8" aria-hidden="true">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 2.8l2.2 4.46 4.92.72-3.56 3.47.84 4.9L10 14l-4.4 2.35.84-4.9L2.88 7.98l4.92-.72L10 2.8z"
                    />
                </svg>
            );
    }
}

function getHeatCellStyle(value: number, maxValue: number): React.CSSProperties {
    const ratio = maxValue > 0 ? Math.max(0, Math.min(1, value / maxValue)) : 0;

    // Maps intensity from soft blue tint to deeper saturated blue
    const alpha = 0.08 + Math.pow(ratio, 0.85) * 0.68;
    const textColor = ratio > 0.68 ? '#ffffff' : '#0f172a';

    return {
        backgroundColor: `rgba(37, 99, 235, ${alpha.toFixed(3)})`,
        color: textColor,
    };
}

const EngagementHeatmap = ({
                               dataByRange = DEFAULT_DATA,
                               defaultRange = '30d',
                               onRangeChange,
                           }: EngagementHeatmapProps) => {
    const [selectedRange, setSelectedRange] = useState<HeatmapTimeframe>(defaultRange);

    const handleSelectRange = (range: HeatmapTimeframe) => {
        setSelectedRange(range);
        onRangeChange?.(range);
    };

    const rows = dataByRange[selectedRange] ?? DEFAULT_DATA['30d'];

    const { totals, maxCellValue } = useMemo(() => {
        const computedTotals: Record<MetricKey, number> = {
            sent: 0,
            opened: 0,
            clicked: 0,
            reviewed: 0,
        };

        let highest = 0;

        for (const row of rows) {
            for (const col of COLUMNS) {
                const val = row.values[col.key] ?? 0;
                computedTotals[col.key] += val;
                if (val > highest) highest = val;
            }
        }

        return { totals: computedTotals, maxCellValue: highest };
    }, [rows]);

    return (
        <section className={styles.card} aria-labelledby="engagement-heatmap-title">
            <div className={styles.header}>
                <div className={styles.titleBlock}>
                    <div className={styles.headerIconBadge} aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                            <path d="M12.5 2.5c.3 2.9-1.4 4.7-2.8 6.2-1.1 1.2-1.7 2.2-1.7 3.5a4 4 0 0 0 8 0c0-1.6-.8-3-2.1-4.3-.4-.4-.8-.8-1.1-1.3-.3-.6-.4-1.4-.3-2.5 2.9 1.6 5.5 4.8 5.5 8.6a7.5 7.5 0 1 1-15 0c0-3.8 2.4-6.9 5.3-9.3 1.3-1.1 2.9-2.2 4.3-2.9z" />
                        </svg>
                    </div>

                    <div>
                        <h2 id="engagement-heatmap-title" className={styles.title}>
                            Engagement Heatmap
                        </h2>
                        <p className={styles.subtitle}>
                            See how customers interact with your review requests across channels.
                        </p>
                    </div>
                </div>

                <div className={styles.rangeGroup} role="group" aria-label="Select timeframe">
                    {TIMEFRAMES.map((tf) => {
                        const active = selectedRange === tf;
                        return (
                            <button
                                key={tf}
                                type="button"
                                onClick={() => handleSelectRange(tf)}
                                className={`${styles.rangeBtn} ${active ? styles.rangeBtnActive : ''}`}
                                aria-pressed={active}
                            >
                                {tf}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className={styles.tableScroll}>
                <table className={styles.table}>
                    <thead>
                    <tr>
                        <th className={`${styles.th} ${styles.channelCol}`}>Channel</th>
                        {COLUMNS.map((col) => (
                            <th key={col.key} className={styles.th}>
                  <span className={styles.colHeaderInner}>
                    {renderColumnIcon(col.key, col.accent)}
                      <span>{col.label}</span>
                  </span>
                            </th>
                        ))}
                    </tr>
                    </thead>

                    <tbody>
                    {rows.map((row) => (
                        <tr key={row.id} className={styles.dataRow}>
                            <td className={`${styles.td} ${styles.channelCell}`}>
                  <span className={styles.channelInner}>
                    {renderChannelIcon(row.id)}
                      <span className={styles.channelName}>{row.label}</span>
                  </span>
                            </td>

                            {COLUMNS.map((col) => {
                                const val = row.values[col.key] ?? 0;
                                return (
                                    <td
                                        key={col.key}
                                        className={`${styles.td} ${styles.heatCell}`}
                                        style={getHeatCellStyle(val, maxCellValue)}
                                    >
                                        {val.toLocaleString()}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}

                    <tr className={styles.totalRow}>
                        <td className={`${styles.td} ${styles.totalLabelCell}`}>Total</td>
                        {COLUMNS.map((col) => (
                            <td key={col.key} className={`${styles.td} ${styles.totalValueCell}`}>
                                {totals[col.key].toLocaleString()}
                            </td>
                        ))}
                    </tr>
                    </tbody>
                </table>
            </div>

            <div className={styles.footerLegend}>
                <span className={styles.legendText}>Lower Engagement</span>
                <div className={styles.gradientBar} aria-hidden="true" />
                <span className={styles.legendText}>Higher Engagement</span>
            </div>
        </section>
    );
};

export default EngagementHeatmap;