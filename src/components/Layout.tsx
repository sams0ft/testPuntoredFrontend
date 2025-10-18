import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
const PUNTORED_PINK = '#E6007E';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { username, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link to="/recargas" className="flex items-center">
                <h1 className="text-2xl font-bold" style={{ color: PUNTORED_PINK }}>
                  puntored
                </h1>
              </Link>

              <div className="hidden md:flex space-x-1">
                <Link
                  to="/recargas"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/recargas')
                      ? 'bg-pink-50 text-[#E6007E]'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Recargas
                </Link>

                <Link
                  to="/historico"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/historico')
                      ? 'bg-pink-50 text-[#E6007E]'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Histórico
                </Link>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700 hidden sm:block">
                {username}
              </span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
