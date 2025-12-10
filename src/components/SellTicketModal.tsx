"use client";
import { useState } from 'react';
import styles from './SellTicketModal.module.css';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SellTicketModal({ isOpen, onClose }: ModalProps) {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>&times;</button>

                <h2 className={styles.title}>Đăng Bán Vé</h2>
                <p className={styles.subtitle}>Điền thông tin vé bạn muốn nhượng lại cho Fan khác.</p>

                <form onSubmit={(e) => { e.preventDefault(); alert("Tính năng đang phát triển!"); onClose(); }}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Loại Vé</label>
                        <select className={styles.select}>
                            <option value="vip">V.I.P</option>
                            <option value="zone_a">Zone A</option>
                            <option value="zone_b">Zone B</option>
                            <option value="fanzone">Fanzone</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Số Lượng / Vị Trí Ghế</label>
                        <input type="text" className={styles.input} placeholder="Ví dụ: 02 vé liền kề, Hàng A ghế 12-13" />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Giá Mong Muốn (VNĐ)</label>
                        <input type="number" className={styles.input} placeholder="Ví dụ: 1500000" />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Thông Tin Liên Hệ (SĐT/Zalo)</label>
                        <input type="text" className={styles.input} placeholder="Người mua sẽ liên hệ qua đây" />
                    </div>

                    <button type="submit" className={styles.submitBtn}>
                        Đăng Tin Ngay
                    </button>
                </form>
            </div>
        </div>
    );
}
