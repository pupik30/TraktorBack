import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pics } from '../../pics';
import styles from './HomeSell.module.css';
import Popup from '../../components/shared/Popup/Popup';

function HomeSell() {
    const [plans, setPlans] = useState([]);
    const [showPop, setShowPop] = useState(false);

    useEffect(() => {
        fetch('http://localhost:3000/api/tariffs')
            .then(res => res.json())
            .then(data => setPlans(data))
            .catch(err => console.error('Ошибка загрузки тарифов:', err));
    }, []);

    const openPop = (e) => {
        e.preventDefault();
        setShowPop(true);
    };

    const closePop = () => setShowPop(false);

    return (
        <>
            <header className={styles.topBar}>
                <div className={styles.topInner}>
                    <Link to="/buy">
                        <h2 className={styles.logo}>N<span className={styles.green}>.</span>SELLER</h2>
                    </Link>

                    <nav>
                        <ul className={styles.menu}>
                            <li className={styles.menuItem}><a href="#market" className={styles.menuLink}>Маркетплейс</a></li>
                            <li className={styles.menuItem}><a href="#about" className={styles.menuLink}>Про нас</a></li>
                            <li className={styles.menuItem}><a href="#plus" className={styles.menuLink}>Преимущества</a></li>
                            <li className={styles.menuItem}><a href="#price" className={styles.menuLink}>Тарифы</a></li>
                        </ul>
                    </nav>

                    <Link to="/login" className={styles.enterBtn}>Войти</Link>
                </div>
            </header>

            <main>
                <section className={styles.hero}>
                    <div className={styles.heroInner}>
                        <div className={styles.heroTextWrap}>
                            <div className={styles.heroText}>
                                <h4 className={styles.heroSub}>Novo - маркетплейс техники</h4>
                                <p className={styles.heroTitle}>Продавай технику быстро и удобно!</p>
                            </div>
                            <button className={styles.cta} onClick={openPop}>стать продавцом на Novo</button>
                        </div>
                    </div>
                </section>

                <section className={styles.about} id="about">
                    <div className={styles.aboutInner}>
                        <div className={styles.aboutHead}>
                            <h4 className={styles.aboutSub}>Про компанию</h4>
                            <h2 className={styles.aboutTitle}>NOVO - торговая площадка коммерческого транспорта и тяжелой техники</h2>
                        </div>

                        <div className={styles.cardRow}>
                            <article className={styles.card}><img src={Pics.h1} alt="" /><p className={styles.cardTag}>Коммерческий транспорт</p></article>
                            <article className={styles.card}><img src={Pics.h2} alt="" /><p className={styles.cardTag}>Сельхоз техника</p></article>
                            <article className={styles.card}><img src={Pics.h3} alt="" /><p className={styles.cardTag}>Строительная техника</p></article>
                            <article className={styles.card}><img src={Pics.h4} alt="" /><p className={styles.cardTag}>Складское оборудование</p></article>
                        </div>
                    </div>
                </section>

                <section className={styles.plus} id="plus">
                    <div className={styles.plusInner}>
                        <div className={styles.plusList}>
                            <p className={styles.plusItem}>Понятный мессенджер</p>
                            <p className={styles.plusItem}>Удобный дизайн</p>
                            <p className={styles.plusItem}>Круглосуточная поддержка</p>
                        </div>

                        <figure className={styles.stack}>
                            <div className={styles.l1}><img src={Pics.f1} alt="" /></div>
                            <div className={styles.l2}><img src={Pics.f2l} alt="" /><img src={Pics.f2r} alt="" /></div>
                            <div className={styles.l3}><img src={Pics.f3l} alt="" /><img src={Pics.f3r} alt="" /></div>
                        </figure>
                    </div>
                </section>

                <section className={styles.price} id="price">
                    <div className={styles.priceInner}>
                        <div className={styles.priceTop}>
                            <p className={styles.priceSub}>Тарифы и цены</p>
                            <h2 className={styles.priceMainTitle}>Стань продавцом сегодня и получи 10 объявлений бесплатно!</h2>

                            <div className={styles.planRow}>
                                {plans.map(p => (
                                    <article key={p.id} className={styles.planCard}>
                                        <div className={styles.planIcon}>
                                            <img src={p.icon_tariff} alt="" />
                                            <h3 className={styles.planName}>{p.plan}</h3>
                                        </div>
                                        <div className={styles.planPriceWrap}>
                                            <p className={styles.planPrice}>{p.price}</p>
                                            <p className={styles.planLimit}>{p.limit}</p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>

                        <div className={styles.priceCta}>
                            <img src={Pics.iph} alt="" className={styles.ctaImg} />
                            <div className={styles.ctaBox}>
                                <div className={styles.ctaInner}>
                                    <h2 className={styles.ctaTitle}>Хотите размещать больше 50-ти объявлений в месяц?</h2>
                                    <p className={styles.ctaDesc}>Мы предложим индивидуальные условия сотрудничества!</p>
                                    <button className={styles.ctaBtn}>отдел продаж</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.steps}>
                    <div className={styles.stepsInner}>
                        <h2 className={styles.stepsTitle}>Начать продавать легко!</h2>

                        <div className={styles.stepList}>
                            <div className={styles.stepRight}>
                                <img src={Pics.reg} alt="" className={styles.stepImg} />
                                <div className={styles.stepInfo}><p className={styles.stepNum}>Шаг первый</p><h4 className={styles.stepName}>Регистрация</h4></div>
                            </div>
                            <div className={styles.stepLeft}>
                                <div className={styles.stepInfo}><p className={styles.stepNum}>Шаг второй</p><h4 className={styles.stepName}>Выбор пакета</h4></div>
                                <img src={Pics.pack} alt="" className={styles.stepImg} />
                            </div>
                            <div className={styles.stepRight}>
                                <img src={Pics.adv} alt="" className={styles.stepImg} />
                                <div className={styles.stepInfo}><p className={styles.stepNum}>Шаг третий</p><h4 className={styles.stepName}>Размещение объявления</h4></div>
                            </div>
                        </div>

                        <div className={styles.linkWrap} onClick={openPop}>
                            <button className={styles.cta}>стать продавцом</button>
                        </div>
                    </div>
                </section>
            </main>

            <Popup isOpen={showPop} onClose={closePop} onSuccess={(d) => console.log('Успех:', d)} />
        </>
    );
}

export default HomeSell;