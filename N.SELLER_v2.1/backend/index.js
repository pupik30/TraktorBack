import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pkg from 'pg';

const { Pool } = pkg;

const app = express();
const port = 3000;

// для подключения бд
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Подключение к PostgreSQL
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: '1234',
    port: 5432,
});

pool.connect()
    .then(() => console.log('DB connected'))
    .catch((err) => console.error('DB connection error:', err));


// промежуточная аунтификация
function authMiddleware(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Нет токена' });
    try {
        const decoded = jwt.verify(token, 'SECRET_KEY');
        req.user = decoded;
        next();
    } catch (e) {
        return res.status(401).json({ error: 'Неверный токен' });
    }
}

// Тарифы
app.get('/api/tariffs', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM tariffs ORDER BY id');
        res.json(result.rows);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'database error' });
    }
});


// Объявления автомобилей


// GET /api/car - получить объявления
app.get('/api/car', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            const result = await pool.query('SELECT * FROM car ORDER BY id');
            return res.json(result.rows);
        }

        try {
            const decoded = jwt.verify(token, 'SECRET_KEY');
            const userResult = await pool.query('SELECT role FROM registration_seller WHERE id = $1', [decoded.id]);
            const userRole = userResult.rows[0]?.role || 'seller';

            if (userRole === 'admin') {
                const result = await pool.query('SELECT * FROM car ORDER BY id');
                res.json(result.rows);
            } else {
                const result = await pool.query('SELECT * FROM car WHERE seller_id = $1 ORDER BY id', [decoded.id]);
                res.json(result.rows);
            }
        } catch (e) {
            const result = await pool.query('SELECT * FROM car ORDER BY id');
            res.json(result.rows);
        }
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'database error' });
    }
});

// POST /api/car - создать объявление
app.post('/api/car', authMiddleware, async (req, res) => {
    try {
        console.log('Полученные данные:', req.body);

        const { category, year, brand, mileage, model, country, price, weight, description } = req.body;

        if (!category || !year || !brand || !model || !country || !price) {
            return res.status(400).json({ error: 'Обязательные поля не заполнены' });
        }

        const sellerResult = await pool.query('SELECT email, name_company FROM registration_seller WHERE id = $1', [req.user.id]);
        const sellerEmail = sellerResult.rows[0]?.email || req.user.email;
        const sellerName = sellerResult.rows[0]?.name_company || req.user.email;

        const query = `
            INSERT INTO car (
                category, year, brand, mileage, model, country, price, weight, description,
                name_car, seller_id, seller_email, seller_name, seller_country
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
            RETURNING *
        `;

        const values = [
            category, year, brand, mileage, model, country, price, weight, description,
            `${brand} ${model}`,
            req.user.id,
            sellerEmail,
            sellerName,
            country
        ];

        const result = await pool.query(query, values);
        res.status(201).json(result.rows[0]);
    } catch (e) {
        console.error('Ошибка:', e);
        res.status(500).json({ error: e.message });
    }
});

// DELETE /api/car/:id - удалить объявление
app.delete('/api/car/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        const userResult = await pool.query('SELECT role FROM registration_seller WHERE id = $1', [req.user.id]);
        const userRole = userResult.rows[0]?.role || 'seller';

        if (userRole === 'admin') {
            const result = await pool.query('DELETE FROM car WHERE id = $1 RETURNING *', [id]);
            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Car not found' });
            }
        } else {
            const result = await pool.query('DELETE FROM car WHERE id = $1 AND seller_id = $2 RETURNING *', [id, req.user.id]);
            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Car not found or access denied' });
            }
        }

        res.json({ message: 'Car deleted successfully' });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'Database error' });
    }
});


// селлер регистрация 

app.post('/api/registration_seller', async (req, res) => {
    try {
        const {
            email,
            password,
            name_company,
            country,
            city,
            adress,
            pocht_index,
            work_number,
            web_site,
            initials,
            number,
        } = req.body;

        if (!email || !password || !name_company) {
            return res.status(400).json({ error: 'Email, пароль и название компании обязательны' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const query = `
            INSERT INTO registration_seller (
                email, password, name_company, country, city, adress,
                pocht_index, work_number, web_site, initials, number, role
            ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,'seller')
            RETURNING id, email, name_company, initials, role
        `;

        const values = [email, hashedPassword, name_company, country, city, adress, pocht_index, work_number, web_site, initials, number];
        const result = await pool.query(query, values);

        res.status(201).json({
            message: 'Регистрация продавца успешна',
            user: result.rows[0],
        });
    } catch (error) {
        console.error('Ошибка регистрации:', error);
        if (error.code === '23505') {
            return res.status(400).json({ error: 'Продавец с таким email уже существует' });
        }
        res.status(500).json({ error: 'Ошибка сервера при регистрации' });
    }
});


// юзер

app.post('/api/users', async (req, res) => {
    try {
        const { name, phone, email } = req.body;
        if (!name || !phone || !email) {
            return res.status(400).json({ error: 'Имя, телефон и email обязательны' });
        }

        const query = 'INSERT INTO users (name, phone, email) VALUES ($1, $2, $3) RETURNING *';
        const values = [name, phone, email];
        const result = await pool.query(query, values);

        res.status(201).json({
            message: 'Регистрация успешна',
            user: result.rows[0],
        });
    } catch (error) {
        console.error('Ошибка регистрации:', error);
        if (error.code === '23505') {
            return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
        }
        res.status(500).json({ error: 'Ошибка сервера при регистрации' });
    }
});


// auth Логин

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const userResult = await pool.query('SELECT * FROM registration_seller WHERE email = $1', [email]);

        if (userResult.rows.length === 0) {
            return res.status(400).json({ error: 'Пользователь не найден' });
        }

        const user = userResult.rows[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ error: 'Неверный пароль' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role || 'seller' },
            'SECRET_KEY',
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Успешный вход',
            token,
            user: { id: user.id, email: user.email, role: user.role || 'seller' }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

// профиль
app.put('/api/update_profile', authMiddleware, async (req, res) => {
    try {
        const { newEmail, newPassword } = req.body;
        const userId = req.user.id;

        const updates = [];
        const values = [];
        let idx = 1;

        if (newEmail) {
            updates.push(`email = $${idx}`);
            values.push(newEmail);
            idx++;
        }

        if (newPassword) {
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            updates.push(`password = $${idx}`);
            values.push(hashedPassword);
            idx++;
        }

        if (updates.length === 0) {
            return res.status(400).json({ error: 'Нет данных для обновления' });
        }

        values.push(userId);
        const query = `UPDATE registration_seller SET ${updates.join(', ')} WHERE id = $${idx} RETURNING id, email, role`;
        const result = await pool.query(query, values);

        res.json({ message: 'Данные обновлены', user: result.rows[0] });
    } catch (error) {
        console.error(error);
        if (error.code === '23505') {
            return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
        }
        res.status(500).json({ error: 'Ошибка сервера при обновлении' });
    }
});

app.get('/api/me', authMiddleware, async (req, res) => {
    try {
        const result = await pool.query('SELECT id, email, role FROM registration_seller WHERE id=$1', [req.user.id]);
        res.json(result.rows[0]);
    } catch (e) {
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});


// старт сервера

app.listen(port, () => console.log(`Server running on port ${port}`));