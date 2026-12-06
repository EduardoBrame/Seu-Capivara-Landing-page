import capivaraGirando from '../../assets/marketingCapivaraGirando.gif'
import styles from './Manifesto.module.css'

export default function Manifesto() {
  return (
    <section className={styles.manifesto} id="sobre" aria-labelledby="manifesto-titulo">
      <p className={styles.sussurro}>(E possivelmente a única...)</p>
      <h2 id="manifesto-titulo" className={styles.titulo}>
        <span className={styles.nome}>Seu Capivara</span>
        é a maior loja sobre capivaras do mundo
      </h2>
      <img src={capivaraGirando} alt="" className={styles.cabeca} width="160" height="112" />
      <p className={styles.sussurro}>
        <em>(Sério. A gente procurou.)</em>
      </p>
      <p className={styles.aba}>Conheça nossos produtos</p>
    </section>
  )
}
