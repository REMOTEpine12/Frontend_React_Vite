/**
 * @jest-environment jsdom
 */
import { fireEvent, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import HomePage from '../../pages/HomePage'

test('renders the login and registration interface', () => {
    render(<HomePage />)
    expect(screen.getByRole('heading', { name: /qué bueno verte de nuevo/i })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: /iniciar sesión/i })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: /crear cuenta/i })).toBeInTheDocument()
})

test('shows registration fields when creating an account', () => {
    render(<HomePage />)
    fireEvent.click(screen.getByRole('tab', { name: /crear cuenta/i }))
    expect(screen.getByRole('heading', { name: /crea tu cuenta/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/^nombre$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/apellido paterno/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/apellido materno/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/confirmar contraseña/i)).toBeInTheDocument()
})
