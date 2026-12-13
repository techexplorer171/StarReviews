import styles from './Head.module.css';
import LiveDate from "@/app/dashboard/components/LiveDate/LiveDate";
import Image from 'next/image'
import Bell_Icon from './bell.png'
import SmallCard from "@/app/dashboard/tabs/DashboardPage/Small_Cards/Card";
import LiveRating from "@/app/dashboard/tabs/DashboardPage/LiveRating/LiveRating";
import RequestsList from "@/app/dashboard/tabs/DashboardPage/Requests_List/RequestsList";
import SendReviewRequest from "@/app/dashboard/tabs/DashboardPage/Send_Review_Request/SendReviewRequest";


const Head_Top=()=>{
    return (
        <div className={styles.head}>
            <div>
                <div className={styles.Name}>
                    <h1>Dashboard</h1>
                    <h2>Name_of_Biss</h2>

                </div>
                <h3>Track requests, conversion and live Google reviews.</h3>
            </div>

            <div className={styles.Head_p2}>
                <Image src={Bell_Icon} alt="Bell Icon" style={{ width: '20px', height: '20px' }} />
                <LiveDate/>

                <div className={styles.profile}>A</div>
            </div>
        </div>

    )
}
export default Head_Top;