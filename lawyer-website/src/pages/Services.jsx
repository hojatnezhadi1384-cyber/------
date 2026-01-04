import './Services.css';

export default function Services() {
    const services = [
        {
            title: 'دعاوی کیفری',
            icon: '⚖️',
            description: 'دفاع تخصصی در کلیه دعاوی کیفری شامل قتل، ضرب و جرح، تصادفات، جرائم سایبری و...',
            features: ['دفاع در دادگاه', 'تهیه لایحه دفاعیه', 'پیگیری پرونده']
        },
        {
            title: 'دعاوی حقوقی',
            icon: '📋',
            description: 'پیگیری امور حقوقی شامل مطالبات، قراردادها، معاملات و دعاوی مالکیت',
            features: ['تنظیم دادخواست', 'پیگیری اجرایی', 'مشاوره حقوقی']
        },
        {
            title: 'مشاوره تجاری',
            icon: '🏢',
            description: 'مشاوره حقوقی در امور شرکت‌ها، قراردادهای تجاری، ثبت برند و مالکیت فکری',
            features: ['ثبت شرکت', 'قراردادهای تجاری', 'مالکیت معنوی']
        },
        {
            title: 'املاک و مستغلات',
            icon: '🏠',
            description: 'خدمات حقوقی در زمینه خرید و فروش، اجاره، تخلیه و دعاوی ملکی',
            features: ['تنظیم قرارداد', 'انتقال سند', 'دعاوی تخلیه']
        },
        {
            title: 'امور خانواده',
            icon: '👨‍👩‍👧',
            description: 'رسیدگی به دعاوی طلاق، مهریه، حضانت فرزند و نفقه',
            features: ['طلاق توافقی', 'مطالبه مهریه', 'حضانت فرزند']
        },
        {
            title: 'تنظیم قرارداد',
            icon: '📝',
            description: 'تهیه و تنظیم انواع قراردادهای حقوقی، تجاری و استخدامی',
            features: ['قراردادهای کاری', 'قراردادهای تجاری', 'توافقنامه‌ها']
        }
    ];

    return (
        <div className="services-page">
            <section className="services-hero">
                <div className="container">
                    <h1>خدمات حقوقی ما</h1>
                    <p>ارائه خدمات تخصصی حقوقی با بیش از 15 سال تجربه</p>
                </div>
            </section>

            <section className="services-list">
                <div className="container">
                    {services.map((service, index) => (
                        <div key={index} className="service-detail-card">
                            <div className="service-detail-icon">{service.icon}</div>
                            <div className="service-detail-content">
                                <h2>{service.title}</h2>
                                <p>{service.description}</p>
                                <ul className="service-features">
                                    {service.features.map((feature, i) => (
                                        <li key={i}>✓ {feature}</li>
                                    ))}
                                </ul>
                                <button className="btn btn-primary">درخواست مشاوره</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
