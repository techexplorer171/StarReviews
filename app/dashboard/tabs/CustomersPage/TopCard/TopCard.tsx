import styles from './TopCard.module.css'
import Image from 'next/image'
import Group_Icon from './icons/Pastel Blue Group Users Icon.png'
import Add_Icon from './icons/Green Add User App Icon.png'
import Review_Icon from './icons/Peach Gradient Review Chat Icon.png'
import Grey_Icon from './icons/Muted Chat Notification Icon.png'
import Image2 from './bin/img_1.png'

const TopCard = () => {
    return (
        <div className={styles.app}>
            <div className={styles.Top}>
                <div className={styles.Top_Title}>
                    <h1>Customers</h1>
                    <h2>Manage and view your customers, reviews, and contact status</h2>
                </div>

                <div className={styles.TopActions}>
                    <button className={styles.BtnSecondary}>＋ Add Customer</button>
                    <button className={styles.BtnPrimary}>⭳ Export CSV</button>
                </div>
            </div>

            <div className={styles.container}>
                <div className={styles.CardBig}>
                    <div className={styles.CardHead}>
                        <Image className={styles.Icon} src={Group_Icon} alt="Group Icon" width={68} height={68} />
                        <h2 className={styles.Label}>Total Customers</h2>
                    </div>
                    <div className={styles.Con_Card}>
                        <h1>2,148</h1>
                        <h3>Number of unique customers</h3>
                        <p className={styles.green}>↗ +5.2% vs last month</p>
                    </div>
                </div>

                <div className={styles.CardBig}>
                    <div className={styles.CardHead}>
                        <Image className={styles.Icon} src={Add_Icon} alt="Add Icon" width={68} height={68} />
                        <h2 className={styles.Label}>New Customers</h2>
                    </div>
                    <div className={styles.Con_Card}>
                        <h1>+328</h1>
                        <h3>Customers added this month</h3>
                        <p className={styles.green}>↗ +12.8% this month</p>
                    </div>
                </div>

                <div className={styles.CardBig}>
                    <div className={styles.CardHead}>
                        <Image className={styles.Icon} src={Review_Icon} alt="Review Icon" width={68} height={68} />
                        <h2 className={styles.Label}>Reviewers</h2>
                    </div>
                    <div className={styles.Con_Card}>
                        <h1>1,172</h1>
                        <h3>Customers who have left a review</h3>
                        <p className={styles.pill}>54.6% of total • ★ 4.6 avg rating</p>
                    </div>
                </div>

                <div className={styles.CardBig}>
                    <div className={styles.CardHead}>
                        <Image className={styles.Icon} src={Grey_Icon} alt="Not Contacted Icon" width={68} height={68} />
                        <h2 className={styles.Label}>Not Contacted</h2>
                    </div>
                    <div className={styles.Con_Card}>
                        <h1>648</h1>
                        <h3>Customers who haven&apos;t received a review request</h3>
                        <p className={styles.muted}>30.2% pending outreach</p>
                    </div>
                </div>
            </div>

            <div className={styles.FooterBar}>
                <div className={styles.FooterLeft}>
                    <span className={styles.Dot} />
                    <p><strong>Data refreshed</strong> 09:24 AM · Updated today, Nov 19, 2026</p>
                </div>

                <div className={styles.FooterRight}>
                    <button className={styles.BtnSecondary}>↓ Export</button>
                    <button className={styles.BtnSecondary}>↗ View Details</button>
                    <button className={styles.BtnPrimary}>✦ Automate Outreach</button>
                </div>
            </div>
        </div>
    )
}

export default TopCard