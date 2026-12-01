import { useState } from 'react';
import { Route, Routes, Link } from 'react-router-dom';
import './pag.css';

function RedesSociales() {
    return (
        <div className="pt-3 border-top border-light redes-sociales-box">
            <div className="d-grid gap-2">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="btn btn-primary btn-md d-flex align-items-center justify-content-center gap-2 fs-5 fw-semibold py-2">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/>
                    </svg>
                    Facebook
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn btn-danger btn-md d-flex align-items-center justify-content-center gap-2 fs-5 fw-semibold py-2">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/>
                    </svg>
                    Instagram
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="btn btn-dark btn-md d-flex align-items-center justify-content-center gap-2 fs-5 fw-semibold py-2">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z"/>
                    </svg>
                    TikTok
                </a>
                <a href="https://wa.me" target="_blank" rel="noreferrer" className="btn btn-success btn-md d-flex align-items-center justify-content-center gap-2 fs-5 fw-semibold py-2">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592z"/>
                    </svg>
                    WhatsApp
                </a>
            </div>
        </div>
    );
}
function Pag1() {
    const catalogo = [
        {
            id: 1,
            nombre: 'Árbol Nevado',
            descripcion: 'Pino navideño de 2 metros con ramas frondosas de acabado nevado y luces LED cálidas incluidas. Ideal para crear un ambiente acogedor en la sala principal y recibir a la familia durante toda la temporada.',
            imagen: '/arbol.jpg',
            url: 'https://www.amazon.com/s?k=arbol+de+navidad+nevado'
        },
        {
            id: 2,
            nombre: 'Adornos y Esferas',
            descripcion: 'Set de 24 esferas en tonos rojos y dorados con acabado resistente e irrompible, pensadas para acompañar guirnaldas, cintas y detalles luminosos sin preocupaciones en hogares con niños o mascotas.',
            imagen: '/esferas.jpg',
            url: 'https://www.amazon.com/s?k=esferas+y+adornos+de+navidad'
        },
        {
            id: 3,
            nombre: 'Regalos Sorpresa',
            descripcion: 'Cajas decoradas con motivos festivos y lazos listos para colocar bajo el árbol. Perfectas para organizar los obsequios de Nochebuena y dar un toque cálido y ordenado a la decoración navideña.',
            imagen: '/cajas.jpg',
            url: 'https://www.amazon.com/s?k=cajas+de+regalo+navidad'
        }
    ];

    return (
        <div className="padrepag1">
            <div className="uno">
                <h2 className="fw-bold mb-4 text-danger">Catálogo de Cartillas Navideñas</h2>
                <div className="row row-cols-1 row-cols-md-3 g-3">
                    {catalogo.map((item) => (
                        <div className="col" key={item.id}>
                            <div className="card h-100 shadow-sm border-danger">
                                <img
                                    src={item.imagen}
                                    className="card-img-top"
                                    alt={item.nombre}
                                    style={{ height: '160px', objectFit: 'cover' }}
                                />
                                <div className="card-body">
                                    <h5 className="card-title text-success fw-bold">{item.nombre}</h5>
                                    <p className="card-text small">{item.descripcion}</p>
                                </div>
                                <div className="card-footer bg-white d-flex justify-content-end align-items-center">
                                    <a
                                        href={item.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-sm btn-success fw-bold"
                                    >
                                        Ver en Tienda
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="one">
                <h3 className="mb-1">Colección Navideña</h3>
                <p className="small mb-2">
                    Cada cartilla reúne detalles pensados para llenar tu hogar de luz, color y alegría en esta Navidad.
                </p>
                <br />
                <RedesSociales />
            </div>
        </div>
    );
}
function Pag2() {
    return (
        <div className="padrepag2">
            <div className="dos">
                <h2 className="text-success fw-bold mb-3">Galería Navideña</h2>
                <div id="carruselNavidad" className="carousel slide shadow rounded overflow-hidden" data-bs-ride="carousel">
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#carruselNavidad" data-bs-slide-to="0" className="active"></button>
                        <button type="button" data-bs-target="#carruselNavidad" data-bs-slide-to="1"></button>
                        <button type="button" data-bs-target="#carruselNavidad" data-bs-slide-to="2"></button>
                    </div>
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src="/luces.jpg" className="d-block w-100" alt="Luces" style={{ height: '350px', objectFit: 'cover' }} />
                            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                                <h5>Luces de Nochebuena</h5>
                                <p>Iluminando cada rincón del hogar.</p>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <img src="/cena.jpg" className="d-block w-100" alt="Cena" style={{ height: '350px', objectFit: 'cover' }} />
                            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                                <h5>Cena en Familia</h5>
                                <p>Compartiendo momentos inolvidables.</p>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <img src="/paisaje.jpg" className="d-block w-100" alt="Paisaje" style={{ height: '350px', objectFit: 'cover' }} />
                            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                                <h5>Invierno Mágico</h5>
                                <p>El espíritu navideño en su máximo esplendor.</p>
                            </div>
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carruselNavidad" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon"></span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carruselNavidad" data-bs-slide="next">
                        <span className="carousel-control-next-icon"></span>
                    </button>
                </div>
            </div>
            <div className="two">
                <h3 className="mb-1">Postales de Invierno</h3>
                <p className="small mb-2">Revive la calidez de las luces, las cenas en familia y los paisajes nevados que hacen de diciembre la época más esperada del año.</p>
                <br />
                <RedesSociales />
            </div>
        </div>
    );
}

function Pag3() {
    const [categoria, setCategoria] = useState('Todas');

    const actividades = [
        { id: 1, titulo: 'Cena de Nochebuena', cat: 'Gastronomía', fecha: '24 de Diciembre - 22:00', detalle: 'Reunión familiar alrededor de la mesa con pavo horneado, ensaladas y brindis de medianoche.', cols: 'col-md-8', color: 'bg-success text-white' },
        { id: 2, titulo: 'Misa de Gallo', cat: 'Eventos', fecha: '24 de Diciembre - 23:30', detalle: 'Celebración tradicional de víspera de Navidad.', cols: 'col-md-4', color: 'bg-warning text-dark' },
        { id: 3, titulo: 'Coro de Villancicos', cat: 'Tradiciones', fecha: '20 al 24 de Diciembre', detalle: 'Cantos tradicionales acompañados de panderetas y campanas.', cols: 'col-md-4', color: 'bg-white border border-success' },
        { id: 4, titulo: 'Chocolate y Panetón', cat: 'Gastronomía', fecha: '25 de Diciembre - 08:00', detalle: 'Desayuno clásico navideño con chocolate caliente y panetón de frutas.', cols: 'col-md-4', color: 'bg-white border border-danger' },
        { id: 5, titulo: 'Armado del Pesebre', cat: 'Tradiciones', fecha: '16 de Diciembre', detalle: 'Representación artística del nacimiento en cada hogar.', cols: 'col-md-4', color: 'bg-white border border-success' }
    ];

    const filtradas = categoria === 'Todas'
        ? actividades
        : actividades.filter((act) => act.cat === categoria);

    return (
        <div className="padrepag3">
            <div className="tres">
                <h2 className="text-success fw-bold mb-3">Agenda y Tradiciones Navideñas</h2>

                <div className="btn-group mb-3" role="group">
                    {['Todas', 'Gastronomía', 'Tradiciones', 'Eventos'].map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            className={`btn btn-sm ${categoria === cat ? 'btn-danger fw-bold' : 'btn-outline-success'}`}
                            onClick={() => setCategoria(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="container-fluid">
                    <div className="row g-2 text-start">
                        {filtradas.map((item) => (
                            <div className={categoria === 'Todas' ? item.cols : 'col-md-6'} key={item.id}>
                                <div className={`p-3 rounded h-100 shadow-sm ${item.color}`}>
                                    <div className="d-flex justify-content-between align-items-center mb-1">
                                        <h5 className="mb-0 fw-bold">{item.titulo}</h5>
                                        <span className="badge bg-danger">{item.cat}</span>
                                    </div>
                                    <small className="d-block mb-2 opacity-75">{item.fecha}</small>
                                    <p className="small mb-0">{item.detalle}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="tree">
                <h3 className="mb-1">Espíritu y Tradición</h3>
                <p className="small mb-2">Filtra las actividades navideñas por categoría para organizar las celebraciones, sabores y encuentros de diciembre.</p>
                <br />
                <RedesSociales />
            </div>
        </div>
    );
}
function Pag4() {
    const [regalos, setRegalos] = useState(0);
    const [lucesEncendidas, setLucesEncendidas] = useState(false);

    return (
        <div className="padrepag4">
            <div className="cuatro" style={{ backgroundColor: lucesEncendidas ? '#073b20' : '#fffafa', color: lucesEncendidas ? '#ffffff' : '#1e293b' }}>
                <h2 className={`fw-bold mb-4 ${lucesEncendidas ? 'text-warning' : 'text-danger'}`}>
                    Taller de Preparativos Navideños
                </h2>
                <div className="row g-3">
                    <div className="col-md-6">
                        <div className="card p-3 shadow-sm h-100 text-dark">
                            <h5>Contador de Regalos Listos</h5>
                            <h1 className="display-3 text-danger fw-bold my-2">{regalos}</h1>
                            <p className="small text-muted">
                                {regalos === 0 ? 'Aún no hay regalos en el trineo.' : `${regalos} regalo(s) empacados para Nochebuena.`}
                            </p>
                            <div className="d-flex justify-content-center gap-2 mt-auto">
                                <button className="btn btn-success" onClick={() => setRegalos(regalos + 1)}>+ Añadir</button>
                                <button className="btn btn-danger" onClick={() => setRegalos(regalos > 0 ? regalos - 1 : 0)}>- Quitar</button>
                                <button className="btn btn-secondary" onClick={() => setRegalos(0)}>Reiniciar</button>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className={`card p-3 shadow-sm h-100 ${lucesEncendidas ? 'bg-dark text-white border-warning' : 'bg-white text-dark'}`}>
                            <h5>Iluminación del Árbol</h5>

                            <div className="arbol-contenedor">
                                <div className={`estrella-punta ${lucesEncendidas ? 'estrella-encendida' : ''}`}></div>
                                <div className="copa-arbol">
                                    <span className={`luz-navidad ${lucesEncendidas ? 'luz-roja' : ''}`} style={{ top: '28px', left: '-10px' }}></span>
                                    <span className={`luz-navidad ${lucesEncendidas ? 'luz-dorada' : ''}`} style={{ top: '38px', left: '8px' }}></span>
                                </div>
                                <div className="copa-arbol copa-media">
                                    <span className={`luz-navidad ${lucesEncendidas ? 'luz-azul' : ''}`} style={{ top: '35px', left: '-22px' }}></span>
                                    <span className={`luz-navidad ${lucesEncendidas ? 'luz-roja' : ''}`} style={{ top: '48px', left: '15px' }}></span>
                                    <span className={`luz-navidad ${lucesEncendidas ? 'luz-dorada' : ''}`} style={{ top: '55px', left: '-5px' }}></span>
                                </div>
                                <div className="copa-arbol copa-base">
                                    <span className={`luz-navidad ${lucesEncendidas ? 'luz-dorada' : ''}`} style={{ top: '45px', left: '-35px' }}></span>
                                    <span className={`luz-navidad ${lucesEncendidas ? 'luz-azul' : ''}`} style={{ top: '65px', left: '-12px' }}></span>
                                    <span className={`luz-navidad ${lucesEncendidas ? 'luz-roja' : ''}`} style={{ top: '52px', left: '28px' }}></span>
                                    <span className={`luz-navidad ${lucesEncendidas ? 'luz-dorada' : ''}`} style={{ top: '70px', left: '18px' }}></span>
                                </div>
                                <div className="tronco-arbol"></div>
                            </div>

                            <p className="small mb-2">
                                {lucesEncendidas ? 'Guirnaldas y estrella encendidas.' : 'El árbol está apagado.'}
                            </p>
                            <button
                                className={`btn mt-auto ${lucesEncendidas ? 'btn-outline-warning' : 'btn-warning fw-bold'}`}
                                onClick={() => setLucesEncendidas(!lucesEncendidas)}
                            >
                                {lucesEncendidas ? 'Apagar Árbol' : 'Encender Árbol'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="four">
                <h3 className="mb-1">Taller de Santa</h3>
                <p className="small mb-2">Ayuda a preparar los regalos para el trineo y enciende las luces del árbol para dar inicio a la celebración de Nochebuena.</p>
                <br />
                <RedesSociales />
            </div>
        </div>
    );
}

function Pag5() {
    const [nombre, setNombre] = useState('');
    const [deseo, setDeseo] = useState('');
    const [enviado, setEnviado] = useState(false);
    const [contadorDeseos, setContadorDeseos] = useState(1);

    const manejarEnvio = (e) => {
        e.preventDefault();
        if (nombre.trim() && deseo.trim()) {
            setEnviado(true);
            setContadorDeseos(contadorDeseos + 1);
            setNombre('');
            setDeseo('');
        }
    };

    return (
        <div className="padrepag1 buzon-noche-tema">
            <div className="uno cinco">
                <h2 className="fw-bold mb-2 buzon-titulo">Buzón de los Deseos</h2>
                <p className="mb-3 buzon-subtexto">
                    Escribe tu deseo para esta Navidad y déjalo volar hacia la estrella polar.
                </p>

                <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 p-2 rounded buzon-panel-contador">
                    <span className="fw-semibold">Cartas enviadas esta noche:</span>
                    <span className="badge fs-6 buzon-badge-oro">{contadorDeseos} deseos</span>
                </div>

                <form onSubmit={manejarEnvio} className="text-start">
                    <div className="mb-3">
                        <label className="form-label fw-semibold buzon-label">Tu nombre</label>
                        <input
                            type="text"
                            className="form-control buzon-input"
                            placeholder="Ej. Leonel"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-semibold buzon-label">Tu deseo navideño</label>
                        <textarea
                            className="form-control buzon-input"
                            rows="3"
                            placeholder="Escribe aquí lo que más deseas..."
                            value={deseo}
                            onChange={(e) => setDeseo(e.target.value)}
                        ></textarea>
                    </div>
                    <button type="submit" className="btn fw-bold px-4 buzon-btn-enviar">
                        Enviar Deseo
                    </button>
                </form>

                {enviado && (
                    <div className="alert mt-3 mb-0 buzon-alerta" role="alert">
                        ¡Tu deseo ha sido depositado en el Buzón de los Deseos! Felices fiestas.
                    </div>
                )}
                <div className="mt-4 pt-3 border-top buzon-extra-box text-start">
                    <h5 className="fw-bold mb-2 buzon-extra-titulo">Rincones del Deseo</h5>
                    <div className="row row-cols-1 row-cols-sm-2 g-2">
                        <div className="col">
                            <div className="p-2 rounded buzon-mini-tarjeta">
                                <strong className="d-block">Paz y Unión</strong>
                                <span className="small">Deseos de armonía para la familia y el hogar.</span>
                            </div>
                        </div>
                        <div className="col">
                            <div className="p-2 rounded buzon-mini-tarjeta">
                                <strong className="d-block">Sueños y Metas</strong>
                                <span className="small">Impulso y esperanza para el nuevo año.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="one five">
                <h3 className="mb-1">Buzón de los Deseos</h3>
                <p className="small mb-2">
    Cada palabra escrita con ilusión ilumina el camino hacia un nuevo comienzo lleno de esperanza. Comparte tus mejores propósitos para esta Navidad, reúne a los tuyos alrededor de la luz y acompáñanos también en nuestras redes para vivir cada detalle de las fiestas.
</p>
<br />
                <RedesSociales />
            </div>
        </div>
    );
}

function Pag() {
    return (
        <div className="padre">
            <div className="hijo1">
                <h2 className="mb-0 fw-bold">CELEBRACIÓN Y MAGIA DE LA NAVIDAD</h2>
            </div>
            <div className="hijo2">
                <ul className="nav nav-pills justify-content-center gap-2 my-3">
    <li className="nav-item">
        <Link
            to="/pag1"
            className="nav-link active bg-warning text-dark fw-bold border border-light shadow-sm"
        >
            Vitrina Navideña
        </Link>
    </li>
    <li className="nav-item">
        <Link
            to="/pag2"
            className="nav-link bg-info-subtle text-dark fw-semibold border border-info shadow-sm"
        >
            Postales Mágicas
        </Link>
    </li>
    <li className="nav-item">
        <Link
            to="/pag3"
            className="nav-link bg-warning-subtle text-dark fw-semibold border border-warning shadow-sm"
        >
            Luces y Tradición
        </Link>
    </li>
    <li className="nav-item">
        <Link
            to="/pag4"
            className="nav-link bg-success-subtle text-success-emphasis fw-semibold border border-success shadow-sm"
        >
            Taller de Duendes
        </Link>
    </li>
    <li className="nav-item">
        <Link
            to="/pag5"
            className="nav-link bg-light text-dark fw-semibold border border-warning shadow-sm"
        >
            Estrella de Deseos
        </Link>
    </li>
</ul>
                <Routes>
                    <Route path="/" element={<Pag1 />} />
                    <Route path="/pag1" element={<Pag1 />} />
                    <Route path="/pag2" element={<Pag2 />} />
                    <Route path="/pag3" element={<Pag3 />} />
                    <Route path="/pag4" element={<Pag4 />} />
                    <Route path="/pag5" element={<Pag5 />} />
                </Routes>
            </div>
            <div className="hijo3">
                <h4 className="mb-0">Diseñado por: Leonel Brian Machicado Choque</h4>
            </div>
        </div>
    );
}

export default Pag;
