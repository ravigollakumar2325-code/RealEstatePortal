import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
 
const Toast = () => {
  const { toasts } = useContext(AppContext);
  return (
    <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 1055 }}>
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast show align-items-center text-white bg-${toast.type} border-0 mb-2 shadow`}>
          <div className="d-flex"><div className="toast-body fw-bold">{toast.message}</div></div>
        </div>
      ))}
    </div>
  );
};
export default Toast;