import { useEffect, useId, useRef, useState } from 'react'
import { useSacola } from '../../context/SacolaContext.jsx'
import { formatarPreco } from '../../data/produtos.js'
import { calcularFrete, cepValido, formatarCep, limparCep } from '../../data/frete.js'
import { stickers } from '../../data/stickers.js'
import styles from './Sacola.module.css'

export default function Sacola({ aberta, onFechar }) {
  const { itens, subtotal, remover } = useSacola()
  const dialogRef = useRef(null)
  const [cep, setCep] = useState('')
  const [tocado, setTocado] = useState(false)
  const [pedidoFeito, setPedidoFeito] = useState(false)
  const cepId = useId()
  const ajudaId = useId()

  // <dialog> nativo: prende o foco, fecha com Esc e devolve o foco ao botão que abriu
  useEffect(() => {
    const dialog = dialogRef.current
    if (aberta && !dialog.open) dialog.showModal()
    if (!aberta && dialog.open) dialog.close()
  }, [aberta])

  const frete = calcularFrete(cep)
  const mostrarErro = tocado && limparCep(cep).length > 0 && !cepValido(cep)
  const vazia = itens.length === 0

  let ajuda = 'Digite os 8 números do CEP para ver o frete.'
  if (mostrarErro) ajuda = `O CEP tem 8 números. Ex.: 86010-000`
  else if (frete) ajuda = `Chega em até ${frete.prazo} dias úteis.`

  function handleSubmit(evento) {
    evento.preventDefault()
    setTocado(true)
    if (frete) setPedidoFeito(true)
  }

  return (
    <dialog ref={dialogRef} className={styles.sacola} onClose={onFechar} aria-labelledby="sacola-titulo">
      <div className={styles.topo}>
        <h2 id="sacola-titulo" className={styles.titulo}>
          Sua sacola {!vazia && `(${itens.length})`}
        </h2>
        <button type="button" className={styles.fechar} onClick={onFechar} aria-label="Fechar sacola">
          ×
        </button>
      </div>

      {vazia ? (
        <div className={styles.vazia}>
          <img src={stickers.correndo} alt="" width="140" height="140" className={styles.sticker} />
          <p className={styles.vaziaTitulo}>Sua sacola está vazia</p>
          <p>A capivara está esperando companhia.</p>
          <a className="botao" href="#produtos" onClick={onFechar}>
            Ver produtos
          </a>
        </div>
      ) : pedidoFeito ? (
        <div className={styles.vazia} role="status">
          <p className={styles.vaziaTitulo}>Pedido de demonstração recebido</p>
          <p>Esta é uma loja fictícia, feita para portfólio: nenhuma cobrança foi feita.</p>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <ul className={styles.itens}>
            {itens.map((item) => (
              <li key={item.id} className={styles.item}>
                <span>
                  {item.nome}
                  {item.quantidade > 1 && ` × ${item.quantidade}`}
                </span>
                <span>{formatarPreco(item.preco * item.quantidade)}</span>
                <button type="button" className={styles.remover} onClick={() => remover(item.id)}>
                  Remover<span className="visualmente-oculto"> {item.nome}</span>
                </button>
              </li>
            ))}
          </ul>

          <label htmlFor={cepId} className={styles.rotulo}>
            CEP para entrega
          </label>
          <input
            id={cepId}
            className={styles.campo}
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            value={cep}
            onChange={(e) => setCep(formatarCep(e.target.value))}
            onBlur={() => setTocado(true)}
            aria-invalid={mostrarErro}
            aria-describedby={ajudaId}
            data-estado={mostrarErro ? 'erro' : frete ? 'ok' : undefined}
          />
          <p id={ajudaId} className={styles.ajuda} data-estado={mostrarErro ? 'erro' : frete ? 'ok' : undefined} aria-live="polite">
            {mostrarErro ? '✕ ' : frete ? '✓ ' : ''}
            {ajuda}
          </p>

          <dl className={styles.resumo}>
            <div>
              <dt>Frete</dt>
              <dd>{frete ? formatarPreco(frete.valor) : '—'}</dd>
            </div>
            <div className={styles.total}>
              <dt>Total</dt>
              <dd>{formatarPreco(subtotal + (frete?.valor ?? 0))}</dd>
            </div>
          </dl>

          <button type="submit" className="botao" disabled={!frete}>
            Continuar para pagamento
          </button>
          {!frete && <p className={styles.motivo}>O botão libera quando o CEP estiver completo.</p>}
        </form>
      )}
    </dialog>
  )
}
