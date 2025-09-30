import React, { useState } from 'react';
import { XMarkIcon, CheckCircleIcon, UserIcon, EnvelopeIcon, BuildingOfficeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import './PricingForm.css';

const PricingForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    setSuccess(false);

    try {
      const response = await fetch('https://formspree.io/f/xeorgzzo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          type: 'Pricing Signup',
          source: 'Insurance Form Solutions Landing Page - Pricing Section',
          plan: 'Early Users - $20/month',
        }),
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', company: '', phone: '', message: '' }); // Clear form
        setTimeout(() => onClose(), 3000); // Close after 3 seconds
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Get Started with Insurance Form Solutions</h2>
          <p>Join our early access program and start transforming your insurance forms today.</p>
          <button className="close-button" onClick={onClose}>
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        <div className="modal-body">
          {success ? (
            <div className="success-message">
              <CheckCircleIcon className="w-12 h-12 text-green-500" />
              <h3>Welcome to Early Access!</h3>
              <p>We've received your signup and will be in touch shortly to get you started.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="pricing-form">
              <div className="form-section">
                <h3>Contact Information</h3>
                <div className="input-wrapper">
                  <UserIcon className="input-icon" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="input-wrapper">
                  <EnvelopeIcon className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Work Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="input-wrapper">
                  <BuildingOfficeIcon className="input-icon" />
                  <input
                    type="text"
                    name="company"
                    placeholder="Company/Agency Name"
                    value={formData.company}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="input-wrapper">
                  <PhoneIcon className="input-icon" />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number (Optional)"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-section">
                <h3>Tell Us About Your Needs</h3>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="How many forms do you typically process per month? What types of insurance do you specialize in? Any specific requirements?"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="pricing-summary">
                <h3>Your Early Access Plan</h3>
                <div className="plan-details">
                  <div className="plan-name">Early Users Plan</div>
                  <div className="plan-price">$20<span>/month</span></div>
                  <ul className="plan-features">
                    <li>Unlimited forms</li>
                    <li>Unlimited clients</li>
                    <li>Instant PDF generation</li>
                    <li>Email notifications</li>
                    <li>Secure data handling</li>
                  </ul>
                </div>
              </div>

              <button type="submit" className="submit-button" disabled={loading}>
                {loading ? 'Submitting...' : 'Start My Free Trial'}
              </button>
              {error && <p className="error-message">Something went wrong. Please try again.</p>}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PricingForm;
