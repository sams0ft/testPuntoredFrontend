// src/components/Login.tsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
const PUNTORED_PINK = '#E6007E';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    commerce: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const commerceNumber = Number(formData.commerce);
      if (isNaN(commerceNumber) || commerceNumber <= 0) {
        setError('El código de comercio debe ser un número válido');
        setLoading(false);
        return;
      }
      await login(formData.username, formData.password, commerceNumber);
      navigate('/recargas');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-2" style={{ color: PUNTORED_PINK }}>
            puntored
          </h1>
          <div className="w-12 h-1 mx-auto mb-4" style={{ backgroundColor: PUNTORED_PINK }}></div>
          <p className="text-gray-600 text-sm">Portal de Recargas Móviles</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label 
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Usuario
            </label>
            <input
              id="username"
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full text-lg px-5 py-4 border border-gray-300 rounded-xl placeholder-gray-400 focus:outline-none focus:border-[#E6007E] transition-colors"
              placeholder="Ingresa tu usuario"
              required
            />
          </div>

          <div>
            <label 
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#E6007E] transition-colors"
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>

          <div>
            <label 
              htmlFor="commerce"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Código de comercio
            </label>
            <input
              id="commerce"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={formData.commerce}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                setFormData({ ...formData, commerce: value });
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#E6007E] transition-colors"
              placeholder="Código de comercio"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 text-white font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
            style={{ backgroundColor: PUNTORED_PINK }}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg 
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24"
                >
                  <circle 
                    className="opacity-25" 
                    cx="12" 
                    cy="12" 
                    r="10" 
                    stroke="currentColor" 
                    strokeWidth="4"
                  ></circle>
                  <path 
                    className="opacity-75" 
                    fill="currentColor" 
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Iniciando sesión...
              </span>
            ) : (
              'Iniciar Sesión'
            )}
          </button>
        </form>
        <p className="text-center text-xs text-gray-500 mt-4">
          Plataforma de medios de pago
        </p>
      </div>
    </div>
  );
}
