import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './MsgList.module.css';

function MsgList() {
    const [sel, setSel] = useState(null);

    const users = [
        { id: 1, name: 'Игорь Игорьевич', msg: 'SCHWARZMUELLER 3Achs Stahl...', time: '19:56', isNew: false },
        { id: 2, name: 'Darrell Steward', msg: 'Opel Movano B Pritsche L3H1 3...', time: '19:05', isNew: true, cnt: 4 },
        { id: 3, name: 'Albert Flores', msg: 'SCHWARZMUELLER 3Achs Stahl...', time: '16:45', isNew: false },
        { id: 4, name: 'Robert Fox', msg: 'Opel Movano B Pritsche L3H1 3...', time: '12:50', isNew: false },
        { id: 5, name: 'Arlene McCoy', msg: 'SCHWARZMUELLER 3Achs Stahl...', time: '20:30', isNew: true, cnt: 2 },
    ];

    return (
        <section className={styles.sect}>
            <header className={styles.top}>
                <input type="checkbox" aria-label="Выбрать все сообщения" />
                <nav className={styles.nav}>
                    <ul className={styles.navList}><li>Пользователь</li><li>Объявления</li></ul>
                    <ul className={styles.navList}><li>Сообщений</li><li>Отправлено</li></ul>
                </nav>
            </header>

            <div className={styles.cont}>
                <div className={styles.usersCol}>
                    <div className={styles.usersList}>
                        {users.map(u => (
                            <Link to="/chat" key={u.id} className={styles.userLink}>
                                <article className={`${styles.userItem} ${sel?.id === u.id ? styles.sel : ''}`} onClick={() => setSel(u)}>
                                    <div className={styles.userInfo}>
                                        <input type="checkbox" aria-label={`Выбрать сообщение от ${u.name}`} />
                                        <div>
                                            <h3 className={styles.userName}>{u.name}</h3>
                                            <p className={styles.userMsg}>{u.msg}</p>
                                        </div>
                                    </div>
                                    <div className={styles.userMeta}>
                                        <time className={styles.userTime}>{u.time}</time>
                                        {u.isNew && <span className={styles.badge}>НОВЫХ {u.cnt}</span>}
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <footer className={styles.delWrap}><button className={styles.delBtn}>Удалить</button></footer>
        </section>
    );
}

export default MsgList;