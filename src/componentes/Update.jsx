import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Update() {
    const [id, setId] = useState('');
    const [searchValues, setSearchValues] = useState({ name: '', genre: '', year: '' });
    const [status, setStatus] = useState('SEARCH'); 
    const [errorMsg, setErrorMsg] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (!id) return;
        setErrorMsg('');
        
        axios.get(`https://6a10a784d2a9857070370506.mockapi.io/api/v1/filmes_ifsp/filmes/${id}`)
            .then(res => {
                setSearchValues({ 
                    name: res.data.name || '', 
                    genre: res.data.genre || res.data.genero || '', 
                    year: res.data.year || res.data.ano || '' 
                });
                setStatus('EDIT');
            })
            .catch(() => setStatus('NOT_FOUND'));
    };

    const goToConfirmation = (e) => {
        e.preventDefault();
        setStatus('CONFIRM');
    };

    const handleUpdate = () => {
        axios.put(`https://6a10a784d2a9857070370506.mockapi.io/api/v1/filmes_ifsp/filmes/${id}`, searchValues)
            .then(() => {
                setStatus('SUCCESS');
                setTimeout(() => { navigate('/'); }, 2000);
            })
            .catch(() => {
                setErrorMsg('Erro ao salvar modificações.');
                setStatus('EDIT');
            });
    };

    return (
        <div className='main-cinema-bg'>
            {/* Aplicado tamanho pequeno */}
            <div className='cinema-screen screen-small'>
                {/* Aplicado degradê amarelo */}
                <h2 className='retro-title-yellow'>Modificar Filme</h2>
                
                {errorMsg && <div className="alert-box-hot">{errorMsg}</div>}

                {status === 'SEARCH' && (
                    <form onSubmit={handleSearch}>
                        <div className='form-group-spaced'>
                            <label className='fw-bold text-warning' style={{ fontSize: '0.85rem' }}>Informe o ID do Filme:</label>
                            <input type='number' className='form-cinema-input' value={id} required onChange={e => setId(e.target.value)} placeholder="Ex: 9" />
                        </div>
                        <div className='cinema-btn-group'>
                            <button type='submit' className='btn-cinema-green'>Buscar Filme</button>
                            <Link to="/" className="btn-cinema-grey">Cancelar</Link>
                        </div>
                    </form>
                )}

                {status === 'EDIT' && (
                    <form onSubmit={goToConfirmation}>
                        <div className='form-group-spaced'>
                            <label className='text-white-50' style={{ fontSize: '0.85rem' }}>Filme:</label>
                            <input type='text' className='form-cinema-input' value={searchValues.name} required onChange={e => setSearchValues({ ...searchValues, name: e.target.value })} />
                        </div>
                        <div className='form-group-spaced'>
                            <label className='text-white-50' style={{ fontSize: '0.85rem' }}>Gênero:</label>
                            <input type='text' className='form-cinema-input' value={searchValues.genre} required onChange={e => setSearchValues({ ...searchValues, genre: e.target.value })} />
                        </div>
                        <div className='form-group-spaced'>
                            <label className='text-white-50' style={{ fontSize: '0.85rem' }}>Ano:</label>
                            <input type='number' className='form-cinema-input' value={searchValues.year} required onChange={e => setSearchValues({ ...searchValues, year: e.target.value })} />
                        </div>
                        <div className='cinema-btn-group'>
                            <button type='submit' className='btn-cinema-green'>Salvar Alterações</button>
                            <Link to="/" className="btn-cinema-grey">Cancelar</Link>
                        </div>
                    </form>
                )}

                {status === 'CONFIRM' && (
                    <div className='text-center'>
                        <div className='info-card-box' style={{ textAlign: 'left' }}>
                            <span className='text-warning fw-bold' style={{ display: 'block', marginBottom: '10px', fontSize: '0.9rem' }}>Novos dados:</span>
                            <p className='m-1'><strong>Título:</strong> {searchValues.name}</p>
                            <p className='m-1'><strong>Gênero:</strong> {searchValues.genre}</p>
                            <p className='m-1'><strong>Ano:</strong> {searchValues.year}</p>
                        </div>
                        <p className='text-warning fw-bold' style={{ margin: '20px 0', fontSize: '1.05rem' }}>⚠️ Confirmar alteração deste registro?</p>
                        <div className='cinema-btn-group'>
                            <button onClick={handleUpdate} className='btn-cinema-green'>Sim, Salvar!</button>
                            <button onClick={() => setStatus('EDIT')} className="btn-cinema-grey">Ajustar</button>
                        </div>
                    </div>
                )}

                {status === 'SUCCESS' && (
                    <div className="alert-box-success">
                        <h5 className="fw-bold text-success m-0">DADOS ATUALIZADOS!</h5>
                    </div>
                )}

                {status === 'NOT_FOUND' && (
                    <div className='text-center'>
                        <div className="alert-box-hot">
                            <h5 className="fw-bold text-danger m-0">ID #{id} NÃO LOCALIZADO</h5>
                        </div>
                        <Link to="/" className="btn-cinema-grey" style={{ width: '100%' }}>Voltar</Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Update;
