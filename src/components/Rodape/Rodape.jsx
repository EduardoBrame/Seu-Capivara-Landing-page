import styles from './Rodape.module.css'

const redes = [
  { nome: 'GitHub', url: 'https://github.com/EduardoBrame' },
  { nome: 'Behance', url: 'https://www.behance.net/eduardogalicia3' },
  { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/eduardo-galiciani-80b464249/' },
]

export default function Rodape() {
  return (
    <footer className={styles.rodape}>
      <ul className={styles.redes}>
        {redes.map((rede) => (
          <li key={rede.nome}>
            <a href={rede.url} target="_blank" rel="noreferrer">
              {rede.nome}
              <span className="visualmente-oculto"> (abre em nova aba)</span>
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.creditos}>
        <p>Loja fictícia · projeto de estudo de Eduardo Bramé</p>
        <p>Fotos: Unsplash · stickers: GIPHY · design no Figma, código em React + Vite</p>
      </div>
    </footer>
  )
}
