import capivaraAndando from '../../assets/capivara.gif'
import styles from './Hero.module.css'

// O cabeçalho entra como children para ficar dentro do "cartão de papel".
export default function Hero({ children }) {
  return (
    <div className={styles.fundo} id="topo">
      <div className={styles.cartao}>
        {children}
        <div className={styles.conteudo}>
          <h1 className={styles.titulo}>
            <span className={styles.seu}>Seu</span> Capivara
          </h1>
          <p className={styles.saudacao}>(Seja bem-vindo!)</p>
          <div className={styles.trilha} aria-hidden="true">
            <img src={capivaraAndando} alt="" className={styles.mascote} width="270" height="90" />
          </div>
          <a className="botao" href="#produtos">
            Ver as capivaras
          </a>
          <p className={styles.letrinhas}>
            Frete para todo o Brasil · troca em 30 dias · parcelamento em até 3x
          </p>
        </div>
      </div>
    </div>
  )
}
