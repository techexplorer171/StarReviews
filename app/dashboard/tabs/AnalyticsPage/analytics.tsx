import styles from './analytics.module.css'
import Cards_Top from './Top_And_Cards/top'
import Come from'./Top_And_Cards/img.png'
import Image from "next/image";
import ConversionFunnel from './ConversionFunnel/ConversionFunnel'
import PerformanceOverTime from './PerformanceOverTime/PerformanceOverTime'
import EngagementHeatmap from './EngagementHeatmap/EngagementHeatmap'
import Follow_up from './Follow-ups/Follow_up'
import Compliance from './Compliance/Compliance'

const Analytics=()=>{
    return (
        <div className={styles.conatiner}>
            <Cards_Top/>
            <PerformanceOverTime/>
            <div style={{display:'flex', flexDirection:'row',justifyContent:'center'}}>
                <ConversionFunnel/>
                <EngagementHeatmap/>
            </div>
            <Follow_up/>
            <Compliance/>




        </div>
    )
}
export default Analytics;