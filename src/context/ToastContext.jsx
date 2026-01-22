import { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  // Bildirim Ekleme Fonksiyonu
  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    // 3 saniye sonra otomatik sil
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  }, []);

  // Bildirim Silme Fonksiyonu
  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      
      {/* Toast UI Katmanı (Ekranın sağ üst köşesi) */}
      <div className="fixed top-20 right-5 z-[9999] flex flex-col gap-3">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`
              flex items-center gap-3 min-w-[300px] p-4 rounded-lg shadow-lg transform transition-all duration-500 animate-slide-in
              ${toast.type === 'success' ? 'bg-white border-l-4 border-green-500 text-gray-800' : 'bg-white border-l-4 border-red-500 text-gray-800'}
            `}
          >
            {/* İkon */}
            {toast.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-500" />
            )}

            {/* Mesaj */}
            <p className="flex-grow text-sm font-medium">{toast.message}</p>

            {/* Kapatma Butonu */}
            <button 
              onClick={() => removeToast(toast.id)} 
              className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};