import { useState, type FormEvent } from 'react'
import { ArrowRight, BookOpen, Eye, EyeOff, LibraryBig, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { useNavigate } from 'react-router'
import { ROUTES } from '../resources/routes-constants'
import { getAuthErrorMessage, login, register, type RegistrationData } from '../services/authService'
import './AuthForm.css'

type AuthMode = 'login' | 'register'

const AuthForm = () => {
    const navigate = useNavigate()
    const [mode, setMode] = useState<AuthMode>('login')
    const [showPassword, setShowPassword] = useState(false)
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [nombre, setNombre] = useState('')
    const [apellidoPaterno, setApellidoPaterno] = useState('')
    const [apellidoMaterno, setApellidoMaterno] = useState('')
    const [message, setMessage] = useState('')
    const [messageType, setMessageType] = useState<'error' | 'success'>('error')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const isRegistering = mode === 'register'

    const changeMode = (nextMode: AuthMode) => {
        setMode(nextMode)
        setShowPassword(false)
        setPassword('')
        setConfirmPassword('')
        setNombre('')
        setApellidoPaterno('')
        setApellidoMaterno('')
        setMessage('')
    }

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (isRegistering && password !== confirmPassword) {
            setMessageType('error')
            setMessage('Las contraseñas no coinciden. Verifícalas e inténtalo de nuevo.')
            return
        }

        const formData = new FormData(event.currentTarget)
        const email = String(formData.get('email') ?? '')
        setMessage('')
        setIsSubmitting(true)

        try {
            const session = isRegistering
                ? await register({
                    nombre,
                    apellidoPaterno,
                    apellidoMaterno,
                    email,
                    password
                } satisfies RegistrationData)
                : await login(email, password)

            try {
                sessionStorage.setItem('authSession', JSON.stringify(session))
            } catch {
                setMessageType('error')
                setMessage('La sesión inició, pero el navegador no pudo guardarla. Revisa la configuración de almacenamiento.')
                return
            }

            navigate(ROUTES.CATALOG_ROUTE, { replace: true })
        } catch (error) {
            setMessageType('error')
            setMessage(getAuthErrorMessage(error))
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-shell" aria-label="Acceso a la biblioteca digital">
                <aside className="auth-intro">
                    <a className="auth-brand" href="/" aria-label="Vasconcelos, página de inicio">
                        <LibraryBig aria-hidden="true" size={30} />
                        <span>
                            <strong>VASCONCELOS</strong>
                            <small>Biblioteca digital</small>
                        </span>
                    </a>

                    <div className="auth-intro-content">
                        <span className="auth-eyebrow">TU PRÓXIMA HISTORIA TE ESPERA</span>
                        <div className="auth-book-art" aria-hidden="true">
                            <span className="auth-book auth-book-back" />
                            <span className="auth-book auth-book-front">
                                <BookOpen size={47} strokeWidth={1.2} />
                            </span>
                        </div>
                        <h1>Un lugar para cada historia.</h1>
                        <p>Inicia sesión para volver a tus lecturas favoritas o crea una cuenta para descubrir todo lo que tenemos para ti.</p>
                    </div>

                    <span className="auth-aside-note">Lee. Explora. Encuentra.</span>
                </aside>

                <div className="auth-content">
                    <div className="auth-form-wrap">
                        <span className="auth-eyebrow auth-mobile-eyebrow">BIBLIOTECA DIGITAL</span>
                        <h2>{isRegistering ? 'Crea tu cuenta' : 'Qué bueno verte de nuevo'}</h2>
                        <p className="auth-subtitle">{isRegistering ? 'Regístrate para comenzar tu próxima aventura.' : 'Ingresa tus datos para continuar.'}</p>

                        <div className="auth-tabs" role="tablist" aria-label="Acceso o registro">
                            <button
                                type="button"
                                role="tab"
                                id="login-tab"
                                aria-selected={!isRegistering}
                                aria-controls="auth-form"
                                className={!isRegistering ? 'auth-tab auth-tab-active' : 'auth-tab'}
                                disabled={isSubmitting}
                                onClick={() => changeMode('login')}
                            >
                                Iniciar sesión
                            </button>
                            <button
                                type="button"
                                role="tab"
                                id="register-tab"
                                aria-selected={isRegistering}
                                aria-controls="auth-form"
                                className={isRegistering ? 'auth-tab auth-tab-active' : 'auth-tab'}
                                disabled={isSubmitting}
                                onClick={() => changeMode('register')}
                            >
                                Crear cuenta
                            </button>
                        </div>

                        <form
                            id="auth-form"
                            aria-label={isRegistering ? 'Crear cuenta' : 'Iniciar sesión'}
                            aria-labelledby={isRegistering ? 'register-tab' : 'login-tab'}
                            aria-busy={isSubmitting}
                            onSubmit={handleSubmit}
                        >
                            {isRegistering && (
                                <>
                                    <label className="auth-field">
                                        <span>Nombre</span>
                                        <span className="auth-input-wrap">
                                            <UserRound aria-hidden="true" size={18} />
                                            <input
                                                type="text"
                                                name="nombre"
                                                placeholder="Tu nombre"
                                                autoComplete="given-name"
                                                value={nombre}
                                                onChange={(event) => setNombre(event.target.value)}
                                                required
                                            />
                                        </span>
                                    </label>
                                    <label className="auth-field">
                                        <span>Apellido paterno</span>
                                        <span className="auth-input-wrap">
                                            <UserRound aria-hidden="true" size={18} />
                                            <input
                                                type="text"
                                                name="apellidoPaterno"
                                                placeholder="Tu apellido paterno"
                                                autoComplete="family-name"
                                                value={apellidoPaterno}
                                                onChange={(event) => setApellidoPaterno(event.target.value)}
                                                required
                                            />
                                        </span>
                                    </label>
                                    <label className="auth-field">
                                        <span>Apellido materno</span>
                                        <span className="auth-input-wrap">
                                            <UserRound aria-hidden="true" size={18} />
                                            <input
                                                type="text"
                                                name="apellidoMaterno"
                                                placeholder="Tu apellido materno"
                                                value={apellidoMaterno}
                                                onChange={(event) => setApellidoMaterno(event.target.value)}
                                                required
                                            />
                                        </span>
                                    </label>
                                </>
                            )}

                            <label className="auth-field">
                                <span>Correo electrónico</span>
                                <span className="auth-input-wrap">
                                    <Mail aria-hidden="true" size={18} />
                                    <input type="email" name="email" placeholder="nombre@correo.com" autoComplete="email" required />
                                </span>
                            </label>

                            <label className="auth-field">
                                <span>Contraseña</span>
                                <span className="auth-input-wrap">
                                    <LockKeyhole aria-hidden="true" size={18} />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        placeholder="Mínimo 8 caracteres"
                                        autoComplete={isRegistering ? 'new-password' : 'current-password'}
                                        minLength={8}
                                        maxLength={72}
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        required
                                    />
                                    <button
                                        className="auth-password-toggle"
                                        type="button"
                                        aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                        aria-pressed={showPassword}
                                        onClick={() => setShowPassword((visible) => !visible)}
                                    >
                                        {showPassword ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
                                    </button>
                                </span>
                            </label>

                            {isRegistering && (
                                <label className="auth-field">
                                    <span>Confirmar contraseña</span>
                                    <span className="auth-input-wrap">
                                        <LockKeyhole aria-hidden="true" size={18} />
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            name="confirmPassword"
                                            placeholder="Repite tu contraseña"
                                            autoComplete="new-password"
                                            minLength={8}
                                            maxLength={72}
                                            value={confirmPassword}
                                            onChange={(event) => setConfirmPassword(event.target.value)}
                                            required
                                        />
                                    </span>
                                </label>
                            )}

                            {message && (
                                <p className={`auth-message auth-message-${messageType}`} role="status" aria-live="polite">
                                    {message}
                                </p>
                            )}

                            <button className="auth-submit" type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Conectando...' : isRegistering ? 'Crear mi cuenta' : 'Iniciar sesión'}
                                <ArrowRight aria-hidden="true" size={18} />
                            </button>
                        </form>

                        <p className="auth-switch-prompt">
                            {isRegistering ? '¿Ya tienes una cuenta?' : '¿Eres nuevo por aquí?'}{' '}
                            <button type="button" onClick={() => changeMode(isRegistering ? 'login' : 'register')}>
                                {isRegistering ? 'Inicia sesión' : 'Crea una cuenta'}
                            </button>
                        </p>
                    </div>
                    <footer className="auth-footer">Vasconcelos · Biblioteca digital</footer>
                </div>
            </section>
        </main>
    )
}

export default AuthForm
