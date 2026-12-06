import styles from './Letreiro.module.css'

// Faixa que rola sozinha. A frase aparece uma vez para leitores de tela;
// as cópias que fazem o loop ficam escondidas deles.
export default function Letreiro({ texto, repeticoes = 6 }) {
  const copias = Array.from({ length: repeticoes }, (_, i) => i)

  return (
    <div className={styles.letreiro}>
      <p className="visualmente-oculto">{texto}</p>
      <div className={styles.faixa} aria-hidden="true">
        {[0, 1].map((grupo) => (
          <ul key={grupo} className={styles.grupo}>
            {copias.map((i) => (
              <li key={i}>{texto}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
