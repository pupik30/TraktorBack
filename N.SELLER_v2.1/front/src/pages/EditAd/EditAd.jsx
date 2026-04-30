import { Link } from 'react-router-dom';
import styles from './EditAd.module.css';

function EditAd() {
    return (
        <main className={styles.wrap}>
            <div className={styles.inner}>
                <header className={styles.head}>
                    <Link to="/dash"><button className={styles.back}>Назад</button></Link>
                    <nav><ul className={styles.actions}><li>Редактировать объявление</li><li>Удалить</li></ul></nav>
                </header>

                <div className={styles.content}>
                    <div className={styles.left}>
                        <figure className={styles.imgGrid}></figure>
                        <section className={styles.review}>
                            <h2>Обзор транспортного средства</h2>
                            <dl className={styles.specs}>
                                <div><dt>Категория</dt><dd>Грузовики</dd></div>
                                <div><dt>Марка</dt><dd>Nissan</dd></div>
                                <div><dt>Модель</dt><dd>Eco T 100 Paardenvervoer/BJ 1995</dd></div>
                                <div><dt>Год (начиная с)</dt><dd>1996</dd></div>
                                <div><dt>Пробег</dt><dd>225 650km</dd></div>
                                <div><dt>Страна</dt><dd>Ukraine</dd></div>
                                <div><dt>Вес</dt><dd>15 000kg</dd></div>
                            </dl>
                            <div className={styles.desc}>
                                <dl><dt>Быстроразъёмное соединение</dt><dd>А также диаграммы связей являются только методом политического участия...</dd></dl>
                                <dl><dt>Ну и еще пример текста</dt><dd>Предварительные выводы неутешительны...</dd></dl>
                                <button className={styles.more}>Показать больше</button>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default EditAd;