import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import api from '../../api/axios'
import { setCredentials } from '../../store/authSlice'
import { useAuth } from '../../context/AuthContext'

const inputClass = "w-full px-3.5 py-2.5 border-[1.5px] border-borde rounded-[10px] text-[0.9rem] bg-[#fdfaf7] text-texto outline-none transition-colors focus:border-rojo focus:shadow-[0_0_0_3px_rgba(216,90,48,0.12)] placeholder:text-[#b0a9a2]"
const labelClass = "block text-[0.78rem] font-medium text-texto-muted mb-1"

function Register({ onClose }) {
  const [form, setForm] = useState({
    identificacion: '',
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    contrasena: '',
    contrasena_confirmation: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [terms, setTerms] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { login } = useAuth()

  function validarFormulario() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/

    if (form.nombre.trim().length < 3) return 'El nombre debe tener mínimo 3 caracteres'
    if (form.apellido.trim().length < 3) return 'El apellido debe tener mínimo 3 caracteres'
    if (!/^\d{6,10}$/.test(form.identificacion)) return 'La identificación debe tener entre 6 y 10 dígitos numéricos'
    if (!emailRegex.test(form.email.trim())) return 'El correo no es válido. Debe incluir @ y un dominio válido'
    if (!/^\d{10}$/.test(form.telefono)) return 'El teléfono debe tener exactamente 10 dígitos numéricos'
    if (form.contrasena.length < 8) return 'La contraseña debe tener mínimo 8 caracteres'
    if (!/[A-Z]/.test(form.contrasena)) return 'La contraseña debe tener al menos una mayúscula'
    if (!/\d/.test(form.contrasena)) return 'La contraseña debe tener al menos un número'
    if (!/[!@#$%^&*(),.?":{}|<>_+\-]/.test(form.contrasena)) return 'La contraseña debe tener al menos un carácter especial'
    if (form.contrasena !== form.contrasena_confirmation) return 'Las contraseñas no coinciden'

    return null
  }

  function handleChange(e) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  async function handleRegister() {
    setError('')

    if (!terms) {
      setError('Debes aceptar la política de tratamiento de datos')
      return
    }

    const errorValidacion = validarFormulario()

    if (errorValidacion) {
      setError(errorValidacion)
      return
    }

    setLoading(true)

    try {
      const response = await api.post('/auth/register', form)
      const { token, user, rol } = response.data
      const rolNormalizado = String(rol).toUpperCase()

      dispatch(setCredentials({ token, rol: rolNormalizado, user }))
      login(token, rolNormalizado, user)

      onClose?.()
      navigate('/cliente')
    } catch (err) {
      const errores = err.response?.data?.errors

      if (
        (err.response?.status === 422 || err.response?.status === 409) &&
        errores
      ) {
        const primerCampo = Object.values(errores)[0]
        const primerError = Array.isArray(primerCampo) ? primerCampo[0] : null
        setError(primerError || 'No fue posible registrar el usuario')
      } else {
        setError('Error al conectar con el servidor')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-2 p-2 px-1 min-w-[300px]">
      <div className="mb-2">
        <h3 className="font-syne text-[1.4rem] font-bold text-texto tracking-[-0.4px] mb-1">Crear cuenta</h3>
        <p className="text-[0.85rem] text-texto-muted">Regístrate como cliente de RemiSoft</p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="mb-3.5">
          <label className={labelClass}>Nombre</label>
          <input
            type="text"
            name="nombre"
            className={inputClass}
            placeholder="Juan"
            value={form.nombre}
            onChange={handleChange}
            minLength={3}
            required
          />
        </div>

        <div className="mb-3.5">
          <label className={labelClass}>Apellido</label>
          <input
            type="text"
            name="apellido"
            className={inputClass}
            placeholder="Pérez"
            value={form.apellido}
            onChange={handleChange}
            minLength={3}
            required
          />
        </div>
      </div>

      <div className="mb-3.5">
        <label className={labelClass}>Identificación</label>
        <input
          type="text"
          name="identificacion"
          className={inputClass}
          placeholder="Número de identificación"
          value={form.identificacion}
          onChange={handleChange}
          inputMode="numeric"
          minLength={6}
          maxLength={10}
          required
        />
      </div>

      <div className="mb-3.5">
        <label className={labelClass}>Correo electrónico</label>
        <input
          type="email"
          name="email"
          className={inputClass}
          placeholder="correo@ejemplo.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3.5">
        <label className={labelClass}>Teléfono</label>
        <input
          type="tel"
          name="telefono"
          className={inputClass}
          placeholder="3000000000"
          value={form.telefono}
          onChange={handleChange}
          inputMode="numeric"
          minLength={10}
          maxLength={10}
          required
        />
      </div>

      <div className="mb-3.5">
        <label className={labelClass}>Contraseña</label>
        <div className="relative">
          <input
            className={`${inputClass} pr-[46px]`}
            type={showPassword ? 'text' : 'password'}
            name="contrasena"
            placeholder="Mín. 8 caracteres, mayúscula, número y símbolo"
            value={form.contrasena}
            onChange={handleChange}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((previous) => !previous)}
            className="absolute top-0 right-3 bottom-0 h-full border-none bg-transparent text-texto-muted cursor-pointer px-2 inline-flex items-center justify-center"
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            <span className="material-symbols-outlined text-[20px] block">
              {showPassword ? 'visibility_off' : 'visibility'}
            </span>
          </button>
        </div>
      </div>

      <div className="mb-3.5">
        <label className={labelClass}>Confirmar contraseña</label>
        <div className="relative">
          <input
            className={`${inputClass} pr-[46px]`}
            type={showConfirm ? 'text' : 'password'}
            name="contrasena_confirmation"
            placeholder="Repite la contraseña"
            value={form.contrasena_confirmation}
            onChange={handleChange}
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirm((previous) => !previous)}
            className="absolute top-0 right-3 bottom-0 h-full border-none bg-transparent text-texto-muted cursor-pointer px-2 inline-flex items-center justify-center"
            aria-label={showConfirm ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            <span className="material-symbols-outlined text-[20px] block">
              {showConfirm ? 'visibility_off' : 'visibility'}
            </span>
          </button>
        </div>
      </div>

      <div className="mb-3.5">
        <label className="flex items-start gap-2 text-[0.75rem] text-texto-muted cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 accent-rojo shrink-0"
            checked={terms}
            onChange={(event) => setTerms(event.target.checked)}
          />
          Acepto la política de tratamiento de datos personales
        </label>
      </div>

      {error && (
        <p className="text-[0.82rem] text-rojo bg-rojo-light border border-rojo-mid rounded-lg px-3 py-2 mb-1">
          {error}
        </p>
      )}

      <button
        type="button"
        className="w-full justify-center mt-1 px-5 py-2.5 rounded-full font-medium text-sm bg-rojo text-white border-[1.5px] border-rojo transition-all hover:bg-rojo-dark hover:border-rojo-dark hover:-translate-y-px disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
        onClick={handleRegister}
        disabled={loading}
      >
        {loading ? 'Registrando...' : 'Crear cuenta'}
      </button>
    </div>
  )
}

export default Register