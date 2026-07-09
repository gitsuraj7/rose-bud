import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Check, CreditCard, Truck, ShieldCheck } from 'lucide-react';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review
  
  // Mock form state
  const [shipping, setShipping] = useState({ name: '', address: '', city: '', zip: '' });
  const [payment, setPayment] = useState({ cardName: '', cardNumber: '', exp: '', cvc: '' });

  // Format card number to add spaces (xxxx xxxx xxxx xxxx)
  const handleCardChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
    let formatted = val;
    if (val.length > 0) {
      formatted = val.match(new RegExp('.{1,4}', 'g')).join(' ');
    }
    if (formatted.length <= 19) {
      setPayment({ ...payment, cardNumber: formatted });
    }
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (shipping.name && shipping.address && shipping.city && shipping.zip) setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (payment.cardName && payment.cardNumber.length >= 19 && payment.exp && payment.cvc) setStep(3);
  };

  const handlePlaceOrder = () => {
    // In a real app, hit an API here
    clearCart();
    navigate('/order-success');
  };

  if (cart.length === 0 && step === 1) {
    return (
      <div style={{ padding: '8rem 2rem', textAlign: 'center', minHeight: '60vh' }}>
        <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1rem' }}>Your Cart is Empty</h2>
        <p style={{ opacity: 0.7, marginBottom: '2rem' }}>You need items in your cart to checkout.</p>
        <button onClick={() => navigate('/shop')} className="neu-control" style={{ padding: '1rem 2rem', fontWeight: 600 }}>Return to Shop</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '8rem 2rem 4rem 2rem', display: 'flex', gap: '4rem', flexDirection: 'column' }}>
      
      {/* Header & Stepper */}
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h1 style={{ fontSize: 'var(--text-4xl)', marginBottom: '2rem' }}>Checkout</h1>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', maxWidth: '600px', margin: '0 auto' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: step >= 1 ? 1 : 0.5 }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: step > 1 ? 'var(--color-accent)' : 'var(--color-text)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 700 }}>
              {step > 1 ? <Check size={16} /> : '1'}
            </div>
            <span style={{ fontWeight: 600 }}>Shipping</span>
          </div>
          
          <div style={{ flexGrow: 1, height: '2px', background: step > 1 ? 'var(--color-accent)' : 'var(--color-shadow-dark)' }}></div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: step >= 2 ? 1 : 0.5 }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: step > 2 ? 'var(--color-accent)' : (step === 2 ? 'var(--color-text)' : 'transparent'), border: step < 2 ? '2px solid var(--color-shadow-dark)' : 'none', color: step >= 2 ? 'white' : 'var(--color-text)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 700 }}>
              {step > 2 ? <Check size={16} /> : '2'}
            </div>
            <span style={{ fontWeight: 600 }}>Payment</span>
          </div>

          <div style={{ flexGrow: 1, height: '2px', background: step > 2 ? 'var(--color-accent)' : 'var(--color-shadow-dark)' }}></div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: step === 3 ? 1 : 0.5 }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: step === 3 ? 'var(--color-text)' : 'transparent', border: step < 3 ? '2px solid var(--color-shadow-dark)' : 'none', color: step === 3 ? 'white' : 'var(--color-text)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 700 }}>
              3
            </div>
            <span style={{ fontWeight: 600 }}>Review</span>
          </div>

        </div>
      </div>

      <div style={{ display: 'flex', gap: '4rem', alignItems: 'flex-start' }} className="checkout-layout">
        
        {/* Main Form Area */}
        <div style={{ flexGrow: 1, minWidth: 0 }}>
          <AnimatePresence mode="wait">
            
            {/* STEP 1: SHIPPING */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="neu-control" style={{ padding: '2.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                    <Truck size={24} color="var(--color-accent)" />
                    <h2 style={{ fontSize: 'var(--text-2xl)' }}>Shipping Address</h2>
                  </div>
                  <form onSubmit={handleShippingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Full Name</label>
                      <input required type="text" value={shipping.name} onChange={e => setShipping({...shipping, name: e.target.value})} className="glass-panel" style={{ padding: '1rem', outline: 'none', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', background: 'transparent' }} />
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Street Address</label>
                      <input required type="text" value={shipping.address} onChange={e => setShipping({...shipping, address: e.target.value})} className="glass-panel" style={{ padding: '1rem', outline: 'none', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', background: 'transparent' }} />
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flexGrow: 1 }}>
                        <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>City</label>
                        <input required type="text" value={shipping.city} onChange={e => setShipping({...shipping, city: e.target.value})} className="glass-panel" style={{ padding: '1rem', outline: 'none', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', background: 'transparent' }} />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '120px' }}>
                        <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Zip Code</label>
                        <input required type="text" value={shipping.zip} onChange={e => setShipping({...shipping, zip: e.target.value})} className="glass-panel" style={{ padding: '1rem', outline: 'none', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', background: 'transparent' }} />
                      </div>
                    </div>

                    <button type="submit" className="neu-control" style={{ marginTop: '1rem', padding: '1.25rem', fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-accent)' }}>
                      Continue to Payment
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

            {/* STEP 2: PAYMENT */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="neu-control" style={{ padding: '2.5rem' }}>
                  
                  <div style={{ background: 'rgba(140, 98, 57, 0.1)', border: '1px solid var(--color-accent)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '2rem' }}>
                    <ShieldCheck color="var(--color-accent)" size={24} />
                    <p style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>
                      This is a secure mock payment gateway. Do not enter real credit card information. Any 16-digit number will work.
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                    <CreditCard size={24} color="var(--color-accent)" />
                    <h2 style={{ fontSize: 'var(--text-2xl)' }}>Payment Details</h2>
                  </div>

                  <form onSubmit={handlePaymentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Name on Card</label>
                      <input required type="text" value={payment.cardName} onChange={e => setPayment({...payment, cardName: e.target.value})} className="glass-panel" style={{ padding: '1rem', outline: 'none', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', background: 'transparent' }} />
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Card Number</label>
                      <input required type="text" placeholder="0000 0000 0000 0000" value={payment.cardNumber} onChange={handleCardChange} className="glass-panel" style={{ padding: '1rem', outline: 'none', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', background: 'transparent', fontFamily: 'monospace', fontSize: '1.1rem' }} />
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flexGrow: 1 }}>
                        <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Expiration (MM/YY)</label>
                        <input required type="text" placeholder="12/25" value={payment.exp} onChange={e => setPayment({...payment, exp: e.target.value})} className="glass-panel" style={{ padding: '1rem', outline: 'none', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', background: 'transparent' }} />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '120px' }}>
                        <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>CVC</label>
                        <input required type="text" placeholder="123" value={payment.cvc} onChange={e => setPayment({...payment, cvc: e.target.value})} className="glass-panel" style={{ padding: '1rem', outline: 'none', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-sm)', background: 'transparent' }} />
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      <button type="button" onClick={() => setStep(1)} className="neu-control" style={{ padding: '1.25rem', fontSize: 'var(--text-base)', fontWeight: 600, width: '30%' }}>
                        Back
                      </button>
                      <button type="submit" className="neu-control" style={{ padding: '1.25rem', fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-accent)', flexGrow: 1 }}>
                        Review Order
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {/* STEP 3: REVIEW */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="neu-control" style={{ padding: '2.5rem' }}>
                  
                  <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: '2rem' }}>Review & Confirm</h2>
                  
                  <div style={{ marginBottom: '2rem', padding: '1.5rem', background: 'var(--glass-bg)', borderRadius: 'var(--radius-md)' }}>
                    <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: '0.5rem' }}>Shipping To:</h3>
                    <p style={{ opacity: 0.8 }}>{shipping.name}</p>
                    <p style={{ opacity: 0.8 }}>{shipping.address}</p>
                    <p style={{ opacity: 0.8 }}>{shipping.city}, {shipping.zip}</p>
                  </div>

                  <div style={{ marginBottom: '3rem', padding: '1.5rem', background: 'var(--glass-bg)', borderRadius: 'var(--radius-md)' }}>
                    <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: '0.5rem' }}>Payment Method:</h3>
                    <p style={{ opacity: 0.8 }}>Card ending in {payment.cardNumber.slice(-4)}</p>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button type="button" onClick={() => setStep(2)} className="neu-control" style={{ padding: '1.25rem', fontSize: 'var(--text-base)', fontWeight: 600, width: '30%' }}>
                      Back
                    </button>
                    <button onClick={handlePlaceOrder} className="neu-control" style={{ padding: '1.25rem', fontSize: 'var(--text-lg)', fontWeight: 700, color: 'white', background: 'var(--color-accent)', flexGrow: 1 }}>
                      Place Order — ${(cartTotal + 5).toFixed(2)}
                    </button>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary Sidebar */}
        <div style={{ width: '350px', flexShrink: 0 }} className="order-summary">
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '1.5rem' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ position: 'relative' }}>
                      <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                      <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--color-text)', color: 'white', fontSize: '0.7rem', width: '18px', height: '18px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '50%' }}>{item.quantity}</span>
                    </div>
                    <div>
                      <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, maxWidth: '140px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</p>
                    </div>
                  </div>
                  <span style={{ fontWeight: 500 }}>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem', fontSize: 'var(--text-base)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ opacity: 0.8 }}>Subtotal</span>
                <span style={{ fontWeight: 500 }}>${cartTotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ opacity: 0.8 }}>Shipping</span>
                <span style={{ fontWeight: 500 }}>$5.00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ opacity: 0.8 }}>Taxes</span>
                <span style={{ fontWeight: 500 }}>$0.00</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', fontSize: 'var(--text-xl)', fontWeight: 700 }}>
              <span>Total</span>
              <span>${(cartTotal + 5).toFixed(2)}</span>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .checkout-layout { flex-direction: column-reverse; }
          .order-summary { width: 100% !important; }
        }
      `}</style>
    </div>
  );
}
