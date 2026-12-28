const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();

const pool = require('./utils/dbConnection.js');

const PORT = process.env.PORT || 3600;

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}/api`);
});

// POST - új Lego figura létrehozása
app.use(express.json());

app.post('/api/new-figure', async (req, res) => {
    try {
        const { magyarNev, angolNev, ar, magyarMegjegyzes, angolMegjegyzes, penznem, kep } = req.body;

        await pool.query(
            'INSERT INTO legofigurak (magyarNev, angolNev, ar, magyarMegjegyzes, angolMegjegyzes, penznem ,kep) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [magyarNev, angolNev, Number(ar), magyarMegjegyzes, angolMegjegyzes, penznem, kep],
        );

        return res.status(201).json({ msg: 'Sikeres feltöltés!' });
    } catch (error) {
        return res.status(500).json({ msg: `Feltöltési hiba: ${error.message}` });
    }
});

// PUT - Lego figura módosítása
app.put('/api/figure-update/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const { magyarNev, angolNev, ar, magyarMegjegyzes, angolMegjegyzes, penznem, kep } = req.body;

        await pool.query(
            'UPDATE legofigurak SET magyarNev = ?, angolNev = ?, ar = ?, magyarMegjegyzes = ?, angolMegjegyzes = ?, penznem = ?, kep = ?  WHERE legoId = ?',
            [magyarNev, angolNev, Number(ar), magyarMegjegyzes, angolMegjegyzes, penznem, kep, id],
        );

        return res.status(200).json({ msg: 'Sikeres módosítás!' });
    } catch (error) {
        return res.status(500).json({ msg: `Módosítási hiba: ${error.message}` });
    }
});

// DELETE - Lego figura törlése
app.delete('/api/figure-delete/:id', async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query('DELETE FROM legofigurak WHERE legoId = ?', [id]);

        return res.status(200).json({ msg: 'Sikeres törlés!' });
    } catch (error) {
        return res.status(500).json({ msg: `Törlési hiba: ${error.message}` });
    }
});
