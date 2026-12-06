import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App.jsx'

// jsdom ainda não implementa <dialog>.showModal
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
})

describe('Seu Capivara', () => {
  it('tem um título principal e a lista de produtos', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/seu capivara/i)
    expect(screen.getAllByRole('article')).toHaveLength(4)
  })

  it('adiciona à sacola e só libera o pagamento com CEP válido', async () => {
    const user = userEvent.setup()
    render(<App />)

    const primeiro = screen.getAllByRole('article')[0]
    await user.click(within(primeiro).getByRole('button', { name: /adicionar à sacola/i }))

    expect(screen.getByRole('button', { name: /^sacola/i })).toHaveTextContent('1')

    const pagar = screen.getByRole('button', { name: /continuar para pagamento/i })
    expect(pagar).toBeDisabled()

    const campo = screen.getByLabelText(/cep para entrega/i)
    await user.type(campo, '8601')
    await user.tab()
    expect(campo).toHaveAttribute('aria-invalid', 'true')

    await user.clear(campo)
    await user.type(campo, '86010000')
    expect(campo).toHaveValue('86010-000')
    expect(pagar).toBeEnabled()
  })
})
