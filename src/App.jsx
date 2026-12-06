import { useState } from 'react'
import { produtos } from './data/produtos.js'
import { SacolaProvider } from './context/SacolaContext.jsx'
import Cabecalho from './components/Cabecalho/Cabecalho.jsx'
import Hero from './components/Hero/Hero.jsx'
import Letreiro from './components/Letreiro/Letreiro.jsx'
import Manifesto from './components/Manifesto/Manifesto.jsx'
import Vitrine from './components/Vitrine/Vitrine.jsx'
import Sacola from './components/Sacola/Sacola.jsx'
import Rodape from './components/Rodape/Rodape.jsx'

export default function App() {
  const [sacolaAberta, setSacolaAberta] = useState(false)

  return (
    <SacolaProvider produtos={produtos}>
      <a className="pular-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="pagina">
        <Hero>
          <Cabecalho onAbrirSacola={() => setSacolaAberta(true)} />
        </Hero>
        <main id="conteudo">
          <Letreiro texto="A maior loja de capivara do mundo" />
          <Manifesto />
          <Vitrine produtos={produtos} onAdicionou={() => setSacolaAberta(true)} />
        </main>
        <Rodape />
      </div>
      <Sacola aberta={sacolaAberta} onFechar={() => setSacolaAberta(false)} />
    </SacolaProvider>
  )
}
