import { useState } from 'react';
import styles from './AddAd.module.css';

function AddAd({ onCancel, onSuccess }) {
    const [form, setForm] = useState({
        category: '',
        year: '',
        brand: '',
        mileage: '',
        model: '',
        country: '',
        price: '',
        weight: '',
        transmission: 'Механика', // Добавлено для фильтрации
        saleType: 'По запросу', // Добавлено для фильтрации
        desc: ''
    });
    const [load, setLoad] = useState(false);

    const handleCh = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSub = async (e) => {
        e.preventDefault();
        setLoad(true);
        const token = localStorage.getItem('token');

        // Обновленная валидация с учетом новых полей
        if (!form.category || !form.year || !form.brand || !form.model || !form.country || !form.price) {
            alert('Пожалуйста, заполните все обязательные поля');
            setLoad(false);
            return;
        }

        try {
            const res = await fetch('http://localhost:3000/api/car', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json', 
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify(form),
            });

            if (res.ok) {
                const newCar = await res.json();
                alert('Объявление успешно создано!');
                
                // Сохраняем в localStorage для локального использования
                const localCars = JSON.parse(localStorage.getItem('localCars') || '[]');
                localCars.push({
                    ...form,
                    id: Date.now(), // Временный ID для локальных данных
                    _id: newCar._id || Date.now().toString()
                });
                localStorage.setItem('localCars', JSON.stringify(localCars));
                
                onSuccess(newCar);
                onCancel();
            } else {
                const err = await res.json();
                alert(err.error || 'Ошибка при создании');
            }
        } catch (er) {
            console.error('Ошибка отправки:', er);
            // Если сервер недоступен, сохраняем локально
            const localCars = JSON.parse(localStorage.getItem('localCars') || '[]');
            const newLocalCar = {
                ...form,
                id: Date.now(),
                _id: Date.now().toString(),
                price: Number(form.price),
                year: Number(form.year),
                mileage: Number(form.mileage),
                weight: Number(form.weight)
            };
            localCars.push(newLocalCar);
            localStorage.setItem('localCars', JSON.stringify(localCars));
            
            alert('Объявление сохранено локально (сервер недоступен)');
            onSuccess(newLocalCar);
            onCancel();
        } finally {
            setLoad(false);
        }
    };

    return (
        <div className={styles.wrap}>
            <div className={styles.top}>
                <button onClick={onCancel} className={styles.back}>← Назад</button>
                <div className={styles.pageName}>Создание нового объявления</div>
            </div>

            <form className={styles.form} onSubmit={handleSub}>
                <h2 className={styles.sectTitle}>Обзор транспортного средства</h2>

                <div className={styles.grid}>
                    <div className={styles.field}>
                        <label>Категория *</label>
                        <select name="category" value={form.category} onChange={handleCh} required>
                            <option value="">Выберите тип</option>
                            <option value="Грузовики">Грузовики</option>
                            <option value="Легковые">Легковые</option>
                            <option value="Спецтехника">Спецтехника</option>
                        </select>
                    </div>
                    
                    <div className={styles.field}>
                        <label>Год *</label>
                        <input name="year" type="number" value={form.year} onChange={handleCh} required />
                    </div>
                    
                    <div className={styles.field}>
                        <label>Марка *</label>
                        <select name="brand" value={form.brand} onChange={handleCh} required>
                            <option value="">Выберите марку</option>
                            <option value="Volkswagen">Volkswagen</option>
                            <option value="Mercedes benz">Mercedes benz</option>
                            <option value="Renault">Renault</option>
                            <option value="Scania">Scania</option>
                            <option value="MAN">MAN</option>
                            <option value="Volvo">Volvo</option>
                        </select>
                    </div>
                    
                    <div className={styles.field}>
                        <label>Пробег *</label>
                        <input name="mileage" type="number" value={form.mileage} onChange={handleCh} required />
                    </div>
                    
                    <div className={styles.field}>
                        <label>Модель *</label>
                        <input name="model" value={form.model} onChange={handleCh} required />
                    </div>
                    
                    <div className={styles.field}>
                        <label>Страна *</label>
                        <select name="country" value={form.country} onChange={handleCh} required>
                            <option value="">Выберите страну</option>
                            <option value="Франция">Франция</option>
                            <option value="Италия">Италия</option>
                            <option value="Германия">Германия</option>
                            <option value="Испания">Испания</option>
                        </select>
                    </div>
                    
                    <div className={styles.field}>
                        <label>Цена *</label>
                        <input name="price" type="number" value={form.price} onChange={handleCh} required />
                    </div>
                    
                    <div className={styles.field}>
                        <label>Вес</label>
                        <input name="weight" type="number" value={form.weight} onChange={handleCh} />
                    </div>
                    
                    <div className={styles.field}>
                        <label>Коробка передач *</label>
                        <select name="transmission" value={form.transmission} onChange={handleCh} required>
                            <option value="Механика">Механика</option>
                            <option value="Коробка автомат">Коробка автомат</option>
                        </select>
                    </div>
                    
                    <div className={styles.field}>
                        <label>Тип продажи *</label>
                        <select name="saleType" value={form.saleType} onChange={handleCh} required>
                            <option value="По запросу">По запросу</option>
                            <option value="Аукцион">Аукцион</option>
                        </select>
                    </div>
                </div>

                <div className={styles.descBlock}>
                    <h3>Описание</h3>
                    <div className={styles.editor}>
                        <div className={styles.toolbar}>
                            <button type="button" className={styles.toolBtn}><strong>B</strong></button>
                            <button type="button" className={styles.toolBtn}><em>I</em></button>
                            <button type="button" className={styles.toolBtn}><u>U</u></button>
                            <button type="button" className={styles.toolBtn}><s>A</s></button>
                            <button type="button" className={styles.toolBtn}>H1</button>
                        </div>
                        <div className={styles.editorArea}>
                            <textarea name="desc" value={form.desc} placeholder="Описание..." className={styles.textarea} rows={4} onChange={handleCh} />
                        </div>
                    </div>
                </div>

                <div className={styles.actions}>
                    <button type="button" className={styles.cancel} onClick={onCancel}>Отмена</button>
                    <button type="submit" className={styles.submit} disabled={load}>
                        {load ? 'СОЗДАНИЕ...' : 'СОЗДАТЬ ОБЪЯВЛЕНИЕ'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddAd;