import React, { useState } from 'react';
import { 
  EnvelopeIcon, 
  UserIcon, 
  BuildingOfficeIcon,
  CheckCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import './AgentSignup.css';

const AgentSignup = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('https://formspree.io/f/xeorgzzo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          phone: formData.phone,
          message: formData.message,
          type: 'Agent Signup',
          source: 'Insurance Form Solutions Landing Page'
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          message: ''
        });
        
        // Close modal after 3 seconds
        setTimeout(() => {
          setIsSubmitted(false);
          onClose();
        }, 3000);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (err) {
      setError('Failed to submit. Please try again.');
      console.error('Form submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Join Insurance Agents</h2>
          <p>Get early access and special pricing</p>
          <button className="close-button" onClick={onClose}>
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="modal-body">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="agent-signup-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <div className="input-wrapper">
                  <UserIcon className="input-icon" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Your full name"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <div className="input-wrapper">
                  <EnvelopeIcon className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="company">Company/Agency Name *</label>
                <div className="input-wrapper">
                  <BuildingOfficeIcon className="input-icon" />
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    placeholder="Your insurance agency"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <div className="input-wrapper">
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Tell us about your needs</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="How many forms do you process monthly? What's your biggest challenge with client forms?"
                  rows="4"
                />
              </div>

              {error && (
                <div className="error-message">
                  <XMarkIcon className="w-5 h-5" />
                  {error}
                </div>
              )}

              <div className="form-actions">
                <button 
                  type="submit" 
                  className="submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <EnvelopeIcon className="w-5 h-5" />
                      Join Early Access
                    </>
                  )}
                </button>
              </div>

              <div className="privacy-note">
                <small>
                  We respect your privacy. Your information will only be used to contact you about our service.
                </small>
              </div>
            </form>
          ) : (
            <div className="success-message">
              <div className="success-icon">
                <CheckCircleIcon className="w-16 h-16 text-green-500" />
              </div>
              <h3>Thank You!</h3>
              <p>We've received your information and will contact you soon with early access details.</p>
              <p className="success-details">
                You'll receive an email with:
                <br />• Early access to the platform
                <br />• Special pricing for early adopters
                <br />• Priority support during launch
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentSignup;
