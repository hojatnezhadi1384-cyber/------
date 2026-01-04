import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('لطفاً تمام فیلدها را پر کنید');
            return;
        }

        const success = login(email, password);
        if (success) {
            navigate('/dashboard');
        } else {
            setError('ایمیل یا رمز عبور اشتباه است');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-background"></div>
            <div className="auth-card">
                <div className="auth-header">
                    <h1>ورود به حساب کاربری</h1>
                    <p>به دفتر وکالت خوش آمدید</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {error && <div className="error-message">{error}</div>}

                    <div className="form-group">
                        <label htmlFor="email">ایمیل</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="example@email.com"
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">رمز عبور</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="********"
                            autoComplete="current-password"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-full">
                        ورود
                    </button>
                </form>

                <div className="auth-footer">
                    <p>حساب کاربری ندارید؟</p>
                    <Link to="/register" className="auth-link">
                        ثبت‌نام کنید
                    </Link>
                </div>
            </div>
        </div>
    );
}
