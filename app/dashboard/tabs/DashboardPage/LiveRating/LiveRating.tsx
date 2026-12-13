import styles from './LiveRating.module.css'
import Star_Icon from './Star_Icon.png'


// --- Types ---
type BreakdownItem = {
    stars: number
    count: number
}

type LiveRatingData = {
    average: number
    totalReviews: number
    breakdown: BreakdownItem[]
}

type LiveRatingProps = {
    data?: LiveRatingData
    average?: number
    totalReviews?: number
    breakdown?: BreakdownItem[]
    label?: string
    className?: string
}

// --- FAKE DATA (hard-coded for now) ---
// Replace this by passing `data` from your API:
//   <LiveRating data={apiData} />
const DEFAULT_DATA: LiveRatingData = {
    average: 4.6,
    totalReviews: 84,
    breakdown: [
        { stars: 5, count: 42 },
        { stars: 4, count: 18 },
        { stars: 3, count: 20 },
        { stars: 2, count: 3 },
        { stars: 1, count: 1 },
    ],
}

function Stars({ value, size = 22 }: { value: number; size?: number }) {
    return (
        <div
            style={{
                display: 'flex',
                gap: 2,
                margin: '4px 0',
                lineHeight: 0,
            }}
            aria-label={`Rated ${value} out of 5`}
        >
            {[1, 2, 3, 4, 5].map((star) => {
                const fill = Math.max(0, Math.min(1, value - (star - 1))) * 100

                return (
                    <span
                        key={star}
                        style={{
                            position: 'relative',
                            display: 'inline-block',
                            width: size,
                            height: size,
                            flexShrink: 0,
                            lineHeight: 0,
                        }}
                    >

                        <img
                            src={Star_Icon.src}
                            alt=""
                            width={size}
                            height={size}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                opacity: 0.3,
                                filter: 'grayscale(1)',
                                maxWidth: 'none',
                                pointerEvents: 'none',
                            }}
                        />


                        <span
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: `${fill}%`,
                                height: '100%',
                                overflow: 'hidden',
                                lineHeight: 0,
                            }}
                        >
              <img
                  src={Star_Icon.src}
                  alt=""
                  width={size}
                  height={size}
                  style={{
                      display: 'block',
                      width: size,
                      height: size,
                      maxWidth: 'none',
                      objectFit: 'contain',
                      pointerEvents: 'none',
                  }}
              />
            </span>
          </span>
                )
            })}
        </div>
    )
}

const LiveRating = ({
                        data,
                        average,
                        totalReviews,
                        breakdown,
                        label = 'Customer Ratings',
                        className = '',
                    }: LiveRatingProps) => {

    const source: Partial<LiveRatingData> = data ?? {}

    const avg = average ?? source.average ?? DEFAULT_DATA.average
    const total = totalReviews ?? source.totalReviews ?? DEFAULT_DATA.totalReviews
    const rows = breakdown ?? source.breakdown ?? DEFAULT_DATA.breakdown

    const maxCount = Math.max(...rows.map((r) => r.count), 1)

    return (
        <div className={`${styles.card} ${className}`}>

            <div className={styles.left}>
                <div className={styles.score}>{avg.toFixed(1)}</div>
                <Stars value={avg} />
                <div className={styles.sub}>
                    {total} reviews <span className={styles.dot}>•</span> Avg rating
                </div>
                <div className={styles.pill}>
                    <span className={styles.pillIcon}>▂▃▅</span>
                    {label}
                </div>
            </div>

            <div className={styles.divider} />


            <div className={styles.right}>
                {[...rows]
                    .sort((a, b) => b.stars - a.stars)
                    .map((row) => {
                        const pct = (row.count / maxCount) * 100
                        return (
                            <div key={row.stars} className={styles.row}>
                <span className={styles.rowLabel}>
                  {row.stars} <span className={styles.rowStar}>★</span>
                </span>
                                <div className={styles.track}>
                                    <div className={styles.fill} style={{ width: `${pct}%` }} />
                                </div>
                                <span className={styles.count}>{row.count}</span>
                            </div>
                        )
                    })}
            </div>
        </div>
    )
}

export default LiveRating