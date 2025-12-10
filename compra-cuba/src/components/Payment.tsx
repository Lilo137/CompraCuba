import React, { useState } from 'react';
import '../App.css';

const Payment: React.FC = () => {
  const [paymentMethod, setPaymentMethod] = useState('qr');
  const [showQR, setShowQR] = useState(false);
  const [qrCode, setQrCode] = useState('');
  const [countdown, setCountdown] = useState(600); // 10 minutes in seconds

  const generateQR = () => {
    // In a real app, this would generate an actual QR code
    setQrCode('QR_CODE_DATA');
    setShowQR(true);
    
    // Start countdown timer
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setShowQR(false);
          return 600;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="payment-container">
      <h2>Seleccionar Método de Pago</h2>
      
      <div className="payment-methods">
        <div 
          className={`payment-method ${paymentMethod === 'qr' ? 'selected' : ''}`}
          onClick={() => setPaymentMethod('qr')}
        >
          <h3>Pago por QR</h3>
          <p>Paga con Transfermóvil o Enzona escaneando un código QR</p>
        </div>
        
        <div 
          className={`payment-method ${paymentMethod === 'cash' ? 'selected' : ''}`}
          onClick={() => setPaymentMethod('cash')}
        >
          <h3>Efectivo</h3>
          <p>Paga al recibir el producto</p>
        </div>
        
        <div 
          className={`payment-method ${paymentMethod === 'card' ? 'selected' : ''}`}
          onClick={() => setPaymentMethod('card')}
        >
          <h3>Tarjeta</h3>
          <p>Paga con tarjeta de crédito/débito</p>
        </div>
      </div>
      
      {paymentMethod === 'qr' && (
        <div className="qr-payment-section">
          <button 
            className="generate-qr-btn"
            onClick={generateQR}
            disabled={showQR}
          >
            {showQR ? 'QR Generado' : 'Generar Código QR'}
          </button>
          
          {showQR && (
            <div className="qr-container">
              <div className="qr-code">
                {qrCode ? (
                  <div className="fake-qr">QR_CODE_DISPLAY</div>
                ) : (
                  <div className="loading-qr">Generando código QR...</div>
                )}
              </div>
              <div className="qr-timer">
                Tiempo restante: <span className="timer">{formatTime(countdown)}</span>
                {countdown <= 60 && <span className="warning"> ¡Tiempo agotándose!</span>}
              </div>
              <p className="qr-instructions">
                Escanea este código con la aplicación de Transfermóvil o Enzona para completar tu pago.
                Si no escaneas el código en 10 minutos, la transacción se cancelará automáticamente.
              </p>
            </div>
          )}
        </div>
      )}
      
      <div className="payment-actions">
        <button className="cancel-payment-btn">Cancelar</button>
        <button className="confirm-payment-btn">Confirmar Pago</button>
      </div>
    </div>
  );
};

export default Payment;