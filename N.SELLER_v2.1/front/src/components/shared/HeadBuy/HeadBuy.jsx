import styles from './HeadBuy.module.css';
import { Pics } from '../../../pics';
import { Link } from 'react-router-dom';

function HeadBuy() {
    return (
        <header className={styles.head}>
            <div className={styles.inner}>
                <div className={styles.left}>
                    <Link to="/" className={styles.logoLink}>
                        <h2 className={styles.logo}>NOVO</h2>
                    </Link>

                    <div className={styles.lang}>
                        <span className={styles.txt}>Язык</span>
                        <img src={Pics.arrD} alt="Выбрать язык" className={styles.arr} />
                    </div>

                    <div className={styles.curr}>
                        <span className={styles.txt}>Евро</span>
                        <img src={Pics.arrD} alt="Выбрать валюту" className={styles.arr} />
                    </div>

                    <div className={styles.search}>
                        <span className={styles.txt}>Поиск</span>
                    </div>
                </div>

                <div className={styles.right}>
                    <button className={styles.profBtn}>Мой профиль</button>
                    <Link to="/reg" className={styles.sellBtn}>
                        Стать продавцом
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default HeadBuy;