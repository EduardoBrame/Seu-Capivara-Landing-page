import styles from './ProdutoMockup.module.css'

const DIAS = Array.from({ length: 31 }, (_, i) => i + 1)

// Mostra a mesma foto "vestida" de produto físico, só com CSS.
export default function ProdutoMockup({ produto }) {
  const foto = (
    <img src={produto.foto} alt={produto.alt} loading="lazy" decoding="async" width="800" height="600" />
  )

  switch (produto.tipo) {
    case 'quadro':
      return <div className={styles.quadro}>{foto}</div>

    case 'poster':
      return <div className={styles.poster}>{foto}</div>

    case 'calendario':
      return (
        <div className={styles.calendario}>
          <div className={styles.espiral} aria-hidden="true" />
          {foto}
          <div className={styles.mes} aria-hidden="true">
            <span className={styles.nomeMes}>Janeiro 2027</span>
            <ol>
              {DIAS.map((dia) => (
                <li key={dia}>{dia}</li>
              ))}
            </ol>
          </div>
        </div>
      )

    case 'postais':
      return (
        <div className={styles.postais}>
          <div className={styles.postalAtras} aria-hidden="true" />
          <div className={styles.postalAtras} aria-hidden="true" />
          <div className={styles.postal}>{foto}</div>
        </div>
      )

    default:
      return foto
  }
}
