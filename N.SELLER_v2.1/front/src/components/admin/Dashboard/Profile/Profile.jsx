import { useState, useEffect } from 'react';
import { IoChevronUp, IoChevronDown } from 'react-icons/io5';
import styles from './Profile.module.css';

function Box({ title, children }) {
    const [open, setOpen] = useState(false);
    return (
        <div className={styles.box}>
            <div className={styles.boxClick}>
                <button onClick={() => setOpen(!open)} className={styles.boxBtn} aria-expanded={open}>
                    <h2 className={styles.boxTitle}>{title}</h2>
                    <span className={styles.boxIcon}>{open ? <IoChevronUp /> : <IoChevronDown />}</span>
                </button>
                <div className={`${styles.boxContent} ${open ? styles.open : ''}`}>{children}</div>
            </div>
        </div>
    );
}

function Profile() {
    const [newEmail, setNewEmail] = useState('');
    const [newPass, setNewPass] = useState('');
    const [curEmail, setCurEmail] = useState('');
    const [msg, setMsg] = useState('');
    const token = localStorage.getItem('token');

    useEffect(() => {
        if (!token) return;
        fetch('http://localhost:3000/api/me', { headers: { Authorization: `Bearer ${token}` } })
            .then(res => res.json())
            .then(data => setCurEmail(data.email || ''))
            .catch(err => console.error(err));
    }, [token]);

    const handleUpd = async () => {
        if (!token) { alert('Сначала войдите в систему'); return; }
        try {
            const res = await fetch('http://localhost:3000/api/update_profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({ newEmail, newPassword: newPass }),
            });
            const data = await res.json();
            if (res.ok) {
                setMsg('Данные успешно обновлены');
                if (data.user?.email) setCurEmail(data.user.email);
                setNewEmail(''); setNewPass('');
            } else {
                setMsg(data.error);
            }
        } catch (er) {
            setMsg('Ошибка сервера');
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        window.location.href = '/';
    };

    return (
        <section className={styles.sect}>
            <div className={styles.head}>
                <header className={styles.user}>
                    <h1 className={styles.name}>Профиль OTP Leasing</h1>
                    <button className={styles.logout} onClick={logout}>Выйти из аккаунта</button>
                </header>

                <div className={styles.cont}>
                    <Box title="Настройки аккаунта">
                        <div className={styles.accSet}>
                            <div className={styles.curEmail}>
                                <p className={styles.label}>Ваш E-mail адрес:</p>
                                <span className={styles.emailVal}>{curEmail}</span>
                            </div>
                            <div className={styles.changeBlock}>
                                <h3>Изменить E-mail адрес</h3>
                                <div className={styles.inpGroup}>
                                    <label htmlFor="newEmail">Введите новый E-mail адрес</label>
                                    <input id="newEmail" type="email" className={styles.inp} value={newEmail} onChange={e => setNewEmail(e.target.value)} />
                                </div>
                            </div>
                            <div className={styles.changeBlock}>
                                <h3>Изменить пароль</h3>
                                <div className={styles.inpGroup}>
                                    <label htmlFor="newPass">Введите новый пароль</label>
                                    <input id="newPass" type="password" className={styles.inp} value={newPass} onChange={e => setNewPass(e.target.value)} />
                                </div>
                            </div>
                            <div className={styles.acts}>
                                <button className={styles.save} onClick={handleUpd}>Сохранить изменения</button>
                            </div>
                            {msg && <p className={styles.msg}>{msg}</p>}
                        </div>
                    </Box>

                    <Box title="Изменить контактную информацию">
                        <div className={styles.contact}>
                            <p className={styles.desc}>Тут вы можете поменять информацию про компанию, которую видят ваши клиенты</p>
                            <div className={styles.formGrid}>
                                <div className={styles.col}>
                                    <div className={styles.fld}><label>Название компании</label><input type="text" /></div>
                                    <div className={styles.fld}><label>Город</label><input type="text" /></div>
                                    <div className={styles.fld}><label>Адрес</label><input type="text" /></div>
                                    <div className={styles.fld}><label>Почтовый индекс</label><input type="text" /></div>
                                    <div className={styles.fld}><label>Мобильный телефон</label><input type="tel" /></div>
                                </div>
                                <div className={styles.col}>
                                    <div className={styles.fld}><label>Веб-Сайт</label><input type="url" /></div>
                                    <div className={styles.fld}><label>Время работы</label><input type="text" /></div>
                                    <div className={styles.fld}><label>Контактное лицо</label><input type="text" /></div>
                                    <div className={styles.fld}><label>ФИО</label><input type="text" /></div>
                                    <div className={styles.fld}><label>Мобильный телефон</label><input type="tel" /></div>
                                </div>
                            </div>
                            <div className={styles.acts}><button className={styles.save}>СОХРАНИТЬ ИЗМЕНЕНИЯ</button></div>
                        </div>
                    </Box>

                    <Box title="Изменить информацию о компании">
                        <div className={styles.compInfo}>
                            <p className={styles.desc}>Опишите вашу компанию. Эта информация будет показана на странице продавца</p>
                            <div className={styles.editor}>
                                <div className={styles.toolbar}>
                                    <button type="button" className={styles.toolBtn}><strong>B</strong></button>
                                    <button type="button" className={styles.toolBtn}><em>I</em></button>
                                    <button type="button" className={styles.toolBtn}><u>U</u></button>
                                    <button type="button" className={styles.toolBtn}><s>A</s></button>
                                    <button type="button" className={styles.toolBtn}>H1</button>
                                </div>
                                <div className={styles.editorArea}><textarea placeholder="Описание..." className={styles.textarea} rows={4} /></div>
                            </div>
                            <div className={styles.acts}><button className={styles.save}>СОХРАНИТЬ ИЗМЕНЕНИЯ</button></div>
                        </div>
                    </Box>
                </div>
            </div>
        </section>
    );
}

export default Profile;