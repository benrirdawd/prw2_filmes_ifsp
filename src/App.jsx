import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './componentes/Home';
import Create from './componentes/Create';
import Update from './componentes/Update';
import Delete from './componentes/Delete';
import Read from './componentes/Read';
import './App.css';

function App() {
    
    const [backgroundImage, setBackgroundImage] = useState('/filmes-fundo1.png');

    useEffect(() => {
        let currentStep = 1;
        const totalJpegSlides = 8;

        setBackgroundImage(`/filmes-fundo${currentStep}.jpeg`);
        currentStep++;

        const timer = setInterval(() => {
            setBackgroundImage(`/filmes-fundo${currentStep}.jpeg`);
            currentStep++;
            if (currentStep > totalJpegSlides) {
                currentStep = 1;
            }
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    return (
        <Router>
            <div 
                className="main-cinema-bg"
                style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.8)), url(${backgroundImage})` }}
            >
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/create" element={<Create />} />
                    <Route path="/update" element={<Update />} />
                    <Route path="/delete" element={<Delete />} />
                    <Route path="/read/:id" element={<Read />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
