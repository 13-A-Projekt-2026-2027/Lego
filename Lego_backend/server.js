const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3600;

const dbConnect = require('./utils/dbConnection.js');

dbConnect()
    .then(() => {
        console.log('Sikeres adatbáziscsatlakozás!');
        app.listen(PORT, () => {
            console.log(`http://localhost:${PORT}/api`);
        });
    })
    .catch((error) => {
        console.error(`Kezdési hiba: ${error.message}`);
    });

// POST - új Lego figura létrehozása
app.use(express.json());

const LegoFigureModel = require('./models/LegoFigureModel.js');

app.post('/api/new-figure', async (req, res) => {
    try {
        const { magyarNev, angolNev, ar, magyarMegjegyzes, angolMegjegyzes, penznem, kep } = req.body;
        const newLegoFigure = new LegoFigureModel({
            magyarNev,
            angolNev,
            ar,
            magyarMegjegyzes,
            angolMegjegyzes,
            penznem,
            kep,
        });

        await newLegoFigure.save();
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

        await LegoFigureModel.findByIdAndUpdate(
            { _id: id },
            {
                $set: {
                    magyarNev,
                    angolNev,
                    ar,
                    magyarMegjegyzes,
                    angolMegjegyzes,
                    penznem,
                    kep,
                },
            },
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

        await LegoFigureModel.findByIdAndDelete({ _id: id });

        return res.status(200).json({ msg: 'Sikeres törlés!' });
    } catch (error) {
        return res.status(500).json({ msg: `Törlési hiba: ${error.message}` });
    }
});

// Frontend - GET - az összes Lego figura lekérése
const cors = require('cors');
app.use(cors());

app.get('/api/frontend-lego-leker', async (req, res) => {
    try {
        const legoFigurak = await LegoFigureModel.find({});

        return res.status(200).json({ legoFigurak });
    } catch (error) {
        return res.status(500).json({ msg: `Adatlekérési hiba: ${error.message}` });
    }
});

// Frontend - GET - Lego figurák szűrése árra
app.get('/api/frontend-lego-szures/:ar', async (req, res) => {
    try {
        const { ar } = req.params;
        const legoFigurak = await LegoFigureModel.find({ ar: { $gte: ar } });

        return res.status(200).json({ legoFigurak });
    } catch (error) {
        return res.status(500).json({ msg: `Adatlekérési hiba: ${error.message}` });
    }
});
