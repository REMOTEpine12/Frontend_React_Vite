import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import * as authService from '../../services/authService'
import type { AuthSession } from '../../services/authService'
import RootComponent from '../../RootComponent'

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

describe('authentication navigation', () => {
    beforeEach(() => {
        window.history.replaceState({}, '', '/')
        sessionStorage.clear()
        vi.restoreAllMocks()
    })

    it('opens the searchable catalog after a successful login', async () => {
        const login = vi.spyOn(authService, 'login').mockResolvedValue(session)
        render(<RootComponent />)

        fireEvent.change(screen.getByLabelText(/correo electrónico/i), {
            target: { value: 'ana@example.com' }
        })
        fireEvent.change(screen.getByLabelText(/^contraseña$/i), {
            target: { value: 'ClaveSegura123' }
        })
        fireEvent.submit(screen.getByRole('form', { name: /iniciar sesión/i }))

        expect(await screen.findByRole('heading', { name: /encuentra tu próxima lectura/i })).toBeInTheDocument()
        expect(screen.getByRole('searchbox', { name: /buscar libros/i })).toBeInTheDocument()
        expect(window.location.pathname).toBe('/catalog')
        expect(login).toHaveBeenCalledWith('ana@example.com', 'ClaveSegura123')
    })

    it('opens the searchable catalog after a successful registration', async () => {
        const register = vi.spyOn(authService, 'register').mockResolvedValue(session)
        render(<RootComponent />)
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
            target: { value: 'ClaveSegura123' }
        })
        fireEvent.submit(screen.getByRole('form', { name: /crear cuenta/i }))

        await waitFor(() => {
            expect(register).toHaveBeenCalled()
            expect(window.location.pathname).toBe('/catalog')
        })
        expect(await screen.findByRole('searchbox', { name: /buscar libros/i })).toBeInTheDocument()
    })
})
