import React, { useState } from 'react';
import { 
  DocumentTextIcon, 
  ClockIcon, 
  CheckCircleIcon, 
  FaceSmileIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
  DocumentArrowDownIcon,
  XMarkIcon,
  CloudArrowUpIcon,
  ShareIcon,
  DocumentArrowUpIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';
import AgentSignup from '../components/AgentSignup';
import PricingForm from '../components/PricingForm';
import './LandingPage.css';

const LandingPage = ({ onNavigateToForm }) => {
  const [isAgentSignupOpen, setIsAgentSignupOpen] = useState(false);
  const [isPricingFormOpen, setIsPricingFormOpen] = useState(false);
  return (
    <div className="landing-page">
      {/* Header Section */}
      <header className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Turn Paper Insurance Forms into Instant Online PDFs
            </h1>
            <p className="hero-subtitle">
              Stop wasting time retyping client info. Let your clients fill your existing PDF forms online — you instantly get the completed PDF in your inbox.
            </p>
            <div className="hero-actions">
              <button className="cta-button primary" onClick={onNavigateToForm}>
                <DocumentArrowDownIcon className="w-5 h-5" />
                Try Free Demo
              </button>
              <button className="cta-button secondary">
                Learn More
              </button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="demo-preview">
              <div className="form-preview">
                <DocumentTextIcon className="w-12 h-12 text-blue-500" />
                <span>Your PDF Form</span>
              </div>
              <ArrowRightIcon className="w-8 h-8 text-blue-500" />
              <div className="online-form">
                <DocumentArrowUpIcon className="w-12 h-12 text-green-500" />
                <span>Online Form</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Problem Section */}
      <section className="problem-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">The Problem</h2>
            <p className="section-subtitle">Insurance agents are stuck with outdated processes</p>
          </div>
          <div className="problem-grid">
            <div className="problem-card">
              <div className="problem-icon">
                <DocumentTextIcon className="w-12 h-12" />
              </div>
              <h3>Paper Forms</h3>
              <p>Slow, manual, and prone to errors</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">
                <ClockIcon className="w-12 h-12" />
              </div>
              <h3>Time Wasting</h3>
              <p>Hours spent retyping client information</p>
            </div>
            <div className="problem-card">
              <div className="problem-icon">
                <XMarkIcon className="w-12 h-12" />
              </div>
              <h3>Client Frustration</h3>
              <p>Outdated process frustrates your clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="solution-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">The Solution</h2>
            <p className="section-subtitle">Transform your workflow in 3 simple steps</p>
          </div>
          <div className="solution-steps">
            <div className="step">
              <div className="step-icon">
                <CloudArrowUpIcon className="w-8 h-8" />
              </div>
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Upload Your Form</h3>
                <p>Upload your existing PDF form to our platform</p>
              </div>
            </div>
            <div className="step-arrow">
              <ArrowRightIcon className="w-6 h-6" />
            </div>
            <div className="step">
              <div className="step-icon">
                <ShareIcon className="w-8 h-8" />
              </div>
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Share Link</h3>
                <p>Get a shareable link for your clients</p>
              </div>
            </div>
            <div className="step-arrow">
              <ArrowRightIcon className="w-6 h-6" />
            </div>
            <div className="step">
              <div className="step-icon">
                <DocumentArrowDownIcon className="w-8 h-8" />
              </div>
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Get PDF</h3>
                <p>Client fills online, you get completed PDF instantly</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Us</h2>
            <p className="section-subtitle">Transform your insurance business with modern technology</p>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <ClockIcon className="w-12 h-12" />
              </div>
              <h3>Save Hours</h3>
              <p>No more manual data entry. Your clients fill forms directly online, saving you hours of work.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <CheckCircleIcon className="w-12 h-12" />
              </div>
              <h3>No More Retyping</h3>
              <p>Eliminate transcription errors and save time on data entry with our automated system.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <FaceSmileIcon className="w-12 h-12" />
              </div>
              <h3>Happier Clients</h3>
              <p>Modern, user-friendly forms that your clients will love and appreciate.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Simple Pricing</h2>
            <p className="section-subtitle">Start transforming your forms today</p>
          </div>
          <div className="pricing-card">
            <div className="pricing-header">
              <div className="pricing-badge">Early Users</div>
              <div className="price">$20<span>/month</span></div>
              <p className="price-description">Perfect for independent insurance agents</p>
            </div>
            <ul className="pricing-features">
              <li><CheckCircleIcon className="w-5 h-5" /> Unlimited forms</li>
              <li><CheckCircleIcon className="w-5 h-5" /> Unlimited clients</li>
              <li><CheckCircleIcon className="w-5 h-5" /> Instant PDF generation</li>
              <li><CheckCircleIcon className="w-5 h-5" /> Email notifications</li>
              <li><CheckCircleIcon className="w-5 h-5" /> Secure data handling</li>
            </ul>
            <button className="pricing-button" onClick={() => setIsPricingFormOpen(true)}>
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Everything you need to know</p>
          </div>
          <div className="faq-list">
            <div className="faq-item">
              <div className="faq-icon">
                <ShieldCheckIcon className="w-6 h-6" />
              </div>
              <div className="faq-content">
                <h3>Is my data secure?</h3>
                <p>Yes, we use bank-level encryption and never store your client data longer than necessary. All forms are processed securely and deleted after PDF generation.</p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-icon">
                <DocumentTextIcon className="w-6 h-6" />
              </div>
              <div className="faq-content">
                <h3>Will it work with my existing PDF forms?</h3>
                <p>Absolutely! Our system works with any PDF form. Simply upload your existing forms and we'll convert them into fillable online forms.</p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-icon">
                <XMarkIcon className="w-6 h-6" />
              </div>
              <div className="faq-content">
                <h3>Can I cancel anytime?</h3>
                <p>Yes, you can cancel your subscription at any time with no penalties. Your account will remain active until the end of your billing period.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agent Signup Section */}
      <section className="agent-signup-section">
        <div className="container">
          <div className="agent-signup-content">
            <div className="agent-signup-text">
              <h2>Are You an Insurance Agent?</h2>
              <p>Join our early access program and be among the first to transform your client experience.</p>
              <ul className="agent-benefits">
                <li><CheckCircleIcon className="w-5 h-5" /> Early access to the platform</li>
                <li><CheckCircleIcon className="w-5 h-5" /> Special pricing for early adopters</li>
                <li><CheckCircleIcon className="w-5 h-5" /> Priority support during launch</li>
                <li><CheckCircleIcon className="w-5 h-5" /> Direct feedback channel to our team</li>
              </ul>
            </div>
            <div className="agent-signup-actions">
              <button 
                className="agent-signup-button"
                onClick={() => setIsAgentSignupOpen(true)}
              >
                <EnvelopeIcon className="w-5 h-5" />
                Join Early Access
              </button>
              <p className="agent-signup-note">
                Limited spots available for early access
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="footer-cta">
        <div className="container">
          <h2>Ready to Transform Your Insurance Forms?</h2>
          <p>Join hundreds of insurance agents who are already saving time and delighting their clients.</p>
          <button className="cta-button primary large" onClick={onNavigateToForm}>
            <DocumentArrowDownIcon className="w-5 h-5" />
            Try Free Demo
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Insurance Form Solutions. All rights reserved.</p>
        </div>
      </footer>

      {/* Agent Signup Modal */}
      <AgentSignup 
        isOpen={isAgentSignupOpen} 
        onClose={() => setIsAgentSignupOpen(false)} 
      />

      {/* Pricing Form Modal */}
      <PricingForm 
        isOpen={isPricingFormOpen} 
        onClose={() => setIsPricingFormOpen(false)} 
      />
    </div>
  );
};

export default LandingPage;

