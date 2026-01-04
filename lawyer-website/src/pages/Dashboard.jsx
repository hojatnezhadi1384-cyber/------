import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import './Dashboard.css';

export default function Dashboard() {
    const { user, updateProfile } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div className="dashboard">
            <div className="container">
                <div className="dashboard-header">
                    <h1>داشبورد</h1>
                    <p>خوش آمدید، {user?.name}</p>
                </div>

                <div className="dashboard-tabs">
                    <button
                        className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >
                        نمای کلی
                    </button>
                    <button
                        className={`tab ${activeTab === 'cases' ? 'active' : ''}`}
                        onClick={() => setActiveTab('cases')}
                    >
                        پرونده‌های من
                    </button>
                    <button
                        className={`tab ${activeTab === 'documents' ? 'active' : ''}`}
                        onClick={() => setActiveTab('documents')}
                    >
                        اسناد
                    </button>
                    <button
                        className={`tab ${activeTab === 'appointments' ? 'active' : ''}`}
                        onClick={() => setActiveTab('appointments')}
                    >
                        قرار ملاقات‌ها
                    </button>
                </div>

                <div className="dashboard-content">
                    {activeTab === 'overview' && (
                        <div className="overview-grid">
                            <div className="stat-card">
                                <div className="stat-icon">📁</div>
                                <div className="stat-info">
                                    <h3>پرونده‌های فعال</h3>
                                    <p className="stat-number">3</p>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon">📄</div>
                                <div className="stat-info">
                                    <h3>اسناد آپلود شده</h3>
                                    <p className="stat-number">12</p>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon">📅</div>
                                <div className="stat-info">
                                    <h3>قرار ملاقات‌ها</h3>
                                    <p className="stat-number">2</p>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon">💬</div>
                                <div className="stat-info">
                                    <h3>پیام‌های جدید</h3>
                                <p className="stat-number">5</p>
                            </div>
                        </div>
            </div>
          )}

                {activeTab === 'cases' && (
                    <div className="cases-list">
                        <div className="case-card">
                            <div className="case-header">
                                <h3>پرونده املاک #1234</h3>
                                <span className="status-badge active">در حال بررسی</span>
                            </div>
                            <p className="case-description">
                                دعوای تخلیه ملک واقع در تهران، خیابان ولیعصر
                            </p>
                            <div className="case-footer">
                                <span>تاریخ شروع: 1402/10/15</span>
                                <button className="btn btn-secondary">مشاهده جزئیات</button>
                            </div>
                        </div>

                        <div className="case-card">
                            <div className="case-header">
                                <h3>پرونده کیفری #1235</h3>
                                <span className="status-badge pending">در انتظار</span>
                            </div>
                            <p className="case-description">
                                شکایت از بابت تصادف رانندگی
                            </p>
                            <div className="case-footer">
                                <span>تاریخ شروع: 1402/11/01</span>
                                <button className="btn btn-secondary">مشاهده جزئیات</button>
                            </div>
                        </div>

                        <div className="case-card">
                            <div className="case-header">
                                <h3>پرونده خانوادگی #1236</h3>
                                <span className="status-badge completed">خاتمه یافته</span>
                            </div>
                            <p className="case-description">
                                دعوای مطالبه مهریه
                            </p>
                            <div className="case-footer">
                                <span>تاریخ شروع: 1402/09/20</span>
                                <button className="btn btn-secondary">مشاهده جزئیات</button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'documents' && (
                    <div className="documents-section">
                        <div className="upload-area">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                                <path d="M7 18C7 18 7 16 12 16C17 16 17 18 17 18M12 14V3M12 3L15 6M12 3L9 6"
                                    stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <h3>آپلود سند جدید</h3>
                            <p>فایل‌های PDF، DOCX، JPG را بکشید و رها کنید</p>
                            <button className="btn btn-primary">انتخاب فایل</button>
                        </div>

                        <div className="documents-list">
                            <h3>اسناد آپلود شده</h3>
                            <div className="document-item">
                                <span>📄 قرارداد خرید.pdf</span>
                                <span>1402/11/05</span>
                            </div>
                            <div className="document-item">
                                <span>📄 سند مالکیت.pdf</span>
                                <span>1402/11/03</span>
                            </div>
                            <div className="document-item">
                                <span>📄 شناسنامه.jpg</span>
                                <span>1402/10/28</span>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'appointments' && (
                    <div className="appointments-list">
                        <div className="appointment-card">
                            <div className="appointment-time">
                                <div className="date">15</div>
                                <div className="month">دی</div>
                            </div>
                            <div className="appointment-details">
                                <h3>جلسه مشاوره حضوری</h3>
                                <p>ساعت 10:00 صبح - دفتر مرکزی</p>
                                <span className="appointment-status confirmed">تایید شده</span>
                            </div>
                        </div>

                        <div className="appointment-card">
                            <div className="appointment-time">
                                <div className="date">20</div>
                                <div className="month">دی</div>
                            </div>
                            <div className="appointment-details">
                                <h3>جلسه دادگاه</h3>
                                <p>ساعت 14:00 - دادگاه شهید مفتح</p>
                                <span className="appointment-status pending">در انتظار تایید</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </div >
  );
}
