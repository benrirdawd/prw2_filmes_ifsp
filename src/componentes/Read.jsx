import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

function Read() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`https://6a10a784d2a9857070370506.mockapi.io/api/v1/filmes_ifsp/filmes/${id}`)
            .then(res => {
                setMovie(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.log(err);
                setLoading(false);
            });
    }, [id]);

    return (
        <div className='main-cinema-bg'>
            <div className='cinema-screen screen-small'>
                <h2 className='retro-title-yellow'>Ficha Técnica</h2>

                {loading ? (
                    <div className="text-center py-5 text-warning fw-bold">
                        Buscando informações...
                    </div>
                ) : movie ? (
                    /* Adicionado text-align center para centralizar todo o conteúdo */
                    <div className="info-card-box" style={{ textAlign: 'center' }}>
                        <span className="info-label-title">Identificador:</span>
                        {/* Removido o caractere '#' daqui */}
                        <div className="info-value-text" style={{ color: '#aaa' }}>{movie.id}</div>
                        
                        <span className="info-label-title">Título da Obra:</span>
                        <div className="info-value-text">{movie.name}</div>
                        
                        <span className="info-label-title">Gênero:</span>
                        <div className="info-value-text" style={{ color: '#00d2ff' }}>{movie.genre || movie.genero || 'Cinema'}</div>
                        
                        <span className="info-label-title">Ano de Lançamento:</span>
                        <div className="info-value-text" style={{ color: '#fffb00', marginBottom: '0' }}>{movie.year || movie.ano || '2026'}</div>
                    </div>
                ) : (
                    <div className="alert-box-hot">Filme não localizado.</div>
                )}

                <Link to="/" className="btn-cinema-grey" style={{ width: '100%', marginTop: '10px' }}>
                    ➔ Voltar ao Catálogo
                </Link>
            </div>
        </div>
    );

    
}

export default Read;

