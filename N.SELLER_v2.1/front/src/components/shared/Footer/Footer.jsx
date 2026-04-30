import styles from './Footer.module.css';
import { Pics } from '../../../pics';

function Footer() {
    return (
        <footer className={styles.foot}>
            <div className={styles.inner}>
                <div className={styles.top}>
                    <div className={styles.logoBox}>
                        <h2 className={styles.logo}>N O V O</h2>
                        <p className={styles.desc}>Маркетплейс коммерчиского транспорта и тяжелой техники</p>
                    </div>

                    <div className={styles.links}>
                        <h4 className={styles.title}>Покупателю</h4>
                        <div className={styles.row}>
                            <p className={styles.link}>Служба поддержки</p>
                            <p className={styles.link}>Стать продавцом</p>
                        </div>
                    </div>

                    <div className={styles.social}>
                        <h4 className={styles.title}>Следите за нами</h4>
                        <div className={styles.icons}>
                            <a href="/" aria-label="Facebook">
                                <img src={Pics.fb} alt="Facebook" />
                            </a>
                            <a href="/" aria-label="Instagram">
                                <img src={Pics.ig} alt="Instagram" />
                            </a>
                            <a href="/" aria-label="YouTube">
                                <img src={Pics.yt} alt="YouTube" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <h3 className={styles.copy}>© 2019–2020 Группа компаний «NOVO»</h3>
                </div>
            </div>
        </footer>
    );
}

export default Footer;