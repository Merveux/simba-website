import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CartItem } from '../types';
import { translations } from '../translations';
import type { Language } from '../translations';

interface CheckoutProps {
  language: Language;
  cart: CartItem[];
  cartTotal: number;
  formatCurrency: (amount: number) => string;
  clearCart: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({
  language,
  cart,
  cartTotal,
  formatCurrency,
  clearCart,
}) => {
  const navigate = useNavigate();
  const t = (key: keyof typeof translations.en) => translations[language][key];

  const [step, setStep] = useState<'delivery' | 'payment' | 'momo-pending' | 'success'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'card'>('momo');
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    phone: '',
    momoNumber: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDeliverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePayment = () => {
    if (paymentMethod === 'momo') {
      setStep('momo-pending');
      // Simulate MoMo Push request
      setTimeout(() => {
        setStep('success');
        clearCart();
      }, 3000);
    } else {
      // Simulate Card success
      setStep('success');
      clearCart();
    }
  };

  if (cart.length === 0 && step !== 'success') {
    return (
      <div className="empty-checkout">
        <h2>{t('emptyCart')}</h2>
        <button className="shop-now-btn" onClick={() => navigate('/')}>Go Shopping</button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-form-section">
          {step === 'delivery' && (
            <form onSubmit={handleDeliverySubmit} className="checkout-form">
              <h3>Delivery Details</h3>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="078..."
                />
              </div>
              <div className="form-group">
                <label>Neighborhood (Kigali)</label>
                <select name="address" required value={formData.address} onChange={handleInputChange}>
                  <option value="">Select Neighborhood</option>
                  <option value="Nyarutarama">Nyarutarama</option>
                  <option value="Kimihurura">Kimihurura</option>
                  <option value="Kiyovu">Kiyovu</option>
                  <option value="Remera">Remera</option>
                  <option value="Kicukiro">Kicukiro</option>
                  <option value="Gikondo">Gicukiro</option>
                </select>
              </div>
              <button type="submit" className="checkout-btn">Continue to Payment</button>
            </form>
          )}

          {step === 'payment' && (
            <div className="payment-selection">
              <h3>Select Payment Method</h3>
              <div className="payment-options">
                <div 
                  className={`payment-option ${paymentMethod === 'momo' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('momo')}
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/MTN_Logo.svg" alt="MTN MoMo" className="momo-logo" />
                  <span>MTN MoMo / Airtel Money</span>
                </div>
                <div 
                  className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <span className="card-icon">💳</span>
                  <span>Credit / Debit Card</span>
                </div>
              </div>

              {paymentMethod === 'momo' && (
                <div className="momo-fields animated-fade">
                  <label>MoMo Number</label>
                  <input
                    type="tel"
                    name="momoNumber"
                    required
                    value={formData.momoNumber || formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter MoMo number"
                  />
                  <p className="hint">A push notification will be sent to this number.</p>
                </div>
              )}

              <button className="checkout-btn" onClick={handlePayment}>
                {paymentMethod === 'momo' ? 'Pay with MoMo' : 'Pay with Card'}
              </button>
              <button className="back-btn" onClick={() => setStep('delivery')}>Back</button>
            </div>
          )}

          {step === 'momo-pending' && (
            <div className="momo-pending animated-fade">
              <div className="momo-spinner"></div>
              <h3>Waiting for Confirmation...</h3>
              <p>Please check your phone and enter your MoMo PIN to authorize the payment of <strong>{formatCurrency(cartTotal)}</strong>.</p>
              <div className="momo-phone-mock">
                <div className="mock-screen">
                  <p>Do you want to pay {formatCurrency(cartTotal)} to SIMBA SUPERMARKET?</p>
                  <div className="mock-buttons">
                    <span className="mock-btn">1. Yes</span>
                    <span className="mock-btn">2. No</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="order-success animated-fade">
              <div className="success-icon">✓</div>
              <h2>Order Placed Successfully!</h2>
              <p>Thank you, {formData.fullName}. Your order will be delivered to {formData.address} shortly.</p>
              <p>Order Reference: #SMB-{Math.floor(Math.random() * 1000000)}</p>
              <button className="shop-now-btn" onClick={() => navigate('/')}>Continue Shopping</button>
            </div>
          )}
        </div>

        <div className="checkout-summary-section">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cart.map((item) => (
              <div key={item.id} className="summary-item">
                <span className="item-name">{item.name} x {item.quantity}</span>
                <span className="item-price">{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total to pay</span>
            <span className="total-amount">{formatCurrency(cartTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
