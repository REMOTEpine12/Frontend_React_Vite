import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router'
import * as authService from '../../services/authService'
import type { AuthSession } from '../../services/authService'
import AuthForm from '../../components/AuthForm'

const session: AuthSession = {
    user: {
        idUsuario: '42',
        nombre: 'Ana',
        apellidoPaterno: 'López',
        apellidoMaterno: 'García',
        email: 'ana@example.com',
        rol: 'user',
        estatus: true
    },
    accessToken: 'access-token',
    refreshToken: 'refresh-token'
}

describe('AuthForm', () => {
    beforeEach(() => {
        sessionStorage.clear()
        vi.restoreAllMocks()
    })

    it('sends login credentials and stores the returned session locally', async () => {
        const login = vi.spyOn(authService, 'login').mockResolvedValue(session)
        render(
            <MemoryRouter>
                <AuthForm />
            </MemoryRouter>
        )

        fireEvent.change(screen.getByLabelText(/correo electrónico/i), {
            target: { value: 'ana@example.com' }
        })
        fireEvent.change(screen.getByLabelText(/^contraseña$/i), {
            target: { value: 'ClaveSegura123' }
        })
        fireEvent.submit(screen.getByRole('form', { name: /iniciar sesión/i }))

        await waitFor(() => {
            expect(login).toHaveBeenCalledWith('ana@example.com', 'ClaveSegura123')
            expect(sessionStorage.getItem('authSession')).toBe(JSON.stringify(session))
        })
    })

    it('sends all required registration fields and prevents submission when passwords differ', async () => {
        const register = vi.spyOn(authService, 'register').mockResolvedValue(session)
        render(
            <MemoryRouter>
                <AuthForm />
            </MemoryRouter>
        )
        fireEvent.click(screen.getByRole('tab', { name: /crear cuenta/i }))

        fireEvent.change(screen.getByLabelText(/^nombre$/i), { target: { value: 'Ana' } })
        fireEvent.change(screen.getByLabelText(/apellido paterno/i), { target: { value: 'López' } })
        fireEvent.change(screen.getByLabelText(/apellido materno/i), { target: { value: 'García' } })
        fireEvent.change(screen.getByLabelText(/correo electrónico/i), {
            target: { value: 'ana@example.com' }
        })
        fireEvent.change(screen.getByLabelText(/^contraseña$/i), {
            target: { value: 'ClaveSegura123' }
        })
        fireEvent.change(screen.getByLabelText(/confirmar contraseña/i), {
            target: { value: 'OtraClave123' }
        })
        fireEvent.submit(screen.getByRole('form', { name: /crear cuenta/i }))

        expect(screen.getByRole('status')).toHaveTextContent(/no coinciden/i)
        expect(register).not.toHaveBeenCalled()

        fireEvent.change(screen.getByLabelText(/confirmar contraseña/i), {
            target: { value: 'ClaveSegura123' }
        })
        fireEvent.submit(screen.getByRole('form', { name: /crear cuenta/i }))

        await waitFor(() => {
            expect(register).toHaveBeenCalledWith({
                nombre: 'Ana',
                apellidoPaterno: 'López',
                apellidoMaterno: 'García',
                email: 'ana@example.com',
                password: 'ClaveSegura123'
            })
        })
        expect(sessionStorage.getItem('authSession')).toBe(JSON.stringify(session))
    })
})
