import CartaoProduto from './CartaoProduto.jsx'
import styles from './Vitrine.module.css'

export default function Vitrine({ produtos, onAdicionou }) {
  return (
    <section className={styles.vitrine} id="produtos" aria-labelledby="produtos-titulo">
      {/* O título visível é a aba "Conheça nossos produtos"; este fica para leitores de tela. */}
      <h2 id="produtos-titulo" className="visualmente-oculto">
        Produtos
      </h2>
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
