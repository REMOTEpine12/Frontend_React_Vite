import { AxiosHeaders, type AxiosAdapter } from 'axios'
import { afterEach, describe, expect, it } from 'vitest'
import CustomAxios from '../../utility/customAxios'
import { login, register } from '../../services/authService'

describe('authService', () => {
    const originalAdapter = CustomAxios.defaults.adapter

    afterEach(() => {
        CustomAxios.defaults.adapter = originalAdapter
    })

    it('posts login credentials to the local auth endpoint and maps the session response', async () => {
        let requestedUrl = ''
        let requestedBody: unknown
        CustomAxios.defaults.adapter = (async (config) => {
            requestedUrl = `${config.baseURL}${config.url}`
            requestedBody = JSON.parse(String(config.data))
            return {
                data: {
                    data: {
                        user: {
                            id_usuario: '42',
                            nombre: 'Ana',
                            apellido_paterno: 'López',
                            apellido_materno: 'García',
                            email: 'ana@example.com',
                            rol: 'user',
                            estatus: true
                        },
                        access_token: 'access-token',
                        refresh_token: 'refresh-token'
                    }
                },
                status: 200,
                statusText: 'OK',
                headers: new AxiosHeaders(),
                config
            }
        }) satisfies AxiosAdapter

        const session = await login('ana@example.com', 'ClaveSegura123')

        expect(requestedUrl).toBe('/api/auth/login')
        expect(requestedBody).toEqual({ email: 'ana@example.com', password: 'ClaveSegura123' })
        expect(session.accessToken).toBe('access-token')
        expect(session.user.idUsuario).toBe('42')
    })

    it('converts registration fields to the backend snake_case contract', async () => {
        let requestedUrl = ''
        let requestedBody: unknown
        CustomAxios.defaults.adapter = (async (config) => {
            requestedUrl = `${config.baseURL}${config.url}`
            requestedBody = JSON.parse(String(config.data))
            return {
                data: { data: {} },
                status: 201,
                statusText: 'Created',
                headers: new AxiosHeaders(),
                config
            }
        }) satisfies AxiosAdapter

        await register({
            nombre: 'Ana',
            apellidoPaterno: 'López',
            apellidoMaterno: 'García',
            email: 'ana@example.com',
            password: 'ClaveSegura123'
        })

        expect(requestedUrl).toBe('/api/auth/register')
        expect(requestedBody).toEqual({
            nombre: 'Ana',
            apellido_paterno: 'López',
            apellido_materno: 'García',
            email: 'ana@example.com',
            password: 'ClaveSegura123'
        })
    })
})
