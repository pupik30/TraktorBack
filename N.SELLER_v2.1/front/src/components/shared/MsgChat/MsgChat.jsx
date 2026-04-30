import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './MsgChat.module.css';

function MsgChat() {
    const [txt, setTxt] = useState('');

    const msgs = [
        { id: 1, text: 'Привет, у меня все ок, а у тебя?', time: '14:59', my: false },
        { id: 2, text: 'У меня все отлично!', time: '14:59', my: true },
        { id: 3, text: 'Посылаю тебе цены на Rav 4, думаю, тебе все понравится', time: '14:59', my: true },
        { id: 4, text: 'Pricing.pdf', time: '14:59', my: true, file: true },
        { id: 5, text: 'Привет, нужно больше информации по авто', time: '14:59', my: false },
        { id: 6, text: 'Когда сможешь сорентировать?', time: '14:59', my: false },
    ];

    return (
        <main className={styles.wrap}>
            <div className={styles.chatHead}>
                <header className={styles.head}>
                    <Link to="/dash/msgs" className={styles.backLink}><button className={styles.backBtn}>Все сообщения</button></Link>
                    <h2 className={styles.chatTitle}>Игорь Игорьевич</h2>
                </header>
            </div>

            <div className={styles.chatArea}>
                <div className={styles.msgs}>
                    {msgs.map(m => (
                        <article key={m.id} className={`${styles.msg} ${m.my ? styles.my : ''}`}>
                            {m.file ? <a href="#" className={styles.file}>📎 {m.text}</a> : <p className={styles.msgText}>{m.text}</p>}
                            <time className={styles.time}>{m.time}</time>
                        </article>
                    ))}
                </div>

                <footer className={styles.inputArea}>
                    <textarea placeholder="Напишите свое сообщение..." value={txt} onChange={e => setTxt(e.target.value)} />
                    <div className={styles.actions}>
                        <button className={styles.attach} type="button">📎 Прикрепить файлы</button>
                        <button className={styles.send} type="button">ОТПРАВИТЬ</button>
                    </div>
                </footer>
            </div>
        </main>
    );
}

export default MsgChat;