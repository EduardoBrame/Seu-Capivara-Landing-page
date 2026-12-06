import { useSacola } from '../../context/SacolaContext.jsx'
import { formatarPreco } from '../../data/produtos.js'
import styles from './Vitrine.module.css'

export default function CartaoProduto({ produto, onAdicionou }) {
  const { adicionar } = useSacola()
  const tituloId = `produto-${produto.id}`

  function handleAdicionar() {
    adicionar(produto.id)
    onAdicionou?.()
  }

  return (
    <article className={styles.cartao} aria-labelledby={tituloId}>
      <div className={styles.texto}>
        <p className={styles.selo}>{produto.selo}</p>
        <h3 id={tituloId} className={styles.nome}>
          {produto.nome}
        </h3>
        <p className={styles.descricao}>{produto.descricao}</p>
        <div className={styles.compra}>
          <p className={styles.preco}>{formatarPreco(produto.preco)}</p>
          <button type="button" className="botao" onClick={handleAdicionar}>
            Adicionar à sacola<span className="visualmente-oculto">: {produto.nome}</span>
          </button>
        </div>
      </div>
      <img
        className={styles.imagem}
        src={produto.foto}
        alt={produto.alt}
        loading="lazy"
        decoding="async"
        width="460"
        height="460"
      />
    </article>
  )
}
