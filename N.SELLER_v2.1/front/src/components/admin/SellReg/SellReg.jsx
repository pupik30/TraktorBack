import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import styles from './SellReg.module.css';

function SellReg() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: '',
        password: '',
        comp: '',
        country: '',
        city: '',
        addr: '',
        zip: '',
        workTel: '',
        site: '',
        fio: '',
        tel: '',
    });

    const [load, setLoad] = useState(false);
    const [err, setErr] = useState('');
    const [ok, setOk] = useState('');

    const handleCh = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        setErr('');
    };

    const handleSub = async (e) => {
        e.preventDefault();
        setLoad(true);
        setErr('');
        setOk('');

        if (!form.email || !form.password || !form.comp) {
            setErr('Email, пароль и название компании обязательны');
            setLoad(false);
            return;
        }

        try {
            await axios.post('http://localhost:3000/api/registration_seller', {
                email: form.email,
                password: form.password,
                name_company: form.comp,
                country: form.country,
                city: form.city,
                adress: form.addr,
                poch_index: form.zip,
                work_number: form.workTel,
                web_site: form.site,
                initials: form.fio,
                number: form.tel,
            });

            setOk('Регистрация успешна! Через 2 секунды вы будете перенаправлены...');
            setForm({
                email: '', password: '', comp: '', country: '', city: '',
                addr: '', zip: '', workTel: '', site: '', fio: '', tel: '',
            });

            setTimeout(() => navigate('/dash'), 2000);
        } catch (er) {
            setErr(er.response?.data?.error || 'Ошибка при регистрации');
        } finally {
            setLoad(false);
        }
    };

    return (
        <main className={styles.wrap}>
            <div className={styles.box}>
                <section className={styles.inner}>
                    <header className={styles.head}>
                        <h1 className={styles.title}>Регистрация продавца</h1>
                        <p className={styles.sub}>Заполните указанные поля, чтобы создать аккаунт продавца</p>
                    </header>

                    {err && <div className={styles.err} role="alert">{err}</div>}
                    {ok && <div className={styles.ok} role="status">{ok}</div>}

                    <form onSubmit={handleSub} className={styles.form} noValidate>
                        <fieldset className={styles.block}>
                            <legend className={styles.legend}>Аккаунт</legend>
                            <div className={styles.row2}>
                                <div className={styles.field}>
                                    <label htmlFor="email" className={styles.label}>E-mail <span>*</span></label>
                                    <input type="email" id="email" name="email" className={styles.input} value={form.email} onChange={handleCh} required autoComplete="email" />
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="password" className={styles.label}>Пароль <span>*</span></label>
                                    <input type="password" id="password" name="password" className={styles.input} value={form.password} onChange={handleCh} required autoComplete="new-password" />
                                </div>
                            </div>
                        </fieldset>

                        <fieldset className={styles.block}>
                            <legend className={styles.legend}>Про компанию</legend>
                            <div className={styles.grid2}>
                                <div className={styles.field}>
                                    <label htmlFor="comp" className={styles.label}>Название компании <span>*</span></label>
                                    <input type="text" id="comp" name="comp" className={styles.input} value={form.comp} onChange={handleCh} required autoComplete="organization" />
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="country" className={styles.label}>Страна</label>
                                    <input type="text" id="country" name="country" className={styles.input} value={form.country} onChange={handleCh} autoComplete="country" />
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="city" className={styles.label}>Город</label>
                                    <input type="text" id="city" name="city" className={styles.input} value={form.city} onChange={handleCh} autoComplete="address-level2" />
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="addr" className={styles.label}>Адрес</label>
                                    <input type="text" id="addr" name="addr" className={styles.input} value={form.addr} onChange={handleCh} autoComplete="street-address" />
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="zip" className={styles.label}>Почтовый индекс</label>
                                    <input type="text" id="zip" name="zip" className={styles.input} value={form.zip} onChange={handleCh} autoComplete="postal-code" />
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="workTel" className={styles.label}>Рабочий телефон <span>*</span></label>
                                    <input type="tel" id="workTel" name="workTel" className={styles.input} value={form.workTel} onChange={handleCh} required autoComplete="tel" />
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="site" className={styles.label}>Веб-сайт</label>
                                    <input type="url" id="site" name="site" className={styles.input} value={form.site} onChange={handleCh} autoComplete="url" />
                                </div>
                            </div>
                        </fieldset>

                        <fieldset className={styles.block}>
                            <legend className={styles.legend}>Контактное лицо</legend>
                            <div className={styles.row2}>
                                <div className={styles.field}>
                                    <label htmlFor="fio" className={styles.label}>ФИО <span>*</span></label>
                                    <input type="text" id="fio" name="fio" className={styles.input} value={form.fio} onChange={handleCh} required autoComplete="name" />
                                </div>
                                <div className={styles.field}>
                                    <label htmlFor="tel" className={styles.label}>Номер телефона <span>*</span></label>
                                    <input type="tel" id="tel" name="tel" className={styles.input} value={form.tel} onChange={handleCh} required autoComplete="tel" />
                                </div>
                            </div>
                        </fieldset>

                        <div className={styles.checkWrap}>
                            <input id="agree" type="checkbox" className={styles.check} required />
                            <label htmlFor="agree" className={styles.agree}>
                                Авторизуясь, Вы принимаете{' '}
                                <span className={styles.green}>Условия использования</span> и{' '}
                                <span className={styles.green}>Заявление о конфиденциальности</span> NOVO
                            </label>
                        </div>

                        <button type="submit" className={styles.btn} disabled={load}>
                            {load ? 'Регистрация...' : 'Продолжить'}
                        </button>

                        <div className={styles.loginLink}>
                            Уже есть аккаунт?{' '}
                            <Link to="/login" className={styles.green}>Войти</Link>
                        </div>
                    </form>
                </section>
            </div>
        </main>
    );
}

export default SellReg;