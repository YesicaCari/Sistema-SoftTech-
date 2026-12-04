import React, { useState } from "react";
import {
  BrowserRouter, Routes, Route, Link, useNavigate, useLocation
} from "react-router-dom";

const escaneres = [
  { nombre: "Escáner Fujitsu", modelo: "FI-7260", precio: 4500, imagen: "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7260-2.jpg" },
  { nombre: "Escáner Fujitsu", modelo: "FI-7280", precio: 5200, imagen: "https://intecsa.com.bo/wp-content/uploads/2024/07/ESCANER-FUJITSU-FI-7280-2.jpg" },
  { nombre: "Escáner Fujitsu", modelo: "FI-7600", precio: 6000, imagen: "https://intecsa.com.bo/wp-content/uploads/2024/07/FI7600-2.jpg" },
  { nombre: "Escáner profesional", modelo: "Scan Pro 400", precio: 3800, imagen: "https://placehold.co/600x400?text=Scanner+Pro+400" },
  { nombre: "Escáner documental", modelo: "Document 500", precio: 4200, imagen: "https://placehold.co/600x400?text=Document+Scanner" }
];

const impresoras = [
  { nombre: "Impresora Matricial Epson", modelo: "LQ-590II", precio: 3200, imagen: "https://intecsa.com.bo/wp-content/uploads/2024/07/IMPRESORA-MATRICIAL-EPSON-LQ-590II-2.jpg" },
  { nombre: "Impresora HP LaserJet", modelo: "M612dn", precio: 4100, imagen: "https://intecsa.com.bo/wp-content/uploads/2024/07/IMPRESORA-HP-M507-DN-2.jpg" },
  { nombre: "Impresora Epson", modelo: "DFX-9000", precio: 5200, imagen: "https://intecsa.com.bo/wp-content/uploads/2024/07/IMPRESORA-EPSON-DFX-9000-2.jpg" },
  { nombre: "Impresora multifunción", modelo: "EcoTank L3250", precio: 1800, imagen: "https://placehold.co/600x400?text=Epson+EcoTank" },
  { nombre: "Impresora HP", modelo: "Laser 107w", precio: 1500, imagen: "https://placehold.co/600x400?text=HP+Laser" },
  { nombre: "Impresora Canon", modelo: "G3110", precio: 1900, imagen: "https://placehold.co/600x400?text=Canon+Printer" }
];

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-softtech">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">SOFTTECH</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Abrir menú">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menu">
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/">Inicio</Link>
            <Link className="nav-link" to="/Escaners">Escáneres</Link>
            <Link className="nav-link" to="/Impresoras">Impresoras</Link>
            <Link className="nav-link" to="/contactos">Contáctanos</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return <footer className="footer"><div className="container text-center">
    <h5>SOFTTECH S.R.L.</h5><p>Venta de productos computacionales</p><p>La Paz - Bolivia</p>
  </div></footer>;
}

function Home() {
  return <main className="home container text-center">
    <h1>Bienvenido a SOFTTECH</h1>
    <p className="lead">Encuentra los mejores productos computacionales.</p>
    <div className="row g-4 mt-3">
      <div className="col-md-6"><div className="category-card">
        <h3>Escáneres</h3><p>Conoce nuestros modelos de escáneres.</p>
        <Link to="/Escaners" className="btn btn-primary">Ver productos</Link>
      </div></div>
      <div className="col-md-6"><div className="category-card">
        <h3>Impresoras</h3><p>Descubre nuestras impresoras.</p>
        <Link to="/Impresoras" className="btn btn-primary">Ver productos</Link>
      </div></div>
    </div>
  </main>;
}

function BuyButton({ producto }) {
  const navigate = useNavigate();
  return <button className="btn btn-primary" onClick={() => navigate("/comprar", {
    state: { producto: producto.nombre, modelo: producto.modelo, precio: producto.precio }
  })}>Comprar</button>;
}

function ProductCard({ producto }) {
  return <div className="col-md-4 mb-4">
    <div className="card product-card h-100">
      <img src={producto.imagen} className="card-img-top product-image" alt={producto.nombre}
        onError={(e) => { e.currentTarget.src = "https://placehold.co/600x400?text=Producto"; }} />
      <div className="card-body">
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="card-text">Modelo: {producto.modelo}</p>
        <p className="price">Bs. {producto.precio.toLocaleString("es-BO")}</p>
        <BuyButton producto={producto} />
      </div>
    </div>
  </div>;
}

function Escaners() {
  const [indice, setIndice] = useState(0);
  const producto = escaneres[indice];
  const anterior = () => setIndice((i) => (i === 0 ? escaneres.length - 1 : i - 1));
  const siguiente = () => setIndice((i) => (i === escaneres.length - 1 ? 0 : i + 1));
  return <main className="container page-content">
    <h2 className="section-title">Nuestros Escáneres</h2>
    <div className="carousel-product">
      <button className="carousel-arrow" onClick={anterior} aria-label="Producto anterior">&#10094;</button>
      <div className="carousel-content">
        <img src={producto.imagen} alt={producto.nombre}
          onError={(e) => { e.currentTarget.src = "https://placehold.co/600x400?text=Scanner"; }} />
        <h4>{producto.nombre}</h4><p>Modelo: {producto.modelo}</p>
        <p className="price">Bs. {producto.precio.toLocaleString("es-BO")}</p>
        <BuyButton producto={producto} />
        <p className="mt-3">Producto {indice + 1} de {escaneres.length}</p>
      </div>
      <button className="carousel-arrow" onClick={siguiente} aria-label="Producto siguiente">&#10095;</button>
    </div>
    <div className="text-center mt-4"><Link to="/" className="btn btn-warning">Volver a la página principal</Link></div>
  </main>;
}

function Impresoras() {
  return <main className="container page-content">
    <h2 className="section-title">Nuestras Impresoras</h2>
    <div className="row">{impresoras.map((producto) => <ProductCard key={producto.modelo} producto={producto} />)}</div>
    <div className="text-center"><Link to="/" className="btn btn-warning">Volver a la página principal</Link></div>
  </main>;
}

function Comprar() {
  const navigate = useNavigate();
  const location = useLocation();
  const seleccionado = location.state || {};
  const [datos, setDatos] = useState({
    nombre: "", producto: seleccionado.producto || "", modelo: seleccionado.modelo || "",
    precio: seleccionado.precio || "", fecha: "", hora: "", vendedor: "", observaciones: ""
  });

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setDatos((anterior) => ({ ...anterior, [name]: value }));
  }

  function aceptarCompra(evento) {
    evento.preventDefault();
    navigate("/venta", { state: datos });
  }

  return <main className="container page-content">
    <div className="form-card">
      <h2 className="section-title">Formulario de Compra</h2>
      <form onSubmit={aceptarCompra}>
        <div className="mb-3"><label className="form-label">Nombre completo</label>
          <input className="form-control" name="nombre" value={datos.nombre} onChange={manejarCambio} required /></div>
        <div className="mb-3"><label className="form-label">Producto</label>
          <input className="form-control" name="producto" value={datos.producto} onChange={manejarCambio} required /></div>
        <div className="mb-3"><label className="form-label">Modelo</label>
          <input className="form-control" name="modelo" value={datos.modelo} onChange={manejarCambio} required /></div>
        <div className="mb-3"><label className="form-label">Precio (Bs.)</label>
          <input type="number" min="0" className="form-control" name="precio" value={datos.precio} onChange={manejarCambio} required /></div>
        <div className="row">
          <div className="col-md-6 mb-3"><label className="form-label">Fecha</label>
            <input type="date" className="form-control" name="fecha" value={datos.fecha} onChange={manejarCambio} required /></div>
          <div className="col-md-6 mb-3"><label className="form-label">Hora</label>
            <input type="time" className="form-control" name="hora" value={datos.hora} onChange={manejarCambio} required /></div>
        </div>
        <div className="mb-3"><label className="form-label">Nombre del vendedor</label>
          <input className="form-control" name="vendedor" value={datos.vendedor} onChange={manejarCambio} required /></div>
        <div className="mb-3"><label className="form-label">Observaciones</label>
          <textarea className="form-control" rows="3" name="observaciones" value={datos.observaciones} onChange={manejarCambio} /></div>
        <div className="d-flex gap-2">
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancelar</button>
          <button type="submit" className="btn btn-success">Aceptar</button>
        </div>
      </form>
    </div>
  </main>;
}

function Venta() {
  const location = useLocation();
  const datos = location.state;
  if (!datos) return <main className="container page-content text-center">
    <h2>No hay datos de una compra.</h2><Link to="/" className="btn btn-primary">Volver al inicio</Link>
  </main>;

  return <main className="container page-content">
    <div className="success-card text-center">
      <div className="success-icon">✓</div>
      <h2>¡Venta realizada con éxito!</h2>
      <p>Los datos de la compra son los siguientes:</p>
      <div className="purchase-details text-start">
        <p><strong>Cliente:</strong> {datos.nombre}</p>
        <p><strong>Producto:</strong> {datos.producto}</p>
        <p><strong>Modelo:</strong> {datos.modelo}</p>
        <p><strong>Precio:</strong> Bs. {datos.precio}</p>
        <p><strong>Fecha:</strong> {datos.fecha}</p>
        <p><strong>Hora:</strong> {datos.hora}</p>
        <p><strong>Vendedor:</strong> {datos.vendedor}</p>
        <p><strong>Observaciones:</strong> {datos.observaciones || "Sin observaciones"}</p>
      </div>
      <Link to="/" className="btn btn-primary mt-3">Volver a la página principal</Link>
    </div>
  </main>;
}

function Contactanos() {
  return <main className="container page-content text-center">
    <h2 className="section-title">Contáctanos</h2>
    <p>SOFTTECH S.R.L.</p><p>La Paz - Bolivia</p><p>Correo: pdvp.com@gmail.com</p>
    <Link to="/" className="btn btn-warning">Volver al inicio</Link>
  </main>;
}

export default function App() {
  return <BrowserRouter>
    <div className="App">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Escaners" element={<Escaners />} />
        <Route path="/Impresoras" element={<Impresoras />} />
        <Route path="/comprar" element={<Comprar />} />
        <Route path="/venta" element={<Venta />} />
        <Route path="/contactos" element={<Contactanos />} />
      </Routes>
      <Footer />
    </div>
  </BrowserRouter>;
}