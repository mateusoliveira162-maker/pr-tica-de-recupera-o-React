function CardConceito({ conceito, revisado, onToggle }) {
  return (
    <article className={`card ${revisado ? 'revisado' : ''}`}>
      <h2>{conceito.titulo}</h2>
      <p className="explicacao">{conceito.explicacao}</p>
      
      <div className="exemplo">
        <strong>Exemplo prático:</strong>
        <pre>{conceito.exemplo}</pre>
      </div>

      {conceito.erro && (
        <div className="erro-comum">
          <strong>Erro comum:</strong>
          <p>{conceito.erro}</p>
          <strong>Correção:</strong>
          <p>{conceito.correcao}</p>
        </div>
      )}

      <button 
        type="button"
        className="btn-revisar"
        onClick={onToggle}
      >
        {revisado ? 'Desmarcar revisão' : 'Marcar como revisado'}
      </button>
    </article>
  )
}

export default CardConceito