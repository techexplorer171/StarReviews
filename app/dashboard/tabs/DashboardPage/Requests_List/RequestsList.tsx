import styles from './RequestsList.module.css'
import {useState} from "react";
import Search_Icon from './search.png'
import Image from 'next/image'

const requests = [
    {
        customerName: "Elisa Marku",
        contact: "elisa.m@gmail.com",
        status: "Pending",
        date: "2026-11-05"
    },
    {
        customerName: "Ardit Hoxha",
        contact: "+355 69 123 4567",
        status: "Approved",
        date: "2026-11-04"
    },
    {
        customerName: "Jonida Krasniqi",
        contact: "jonida.k@gmail.com / +355 68 987 6543",
        status: "Completed",
        date: "2026-11-03"
    },
    {
        customerName: "Klevis Dervishi",
        contact: "klevis.d@hotmail.com",
        status: "In Review",
        date: "2026-11-02"
    },
    {
        customerName: "Sara Leka",
        contact: "+355 69 555 1234",
        status: "Rejected",
        date: "2026-11-01"
    }
];

const RequestsList=()=>{
    const [activeTab, setActiveTab] = useState('All');
    const Buttons_12=["All","Sent","Opened","Clicked"]
    return (
        <div className={styles.container}>
            <div className={styles.Table_top} >
                <div className={styles.RequestsList_Title}>
                    <h1>Recent Requests</h1>
                    <h2>n requests</h2>
                </div>

                <div className={styles.inputArea}>
                    <Image src={Search_Icon} alt={'Search'} style={{ width: '20px', height: '20px'}} />
                    <input></input>
                </div>

                <div className={styles.Filter}>
                    {Buttons_12.map((item)=>{
                        const isActive = activeTab === item;
                        return (
                            <button
                                key={item} onClick={() => setActiveTab(item)}
                                className={`${styles.Filter_Buttons} ${isActive ? styles.active : ''}`}
                            >
                                {item}
                            </button>
                        )
                    })}
                </div>


            </div>

            <table className={styles.Table_main}>
                <thead className={styles.Table_main_Head}>
                <tr className={styles.Table_main_Head}>
                    <th>Customer Name</th>
                    <th>Email/Phone</th>
                    <th>Status</th>
                    <th>Date</th>
                </tr>

                </thead>
                <tbody>
                {requests.map((item, index) => (
                    <tr key={index}>
                        <td>{item.customerName}</td>
                        <td>{item.contact}</td>
                        <td><span className={styles.Badge}>{item.status}</span></td>
                        <td>{item.date}</td>
                    </tr>
                ))}

                </tbody>
            </table>

        </div>
    )
}
export default RequestsList;