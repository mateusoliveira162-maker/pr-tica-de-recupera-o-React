import { useState } from 'react'
import Header from './componentes/Header'
import CardConceito from './componentes/CardConceito'
import ListaDuvidas from './componentes/ListasDuvidas'
import './App.css'

const conceitos = [
  {
    id: 1,
    titulo: 'Git e GitHub',
    explicacao: 'Git é um sistema de controle de versão local. Ele guarda o histórico das alterações do código. GitHub é o serviço online onde guardamos o repositório remoto. Commit registra uma alteração local, push envia para o remoto e branch permite trabalhar em uma linha separada de desenvolvimento.',
    exemplo: 'git add .\ngit commit -m "Adicionar componente Header"\ngit push origin main',
    erro: 'Esquecer de fazer o git add antes do commit. O arquivo não entra no commit.',
    correcao: 'Sempre use git status para ver o que está staged e rode git add nos arquivos antes de commitar.'
  },
  {
    id: 2,
    titulo: 'Node.js e npm',
    explicacao: 'Node.js é o ambiente que permite executar JavaScript fora do navegador. O npm é o gerenciador de pacotes que vem junto. Com ele instalamos bibliotecas e rodamos scripts do projeto.',
    exemplo: 'node -v\nnpm install\nnpm run dev',
    erro: null,
    correcao: null   },
  {
    id: 3,
    titulo: 'React e JSX',
    explicacao: 'React é uma biblioteca para construir interfaces de usuário. JSX é a sintaxe que parece HTML dentro do JavaScript. O React transforma o JSX em elementos que o navegador consegue entender.',
    exemplo: 'function Saudacao() {\n return <h1>Olá, mundo!</h1>\n}',
    erro: 'Escrever o nome do componente com letra minúscula. React trata como tag HTML e não renderiza o componente.',
    correcao: 'Sempre comece o nome do componente com letra maiúscula: function CardConceito() { ... }'
  },
  {
    id: 4,
    titulo: 'Componentes e props',
    explicacao: 'Um componente é uma função que retorna JSX. Props são os dados que o componente pai passa para o filho. É a forma de tornar o componente reutilizável.',
    exemplo: 'function Card({ titulo }) {\n return <h2>{titulo}</h2>\n}\n\n<Card titulo="React" />',
    erro: 'Esquecer de desestruturar a prop ou escrever props.titulo errado. O valor não aparece na tela.',
    correcao: 'Receba a prop corretamente: function Card({ titulo }) ou use props.titulo de forma consistente.'
  },
  {
    id: 5,
    titulo: 'Estado e Hooks',
    explicacao: 'useState permite guardar valores que mudam com o tempo. Quando o estado muda, o React renderiza de novo o componente. A atualização funcional (com função) é usada quando o próximo valor depende do anterior.',
    exemplo: 'const [contador, setContador] = useState(0)\nsetContador((valorAtual) => valorAtual + 1)',
    erro: 'Chamar useState dentro de um if ou de um laço. Isso quebra as regras dos Hooks.',
    correcao: 'Declare todos os Hooks no início do componente, sempre na mesma ordem e fora de condições.'
  },
  {
    id: 6,
    titulo: 'Eventos e validação',
    explicacao: 'Eventos em React usam camelCase (onClick, onChange). Passamos a referência da função, não a chamada. Para validar texto, trim() remove espaços em branco no início e no fim.',
    exemplo: '<button onClick={adicionar}>Adicionar</button>\n\nconst textoLimpo = valor.trim()\nif (textoLimpo === "") return',
    erro: 'Usar onClick={adicionar()} com parênteses. A função executa na hora do render e não no clique.',
    correcao: 'Passe só a referência: onClick={adicionar} ou use uma arrow function quando precisar passar argumento.'
  },
  {
    id: 7,
    titulo: 'Listas e imutabilidade',
    explicacao: 'Para renderizar listas usamos map(). Cada item precisa de uma key estável (id único). Nunca altere o array do estado diretamente. Sempre crie um novo array.',
    exemplo: 'setLista((listaAnterior) => [...listaAnterior, novoItem])',
    erro: 'Usar lista.push(item) e depois setLista(lista). O React não detecta a mudança porque o array é o mesmo.',
    correcao: 'Crie um array novo com spread: setLista((anterior) => [...anterior, item])'
  },
  {
    id: 8,
    titulo: 'Arquitetura web',
    explicacao: 'Frontend é a parte que o usuário vê (React). Backend é o servidor que processa dados. API é a forma de comunicação entre eles. localStorage guarda dados no navegador. SPA (Single Page Application) carrega uma página e troca o conteúdo sem recarregar. PWA adiciona recursos de app nativo (offline, instalação).',
    exemplo: 'localStorage.setItem("tema", "escuro")\nconst tema = localStorage.getItem("tema")',
    erro: null,
    correcao: null
  }
]

function App() {
  const [revisados, setRevisados] = useState([])

  function toggleRevisado(id) {
    setRevisados((atual) => {
      if (atual.includes(id)) {
        return atual.filter((item) => item !== id)
      }
      return [...atual, id]
    })
  }

  return (
    <div className="app">
      <Header revisados={revisados.length} total={conceitos.length} />

      <main>
        <section className="cards">
          {conceitos.map((conceito) => (
            <CardConceito
              key={conceito.id}
              conceito={conceito}
              revisado={revisados.includes(conceito.id)}
              onToggle={() => toggleRevisado(conceito.id)}
            />
          ))}
        </section>

        <ListaDuvidas />
      </main>

      <footer className="footer">
        <p>React em Prática — Avaliação de recuperação SENAI</p>
      </footer>
    </div>
  )
}

export default App
