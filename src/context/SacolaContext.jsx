import { createContext, useContext, useMemo, useReducer } from 'react'

const SacolaContext = createContext(null)

// Estado da sacola: { [idDoProduto]: quantidade }
function sacolaReducer(estado, acao) {
  switch (acao.tipo) {
    case 'adicionar':
      return { ...estado, [acao.id]: (estado[acao.id] ?? 0) + 1 }
    case 'remover': {
      const restante = { ...estado }
      delete restante[acao.id]
      return restante
    }
    default:
      throw new Error(`Ação desconhecida: ${acao.tipo}`)
  }
}

export function SacolaProvider({ children, produtos }) {
  const [quantidades, dispatch] = useReducer(sacolaReducer, {})

  const valor = useMemo(() => {
    const itens = produtos
      .filter((p) => quantidades[p.id])
      .map((p) => ({ ...p, quantidade: quantidades[p.id] }))
    return {
      itens,
      totalItens: itens.reduce((soma, i) => soma + i.quantidade, 0),
      subtotal: itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0),
      adicionar: (id) => dispatch({ tipo: 'adicionar', id }),
      remover: (id) => dispatch({ tipo: 'remover', id }),
    }
  }, [quantidades, produtos])

  return <SacolaContext.Provider value={valor}>{children}</SacolaContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSacola() {
  const contexto = useContext(SacolaContext)
  if (!contexto) throw new Error('useSacola precisa estar dentro de <SacolaProvider>')
  return contexto
}
