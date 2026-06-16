import React, { useState } from 'react';
import './App.css';

function Encabezado() {
  return (
    <header className="prom-header">
      <h1 className="prom-titulo">Promedio</h1>
    </header>
  );
}

function ResultadoPromedio({ promedio }) {
  const nota = parseFloat(promedio);
  const valido = !isNaN(nota) && nota >= 1 && nota <= 7;
  const aprobado = valido && nota >= 4;

  if (!valido) {
    return (
      <div className="resultado-card neutro">
        <p className="resultado-label">Ingresa una nota entre 1.0 y 7.0</p>
      </div>
    );
  }

  return (
    <div className={`resultado-card ${aprobado ? 'aprobado' : 'reprobado'}`}>
      <p className="resultado-label">tu promedio</p>
      <h2 className="resultado-nota">{nota.toFixed(1)}</h2>
      <h3 className="resultado-msg">
        {aprobado ? 'Felicitaciones :)' : 'Mala suerte :('}
      </h3>
      <p className="resultado-estado">
        {aprobado ? 'Aprobado' : 'Reprobado'}
      </p>
    </div>
  );
}

export default function App() {
  const [promedio, setPromedio] = useState('');

  return (
    <div className="app-container">
      <Encabezado />

      <div className="input-container">
        <label htmlFor="promedio-input" className="input-label">Promedio: </label>
        <input
          id="promedio-input"
          type="number"
          min="1"
          max="7"
          step="0.1"
          value={promedio}
          onChange={(e) => setPromedio(e.target.value)}
          placeholder="1.0 – 7.0"
          className="input-field"
        />
      </div>

      <ResultadoPromedio promedio={promedio} />

      <footer className="prom-footer">
        <p>© 2025 Promedio. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
