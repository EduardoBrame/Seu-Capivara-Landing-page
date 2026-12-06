import { useSacola } from '../../context/SacolaContext.jsx'
import cabeca from '../../assets/capivara-cabeca.png'
import styles from './Cabecalho.module.css'

export default function Cabecalho({ onAbrirSacola }) {
  const { totalItens } = useSacola()

  return (
    <header className={styles.cabecalho}>
      <nav className={styles.menu} aria-label="Principal">
        <a href="#sobre">Sobre nós</a>
        <a href="#topo" className={styles.marca} aria-label="Seu Capivara, voltar ao início">
          <img src={cabeca} alt="" width="40" height="40" />
        </a>
        <a href="#produtos">Visite a loja</a>
      </nav>
      <button type="button" className={styles.sacola} onClick={onAbrirSacola}>
        Sacola
        <span className={styles.contador} aria-label={`${totalItens} itens`}>
          {totalItens}
        </span>
      </button>
    </header>
  )
}
