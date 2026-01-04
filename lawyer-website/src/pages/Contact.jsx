import { useState } from 'react';
import './Contact.css';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // در اینجا می‌توانید داده‌ها را به سرور ارسال کنید
        console.log('Form data:', formData);
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        }, 3000);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="contact-page">
            <section className="contact-hero">
                <div className="container">
                    <h1>تماس با ما</h1>
                    <p>برای دریافت مشاوره حقوقی رایگان با ما در تماس باشید</p>
                </div>
            </section>

            <section className="contact-content">
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-info">
                            <h2>اطلاعات تماس</h2>
                            <div className="contact-item">
                                <div className="contact-icon">📞</div>
                                <div>
                                    <h3>تلفن</h3>
                                    <p>021-88776655</p>
                                    <p>0912-3456789</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">📧</div>
                                <div>
                                    <h3>ایمیل</h3>
                                    <p>info@lawyer-office.ir</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">📍</div>
                                <div>
                                    <h3>آدرس</h3>
                                    <p>تهران، خیابان ولیعصر، پلاک 123، طبقه 4</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-icon">🕐</div>
                                <div>
                                    <h3>ساعات کاری</h3>
                                    <p>شنبه تا چهارشنبه: 9 صبح تا 6 عصر</p>
                                    <p>پنجشنبه: 9 صبح تا 1 بعدازظهر</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-form-container">
                            {submitted ? (
                                <div className="success-message">
                                    <div className="success-icon">✓</div>
                                    <h3>پیام شما با موفقیت ارسال شد!</h3>
                                    <p>به زودی با شما تماس خواهیم گرفت</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="contact-form">
                                    <h2>فرم تماس</h2>
                                    <div className="form-group">
                                        <label htmlFor="name">نام و نام خانوادگی</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="email">ایمیل</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="phone">تلفن</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="subject">موضوع</label>
                                        <select
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">انتخاب کنید</option>
                                            <option value="criminal">دعاوی کیفری</option>
                                            <option value="civil">دعاوی حقوقی</option>
                                            <option value="business">مشاوره تجاری</option>
                                            <option value="property">املاک</option>
                                            <option value="family">امور خانواده</option>
                                            <option value="other">سایر موارد</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="message">پیام</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows="5"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary btn-full">
                                        ارسال پیام
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
