import styles from './HeadSell.module.css';
import { Pics } from '../../../pics';
import { Link } from 'react-router-dom';

function HeadSell() {
    const goBuy = () => {
        window.location.href = '/buy';
    };

    return (
        <header className={styles.head}>
            <div className={styles.inner}>
                <div className={styles.left}>
                    <Link to="/">
                        <h2 className={styles.logo}>NOVO SELLER</h2>
                    </Link>
                    <div className={styles.lang}>
                        <span>Язык</span>
                        <img src={Pics.arrD} alt="" className={styles.arr} />
                    </div>
                    <div className={styles.curr}>
                        <span>Валюта</span>
                        <img src={Pics.arrD} alt="" className={styles.arr} />
                    </div>
                </div>

                <button className={styles.btn} onClick={goBuy}>
                    Перейти на NOVO
                </button>
            </div>
        </header>
    );
}

export default HeadSell;