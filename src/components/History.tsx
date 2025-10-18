import { useAuth } from "../context/AuthContext";

const PUNTORED_PINK = '#E6007E';

export default function History() {
  const { transactions } = useAuth();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const formatPhoneNumber = (phone: string) => {
    if (phone.length === 10) {
      return `${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6)}`;
    }
    return phone;
  };

  return (
    <div className="min-h-screen bg-white p-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Histórico de Transacciones
          </h1>
          <p className="text-gray-600">
            {transactions.length === 0 
              ? 'No tienes transacciones aún'
              : `${transactions.length} transacción${transactions.length !== 1 ? 'es' : ''} realizada${transactions.length !== 1 ? 's' : ''}`
            }
          </p>
        </div>

        {transactions.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📱</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">
              No hay transacciones
            </h2>
            <p className="text-gray-600 mb-6">
              Las recargas que realices aparecerán aquí
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div 
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          transaction.status === 'success' 
                            ? 'bg-green-50' 
                            : 'bg-red-50'
                        }`}
                      >
                        {transaction.status === 'success' ? (
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        )}
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                          {transaction.supplier}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {formatDate(transaction.date)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-gray-500 uppercase mb-1">
                          Teléfono
                        </p>
                        <p className="text-sm font-medium text-gray-800">
                          {formatPhoneNumber(transaction.phoneNumber)}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-xs text-gray-500 uppercase mb-1">
                          Valor
                        </p>
                        <p className="text-sm font-medium text-gray-800">
                          {formatCurrency(transaction.amount)}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-xs text-gray-500 uppercase mb-1">
                          Autorización
                        </p>
                        <p className="text-sm font-medium" style={{ color: PUNTORED_PINK }}>
                          {transaction.authorizationCode}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-xs text-gray-500 uppercase mb-1">
                          Estado
                        </p>
                        <span
                          className={`inline-block px-2 py-1 text-xs font-semibold rounded ${
                            transaction.status === 'success'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {transaction.status === 'success' ? 'Exitosa' : 'Fallida'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-xs text-gray-500">
                        ID: <span className="font-mono text-gray-700">{transaction.trace}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
