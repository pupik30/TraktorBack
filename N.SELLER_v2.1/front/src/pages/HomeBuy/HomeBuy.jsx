import styles from './HomeBuy.module.css';
import { Link } from 'react-router-dom';
import { Pics } from '../../pics';

function HomeBuy() {
    return (
        <section className={styles.wrap}>
            <div className={styles.inner}>
                <div className={styles.searchBlock}>
                    <div className={styles.left}>
                        <ul className={styles.cats}>
                            <li>Транспорт</li>
                            <li>Сельськое хозяйство</li>
                            <li>Строительство</li>
                            <li>Погрузочное оборудованиее</li>
                        </ul>

                        <div className={styles.filters}>
                            <div className={styles.filt}><label>Марка</label><input list="brands" /><datalist id="brands"><option value="Грузовики" /></datalist></div>
                            <div className={styles.filt}><label>Страна</label><input list="countries" /><datalist id="countries"><option value="Франция" /><option value="Италия" /><option value="Германия" /></datalist></div>
                            <div className={styles.filt}><label>Категория</label><input list="cats" /><datalist id="cats"><option value="Renault" /></datalist></div>
                            <div className={styles.filt}><label>Модель</label><input list="models" /><datalist id="models"><option value="Premium 420HP" /><option value="Kangoo Z.E." /></datalist></div>
                            <div className={styles.filt}><label>Год (начиная с)</label><input list="years" /><datalist id="years"><option value="2007" /><option value="2008" /></datalist></div>
                            <div className={styles.filt}><label>Цена до (EUR)</label><input list="prices" /><datalist id="prices"><option value="15000" /></datalist></div>
                            <div className={styles.filt}><label>Пробег до (km)</label><input list="miles" /><datalist id="miles"><option value="210000" /></datalist></div>
                            <div className={styles.filt}><label>Вес до (kg)</label><input list="weights" /><datalist id="weights"><option value="8000" /></datalist></div>
                        </div>

                        <div className={styles.searchBtnWrap}><Link to="/cars"><button>Поиск (3451 результатов)</button></Link></div>
                    </div>

                    <div className={styles.right}>
                        <div><img src="" alt="" /><ul><li>Opel COMBO Airco Elct Ramen Stuurbediening</li><li>Закрытые грузопассажирские автомобили</li></ul>
                            <div><div><img src="" alt="" /><p>Garage van Nierop Netherlands</p></div><p>1 500€</p></div>
                        </div>
                    </div>
                </div>

                <div className={styles.topAds}>
                    <div className={styles.topInner}><h2>Топ объявления</h2><div className={styles.adGrid}><div className={styles.adCard}><img src="" alt="" /><p></p><div><div><img src="" alt="" /><p>Netherlands</p></div><p>1500$</p></div></div></div><button>больше объявлений</button></div>
                </div>

                <div className={styles.sellers}>
                    <div className={styles.sellInner}>
                        <div className={styles.sellLeft}><div className={styles.sellText}><h2>Наши продавцы</h2><p>Мы работаем только с лучшимы игроками на рынке. Безопасность сделки обеспечена</p></div><button>показать всех</button></div>
                        <div className={styles.sellRight}><img src={Pics.sell} alt="" /></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HomeBuy;