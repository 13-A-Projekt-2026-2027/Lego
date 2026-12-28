import { useEffect, useState } from 'react';
import './LegoFigures.css';

const LegoFigures = () => {
    // Lego-figurák lekérése szerverről
    const [legoFigures, setLegoFigures] = useState([]);

    useEffect(() => {
        const adatlekerAdatbazisbol = async () => {
            try {
                const response = await fetch('http://localhost:3600/api/frontend-lego-leker');

                const valasz = await response.json();

                if (response.ok) {
                    const legoFigurak = valasz.legoFigurak;
                    setLegoFigures(legoFigurak);
                } else {
                    throw new Error(valasz.msg);
                }
            } catch (error) {
                console.error(`Adatlekérés hiba: ${error.message}`);
            }
        };

        adatlekerAdatbazisbol();
    }, []);

    // Valutaátváltás
    const [penznem, setPenznem] = useState('forint');

    function atvalt(pn) {
        console.log(pn);

        if (pn === 'forint') {
            setPenznem('euro');
        } else {
            setPenznem('forint');
        }
    }

    // Nyelvváltás
    const [nyelv, setNyelv] = useState('magyar');

    function nyelvValt(ny) {
        if (ny === 'magyar') {
            setNyelv('angol');
        } else {
            setNyelv('magyar');
        }
    }

    // Drágábbra szűrés
    const [ar, setAr] = useState(0);

    async function szures() {
        try {
            const response = await fetch(`http://localhost:3600/api/frontend-lego-szures/${ar}`);

            const valasz = await response.json();

            if (response.ok) {
                const legoFigurak = valasz.legoFigurak;
                setLegoFigures(legoFigurak);
            } else {
                throw new Error(valasz.msg);
            }
        } catch (error) {
            console.error(`Adatlekérés hiba: ${error.message}`);
        }
    }

    return (
        <div className="lego-figures-kontener">
            {nyelv === 'magyar' ? (
                <>
                    <h1>Lego Figurák</h1>
                    <div className="szurok-kontener">
                        <div className="gombok-kontener">
                            {penznem === 'forint' ? (
                                <button onClick={() => atvalt('forint')}>Ár euróban</button>
                            ) : (
                                <button onClick={() => atvalt('euro')}>Ár forintban</button>
                            )}
                            <button onClick={() => nyelvValt('magyar')}>Angol</button>
                        </div>
                        <input
                            type="number"
                            id="nagyobb"
                            onChange={(e) => setAr(e.target.value)}
                        />
                        <button onClick={szures}>Drágább figurák</button>
                    </div>

                    <div className="figures-kontener">
                        {legoFigures.map((figure) => (
                            <div
                                key={figure._id}
                                className="lego-figure-kontener">
                                <h3>{figure.magyarNev}</h3>
                                {penznem === 'forint' ? (
                                    <p>Ár: {figure.ar} Ft</p>
                                ) : (
                                    <p>Ár: {(figure.ar / 377).toFixed(2)} &euro;</p>
                                )}
                                <div className="kep-kontener">
                                    <img
                                        src={`/images/${figure.kep}`}
                                        alt={figure.magyarNev}
                                    />
                                </div>
                                <p>{figure.magyarMegjegyzes}</p>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <>
                    <h1>Lego Figures</h1>
                    <div className="szurok-kontener">
                        <div className="gombok-kontener">
                            {penznem === 'forint' ? (
                                <button onClick={() => atvalt('forint')}>Price in euro</button>
                            ) : (
                                <button onClick={() => atvalt('euro')}>Price in forint</button>
                            )}
                            <button onClick={() => nyelvValt('angol')}>Hungarian</button>
                        </div>
                    </div>

                    <div className="figures-kontener">
                        {legoFigures.map((figure) => (
                            <div
                                key={figure._id}
                                className="lego-figure-kontener">
                                <h3>{figure.angolNev}</h3>
                                {penznem === 'forint' ? (
                                    <p>Price: {figure.ar} Ft</p>
                                ) : (
                                    <p>Price: {(figure.ar / 377).toFixed(2)} &euro;</p>
                                )}
                                <div className="kep-kontener">
                                    <img
                                        src={`/images/${figure.kep}`}
                                        alt={figure.angolNev}
                                    />
                                </div>
                                <p>{figure.angolMegjegyzes}</p>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default LegoFigures;
