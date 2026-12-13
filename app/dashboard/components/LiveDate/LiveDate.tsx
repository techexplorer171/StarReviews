"use client";

import { useState, useEffect } from "react";
import styles from "./LiveDate.module.css";

export default function LiveDate() {
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        setNow(new Date());
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    if (!now) {
        return <div className={styles.loading}>Loading time...</div>;
    }

    const hours = now.getHours();
    const minutes = now.getMinutes();

    const h12 = hours % 12 || 12;
    const ampm = hours >= 12 ? "PM" : "AM";

    const month = now.toLocaleString("en-US", { month: "short" });
    const day = now.getDate();
    const year = now.getFullYear();

    const timeString = `${h12}:${String(minutes).padStart(2, "0")} ${ampm}`;
    const dateString = `${month} ${day}, ${year}`;

    return (
        <div suppressHydrationWarning className={styles.badgeContainer}>
            <span className={styles.todayText}>Today</span>
            <span className={styles.dot}>•</span>
            <span>{dateString}</span>
            <span className={styles.dot}>•</span>
            <span className={styles.timeText}>{timeString}</span>
        </div>
    );
}