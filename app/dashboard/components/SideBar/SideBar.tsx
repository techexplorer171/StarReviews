'use client';

import categoryIcon from './icons_SideBar/layout-dashboard.png';
import chartIcon from './icons_SideBar/chart-no-axes-combined.png';
import helpIcon from './icons_SideBar/message-circle-question-mark.png';
import plugIcon from './icons_SideBar/plug.png';
import sendIcon from './icons_SideBar/send.png';
import settingsIcon from './icons_SideBar/settings.png';
import usersIcon from './icons_SideBar/user-round-search.png';
import Image from "next/image";
import styles from './SideBar.module.css';

const Tabs = [
    { name: 'Dashboard', icon: categoryIcon },
    { name: 'Requests', icon: sendIcon },
    { name: 'Customers', icon: usersIcon },
    { name: 'Analytics', icon: chartIcon },
    { name: 'Integrations', icon: plugIcon },
    { name: 'Settings', icon: settingsIcon },
    { name: 'Help & Support', icon: helpIcon },
];

interface SideBarProps {
    activeTab: string;
    setActiveTab: (tabName: string) => void;
}


const SideBar = ({ activeTab, setActiveTab }: SideBarProps)   => {
    return (
        <div className={styles.container}>
            <div className={styles.head}>
                <h1>TE</h1>
                <h2>StarReviews</h2>
            </div>

            {Tabs.map((tab) => {
                const isActive = activeTab === tab.name;

                return (
                    <button
                        key={tab.name}
                        className={`${styles.SideBar_Buttons} ${isActive ? styles.active : ''}`}
                        onClick={() => setActiveTab(tab.name)}
                    >
                        <Image
                            src={tab.icon}
                            alt={tab.name}
                            width={30}
                            height={30}
                        />
                        <span>{tab.name}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default SideBar;