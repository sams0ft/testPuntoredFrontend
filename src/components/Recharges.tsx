import { useState, useEffect } from "react";
import { apiService } from "../services/api.service";
import { useAuth } from '../context/AuthContext';
import type { Supplier, Transaction } from "../types";
import toast from "react-hot-toast";

const PUNTORED_PINK = "#E6007E";

export default function Recargas() {
  const { addTransaction } = useAuth();

  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loadingSuppliers, setLoadingSuppliers] = useState(true);

  const [formData, setFormData] = useState({
    supplier: "",
    phoneNumber: "",
    amount: "",
  });

  const [errors, setErrors] = useState({
    phoneNumber: "",
    amount: "",
  });

  const [processing, setProcessing] = useState(false);
  const [showTicket, setShowTicket] = useState(false);
  const [ticketData, setTicketData] = useState<any>(null);

  useEffect(() => {
    loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        apiService.setToken(token);
      }

      const response = await apiService.getSuppliers("271826");
      if (response.state && response.data.suppliers) {
        setSuppliers(response.data.suppliers);
      }
    } catch {
    } finally {
      setLoadingSuppliers(false);
    }
  };

  const validatePhoneNumber = (phone: string): string => {
    if (!phone) return "El número de teléfono es requerido";
    if (!/^\d+$/.test(phone)) return "Solo se permiten números";
    if (phone.length !== 10) return "Debe tener exactamente 10 dígitos";
    if (!phone.startsWith("3")) return "El número debe iniciar con 3";
    return "";
  };

  const validateAmount = (amount: string): string => {
    const numAmount = Number(amount);
    if (!amount) return "El valor es requerido";
    if (isNaN(numAmount)) return "Debe ser un número válido";
    if (numAmount < 1000) return "El valor mínimo es $1,000";
    if (numAmount > 100000) return "El valor máximo es $100,000";
    return "";
  };

  const handlePhoneChange = (value: string) => {
    setFormData({ ...formData, phoneNumber: value });
    const error = validatePhoneNumber(value);
    setErrors({ ...errors, phoneNumber: error });
  };

  const handleAmountChange = (value: string) => {
    setFormData({ ...formData, amount: value });
    const error = validateAmount(value);
    setErrors({ ...errors, amount: error });
  };

  const generateTrace = (): string => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${timestamp}${random}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const phoneError = validatePhoneNumber(formData.phoneNumber);
    const amountError = validateAmount(formData.amount);

    if (phoneError || amountError) {
      setErrors({ phoneNumber: phoneError, amount: amountError });
      return;
    }

    setProcessing(true);

    try {
      const trace = generateTrace();

      const payload = {
        pointOfSale: 271826,
        terminal: "383149",
        transactionalPassword: "123456",
        number: formData.phoneNumber,
        amount: Number(formData.amount),
        trace,
        productCode: formData.supplier,
        Ciudad: "110001",
        Latitud: "225;36,34.96",
        Longitud: "225;36,34.96",
      };

      const response = await toast.promise(
        apiService.buyRecharge(payload),
        {
          loading: "Saving...",
          success: <b>Recarga realizada!</b>,
          error: <b>Algo salio mal.</b>,
        }
      );

      if (response.state && response.data) {
        const selectedSupplier = suppliers.find(
          (s) => s.supplierCode === formData.supplier
        );

        const transaction: Transaction = {
          id: response.data.transactionId?.toString(),
          date: new Date().toISOString(),
          phoneNumber: formData.phoneNumber,
          supplier: selectedSupplier?.supplierDescription || "Desconocido",
          supplierCode: formData.supplier,
          amount: Number(formData.amount),
          authorizationCode: response.data.authorizationCode,
          status: "success",
          trace: trace,
        };

        addTransaction(transaction);
        setTicketData(response.data);
        setShowTicket(true);
        setFormData({ supplier: "", phoneNumber: "", amount: "" });
        setErrors({ phoneNumber: "", amount: "" });
      }
    } catch {
    } finally {
      setProcessing(false);
    }
  };

  if (loadingSuppliers) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gray-200 border-t-[#E6007E] rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando operadores...</p>
        </div>
      </div>
    );
  }

  if (showTicket && ticketData) {
    return (
      <div className="min-h-screen bg-white p-4 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2" style={{ color: PUNTORED_PINK }}>puntored</h1>
            <div className="w-12 h-1 mx-auto" style={{ backgroundColor: PUNTORED_PINK }}></div>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 mb-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: PUNTORED_PINK }}>
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-1">{ticketData.ticket.title}</h2>
              <p className="text-sm text-gray-600">{ticketData.message}</p>
            </div>

            <div className="border-t border-b border-gray-200 py-4 my-4 space-y-3">
              {Object.entries(ticketData.ticket.body).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-sm text-gray-600">{key}:</span>
                  <span className="text-sm font-medium text-gray-800">{value as string}</span>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Código de autorización</p>
              <p className="text-lg font-bold" style={{ color: PUNTORED_PINK }}>{ticketData.authorizationCode}</p>
            </div>
          </div>

          <button
            onClick={() => setShowTicket(false)}
            className="w-full py-3 px-6 text-white font-medium rounded-lg transition-all"
            style={{ backgroundColor: PUNTORED_PINK }}
          >
            Nueva Recarga
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-2xl mx-auto py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: PUNTORED_PINK }}>puntored</h1>
          <div className="w-12 h-1 mx-auto mb-4" style={{ backgroundColor: PUNTORED_PINK }}></div>
          <h2 className="text-xl font-bold text-gray-800">Nueva Recarga</h2>
          <p className="text-sm text-gray-600 mt-2">Selecciona el operador e ingresa los datos de la recarga</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Operador Móvil</label>
            <select
              value={formData.supplier}
              onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:border-[#E6007E] transition-colors"
              required
            >
              <option value="">Selecciona un operador</option>
              {suppliers.map((supplier) => (
                <option key={supplier.supplierCode} value={supplier.supplierCode}>
                  {supplier.supplierDescription}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Número de Teléfono</label>
            <input
              type="text"
              value={formData.phoneNumber}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder="3001234567"
              maxLength={10}
              className={`w-full px-4 py-3 border rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none transition-colors ${
                errors.phoneNumber ? "border-red-500" : "border-gray-300 focus:border-[#E6007E]"
              }`}
              required
            />
            {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
            <p className="text-xs text-gray-500 mt-1">Debe iniciar con 3 y tener 10 dígitos</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Valor de la Recarga</label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              placeholder="10000"
              className={`w-full px-4 py-3 border rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none transition-colors ${
                errors.amount ? "border-red-500" : "border-gray-300 focus:border-[#E6007E]"
              }`}
              required
            />
            {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount}</p>}
            <p className="text-xs text-gray-500 mt-1">Mínimo: $1,000 - Máximo: $100,000</p>
          </div>

          <button
            type="submit"
            disabled={processing || !!errors.phoneNumber || !!errors.amount}
            className="w-full py-3 px-6 text-white font-medium rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: PUNTORED_PINK }}
          >
            {processing ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Procesando recarga...
              </span>
            ) : (
              "Realizar Recarga"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
