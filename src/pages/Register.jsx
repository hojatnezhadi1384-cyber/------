import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();
    const { register } = useAuth();

    const submitHandler = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess(false);

        if (!email || !password || !confirmPassword || !name) {
            setError('لطفاً تمام فیلدها را پر کنید');
            return;
        }

        if (password !== confirmPassword) {
            setError('رمز عبور و تکرار آن یکسان نیستند');
            return;
        }

        if (password.length < 6) {
            setError('رمز عبور باید حداقل 6 کاراکتر باشد');
            return;
        }

        const result = await register(email, password, name);

        if (result.success) {
            setSuccess(true);
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } else {
            setError('خطا در ثبت‌نام. لطفاً دوباره تلاش کنید');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">ثبت‌نام</h2>

                {error && (
                    <div style={{
                        padding: '1rem',
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid var(--error)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--error)',
                        marginBottom: '1.5rem',
                        textAlign: 'center'
                    }}>
                        {error}
                    </div>
                )}

                {success && (
                    <div style={{
                        padding: '1rem',
                        background: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid var(--success)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--success)',
                        marginBottom: '1.5rem',
                        textAlign: 'center'
                    }}>
                        ثبت‌نام موفق! در حال انتقال به صفحه ورود...
                    </div>
                )}

                <form onSubmit={submitHandler} className="form">
                    <div className="form-group">
                        <label className="label">نام و نام خانوادگی</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="نام خود را وارد کنید"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">ایمیل</label>
                        <input
                            type="email"
                            className="input"
                            placeholder="example@email.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">رمز عبور</label>
                        <input
                            type="password"
                            className="input"
                            placeholder="حداقل 6 کاراکتر"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">تکرار رمز عبور</label>
                        <input
                            type="password"
                            className="input"
                            placeholder="رمز عبور را دوباره وارد کنید"
                            value={confirmPassword}
                            onChange={e => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>
                        ثبت‌نام ►
                    </button>
                </form>

                <div className="auth-link">
                    حساب کاربری دارید؟ <Link to="/login">وارد شوید</Link>
                </div>
            </div>
        </div>
    );
}
