import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home_oldal/Home';
import LegoFigures from './pages/LegoFigures_oldal/LegoFigures';
import Navbar from './components/Navbar/Navbar';
import './App.css';

const App = () => {
    return (
        <div className="app-kontener">
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route
                        path="/"
                        element={<Home />}
                    />
                    <Route
                        path="/lego-figures"
                        element={<LegoFigures />}
                    />
                </Routes>
            </BrowserRouter>
        </div>
    );
};

export default App;
