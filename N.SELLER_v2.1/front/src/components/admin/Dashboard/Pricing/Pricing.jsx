import { useState, useEffect } from 'react';
import styles from './Pricing.module.css';

function Pricing() {
    const [plans, setPlans] = useState([]);
    const [load, setLoad] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3000/api/tariffs')
            .then(res => res.json())
            .then(data => { setPlans(data); setLoad(false); })
            .catch(err => { console.error('Ошибка загрузки тарифов:', err); setLoad(false); });
    }, []);

    if (load) return <div className={styles.load}>Загрузка...</div>;

    const starter = plans.find(t => t.id === 1);
    const others = plans.filter(t => t.id === 2 || t.id === 3);

    return (
        <main className={styles.wrap}>
            <div className={styles.inner}>
                <section className={styles.starterSec}>
                    <h2 className={styles.sectTitle}>Ваш тарифный план:</h2>
                    <div className={styles.starterRow}>
                        {starter && <Card item={starter} type="starter" />}
                        <div className={styles.dates}>
                            <div className={styles.payInfo}>
                                <div className={styles.date}><h4>Оплачено:</h4><p>15.10.2020</p></div>
                                <div className={styles.date}><h4>Действителен до:</h4><p>15.10.2020</p></div>
                            </div>
                            <div className={styles.notice}>
                                <p>* Вы выбрали бесплатный пакет Starter, который действует до <span className={styles.hl}>15.10.2021.</span> С <span className={styles.hl}>15.09.21</span> этот пакет будет стоить <span className={styles.hl}>499 гривен / месяц</span></p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.otherSec}>
                    <h2 className={styles.sectTitle}>Другие тарифные планы:</h2>
                    <div className={styles.otherRow}>
                        {others.map(p => <Card key={p.id} item={p} type="other" />)}
                        <div className={styles.contactBox}>
                            <h3>Для размещения более 50-ти объявлений в месяц, свяжитесь с отделом продаж</h3>
                            <button className={styles.contactBtn}><span>отдел продаж</span></button>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

function Card({ item, type }) {
    return (
        <article className={`${styles.card} ${styles[type]}`}>
            <header className={styles.cardHead}>
                <img src={`/${item.icon_tariff}`} alt="" />
                <h3 className={styles.cardTitle}>{item.plan}</h3>
            </header>
            <div className={styles.cardBody}>
                <div className={styles.priceBlock}><span className={styles.price}>{item.price}</span></div>
                <p className={styles.limit}>{item.limit}</p>
                {item.dollar && <p className={styles.sub}>${item.dollar} {item.month}</p>}
            </div>
        </article>
    );
}

export default Pricing;