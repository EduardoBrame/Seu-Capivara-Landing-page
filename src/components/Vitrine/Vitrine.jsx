import CartaoProduto from './CartaoProduto.jsx'
import { stickers } from '../../data/stickers.js'
import styles from './Vitrine.module.css'

export default function Vitrine({ produtos, onAdicionou }) {
  return (
    <section className={styles.vitrine} id="produtos" aria-labelledby="produtos-titulo">
      <div className={styles.cabecalho}>
        <h2 id="produtos-titulo" className={styles.titulo}>
          Para levar a capivara para casa
        </h2>
        <img src={stickers.girando} alt="" width="120" height="120" className={styles.sticker} />
      </div>
      <ul className={styles.lista}>
        {produtos.map((produto) => (
          <li key={produto.id}>
            <CartaoProduto produto={produto} onAdicionou={onAdicionou} />
          </li>
        ))}
      </ul>
    </section>
  )
}
