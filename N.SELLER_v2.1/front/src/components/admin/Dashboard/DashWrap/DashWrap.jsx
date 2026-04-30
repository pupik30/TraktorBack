import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useMemo } from 'react';
import { Pics } from '../../../../pics';
import styles from './DashWrap.module.css';
import HeadSell from '../../../shared/HeadSell/HeadSell';
import Footer from '../../../shared/Footer/Footer';

function DashWrap() {
    const loc = useLocation();

    const pageTitle = useMemo(() => {
        switch (loc.pathname) {
            case '/dash': return 'Мои объявления';
            case '/dash/msgs': return 'Сообщения';
            case '/dash/price': return 'Управление подпиской';
            case '/dash/prof': return 'Настройки профиля';
            default: return 'Мои объявления';
        }
    }, [loc]);

    return (
        <>
            <HeadSell />
            <nav className={styles.nav} aria-label="Навигация по личному кабинету">
                <div className={styles.navInner}>
                    <h1 className={styles.title}>{pageTitle}</h1>
                    <ul className={styles.menu}>
                        <li className={styles.menuItem}>
                            <NavLink to="/dash" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link} end>Мои объявления</NavLink>
                        </li>
                        <li className={styles.menuItem}>
                            <NavLink to="/dash/msgs" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>Сообщения <span className={styles.badge}>(4 новых)</span></NavLink>
                        </li>
                        <li className={styles.menuItem}>
                            <NavLink to="/dash/price" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>Управление подпиской</NavLink>
                        </li>
                        <li className={styles.menuItem}>
                            <img src={Pics.sett} alt="" className={styles.icon} />
                            <NavLink to="/dash/prof" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>Настройки профиля</NavLink>
                        </li>
                    </ul>
                </div>
            </nav>
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    );
}

export default DashWrap;