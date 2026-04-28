import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    ArrowLeft, 
    User, 
    QrCode, 
    Copy, 
    ShieldCheck, 
    Landmark, 
    Zap, 
    TrendingUp,
    ShieldAlert,
    Info,
    Smartphone,
    CreditCard,
    CheckCircle,
    Building2,
    Globe
} from 'lucide-react';
import { useUser } from '../hooks/useUser';
import { TokenManager } from '../logic/tokenManager';
import { FraudDetector } from '../logic/fraudDetector';
import { useLanguage } from '../hooks/useLanguage';

/**
 * ProfileScreen
 * Displays user identity, bank details, and personal UPI QR.
 * Limits removed as per User Request.
 */
const ProfileScreen = () => {
    const navigate = useNavigate();
    const { user, setUser } = useUser();
    const { t, language, setLanguage } = useLanguage();
    const [copied, setCopied] = useState(false);

    const balance = TokenManager.getAvailableBalance();
    const activeTokens = TokenManager.getActiveTokens();

    const handleCopy = () => {
        if (user?.upiId) {
            navigator.clipboard.writeText(user.upiId).catch(() => {});
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleChangePin = () => {
        const newPin = prompt('Enter new 4-digit PIN:');
        if (newPin && /^\d{4}$/.test(newPin)) {
            setUser({ ...user, pin: newPin });
            alert('✅ PIN Updated successfully');
        } else if (newPin) {
            alert('Invalid PIN. Must be 4 digits.');
        }
    };

    if (!user) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading profile...</div>;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            style={{ paddingBottom: '32px' }}
        >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <button onClick={() => navigate(-1)} className="btn" style={{ padding: '8px', background: 'transparent' }}>
                    <ArrowLeft size={24} />
                </button>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{t('profile_security')}</h2>
            </div>

            {/* Identity & QR Card */}
            <div className="card" style={{ 
                textAlign: 'center', 
                background: 'white', 
                marginBottom: '24px',
                border: '1px solid #f1f5f9',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)'
            }}>
                <div style={{ 
                    display: 'inline-flex', 
                    background: 'linear-gradient(135deg, var(--primary) 0%, #512da8 100%)', 
                    padding: '24px', 
                    borderRadius: '50%', 
                    marginBottom: '16px', 
                    color: 'white',
                    boxShadow: '0 10px 15px -3px rgba(103, 58, 183, 0.25)'
                }}>
                    <User size={40} />
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1e293b', marginBottom: '4px', letterSpacing: '-0.01em' }}>{user.name || 'User'}</h2>
                <p style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600, marginBottom: '24px' }}>
                    Linked Mob: +91 {user.phone || '9XXXX XXXXX'}
                </p>
                
                {/* QR Code Section */}
                <div style={{ 
                    background: '#f8fafc', 
                    padding: '28px', 
                    borderRadius: '28px', 
                    display: 'inline-block',
                    marginBottom: '24px',
                    border: '1px dashed #cbd5e1'
                }}>
                    <div style={{ background: 'white', padding: '12px', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }}>
                        <div style={{ width: '180px', height: '180px', borderRadius: '12px', overflow: 'hidden' }}>
                            <img 
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=${user.upiId || 'test@upi'}&pn=${user.name || 'User'}`} 
                                alt="My UPI QR"
                                style={{ width: '100%', height: '100%' }}
                            />
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button 
                        onClick={handleCopy}
                        className="btn"
                        style={{ 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '8px', 
                            background: '#f1f5f9', 
                            padding: '10px 20px', 
                            borderRadius: '20px', 
                            border: '1px solid #e2e8f0', 
                            color: '#475569', 
                            fontWeight: 700, 
                            fontSize: '0.85rem'
                        }}
                    >
                        {user.upiId}
                        {copied ? <CheckCircle size={14} color="var(--success)" /> : <Copy size={14} />}
                    </button>
                </div>
            </div>

            {/* Bank Details Section */}
            <div style={{ marginBottom: '28px' }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#444', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Landmark size={18} color="var(--primary)" /> {t('primary_bank')}
                </h3>
                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', border: '1px solid #f1f5f9', background: 'white' }}>
                    <div style={{ background: '#f1f5f9', padding: '14px', borderRadius: '16px' }}>
                        <Building2 size={24} color="var(--primary)" />
                    </div>
                    <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 800, fontSize: '1rem', color: '#1e293b' }}>{user.bankName || 'HDFC Bank'}</p>
                        <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>{user.accountNo || 'XXXX XXXX 1234'} • Savings</p>
                    </div>
                    <div style={{ background: 'var(--success-light)', color: 'var(--success)', padding: '6px 12px', borderRadius: '12px', fontSize: '0.65rem', fontWeight: 800 }}>
                        ACTIVE
                    </div>
                </div>
            </div>

            {/* Offline Info Section */}
            <div style={{ marginBottom: '28px' }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#444', marginBottom: '16px' }}>{t('offline_protocol')}</h3>
                
                <div className="card" style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Zap size={16} color="#ffab00" fill="#ffab00" />
                            <span style={{ fontWeight: 800, fontSize: '0.85rem' }}>{t('active_offline_tokens')}</span>
                        </div>
                        <span style={{ fontWeight: 900, color: 'var(--primary)', fontSize: '1.2rem' }}>₹{balance}</span>
                    </div>
                    <p style={{ fontSize: '0.7rem', color: '#aaa', marginTop: '8px', fontWeight: 700 }}>
                        {activeTokens.length} INDIVIDUAL TOKENS LOADED
                    </p>
                </div>
            </div>

            {/* Security Config */}
            <div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#444', marginBottom: '16px' }}>{t('security_settings')}</h3>
                <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                        <div style={{ background: '#f5f5f7', padding: '12px', borderRadius: '12px' }}>
                            <Smartphone size={20} color="var(--primary)" />
                        </div>
                        <div>
                            <p style={{ fontWeight: 800, fontSize: '0.9rem' }}>{t('secure_upi_pin')}</p>
                            <p style={{ fontSize: '0.72rem', color: '#888', fontWeight: 600 }}>{t('auth_required')}</p>
                        </div>
                    </div>
                    <button className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '0.75rem', fontWeight: 800 }} onClick={handleChangePin}>
                        {t('change_btn')}
                    </button>
                </div>
            </div>

            {/* Language Selector */}
            <div style={{ marginTop: '28px' }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#444', marginBottom: '16px' }}>{t('app_language')}</h3>
                <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px' }}>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                        <div style={{ background: '#f5f5f7', padding: '12px', borderRadius: '12px' }}>
                            <Globe size={20} color="var(--primary)" />
                        </div>
                        <div>
                            <select 
                                value={language} 
                                onChange={(e) => setLanguage(e.target.value)}
                                style={{
                                    border: 'none', background: 'transparent', 
                                    fontWeight: 800, fontSize: '0.95rem',
                                    outline: 'none', color: '#222', cursor: 'pointer',
                                    padding: 0, margin: 0, marginBottom: '2px'
                                }}
                            >
                                <option value="en">English</option>
                                <option value="hi">हिंदी (Hindi)</option>
                                <option value="kn">ಕನ್ನಡ (Kannada)</option>
                                <option value="te">తెలుగు (Telugu)</option>
                            </select>
                            <p style={{ fontSize: '0.72rem', color: '#888', fontWeight: 600 }}>Translates all standard layouts instantly</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Notice */}
            <div style={{ textAlign: 'center', marginTop: '40px', opacity: 0.5 }}>
                <ShieldCheck size={20} style={{ margin: '0 auto 8px' }} />
                <p style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.5px' }}>
                    POWERED BY NPIL SECURE OFFLINE PROTOCOL V2.1
                </p>
                <p style={{ fontSize: '0.6rem', marginTop: '4px' }}>
                    All payments are cryptographically signed.
                </p>
            </div>
        </motion.div>
    );
};

export default ProfileScreen;
