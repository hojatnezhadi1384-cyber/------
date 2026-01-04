import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const submitHandler = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('لطفاً تمام فیلدها را پر کنید');
            return;
        }

        const result = await login(email, password);

        if (result.success) {
            // دریافت اطلاعات کاربر ذخیره شده برای هدایت به مسیر درست
            const savedUser = JSON.parse(localStorage.getItem('user'));
            if (savedUser && savedUser.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/dashboard');
            }
        } else {
            setError('ایمیل یا رمز عبور اشتباه است');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">ورود به سیستم</h2>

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

                <form onSubmit={submitHandler} className="form">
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
                            placeholder="رمز عبور خود را وارد کنید"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>
                        ورود ►
                    </button>
                </form>

                <div className="auth-link">
                    حساب کاربری ندارید؟ <Link to="/register">ثبت‌نام کنید</Link>
                </div>
            </div>
        </div>
    );
}
