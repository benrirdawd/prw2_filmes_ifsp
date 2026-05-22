import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Create() {
    const [values, setValues] = useState({ name: '', genre: '', year: '' });
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('https://6a10a784d2a9857070370506.mockapi.io/api/v1/filmes_ifsp/filmes', values)
            .then(() => navigate('/'))
            .catch(err => console.log(err));
    };

    return (
        <div className='main-cinema-bg'>
            {/* Aplicado tamanho pequeno */}
            <div className='cinema-screen screen-small'>
                {/* Aplicado degradê amarelo */}
                <h2 className='retro-title-yellow'>Inserir Novo Filme</h2>
                
                <form onSubmit={handleSubmit}>
                    <div className='form-group-spaced'>
                        <label className='text-white-50' style={{ fontSize: '0.85rem' }}>Nome do Filme:</label>
                        <input type='text' className='form-cinema-input' placeholder='Ex: Matrix' required onChange={e => setValues({ ...values, name: e.target.value })} />
                    </div>
                    
                    <div className='form-group-spaced'>
                        <label className='text-white-50' style={{ fontSize: '0.85rem' }}>Gênero:</label>
                        <input type='text' className='form-cinema-input' placeholder='Ex: Ação / Sci-Fi' required onChange={e => setValues({ ...values, genre: e.target.value })} />
                    </div>
                    
                    <div className='form-group-spaced'>
                        <label className='text-white-50' style={{ fontSize: '0.85rem' }}>Ano de Produção:</label>
                        <input type='number' className='form-cinema-input' placeholder='Ex: 1999' required onChange={e => setValues({ ...values, year: e.target.value })} />
                    </div>
                    
                    <div className='cinema-btn-group'>
                        <button type='submit' className='btn-cinema-green'>Adicionar Filme</button>
                        <Link to="/" className="btn-cinema-grey">Cancelar</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Create;