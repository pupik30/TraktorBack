import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Pics } from '../../../../pics';
import styles from './MyAds.module.css';
import AddAd from '../AddAd/AddAd';

function MyAds() {
    const [ads, setAds] = useState([]);
    const [mode, setMode] = useState('list');
    const [searchTerm, setSearchTerm] = useState('');

    const loadAds = () => {
        const token = localStorage.getItem('token');
        fetch('http://localhost:3000/api/car', {
            headers: token ? { Authorization: `Bearer ${token}` } : {}
        })
            .then(res => {
                if (res.status === 401) {
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                    return [];
                }
                return res.json();
            })
            .then(data => setAds(data))
            .catch(err => console.log('Ошибка загрузки:', err));
    };

    useEffect(() => {
        if (mode === 'list') loadAds();
    }, [mode]);

    const handleAdd = () => {
        setMode('add');
    };

    const handleCancel = () => {
        setMode('list');
    };

    const handleOk = () => {
        setMode('list');
        loadAds();
    };

    const delAd = (id) => {
        const token = localStorage.getItem('token');
        
        if (!token) {
            alert('Необходимо войти в систему');
            window.location.href = '/login';
            return;
        }
        
        if (window.confirm('Точно удалить это объявление?')) {
            fetch(`http://localhost:3000/api/car/${id}`, {
                method: 'DELETE',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })
                .then(res => {
                    if (res.status === 401) {
                        alert('Сессия истекла. Войдите заново');
                        localStorage.removeItem('token');
                        window.location.href = '/login';
                        return;
                    }
                    if (res.ok) {
                        setAds(ads.filter(car => car.id !== id));
                        alert('Объявление удалено!');
                    } else {
                        alert('Ошибка при удалении');
                    }
                })
                .catch(err => {
                    console.log('Ошибка:', err);
                    alert('Не получилось удалить');
                });
        }
    };

    // Фильтрация объявлений по поиску
    const filteredAds = ads.filter(item => {
        const search = searchTerm.toLowerCase();
        return (
            item.name_car?.toLowerCase().includes(search) ||
            item.brand?.toLowerCase().includes(search) ||
            item.model?.toLowerCase().includes(search) ||
            item.category?.toLowerCase().includes(search) ||
            item.seller_name?.toLowerCase().includes(search)
        );
    });

    // Функция для безопасного получения URL картинки
    const getImageUrl = (item) => {
        if (item.img_car && item.img_car !== 'null' && item.img_car !== 'undefined') {
            return item.img_car;
        }
        return `https://picsum.photos/300/200?random=${item.id}`;
    };

    return (
        <section className={styles.sect}>
            <div className={styles.wrap}>
                {mode === 'list' ? (
                    <h2 className={styles.title}>
                        Использовано объявлений: <span className={styles.count}>{ads.length}/10</span>
                    </h2>
                ) : (
                    <h2 className={styles.title}>Добавление нового объявления</h2>
                )}

                {mode === 'list' && (
                    <div className={styles.searchBar}>
                        <img src={Pics.srch} alt="Поиск" className={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Поиск по объявлениям"
                            className={styles.searchInput}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            aria-label="Поиск по объявлениям"
                        />
                        <button className={styles.addBtn} onClick={handleAdd}>
                            <span>+ ДОБАВИТЬ ОБЪЯВЛЕНИЕ</span>
                        </button>
                    </div>
                )}

                {mode === 'list' ? (
                    <>
                        {filteredAds.length === 0 ? (
                            <div className={styles.empty}>
                                {ads.length === 0 
                                    ? 'У вас пока нет объявлений. Создайте первое!' 
                                    : 'Ничего не найдено по вашему запросу'}
                            </div>
                        ) : (
                            <div className={styles.grid}>
                                {filteredAds.map(item => (
                                    <article className={styles.card} key={item.id}>
                                        <div className={styles.cardInner}>
                                            <figure className={styles.imgWrap}>
                                                <img 
                                                    src={getImageUrl(item)} 
                                                    alt={item.name_car || item.brand + ' ' + item.model}
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = `https://picsum.photos/300/200?random=${item.id}`;
                                                    }}
                                                />
                                            </figure>
                                            <header className={styles.cardHead}>
                                                <p className={styles.bodyType}>
                                                    {item.body_type || item.category || 'Грузовик'}
                                                </p>
                                                <h3 className={styles.carName}>
                                                    {item.name_car || `${item.brand} ${item.model}`}
                                                </h3>
                                            </header>
                                            <ul className={styles.specs}>
                                                <li className={styles.spec}>{item.years_car || item.year || '—'}</li>
                                                <li className={styles.spec}>{item.size_car || '—'}</li>
                                                <li className={styles.spec}>
                                                    {item.distance_traveled || item.mileage || '—'}
                                                </li>
                                            </ul>
                                            <footer className={styles.cardFoot}>
                                                <div className={styles.sellerRow}>
                                                    <div className={styles.loc}>
                                                        <img src={Pics.loc} alt="" />
                                                        <div className={styles.sellerInfo}>
                                                            <p className={styles.sellerName}>
                                                                {item.seller_name || 'Продавец'}
                                                            </p>
                                                            <p className={styles.sellerCountry}>
                                                                {item.seller_country || item.country || '—'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className={styles.priceBlock}>
                                                        <p className={styles.price}>
                                                            {item.price || '0'}
                                                            <span className={styles.curr}>€</span>
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className={styles.actions}>
                                                    <Link to="/edit" className={styles.editLink}>
                                                        <button className={styles.editBtn}>Редактировать</button>
                                                    </Link>
                                                    <button 
                                                        className={styles.delBtn} 
                                                        onClick={() => delAd(item.id)}
                                                        aria-label="Удалить объявление"
                                                    >
                                                        <img src={Pics.del} alt="" />
                                                        Удалить
                                                    </button>
                                                </div>
                                            </footer>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </>
                ) : (
                    <AddAd onCancel={handleCancel} onSuccess={handleOk} />
                )}

                {mode === 'list' && ads.length > 0 && filteredAds.length > 0 && (
                    <button className={styles.moreBtn} aria-label="Загрузить ещё объявления">
                        Загрузить ещё
                    </button>
                )}
            </div>
        </section>
    );
}

export default MyAds;