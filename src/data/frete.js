// Regras do frete separadas da tela, para poder testar sem React.
export const limparCep = (texto) => texto.replace(/\D/g, '').slice(0, 8)

export const formatarCep = (texto) => {
  const digitos = limparCep(texto)
  return digitos.length > 5 ? `${digitos.slice(0, 5)}-${digitos.slice(5)}` : digitos
}

export const cepValido = (texto) => limparCep(texto).length === 8

// Simulação: frete fixo, mais barato para o Paraná (CEP começando com 8).
export const calcularFrete = (texto) => {
  if (!cepValido(texto)) return null
  return limparCep(texto).startsWith('8') ? { valor: 19, prazo: 7 } : { valor: 29, prazo: 10 }
}
