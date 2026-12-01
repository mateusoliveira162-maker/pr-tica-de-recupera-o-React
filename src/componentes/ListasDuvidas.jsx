import { useState } from 'react'

function ListaDuvidas() {
  const [duvidas, setDuvidas] = useState([])
  const [texto, setTexto] = useState('')

  function adicionarDuvida() {
    const textoLimpo = texto.trim()
    
    if (textoLimpo === '') {
      return
    }

    setDuvidas((duvidasAnteriores) => [
      ...duvidasAnteriores,
      {
        id: Date.now(),
        texto: textoLimpo
      }
    ])

    setTexto('')
  }

  return (
    <section className="duvidas">
      <h2>Minhas dúvidas</h2>
      
      <div className="form-duvida">
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Digite sua dúvida..."
        />
        <button type="button" onClick={adicionarDuvida}>
          Adicionar
        </button>
      </div>

      {duvidas.length === 0 ? (
        <p className="vazio">Nenhuma dúvida cadastrada ainda.</p>
      ) : (
        <ul>
          {duvidas.map((duvida) => (
            <li key={duvida.id}>{duvida.texto}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ListaDuvidas