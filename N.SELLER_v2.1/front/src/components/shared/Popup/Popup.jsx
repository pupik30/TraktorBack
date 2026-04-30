import { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Popup.module.css';

function Popup({ isOpen, onClose, onSuccess }) {
    const [form, setForm] = useState({ name: '', phone: '', email: '' });
    const [load, setLoad] = useState(false);
    const [err, setErr] = useState(null);
    const [ok, setOk] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setForm({ name: '', phone: '', email: '' });
            setErr(null);
            setOk(false);
        }
    }, [isOpen]);

    const handleCh = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        setErr(null);
    };

    const formatPhone = (val) => {
        const num = val.replace(/\D/g, '').slice(0, 11);
        if (!num) return '';
        let f = '+7';
        if (num.length > 1) f += ' (' + num.substring(1, 4);
        if (num.length >= 5) f += ') ' + num.substring(4, 7);
        if (num.length >= 8) f += '-' + num.substring(7, 9);
        if (num.length >= 10) f += '-' + num.substring(9, 11);
        return f;
    };

    const handlePhone = (e) => setForm(prev => ({ ...prev, phone: formatPhone(e.target.value) }));

    const handleSub = async (e) => {
        e.preventDefault();
        setLoad(true);
        setErr(null);
        try {
            const res = await axios.post('http://localhost:3000/api/users', form);
            setOk(true);
            setTimeout(() => {
                setOk(false);
                setForm({ name: '', phone: '', email: '' });
                onClose();
                if (onSuccess) onSuccess(res.data);
            }, 2000);
        } catch (er) {
            setErr(er.response?.data?.error || 'Ошибка при отправке');
        } finally {
            setLoad(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
            <div className={styles.pop} onClick={e => e.stopPropagation()}>
                <button className={styles.close} onClick={onClose} aria-label="Закрыть окно">×</button>

                <header className={styles.head}>
                    <h2 className={styles.title}>Мы свяжемся с вами в ближайшее время</h2>
                    <p className={styles.sub}>Впишите свои данные и мы перезвоним вам для создания личного тарифного плана</p>
                </header>

                {ok ? (
                    <div className={styles.ok} role="status">
                        <div className={styles.okIcon}>✓</div>
                        <p>Данные успешно отправлены!</p>
                    </div>
                ) : (
                    <form className={styles.form} onSubmit={handleSub} noValidate>
                        <div className={styles.field}><input type="text" name="name" value={form.name} onChange={handleCh} placeholder="Ваше имя" required disabled={load} autoComplete="name" /></div>
                        <div className={styles.field}><input type="email" name="email" value={form.email} onChange={handleCh} placeholder="E-mail адрес" required disabled={load} autoComplete="email" /></div>
                        <div className={styles.field}><input type="tel" name="phone" value={form.phone} onChange={handlePhone} placeholder="Номер телефона" required disabled={load} autoComplete="tel" /></div>
                        {err && <div className={styles.err} role="alert">{err}</div>}
                        <button type="submit" className={styles.btn} disabled={load} aria-busy={load}>Перезвоните мне!</button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Popup;