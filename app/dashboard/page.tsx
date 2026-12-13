"use client"
import {useState} from "react";
import styles from './DashboardPage.module.css';
import SideBar from './components/SideBar/SideBar';
import DashboardPageMain from './tabs/DashboardPage/DashboardPageMain';
import RequestsPage from './tabs/RequestsPage/RequestsPage';
import CustomersPage from './tabs/CustomersPage/CustomersPage';
import AnalyticsTab from './tabs/AnalyticsPage/analytics';
import IntegrationsTab from './tabs/IntegrationsPage/Integrations';
import SettingsTab from  './tabs/SettingsPage/Settings'
import HelpTab from './tabs/HelpPage/Help'

const DashboardPage = () => {
    const [activeTab, setActiveTab] = useState('Dashboard');

    const renderTabContent = () => {
        switch (activeTab) {
            case 'Dashboard':
                return <DashboardPageMain />;
            case 'Requests':
                return <RequestsPage />;
            case 'Customers':
                return <CustomersPage />;
            case 'Analytics':
                return <AnalyticsTab />;
            case 'Integrations':
                return <IntegrationsTab />;
            case 'Settings':
                return (
                    <SettingsTab/>
                );
            case 'Help & Support':
                return (
                    <HelpTab/>
                );
            default:
                return <DashboardPageMain />;
        }
    };

    return (
        <div className={styles.app}>
            <SideBar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className={styles.container}>
                {renderTabContent()}
            </div>
        </div>
    );
};

export default DashboardPage;