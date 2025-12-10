import styles from './TicketCard.module.css';

interface TicketProps {
    artist: string;
    date: string;
    location: string;
    price: string;
    seller: string;
    onClick?: () => void;
}

export default function TicketCard({ artist, date, location, price, seller, onClick }: TicketProps) {
    return (
        <div className={styles.card} onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
            <div className={styles.dateBadge}>{date}</div>
            <div>
                <h3 className={styles.artist}>{artist}</h3>
                <p className={styles.location}>📍 {location}</p>
            </div>

            <div className={styles.footer}>
                <div className={styles.user}>
                    <div className={styles.avatar} />
                    <span>{seller}</span>
                </div>
                <div className={styles.price}>{price}</div>
            </div>
        </div>
    );
}
