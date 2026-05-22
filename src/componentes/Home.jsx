import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('https://6a10a784d2a9857070370506.mockapi.io/api/v1/filmes_ifsp/filmes')
            .then(res => {
                setMovies(res.data || []);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className='main-cinema-bg'>
            <h1 className='retro-title'>Catálogo de Filmes</h1>
            
            {/* Mudado de screen-large para screen-small para encolher o card! */}
            <div className='cinema-screen screen-small'>
                <div className='custom-navbar'>
                    <Link to="/create" className='btn-cinema-green' style={{ width: '100%', marginBottom: '5px' }}>
                        + Incluir Filme
                    </Link>
                    <div className='custom-nav-actions' style={{ width: '100%' }}>
                        <Link to="/update" className='btn-cinema-yellow' style={{ flex: 1 }}>
                            Alterar
                        </Link>
                        <Link to="/delete" className='btn-cinema-red' style={{ flex: 1 }}>
                            Apagar
                        </Link>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-5 text-warning fw-bold fs-5">
                        Carregando catálogo...
                    </div>
                ) : movies.length === 0 ? (
                    <div className="text-center py-5 text-white-50">Nenhum filme cadastrado.</div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {movies.map((movie, index) => (
                            <Link to={`/read/${movie.id}`} key={index} className="movie-row-btn">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                    <span className="movie-id-badge">#{movie.id}</span>
                                    <span className="movie-title-text" style={{ fontSize: '1rem' }}>{movie.name}</span>
                                </div>
                                <div className="read-indicator" style={{ padding: '4px 8px', fontSize: '0.75rem' }}>
                                    ➔
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Home;
