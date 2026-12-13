import { useForm } from 'react-hook-form';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRightToBracket } from '@fortawesome/free-solid-svg-icons';
import './Login.css';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  async function onSubmit(data) {
    try {
      const response = await api.post('/users/login', data);
      const token = response.data.token;
      const user = response.data.user ?? response.data.usuario;
      if (!token || !user) throw new Error('La respuesta del servidor no incluye el usuario y el token.');
      login(token, user);
      navigate('/');
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'No se pudo iniciar sesión', text: error.response?.data?.message || error.message || 'Verificá tus credenciales.' });
    }
  }

  return (
    <section className="login">
      <h1><FontAwesomeIcon icon={faRightToBracket} /> Iniciar sesión</h1>
      <p>Ingresá con tu email y contraseña.</p>

      <div className="login-form">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <label htmlFor="email">Correo electrónico:</label>
          <input
            type="email"
            id="email"
            placeholder="ejemplo@mail.com"
            {...register('email', {
              required: 'El email es obligatorio',
              pattern: { value: EMAIL_REGEX, message: 'Ingresá un email válido' },
            })}
          />
          {errors.email && <span className="error">{errors.email.message}</span>}

          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            placeholder="Tu contraseña"
            {...register('password', {
              required: 'La contraseña es obligatoria',
              minLength: { value: 4, message: 'Mínimo 4 caracteres' },
            })}
          />
          {errors.password && <span className="error">{errors.password.message}</span>}

          <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Ingresando…' : 'Ingresar'}</button>
        </form>
      </div>
    </section>
  );
}

export default Login;
