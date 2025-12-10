"use client";
import { useState } from 'react';
import { Loader2, X } from 'lucide-react';
import styles from './LoginModal.module.css';

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3030/api/v1';

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleGoogleLogin = async () => {
        setLoading(true);
        setError(null);

        try {
            console.log('📡 Fetching Google Login URL from:', `${API_BASE_URL}/auth/google/login`);
            const response = await fetch(`${API_BASE_URL}/auth/google/login`);

            if (!response.ok) {
                throw new Error('Connection failed');
            }

            const result = await response.json();
            const data = result.data || result;

            if (data.url) {
                // Store current URL to return to if needed, 
                // but usually we rely on "callback" effectively just replacing history.
                window.location.href = data.url;
            } else {
                throw new Error('No login URL returned');
            }
        } catch (err: any) {
            console.error('Login error:', err);
            setError('Không thể kết nối đến server. Vui lòng thử lại.');
            setLoading(false);
        }
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose} disabled={loading}>
                    <X size={20} />
                </button>

                <h2 className={styles.title}>Đăng Nhập</h2>
                <p className={styles.subtitle}>
                    Kết nối ngay để đăng bán và mua vé concert an toàn, nhanh chóng.
                </p>

                <button
                    className={styles.googleBtn}
                    onClick={handleGoogleLogin}
                    disabled={loading}
                >
                    {loading ? (
                        <Loader2 className={styles.loader} size={20} />
                    ) : (
                        <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" /><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" /><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" /><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" /></svg>
                    )}
                    {loading ? 'Đang kết nối...' : 'Tiếp tục với Google'}
                </button>

                {error && <div className={styles.errorBox}>{error}</div>}
            </div>
        </div>
    );
}
