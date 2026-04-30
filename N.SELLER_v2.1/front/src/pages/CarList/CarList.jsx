import { useState, useEffect } from 'react';
import styles from './CarList.module.css';

function CarList({ cars = [], onAddNew }) {
    const [allCars, setAllCars] = useState([]);
    
    // фильтрыы
    const [priceFrom, setPriceFrom] = useState('');
    const [priceTo, setPriceTo] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedCountry, setSelectedCountry] = useState('');
    const [selectedTransmission, setSelectedTransmission] = useState([]);
    const [selectedSaleType, setSelectedSaleType] = useState([]);
    const [activeFilters, setActiveFilters] = useState({});

    // Загружаем  авто
    useEffect(() => {
        loadAllCars();
    }, [cars]);

    const loadAllCars = () => {
        // Загружаем локальные автомобили
        const localCars = JSON.parse(localStorage.getItem('localCars') || '[]');
        console.log('Серверные авто:', cars);
        console.log('Локальные авто:', localCars);
        
        // базовые дэфолт
        let serverCars = cars;
        if (!cars || cars.length === 0) {
            serverCars = [
                { id: 1, brand: 'Volkswagen', model: 'Crafter', price: 8500, category: 'Грузовики', country: 'Франция', transmission: 'Механика', saleType: 'Аукцион', year: 2019, mileage: 150000 },
                { id: 2, brand: 'Mercedes benz', model: 'Actros', price: 25000, category: 'Грузовики', country: 'Италия', transmission: 'Коробка автомат', saleType: 'По запросу', year: 2021, mileage: 80000 },
                { id: 3, brand: 'Scania', model: 'R450', price: 32000, category: 'Грузовики', country: 'Франция', transmission: 'Коробка автомат', saleType: 'Аукцион', year: 2022, mileage: 50000 },
            ];
        }
        
        // Объединяем все 
        const combined = [...serverCars, ...localCars];
        console.log('Все автомобили:', combined);
        
        // Убираем дубликаты
        const uniqueCars = combined.filter((car, index, self) => 
            index === self.findIndex(c => (c._id === car._id || c.id === car.id))
        );
        
        setAllCars(uniqueCars);
    };

    // Функция фильтрации 
    const filterCars = () => {
        console.log('Фильтры:', { priceFrom, priceTo, selectedType, selectedBrands, selectedCountry, selectedTransmission, selectedSaleType });
        
        // Если фильтры не активны
        const isFiltersActive = priceFrom || priceTo || selectedType || selectedBrands.length > 0 ||  selectedCountry || selectedTransmission.length > 0 || selectedSaleType.length > 0;
        if (!isFiltersActive) {
            console.log('Фильтры не активны, показываем все авто');
            return allCars;
        }
        
        const filtered = allCars.filter(car => {
            // Проверка цены от до
            if (priceFrom && Number(car.price) < Number(priceFrom)) {
                console.log(`Отфильтрован по цене от: ${car.brand} ${car.model} (${car.price} < ${priceFrom})`);
                return false;
            }
            if (priceTo && Number(car.price) > Number(priceTo)) {
                console.log(`Отфильтрован по цене до: ${car.brand} ${car.model} (${car.price} > ${priceTo})`);
                return false;
            }
            
            // Проверка типа
            const carType = car.type || car.category;
            if (selectedType && carType !== selectedType) {
                console.log(`Отфильтрован по типу: ${car.brand} ${car.model} (${carType} !== ${selectedType})`);
                return false;
            }
            
            // Проверка брендов
            if (selectedBrands.length > 0 && !selectedBrands.includes(car.brand)) {
                console.log(`Отфильтрован по бренду: ${car.brand} не в [${selectedBrands}]`);
                return false;
            }
            
            // Проверка страны
            if (selectedCountry) {
                const countries = selectedCountry.split('; ');
                if (!countries.includes(car.country)) {
                    console.log(`Отфильтрован по стране: ${car.country} не в [${countries}]`);
                    return false;
                }
            }
            
            // Проверка трансмиссии
            if (selectedTransmission.length > 0 && !selectedTransmission.includes(car.transmission)) {
                console.log(`Отфильтрован по КПП: ${car.transmission} не в [${selectedTransmission}]`);
                return false;
            }
            
            // Проверка типа продажи
            if (selectedSaleType.length > 0 && !selectedSaleType.includes(car.saleType)) {
                console.log(`Отфильтрован по типу продажи: ${car.saleType} не в [${selectedSaleType}]`);
                return false;
            }
            
            console.log(`Подходит: ${car.brand} ${car.model}`);
            return true;
        });
        
        console.log('Результат фильтрации:', filtered);
        return filtered;
    };

    const applyFilters = () => {
        console.log('Применяем фильтры');
        const filters = {};
        if (priceFrom || priceTo) filters.price = `от ${priceFrom || '0'} до ${priceTo || '∞'} €`;
        if (selectedType) filters.type = selectedType;
        if (selectedBrands.length > 0) filters.brands = selectedBrands.join(', ');
        if (selectedCountry) filters.country = selectedCountry;
        if (selectedTransmission.length > 0) filters.transmission = selectedTransmission.join(', ');
        if (selectedSaleType.length > 0) filters.saleType = selectedSaleType.join(', ');
        setActiveFilters(filters);
        
        // Принудительно обновляем компонент усли он подошел под все ИЛЬТРЫ
        setAllCars(prev => [...prev]);
    };
    // очистить
    const clearAllFilters = () => {
        setPriceFrom('');
        setPriceTo('');
        setSelectedType('');
        setSelectedBrands([]);
        setSelectedCountry('');
        setSelectedTransmission([]);
        setSelectedSaleType([]);
        setActiveFilters({});
    };

    const handleBrandChange = (brand) => {
        setSelectedBrands(prev => 
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    };

    const handleTransmissionChange = (transmission) => {
        setSelectedTransmission(prev => 
            prev.includes(transmission) ? prev.filter(t => t !== transmission) : [...prev, transmission]
        );
    };

    const handleSaleTypeChange = (saleType) => {
        setSelectedSaleType(prev => 
            prev.includes(saleType) ? prev.filter(s => s !== saleType) : [...prev, saleType]
        );
    };

    const filteredCars = filterCars();

    return (
        <section className={styles.wrap}>
            <div className={styles.inner}>
                <div className={styles.track}>
                    <p>Главная</p><p> &gt; </p><p>Транспортные средства</p>
                </div>

                <div className={styles.list}>
                    <div className={styles.left}>
                        <div className={styles.block}>
                            <p>- Цена, €</p>
                            <div className={styles.priceRow}>
                                <div className={styles.priceFrom}>
                                    <p>От <input type="number" value={priceFrom} onChange={(e) => setPriceFrom(e.target.value)} placeholder="0" /></p>
                                </div>
                                <div className={styles.priceTo}>
                                    <p>До <input type="number" value={priceTo} onChange={(e) => setPriceTo(e.target.value)} placeholder="100000" /></p>
                                </div>
                            </div>
                            
                            <div>
                                <p>- Тип транспорта</p>
                                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                                    <option value="">Все типы</option>
                                    <option value="Грузовики">Грузовики</option>
                                    <option value="Легковые">Легковые</option>
                                    <option value="Спецтехника">Спецтехника</option>
                                </select>
                            </div>
                            
                            <div className={styles.checkGroup}>
                                <p>- Марка</p>
                                <div className={styles.check}>
                                    <input type="checkbox" checked={selectedBrands.includes('Volkswagen')} onChange={() => handleBrandChange('Volkswagen')} />
                                    <p>Volkswagen</p>
                                </div>
                                <div className={styles.check}>
                                    <input type="checkbox" checked={selectedBrands.includes('Mercedes benz')} onChange={() => handleBrandChange('Mercedes benz')} />
                                    <p>Mercedes benz</p>
                                </div>
                                <div className={styles.check}>
                                    <input type="checkbox" checked={selectedBrands.includes('Renault')} onChange={() => handleBrandChange('Renault')} />
                                    <p>Renault</p>
                                </div>
                                <div className={styles.check}>
                                    <input type="checkbox" checked={selectedBrands.includes('Scania')} onChange={() => handleBrandChange('Scania')} />
                                    <p>Scania</p>
                                </div>
                                <div className={styles.check}>
                                    <input type="checkbox" checked={selectedBrands.includes('MAN')} onChange={() => handleBrandChange('MAN')} />
                                    <p>MAN</p>
                                </div>
                                <div className={styles.check}>
                                    <input type="checkbox" checked={selectedBrands.includes('Volvo')} onChange={() => handleBrandChange('Volvo')} />
                                    <p>Volvo</p>
                                </div>
                            </div>
                            
                            <div>
                                <p>- Страна местонахождения</p>
                                <select value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}>
                                    <option value="">Все страны</option>
                                    <option value="Франция">Франция</option>
                                    <option value="Италия">Италия</option>
                                    <option value="Германия">Германия</option>
                                    <option value="Испания">Испания</option>
                                </select>
                            </div>
                            
                            <div className={styles.checkGroup}>
                                <p>- Коробка передач</p>
                                <div className={styles.check}>
                                    <input type="checkbox" checked={selectedTransmission.includes('Коробка автомат')} onChange={() => handleTransmissionChange('Коробка автомат')} />
                                    <p>Коробка автомат</p>
                                </div>
                                <div className={styles.check}>
                                    <input type="checkbox" checked={selectedTransmission.includes('Механика')} onChange={() => handleTransmissionChange('Механика')} />
                                    <p>Механика</p>
                                </div>
                            </div>
                            
                            <div className={styles.checkGroup}>
                                <p>- Продажа</p>
                                <div className={styles.check}>
                                    <input type="checkbox" checked={selectedSaleType.includes('Аукцион')} onChange={() => handleSaleTypeChange('Аукцион')} />
                                    <p>Аукцион</p>
                                </div>
                                <div className={styles.check}>
                                    <input type="checkbox" checked={selectedSaleType.includes('По запросу')} onChange={() => handleSaleTypeChange('По запросу')} />
                                    <p>По запросу</p>
                                </div>
                            </div>
                            
                            <button onClick={applyFilters}>применить</button>
                            
                            {/* Кнопка для отладки */}
                            <button onClick={() => {
                                console.log('Текущие allCars:', allCars);
                                console.log('localStorage:', JSON.parse(localStorage.getItem('localCars') || '[]'));
                            }} style={{marginTop: '10px', background: '#f0f0f0'}}>
                                Отладка
                            </button>
                        </div>
                    </div>
                    
                    <div className={styles.right}>
                        <div className={styles.headerActions}>
                            <h3>Найдено автомобилей: {filteredCars.length}</h3>
                            <button onClick={onAddNew} className={styles.addButton}>
                                + Добавить объявление
                            </button>
                        </div>
                        
                        {/* Показываем все автомобили для отладки */}   
                        {allCars.length === 0 && (
                            <div style={{padding: '20px', background: '#fff3cd', borderRadius: '5px', marginBottom: '20px'}}>
                                <p>⚠️ Нет автомобилей в базе. Добавьте первое объявление!</p>
                            </div>
                        )}
                        
                        <div className={styles.carsGrid}>
                            {filteredCars.map(car => (
                                <div key={car._id || car.id} className={styles.carCard}>
                                    <h4>{car.brand} {car.model}</h4>
                                    <p>Год: {car.year}</p>
                                    <p>Цена: €{Number(car.price).toLocaleString()}</p>
                                    <p>Тип: {car.category || car.type || 'Не указан'}</p>
                                    <p>Страна: {car.country}</p>
                                    <p>Пробег: {Number(car.mileage).toLocaleString()} км</p>
                                    <p>КПП: {car.transmission}</p>
                                    <p>Продажа: {car.saleType}</p>
                                    {car.desc && <p>Описание: {car.desc}</p>}
                                </div>
                            ))}
                        </div>
                        
                        {filteredCars.length === 0 && allCars.length > 0 && (
                            <p className={styles.noResults}>По вашим критериям ничего не найдено</p>
                        )}
                    </div>
                </div>

                {Object.keys(activeFilters).length > 0 && (
                    <div className={styles.activeFilters}>
                        <div>
                            {activeFilters.price && <div><p>Цена</p><p>{activeFilters.price}</p></div>}
                            {activeFilters.type && <div><p>Тип транспорта</p><p>{activeFilters.type}</p></div>}
                            {activeFilters.brands && <div><p>Марки</p><p>{activeFilters.brands}</p></div>}
                            {activeFilters.country && <div><p>Страна</p><p>{activeFilters.country}</p></div>}
                            {activeFilters.transmission && <div><p>КПП</p><p>{activeFilters.transmission}</p></div>}
                            {activeFilters.saleType && <div><p>Продажа</p><p>{activeFilters.saleType}</p></div>}
                            <button onClick={clearAllFilters}>Очистить всё</button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

export default CarList;