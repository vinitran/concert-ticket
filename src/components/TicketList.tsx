"use client";
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import TicketCard from './TicketCard';
import SellTicketModal from './SellTicketModal';
import TicketDetailModal from './TicketDetailModal';
import LoginModal from '@/components/auth/LoginModal';
import styles from './TicketList.module.css';

const MOCK_TICKETS = [
    { id: 1, title: "Khu Vực VIP - Hàng A", type: "Vé Cặp", location: "Sân Vận Động Đà Lạt", price: "5.000.000đ", seller: "@minh_anh" },
    { id: 2, title: "Zone B - Hàng 12", type: "Vé Đơn", location: "Sân Vận Động Đà Lạt", price: "2.500.000đ", seller: "@tuan_hung" },
    { id: 3, title: "Zone C - Hàng 5", type: "Vé Đơn", location: "Sân Vận Động Đà Lạt", price: "1.800.000đ", seller: "@ngoc_tram" },
    { id: 4, title: "Khu Vực Fanzone", type: "Vé Đứng", location: "Sân Vận Động Đà Lạt", price: "3.200.000đ", seller: "@ha_fan" },
    { id: 5, title: "Zone A - Hàng E", type: "Vé Cặp", location: "Sân Vận Động Đà Lạt", price: "4.800.000đ", seller: "@thanh_long" },
    { id: 6, title: "Zone D - Hàng 20", type: "Vé Đơn", location: "Sân Vận Động Đà Lạt", price: "1.500.000đ", seller: "@lan_khue" },
];

export default function TicketList() {
    const { user, logout } = useAuth();
    const [isSellModalOpen, setIsSellModalOpen] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState<typeof MOCK_TICKETS[0] | null>(null);

    const handleSellClick = () => {
        if (!user) {
            setIsLoginModalOpen(true);
        } else {
            setIsSellModalOpen(true);
        }
    };

    return (
        <section className={styles.section}>
            <SellTicketModal isOpen={isSellModalOpen} onClose={() => setIsSellModalOpen(false)} />
            <TicketDetailModal ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
            <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />

            <div className={styles.container} style={{ margin: '0 auto', maxWidth: '1200px' }}>
                <div className={styles.header}>
                    <h2 className={styles.heading} style={{ color: '#fff' }}>Vé Đang Được <span className="text-gradient">Đăng Bán Lại</span></h2>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {user && (
                            <div style={{ color: '#fff', fontSize: '0.9rem', textAlign: 'right' }}>
                                Hi, {user.name?.split(' ')[0] || 'User'}
                                <button
                                    onClick={logout}
                                    style={{ background: 'none', border: 'none', color: '#888', marginLeft: '0.5rem', cursor: 'pointer', textDecoration: 'underline' }}
                                >
                                    (Logout)
                                </button>
                            </div>
                        )}

                        <button
                            className="btn btn-primary"
                            onClick={handleSellClick}
                            style={{ padding: '0.75rem 1.5rem', fontSize: '0.95rem' }}
                        >
                            + Đăng Bán Vé
                        </button>
                    </div>
                </div>

                <div className={styles.grid}>
                    {MOCK_TICKETS.map(ticket => (
                        <TicketCard
                            key={ticket.id}
                            artist={ticket.title}
                            date={ticket.type}
                            location={ticket.location}
                            price={ticket.price}
                            seller={ticket.seller}
                            onClick={() => setSelectedTicket(ticket)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
