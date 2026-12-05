/**
 * @jest-environment jsdom
 */
import { fireEvent, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { MemoryRouter } from 'react-router'
import HomePage from '../../pages/HomePage'

test('renders the login and registration interface', () => {
    render(
        <MemoryRouter>
            <HomePage />
        </MemoryRouter>
    )
    expect(screen.getByRole('heading', { name: /qué bueno verte de nuevo/i })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: /iniciar sesión/i })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: /crear cuenta/i })).toBeInTheDocument()
})

test('shows registration fields when creating an account', () => {
    render(
        <MemoryRouter>
            <HomePage />
        </MemoryRouter>
    )
    fireEvent.click(screen.getByRole('tab', { name: /crear cuenta/i }))
    expect(screen.getByRole('heading', { name: /crea tu cuenta/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/^nombre$/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/apellido paterno/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/apellido materno/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/confirmar contraseña/i)).toBeInTheDocument()
})
