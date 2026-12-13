import styles from './RequestsPage.module.css'
import Head_Top from '../../components/Head/Head'
import { useState } from 'react';

const requests = [
    {
        customerName: "Elisa Marku",
        contact: "elisa.m@gmail.com",
        status: "Pending",
        date: "2026-11-05",
        lastActivity: "2 hours ago",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Ardit Hoxha",
        contact: "+355 69 123 4567",
        status: "Approved",
        date: "2026-11-04",
        lastActivity: "Yesterday",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Jonida Krasniqi",
        contact: "jonida.k@gmail.com / +355 68 987 6543",
        status: "Completed",
        date: "2026-11-03",
        lastActivity: "3 hours ago",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Klevis Dervishi",
        contact: "klevis.d@hotmail.com",
        status: "In Review",
        date: "2026-11-02",
        lastActivity: "Today",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Sara Leka",
        contact: "+355 69 555 1234",
        status: "Rejected",
        date: "2026-11-01",
        lastActivity: "3 days ago",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Erion Gashi",
        contact: "erion.g@gmail.com",
        status: "Pending",
        date: "2026-10-31",
        lastActivity: "5 hours ago",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Anisa Meta",
        contact: "+355 68 444 2211",
        status: "Approved",
        date: "2026-10-30",
        lastActivity: "Yesterday",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Dorian Shehu",
        contact: "dorian.shehu@hotmail.com",
        status: "In Review",
        date: "2026-10-29",
        lastActivity: "4 days ago",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Kejsi Basha",
        contact: "kejsi.b@gmail.com / +355 69 777 8899",
        status: "Completed",
        date: "2026-10-28",
        lastActivity: "2 hours ago",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Andi Kola",
        contact: "+355 67 333 1122",
        status: "Rejected",
        date: "2026-10-27",
        lastActivity: "1 week ago",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Rea Shabani",
        contact: "rea.shabani@gmail.com",
        status: "Pending",
        date: "2026-10-26",
        lastActivity: "Today",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Marin Prenga",
        contact: "+355 69 222 3344",
        status: "Approved",
        date: "2026-10-25",
        lastActivity: "Yesterday",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Elda Konomi",
        contact: "elda.konomi@yahoo.com",
        status: "In Review",
        date: "2026-10-24",
        lastActivity: "6 hours ago",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Blerim Doda",
        contact: "blerim.d@gmail.com / +355 68 111 2233",
        status: "Completed",
        date: "2026-10-23",
        lastActivity: "2 days ago",
        actions: ["View", "Edit", "Delete"]
    },
    {
        customerName: "Amara Veliu",
        contact: "+355 69 888 7766",
        status: "Pending",
        date: "2026-10-22",
        lastActivity: "30 minutes ago",
        actions: ["View", "Edit", "Delete"]
    }
];

const Buttons_12=["All","Sent","Opened","Clicked","Reviewed"];




const RequestsPage=()=>{
    const [activeTab, setActiveTab] = useState('All');
    return (
        <div className={styles.container}>

            <div className={styles.Table_top}>
                <div>
                    <input type="text" placeholder="Search requests..." />
                    <button>New Request</button>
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
                <thead>
                <tr>
                    <th>Customer</th>
                    <th>Email/Phone</th>
                    <th>Status</th>
                    <th>Sent Date</th>
                    <th>Last Activity</th>
                    <th>Actions</th>
                </tr>
                </thead>

                <tbody>
                {requests.map((item) => (
                    <tr key={item.customerName}>
                        <td>{item.customerName}</td>

                        <td>{item.contact}</td>

                        <td>
                         <span className={styles.Badge} data-status={item.status}>
                           {item.status}
                         </span>
                        </td>

                        <td>{item.date}</td>

                        <td>{item.lastActivity}</td>

                        <td>
                            <div className={styles.Action_Buttons}>
                                {item.actions.map((action) => (
                                    <button key={action}>
                                        {action}
                                    </button>
                                ))}
                            </div>
                        </td>
                    </tr>
                ))}

                </tbody>

            </table>

        </div>
    )
}
export default RequestsPage;