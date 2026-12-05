import { isAxiosError } from 'axios'
import CustomAxios from '../utility/customAxios'

export interface AuthUser {
    idUsuario: string
    nombre: string
    apellidoPaterno: string
    apellidoMaterno: string
    email: string
    rol: string
    estatus: boolean
}

export interface AuthSession {
    user: AuthUser
    accessToken: string
    refreshToken: string
}

export interface RegistrationData {
    nombre: string
    apellidoPaterno: string
    apellidoMaterno: string
    email: string
    password: string
}

interface AuthResponse {
    data: AuthSession
}

export async function register(data: RegistrationData): Promise<AuthSession> {
    const response = await CustomAxios.post<AuthResponse>('/auth/register', data)
    return response.data.data
}

export async function login(email: string, password: string): Promise<AuthSession> {
    const response = await CustomAxios.post<AuthResponse>('/auth/login', { email, password })
    return response.data.data
}

export function getAuthErrorMessage(error: unknown): string {
    if (isAxiosError<{ error?: { message?: string } }>(error)) {
        const message = error.response?.data?.error?.message
        if (message) {
            return message
        }

        if (!error.response) {
            return 'No fue posible conectar con la API local. Verifica que el backend esté ejecutándose en el puerto 3000.'
        }
    }

    return 'Ocurrió un error inesperado. Inténtalo nuevamente.'
}
