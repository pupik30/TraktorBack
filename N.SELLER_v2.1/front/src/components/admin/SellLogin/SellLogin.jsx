import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import styles from './SellLogin.module.css';

function SellLogin() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [err, setErr] = useState('');
    const [load, setLoad] = useState(false);

    const handleCh = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        setErr('');
    };

    const handleSub = async (e) => {
        e.preventDefault();
        setLoad(true);
        setErr('');

        if (!form.email || !form.password) {
            setErr('Email и пароль обязательны');
            setLoad(false);
            return;
        }

        try {
            const res = await axios.post('http://localhost:3000/api/login', form);
            const { token, user } = res.data;
            localStorage.setItem('token', token);
            localStorage.setItem('userEmail', user.email);
            navigate('/dash');
        } catch (er) {
            setErr(er.response?.data?.error || 'Ошибка при входе');
        } finally {
            setLoad(false);
        }
    };

    return (
        <main className={styles.wrap}>
            <div className={styles.box}>
                <header className={styles.head}>
                    <h1 className={styles.title}>Вход для продавцов</h1>
                    <p className={styles.sub}>Введите email и пароль, чтобы войти в систему</p>
                </header>

                {err && <div className={styles.err} role="alert">{err}</div>}

                <form onSubmit={handleSub} className={styles.form} noValidate>
                    <div className={styles.field}>
                        <label htmlFor="email" className={styles.label}>Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className={styles.input}
                            value={form.email}
                            onChange={handleCh}
                            required
                            autoComplete="email"
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="password" className={styles.label}>Пароль</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className={styles.input}
                            value={form.password}
                            onChange={handleCh}
                            required
                            autoComplete="current-password"
                        />
                    </div>

                    <button type="submit" className={styles.btn} disabled={load}>
                        {load ? 'Вход...' : 'Войти'}
                    </button>
                </form>

                <p className={styles.linkText}>
                    Нет аккаунта?{' '}
                    <Link to="/reg" className={styles.link}>Зарегистрироваться</Link>
                </p>
            </div>
        </main>
    );
}

export default SellLogin;