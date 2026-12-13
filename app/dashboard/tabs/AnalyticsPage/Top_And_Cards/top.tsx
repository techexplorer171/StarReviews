'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import type { StaticImageData } from 'next/image';
import Eye_icon from '../icons/eye.png';
import Mouse_pointer_icon from '../icons/mouse-pointer.png';
import Send_icon from '../icons/send.png';
import Star_icon from '../icons/star.png';
import styles from './top.module.css';

interface StatCardItem {
    id: string;
    value: string;
    label: string;
    delta: string;
    icon: StaticImageData | string;
    iconAlt: string;
    accentColor: string;
    badgeBg: string;
    sparklinePoints: number[];
}

const DATE_RANGES = [
    'Last 7 days',
    'Last 30 days',
    'Last 90 days',
    'This year',
] as const;

const STATS: StatCardItem[] = [
    {
        id: 'sent',
        value: '1,248',
        label: 'Review Requests Sent',
        delta: '↑ +12%',
        icon: Send_icon,
        iconAlt: 'Review Requests Sent icon',
        accentColor: '#2563EB',
        badgeBg: '#EBF3FE',
        sparklinePoints: [18, 22, 20, 34, 30, 42, 39, 54, 50, 66],
    },
    {
        id: 'opened',
        value: '892',
        label: 'Emails/SMS Opened',
        delta: '↑ +18%',
        icon: Eye_icon,
        iconAlt: 'Emails/SMS Opened icon',
        accentColor: '#8B5CF6',
        badgeBg: '#F1ECFE',
        sparklinePoints: [14, 19, 26, 23, 38, 35, 48, 44, 58, 64],
    },
    {
        id: 'clicked',
        value: '623',
        label: 'Clicked the Link',
        delta: '↑ +20%',
        icon: Mouse_pointer_icon,
        iconAlt: 'Clicked the Link icon',
        accentColor: '#10B981',
        badgeBg: '#E6F7F0',
        sparklinePoints: [16, 25, 22, 36, 44, 41, 52, 49, 60, 68],
    },
    {
        id: 'reviewed',
        value: '317',
        label: 'Left a Google Review',
        delta: '↑ +24%',
        icon: Star_icon,
        iconAlt: 'Left a Google Review icon',
        accentColor: '#F59E0B',
        badgeBg: '#FEF5E6',
        sparklinePoints: [12, 18, 24, 21, 32, 40, 37, 50, 56, 65],
    },
];

function buildSparklinePaths(points: number[], width = 88, height = 34) {
    if (points.length === 0) return { linePath: '', areaPath: '' };

    const maxVal = Math.max(...points);
    const minVal = Math.min(...points);
    const span = maxVal - minVal || 1;
    const padY = 4;
    const usableH = height - padY * 2;
    const stepX = points.length > 1 ? width / (points.length - 1) : 0;

    const coords = points.map((val, idx) => {
        const x = Number((idx * stepX).toFixed(2));
        const normalized = (val - minVal) / span;
        const y = Number((height - padY - normalized * usableH).toFixed(2));
        return { x, y };
    });

    const linePath = coords
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
        .join(' ');

    const last = coords[coords.length - 1];
    const first = coords[0];
    const areaPath = `${linePath} L ${last.x} ${height} L ${first.x} ${height} Z`;

    return { linePath, areaPath };
}

interface TopAndCardsProps {
    onExportCsv?: (selectedRange: string) => void;
    onRangeChange?: (selectedRange: string) => void;
}

const Top_And_Cards = ({ onExportCsv, onRangeChange }: TopAndCardsProps) => {
    const [selectedRange, setSelectedRange] = useState<string>('Last 30 days');

    const handleRangeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const nextRange = e.target.value;
        setSelectedRange(nextRange);
        onRangeChange?.(nextRange);
    };

    const handleExport = () => {
        if (onExportCsv) {
            onExportCsv(selectedRange);
            return;
        }

        const headers = ['Metric', 'Value', 'Delta', 'Range'];
        const rows = STATS.map((s) => [
            `"${s.label}"`,
            `"${s.value}"`,
            `"${s.delta}"`,
            `"${selectedRange}"`,
        ]);
        const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `analytics-${selectedRange.toLowerCase().replace(/\s+/g, '-')}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div className={styles.container}>
            <div className={styles.topBar}>
                <div className={styles.headerText}>
                    <h1 className={styles.title}>Analytics</h1>
                    <p className={styles.subtitle}>
                        Track your review requests, see your performance, and grow your reputation.
                    </p>
                </div>

                <div className={styles.actions}>
                    <div className={styles.selectWrapper}>
                        <svg
                            className={styles.calendarIcon}
                            viewBox="0 0 24 24"
                            width="15"
                            height="15"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>

                        <select
                            aria-label="Select date range"
                            className={styles.rangeSelect}
                            value={selectedRange}
                            onChange={handleRangeChange}
                        >
                            {DATE_RANGES.map((range) => (
                                <option key={range} value={range}>
                                    {range}
                                </option>
                            ))}
                        </select>

                        <svg
                            className={styles.chevronIcon}
                            viewBox="0 0 24 24"
                            width="15"
                            height="15"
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

                    <button
                        type="button"
                        onClick={handleExport}
                        className={styles.exportBtn}
                    >
                        <svg
                            className={styles.exportIcon}
                            viewBox="0 0 24 24"
                            width="15"
                            height="15"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                        <span>Export CSV</span>
                    </button>
                </div>
            </div>

            <div className={styles.cardsGrid}>
                {STATS.map((item) => {
                    const { linePath, areaPath } = buildSparklinePaths(item.sparklinePoints);
                    const gradientId = `spark-grad-${item.id}`;

                    return (
                        <div
                            key={item.id}
                            className={styles.card}
                            style={
                                {
                                    '--accent': item.accentColor,
                                    '--badge-bg': item.badgeBg,
                                } as React.CSSProperties
                            }
                        >
                            <div className={styles.iconBadge}>
                                <Image
                                    src={item.icon}
                                    alt={item.iconAlt}
                                    width={24}
                                    height={24}
                                    className={styles.iconImg}
                                />
                            </div>

                            <div className={styles.content}>
                                <div className={styles.value}>{item.value}</div>
                                <div className={styles.label}>{item.label}</div>

                                <div className={styles.footerRow}>
                                    <span className={styles.delta}>{item.delta}</span>

                                    <svg
                                        className={styles.sparkline}
                                        viewBox="0 0 88 34"
                                        width="88"
                                        height="34"
                                        aria-hidden="true"
                                    >
                                        <defs>
                                            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor={item.accentColor} stopOpacity="0.24" />
                                                <stop offset="100%" stopColor={item.accentColor} stopOpacity="0.0" />
                                            </linearGradient>
                                        </defs>
                                        <path d={areaPath} fill={`url(#${gradientId})`} />
                                        <path
                                            d={linePath}
                                            fill="none"
                                            stroke={item.accentColor}
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Top_And_Cards;