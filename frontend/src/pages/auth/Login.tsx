import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../../api/axios';
import { setCredentials } from '../../store/authSlice';
import { useAuth } from '../../context/AuthContext';

interface LoginProps {
  onClose?: () => void
}

function Login({ onClose }: LoginProps) {
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, contrasena });
      const { token, user, rol } = response.data;
      const rolNormalizado = String(rol).toUpperCase();

      dispatch(setCredentials({ token, rol: rolNormalizado, user }));
      login(token, rolNormalizado, user);

      onClose?.();

      if (rolNormalizado === 'SUPERADMIN')      navigate('/superadmin');
      else if (rolNormalizado === 'GERENTE')    navigate('/gerente');
      else if (rolNormalizado === 'MESERO')     navigate('/mesero');
      else if (rolNormalizado === 'REPARTIDOR') navigate('/repartidor');
      else if (rolNormalizado === 'CLIENTE')    navigate('/cliente');
      else navigate('/');

    } catch (err: any) {
      if (err.response?.status === 401)      setError('Credenciales incorrectas');
      else if (err.response?.status === 422) setError('Revisa los datos ingresados');
      else                                   setError('Error al conectar con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 p-2 px-1 min-w-[300px]">
      <div className="mb-2">
        <h2 className="font-syne text-[1.4rem] font-bold text-texto tracking-[-0.4px] mb-1">Bienvenido</h2>
        <p className="text-[0.85rem] text-texto-muted">Ingresa tus credenciales para continuar</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3.5">
          <label className="block text-[0.78rem] font-medium text-texto-muted mb-1">Correo electrónico</label>
          <input
            className="w-full px-3.5 py-2.5 border-[1.5px] border-borde rounded-[10px] text-[0.9rem] bg-[#fdfaf7] text-texto outline-none transition-colors focus:border-rojo focus:shadow-[0_0_0_3px_rgba(216,90,48,0.12)] placeholder:text-[#b0a9a2]"
            type="email"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3.5">
          <label className="block text-[0.78rem] font-medium text-texto-muted mb-1">Contraseña</label>
          <div className="relative">
            <input
              className="w-full pr-[46px] px-3.5 py-2.5 border-[1.5px] border-borde rounded-[10px] text-[0.9rem] bg-[#fdfaf7] text-texto outline-none transition-colors focus:border-rojo focus:shadow-[0_0_0_3px_rgba(216,90,48,0.12)]"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-0 right-3 bottom-0 h-full border-none bg-transparent text-texto-muted cursor-pointer px-2 inline-flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-[20px] block">
                {showPassword ? 'visibility_off' : 'visibility'}
              </span>
            </button>
          </div>
        </div>

        {error && (
          <p className="text-[0.82rem] text-rojo bg-rojo-light border border-rojo-mid rounded-lg px-3 py-2 mb-1">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full justify-center mt-1 px-5 py-2.5 rounded-full font-medium text-sm bg-rojo text-white border-[1.5px] border-rojo transition-all hover:bg-rojo-dark hover:border-rojo-dark hover:-translate-y-px disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
          disabled={loading}
        >
          {loading ? 'Ingresando...' : 'Ingresar'}
        </button>
        <button
          type="button"
          className="bg-none border-none text-rojo text-[0.82rem] cursor-pointer py-1 text-center w-full underline underline-offset-[3px]"
          onClick={() => { onClose?.(); navigate('/forgot-password'); }}
        >
          ¿Olvidaste tu contraseña?
        </button>
      </form>
    </div>
  );
}

export default Login;