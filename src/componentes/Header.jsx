function Header({ revisados, total }) {
  return (
    <header className="header">
      <h1>React em Prática — Guia Interativo</h1>
      <p className="subtitulo">SENAI Santa Catarina • Programação de Aplicativos</p>
      <div className="contador">
        Conteúdos revisados: <strong>{revisados}/{total}</strong>
      </div>
    </header>
  )
}

export default Header