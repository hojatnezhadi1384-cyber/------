import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

export default function Home() {
    const { isAuthenticated } = useAuth();

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background"></div>
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title fade-in">
                            دفتر وکالت و خدمات حقوقی
                            <span className="gold-text">تخصصی</span>
                        </h1>
                        <p className="hero-subtitle fade-in">
                            با تجربه بیش از 15 سال در ارائه خدمات حقوقی، ما در کنار شما هستیم
                            تا حقوق شما را با بهترین شیوه دفاع کنیم
                        </p>
                        <div className="hero-buttons fade-in">
                            {isAuthenticated ? (
                                <Link to="/dashboard" className="btn btn-primary">
                                    داشبورد من
                                </Link>
                            ) : (
                                <>
                                    <Link to="/register" className="btn btn-primary">
                                        مشاوره رایگان
                                    </Link>
                                    <Link to="/services" className="btn btn-secondary">
                                        خدمات ما
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="services-overview">
                <div className="container">
                    <h2 className="section-title">خدمات حقوقی ما</h2>
                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon">⚖️</div>
                            <h3>دعاوی کیفری</h3>
                            <p>دفاع تخصصی در کلیه دعاوی کیفری با بهترین راهکارها</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon">📋</div>
                            <h3>دعاوی حقوقی</h3>
                            <p>پیگیری امور حقوقی و قراردادی با دقت بالا</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon">🏢</div>
                            <h3>مشاوره تجاری</h3>
                            <p>مشاوره حقوقی در امور تجاری و شرکت‌ها</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon">🏠</div>
                            <h3>املاک و مستغلات</h3>
                            <p>خدمات تخصصی در زمینه املاک و معاملات</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon">👨‍👩‍👧</div>
                            <h3>امور خانواده</h3>
                            <p>رسیدگی به دعاوی خانوادگی با رویکرد حرفه‌ای</p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon">📝</div>
                            <h3>تنظیم قرارداد</h3>
                            <p>تهیه و تنظیم انواع قراردادهای حقوقی</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="why-us">
                <div className="container">
                    <h2 className="section-title">چرا ما را انتخاب کنید؟</h2>
                    <div className="features-grid">
                        <div className="feature">
                            <div className="feature-number">01</div>
                            <h3>تجربه گسترده</h3>
                            <p>بیش از 15 سال تجربه در امور حقوقی</p>
                        </div>
                        <div className="feature">
                            <div className="feature-number">02</div>
                            <h3>تیم متخصص</h3>
                            <p>وکلای مجرب در تمامی زمینه‌ها</p>
                        </div>
                        <div className="feature">
                            <div className="feature-number">03</div>
                            <h3>مشاوره رایگان</h3>
                            <p>اولین جلسه مشاوره کاملاً رایگان</p>
                        </div>
                        <div className="feature">
                            <div className="feature-number">04</div>
                            <h3>پشتیبانی ۲۴/۷</h3>
                            <p>همراهی و پاسخگویی در تمام ساعات</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>آماده دریافت مشاوره حقوقی هستید؟</h2>
                        <p>همین الان با ما تماس بگیرید و از مشاوره رایگان بهره‌مند شوید</p>
                        <div className="cta-buttons">
                            <Link to="/contact" className="btn btn-primary">
                                تماس با ما
                            </Link>
                            <a href="tel:+989123456789" className="btn btn-secondary">
                                ۰۹۱۲-۳۴۵-۶۷۸۹
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
