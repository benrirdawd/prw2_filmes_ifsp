import axios from 'axios'; 
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Delete() {
    const [id, setId] = useState('');
    const [movieData, setMovieData] = useState(null);
    const [status, setStatus] = useState('SEARCH'); 
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (!id) return;

        axios.get(`https://6a10a784d2a9857070370506.mockapi.io/api/v1/filmes_ifsp/filmes/${id}`)
            .then(res => {
                setMovieData(res.data);
                setStatus('CONFIRM');
            })
            .catch(() => setStatus('NOT_FOUND'));
    };

    const handleDelete = () => {
        axios.delete(`https://6a10a784d2a9857070370506.mockapi.io/api/v1/filmes_ifsp/filmes/${id}`)
            .then(() => {
                setStatus('SUCCESS');
                setTimeout(() => { navigate('/'); }, 2000);
            })
            .catch(err => console.log(err));
    };

    return (
        <div className='main-cinema-bg'>
            {/* Aplicado tamanho pequeno */}
            <div className='cinema-screen screen-small'>
                {/* Aplicado degradê vermelho de alerta */}
                <h2 className='retro-title-red'>Deletar Registro</h2>
                
                {status === 'SEARCH' && (
                    <form onSubmit={handleSearch}>
                        <div className='form-group-spaced'>
                            <label className='fw-bold text-danger' style={{ fontSize: '0.85rem' }}>Informe o ID para Remoção:</label>
                            <input type='number' className='form-cinema-input' value={id} required onChange={e => setId(e.target.value)} placeholder="Ex: 14" />
                        </div>
                        <div className='cinema-btn-group'>
                            <button type='submit' className='btn-cinema-green'>Buscar Filme</button>
                            <Link to="/" className="btn-cinema-grey">Cancelar</Link>
                        </div>
                    </form>
                )}

                {status === 'CONFIRM' && (
                    <div className='text-center'>
                        <div className='info-card-box' style={{ textAlign: 'center' }}>
                            <span className='text-white-50' style={{ fontSize: '0.85rem', display: 'block', marginBottom: '5px' }}>Filme Selecionado:</span>
                            <h3 className='text-warning fw-bold m-0'>{movieData.name}</h3>
                        </div>
                        <p className='text-danger fw-bold' style={{ margin: '20px 0' }}>⚠️ Deseja apagar permanentemente?</p>
                        <div className='cinema-btn-group'>
                            <button onClick={handleDelete} className='btn-cinema-red' style={{ padding: '12px 24px' }}>Apagar de Vez</button>
                            <Link to="/" className="btn-cinema-grey">Cancelar</Link>
                        </div>
                    </div>
                )}

                {status === 'SUCCESS' && (
                    <div className="alert-box-success">
                        <h5 className="fw-bold text-success m-0">REMOVIDO COM SUCESSO!</h5>
                    </div>
                )}

                {status === 'NOT_FOUND' && (
                    <div className='text-center'>
                        <div className="alert-box-hot">
                            <h5 className="fw-bold text-danger m-0">CÓDIGO INEXISTENTE</h5>
                        </div>
                        <Link to="/" className="btn-cinema-grey" style={{ width: '100%' }}>Voltar</Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Delete;