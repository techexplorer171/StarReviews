'use client';
import styles from'./Card.module.css'
import Image, { StaticImageData } from 'next/image'
import Plane_Icon from './icons/send.png'
import Mouse_Icon from './icons/mouse-pointer-click.png'
import Star_Icon from './icons/star.png'
import TredArrow_Icon from './icons/trending-up.png'

export interface SmallCardProps {
    icon: StaticImageData;
    colour: string;
    Top: string;
    Number: string;
    Bottom: string;
}

const Data_SmallCards: SmallCardProps[] = [
    {
        icon: Plane_Icon,
        colour: "rgba(54, 11, 161, 0.31)",
        Top: "Total Requests Sent",
        Number: "1,223",
        Bottom: "↑ +12% vs last Month"
    },
    {
        icon: Mouse_Icon,
        colour: "rgba(59, 130, 246, 0.2)",
        Top: "Click Rate",
        Number: "34.2%",
        Bottom: "↑ +4.1% vs last Month"
    },
    {
        icon: Star_Icon,
        colour: "rgba(245, 158, 11, 0.2)",
        Top: "New Reviews",
        Number: "26",
        Bottom: "↑ +6 this Month"
    },
    {
        icon: TredArrow_Icon,
        colour: "rgba(16, 185, 129, 0.2)",
        Top: "Conversion",
        Number: "+18.6%",
        Bottom: "↑ +2.6% vs last Month"
    }
]


const Small_Card = ({ icon, colour, Top, Number, Bottom }: SmallCardProps) => {
    return (
        <div className={styles.SmallCard}>
            <div className={styles.Icon} style={{ backgroundColor: colour }}>
                <Image src={icon} alt={Top} width={30} height={30} />
            </div>
            <h1 className={styles.Top_text}>{Top}</h1>
            <h1 className={styles.Big_number}>{Number}</h1>
            <h2 className={styles.Small_number}>{Bottom}</h2>
        </div>
    )
}

const CardsContainer = () => {
    return (
        <div className={styles.Cards_Grid}>
            {Data_SmallCards.map((card, index) => (
                <Small_Card key={index} {...card} />
            ))}
        </div>
    )
}
export default CardsContainer








