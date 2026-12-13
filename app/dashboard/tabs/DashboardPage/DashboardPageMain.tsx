'use client';



import styles from './DashboardPageMain.module.css'
import LiveDate from "../../components/LiveDate/LiveDate";
import Bell_Icon from './bell.png'
import Image from "next/image";
import SmallCard from './Small_Cards/Card'
import RequestsList from './Requests_List/RequestsList'
import SendReviewRequest from './Send_Review_Request/SendReviewRequest'
import LiveRating from './LiveRating/LiveRating'
import Head_Top from '../../components/Head/Head'



const DashboardPageMain = () => {
    return (
        <div className={styles.container}>
            <Head_Top />

            <SmallCard/>
            <div className={styles.Bottom_DashboardPageMain}>
                <div className={styles.Bottom_DashboardPageMain_Right}>
                    <LiveRating/>
                    <RequestsList/>
                </div>




                <div className={styles.Bottom_DashboardPageMain_Left}>
                    <SendReviewRequest/>
                </div>

            </div>


        </div>
    )
}
export default DashboardPageMain;