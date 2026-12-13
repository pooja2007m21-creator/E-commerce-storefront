import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ShieldAlert, Lock, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency } from '../utils/formatCurrency'
import { calculateItemSubtotal } from '../utils/cartHelpers'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const INDIAN_PHONE_REGEX = /^(\+91[\s-]?)?[6-9]\d{9}$/
const INDIAN_PIN_REGEX = /^[1-9][0-9]{5}$/

const PAYMENT_METHODS = [
  { id: 'demo-upi', label: 'UPI / QR (GPay / PhonePe Demo)' },
  { id: 'demo-card', label: 'Debit / Credit Card (Demo)' },
  { id: 'cod-demo', label: 'Cash on Delivery (COD Demo)' },
]

/**
 * Academic demonstration checkout page localized for India (INR, 10-digit mobile,
 * 6-digit PIN code, UPI/COD/Card demo options) without collecting real payment secrets.
 */
export default function Checkout() {
  const navigate = useNavigate()
  const { cartItems, subtotal, shipping, grandTotal, clearCart } = useCart()
  const { showToast } = useToast()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    paymentMethod: 'demo-upi',
  })

  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  function validateForm() {
    const nextErrors = {}

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    const normalizedPhone = formData.phone.replace(/[\s()-]/g, '')
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Mobile number is required.'
    } else if (!INDIAN_PHONE_REGEX.test(normalizedPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number (e.g., +91 9876543210).'
    }

    if (!formData.address.trim() || formData.address.trim().length < 5) {
      nextErrors.address = 'Please enter your house/flat no. and street address.'
    }

    if (!formData.city.trim()) {
      nextErrors.city = 'City is required.'
    }

    if (!formData.state.trim()) {
      nextErrors.state = 'State is required.'
    }

    if (!formData.postalCode.trim()) {
      nextErrors.postalCode = 'PIN code is required.'
    } else if (!INDIAN_PIN_REGEX.test(formData.postalCode.trim())) {
      nextErrors.postalCode = 'Enter a valid 6-digit Indian PIN code (e.g., 560038).'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!validateForm()) {
      showToast('Please fix the highlighted fields before continuing.', 'error')
      return
    }

    const orderId = `SS-${Math.floor(100000 + Math.random() * 900000)}`
    const selectedMethod =
      PAYMENT_METHODS.find((m) => m.id === formData.paymentMethod)?.label ||
      'Simulated Demo Method'

    const orderConfirmation = {
      orderId,
      placedAt: new Date().toISOString(),
      customer: {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        postalCode: formData.postalCode.trim(),
      },
      paymentMethod: selectedMethod,
      items: cartItems,
      subtotal,
      shipping,
      grandTotal,
    }

    try {
      window.sessionStorage.setItem(
        'shopsphere_last_order',
        JSON.stringify(orderConfirmation)
      )
    } catch {
      // Ignore sessionStorage errors
    }

    clearCart()
    showToast('Simulated order placed successfully!', 'success')
    navigate('/order-success', { state: { order: orderConfirmation } })
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Simulated Order Flow</span>
            <h1 className="section-title">Checkout</h1>
            <p className="section-subtitle">
              Complete your Indian shipping details below to place a simulated academic demonstration order.
            </p>
          </div>
          <Link to="/cart" className="btn btn-outline btn-sm">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Cart
          </Link>
        </div>

        <div className="demo-notice" style={{ marginBottom: '1.5rem' }}>
          <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <span>
            <strong>Academic Frontend Demonstration:</strong> No real payment is processed, and this form intentionally does not collect credit card numbers, UPI PINs, or sensitive payment credentials.
          </span>
        </div>

        <div className="cart-layout">
          <form className="form-card" onSubmit={handleSubmit} noValidate>
            <h2 style={{ fontSize: '1.25rem' }}>Customer &amp; Delivery Details (India)</h2>

            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="fullName" className="form-label">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className={`form-input ${errors.fullName ? 'input-error' : ''}`}
                  placeholder="Aarav Sharma"
                  value={formData.fullName}
                  onChange={handleChange}
                />
                {errors.fullName && (
                  <span className="field-error" role="alert">
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="email" className="form-label">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  placeholder="aarav.sharma@example.in"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <span className="field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="phone" className="form-label">
                Mobile Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className={`form-input ${errors.phone ? 'input-error' : ''}`}
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && (
                <span className="field-error" role="alert">
                  {errors.phone}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="address" className="form-label">
                Delivery Address *
              </label>
              <input
                id="address"
                name="address"
                type="text"
                className={`form-input ${errors.address ? 'input-error' : ''}`}
                placeholder="42 MG Road, Indiranagar"
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && (
                <span className="field-error" role="alert">
                  {errors.address}
                </span>
              )}
            </div>

            <div className="form-grid-2">
              <div className="form-field">
                <label htmlFor="city" className="form-label">
                  City *
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  className={`form-input ${errors.city ? 'input-error' : ''}`}
                  placeholder="Bengaluru"
                  value={formData.city}
                  onChange={handleChange}
                />
                {errors.city && (
                  <span className="field-error" role="alert">
                    {errors.city}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="state" className="form-label">
                  State *
                </label>
                <input
                  id="state"
                  name="state"
                  type="text"
                  className={`form-input ${errors.state ? 'input-error' : ''}`}
                  placeholder="Karnataka"
                  value={formData.state}
                  onChange={handleChange}
                />
                {errors.state && (
                  <span className="field-error" role="alert">
                    {errors.state}
                  </span>
                )}
              </div>
            </div>

            <div className="form-field" style={{ maxWidth: '240px' }}>
              <label htmlFor="postalCode" className="form-label">
                PIN Code *
              </label>
              <input
                id="postalCode"
                name="postalCode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                className={`form-input ${errors.postalCode ? 'input-error' : ''}`}
                placeholder="560038"
                value={formData.postalCode}
                onChange={handleChange}
              />
              {errors.postalCode && (
                <span className="field-error" role="alert">
                  {errors.postalCode}
                </span>
              )}
            </div>

            <div className="form-field">
              <span className="form-label">Payment Method (Simulated)</span>
              <div className="payment-options">
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.id}
                    className={`payment-option ${
                      formData.paymentMethod === method.id ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={formData.paymentMethod === method.id}
                      onChange={handleChange}
                    />
                    <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                      {method.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-block">
              <Lock size={17} aria-hidden="true" />
              Place Simulated Order ({formatCurrency(grandTotal)})
            </button>
          </form>

          <aside className="summary-card" aria-label="Checkout order summary">
            <h2 style={{ fontSize: '1.25rem' }}>Order Summary</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                    fontSize: '0.9rem',
                  }}
                >
                  <span style={{ color: 'var(--color-text-muted)' }}>
                    {item.title.slice(0, 32)}
                    {item.title.length > 32 ? '...' : ''} × {item.quantity}
                  </span>
                  <strong>
                    {formatCurrency(
                      calculateItemSubtotal(item.price, item.quantity)
                    )}
                  </strong>
                </div>
              ))}
            </div>

            <div
              className="summary-row"
              style={{
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--color-border)',
              }}
            >
              <span>Subtotal</span>
              <strong>{formatCurrency(subtotal)}</strong>
            </div>

            <div className="summary-row">
              <span>Illustrative Shipping</span>
              <strong>
                {shipping === 0 ? 'Free' : formatCurrency(shipping)}
              </strong>
            </div>

            <div className="summary-row summary-total">
              <span>Grand Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
