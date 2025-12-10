import styles from './ConcertBanner.module.css';

export default function ConcertBanner() {
    return (
        <div className={styles.bannerContainer}>
            <img
                src="/banner.jpg"
                alt="The Rose Concert Banner"
                className={styles.bannerImage}
            />

            {/* The gradient fade overlay */}
            <div className={styles.gradientOverlay} />

            {/* Info content overlaid on the bottom */}
            <div className={styles.infoOverlay}>
                <h1 className={styles.title}>The Rose</h1>

                <div className={styles.infoGrid}>
                    <div className={styles.infoItem}>
                        <span className={styles.icon}>📅</span>
                        <span>20:00 • 17.01.2026</span>
                    </div>

                    <div className={styles.separator} />

                    <div className={styles.infoItem}>
                        <span className={styles.icon}>📍</span>
                        <span>Sân Vận Động Đà Lạt</span>
                    </div>

                    <div className={styles.separator} />

                    <div className={styles.infoItem}>
                        <span className={styles.icon}>🎟️</span>
                        <span style={{ color: '#4ade80', fontWeight: 'bold' }}>Đang Mở Bán Lại</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
