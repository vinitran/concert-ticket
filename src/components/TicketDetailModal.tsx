"use client";
import styles from './TicketDetailModal.module.css';

interface Ticket {
    id: number;
    title: string;
    type: string;
    location: string;
    price: string;
    seller: string;
}

interface ModalProps {
    ticket: Ticket | null;
    onClose: () => void;
}

export default function TicketDetailModal({ ticket, onClose }: ModalProps) {
    if (!ticket) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>&times;</button>

                <div className={styles.header}>
                    <div className={styles.subtitle}>{ticket.type}</div>
                    <h2 className={styles.title}>{ticket.title}</h2>
                </div>

                <div className={styles.body}>
                    <div className={styles.infoRow}>
                        <span className={styles.label}>Địa Điểm</span>
                        <span className={styles.value}>{ticket.location}</span>
                    </div>

                    <div className={styles.infoRow}>
                        <span className={styles.label}>Ngày Diễn Ra</span>
                        <span className={styles.value}>17.01.2026</span>
                    </div>

                    <div className={styles.infoRow}>
                        <span className={styles.label}>Giá Vé</span>
                        <span className={styles.value} style={{ color: '#4ade80', fontSize: '1.25rem' }}>{ticket.price}</span>
                    </div>

                    <div className={styles.sellerSection}>
                        <div className={styles.avatar} />
                        <div className={styles.sellerInfo}>
                            <h4>{ticket.seller}</h4>
                            <p>Thành viên từ 2023 • Uy tín 98%</p>
                        </div>
                    </div>
                </div>

                <div className={styles.actions}>
                    <button className={styles.btnSecondary} onClick={() => alert('Đã lưu vào danh sách quan tâm')}>
                        Lưu lại
                    </button>
                    <button className={styles.btnPrimary} onClick={() => alert(`Đang kết nối với ${ticket.seller}... \n(Tính năng Chat đang phát triển)`)}>
                        Liên Hệ Mua
                    </button>
                </div>
            </div>
        </div>
    );
}
