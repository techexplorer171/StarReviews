'use client';
import Image from "next/image";
import {useState} from "react";
import SideBar from './dashboard/components/SideBar/SideBar';
import DashboardPageMain from './dashboard/tabs/DashboardPage/DashboardPageMain';
import RequestsPage from './dashboard/tabs/RequestsPage/RequestsPage';
import CustomersPage from './dashboard/tabs/CustomersPage/CustomersPage';
import AnalyticsTab from './dashboard/tabs/AnalyticsPage/analytics';
import IntegrationsTab from './dashboard/tabs/IntegrationsPage/Integrations';
import SettingsTab from  './dashboard/tabs/SettingsPage/Settings'
import HelpTab from './dashboard/tabs/HelpPage/Help'
import styles from "./bigcss.module.css";

export default function Home() {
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
      <div className={styles.container} style={{display: 'flex',flexDirection: 'column'}}>

          <div className={styles.section}>
              <SideBar activeTab={activeTab} setActiveTab={setActiveTab} />
              <DashboardPageMain />
          </div>
          <div className={styles.section}>
              <SideBar activeTab={activeTab} setActiveTab={setActiveTab} />
              <RequestsPage />
          </div>
          <div className={styles.section}>
              <SideBar activeTab={activeTab} setActiveTab={setActiveTab} />
              <CustomersPage />
          </div>
          <div className={styles.section}>
              <SideBar activeTab={activeTab} setActiveTab={setActiveTab} />
              <AnalyticsTab />
          </div>
          <div className={styles.section}>
              <SideBar activeTab={activeTab} setActiveTab={setActiveTab} />
              <IntegrationsTab />
          </div>
          <div className={styles.section}>
              <SideBar activeTab={activeTab} setActiveTab={setActiveTab} />
              <SettingsTab />
          </div>
          <div className={styles.section}>
              <SideBar activeTab={activeTab} setActiveTab={setActiveTab} />
              <HelpTab />
          </div>



      </div>
  );
}
