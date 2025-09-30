import React, { useState } from 'react';
import { 
  ArrowLeftIcon,
  DocumentArrowDownIcon,
  CloudArrowUpIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
// import jsPDF from 'jspdf';
import './FormPage.css';

const FormPage = ({ onBack }) => {
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    dateOfBirth: '',
    gender: '',
    phoneNumber: '',
    email: '',
    address: '',
    
    // Employment / Status
    employerName: '',
    jobTitle: '',
    employmentStatus: '',
    
    // Insurance Details
    planType: '',
    coverageStartDate: '',
    existingPolicyNumber: '',
    
    // Family / Dependents
    spouseName: '',
    spouseDateOfBirth: '',
    childrenNames: '',
    childrenDatesOfBirth: '',
    
    // Health Questions
    preExistingConditions: '',
    preExistingDetails: '',
    currentMedications: '',
    
    // Consent & Signature
    informationConfirmed: false,
    signature: ''
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [uploadedTemplate, setUploadedTemplate] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTemplateUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setUploadedTemplate(file);
    } else {
      alert('Please upload a PDF file');
    }
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      // Create a printable HTML content
      const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Insurance Enrollment Form</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
            .header { text-align: center; margin-bottom: 30px; }
            .title { color: #1e40af; font-size: 24px; font-weight: bold; margin-bottom: 10px; }
            .section { margin-bottom: 25px; }
            .section-title { color: #1e40af; font-size: 18px; font-weight: bold; margin-bottom: 10px; border-bottom: 2px solid #3b82f6; padding-bottom: 5px; }
            .field { margin-bottom: 8px; }
            .field-label { font-weight: bold; }
            .footer { margin-top: 30px; font-size: 12px; color: #666; text-align: center; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">Insurance Enrollment Form</div>
            <div>Generated on ${new Date().toLocaleDateString()}</div>
          </div>
          
          <div class="section">
            <div class="section-title">Personal Information</div>
            <div class="field"><span class="field-label">Full Name:</span> ${formData.fullName}</div>
            <div class="field"><span class="field-label">Date of Birth:</span> ${formData.dateOfBirth}</div>
            <div class="field"><span class="field-label">Gender:</span> ${formData.gender}</div>
            <div class="field"><span class="field-label">Phone Number:</span> ${formData.phoneNumber}</div>
            <div class="field"><span class="field-label">Email:</span> ${formData.email}</div>
            <div class="field"><span class="field-label">Address:</span> ${formData.address}</div>
          </div>
          
          <div class="section">
            <div class="section-title">Employment / Status</div>
            <div class="field"><span class="field-label">Employer Name:</span> ${formData.employerName}</div>
            <div class="field"><span class="field-label">Job Title:</span> ${formData.jobTitle}</div>
            <div class="field"><span class="field-label">Employment Status:</span> ${formData.employmentStatus}</div>
          </div>
          
          <div class="section">
            <div class="section-title">Insurance Details</div>
            <div class="field"><span class="field-label">Type of Plan:</span> ${formData.planType}</div>
            <div class="field"><span class="field-label">Coverage Start Date:</span> ${formData.coverageStartDate}</div>
            <div class="field"><span class="field-label">Existing Policy Number:</span> ${formData.existingPolicyNumber || 'None'}</div>
          </div>
          
          <div class="section">
            <div class="section-title">Family / Dependents</div>
            <div class="field"><span class="field-label">Spouse's Name:</span> ${formData.spouseName || 'None'}</div>
            <div class="field"><span class="field-label">Spouse's Date of Birth:</span> ${formData.spouseDateOfBirth || 'N/A'}</div>
            <div class="field"><span class="field-label">Children's Names:</span> ${formData.childrenNames || 'None'}</div>
            <div class="field"><span class="field-label">Children's Dates of Birth:</span> ${formData.childrenDatesOfBirth || 'N/A'}</div>
          </div>
          
          <div class="section">
            <div class="section-title">Health Questions</div>
            <div class="field"><span class="field-label">Pre-existing Conditions:</span> ${formData.preExistingConditions}</div>
            ${formData.preExistingDetails ? `<div class="field"><span class="field-label">Details:</span> ${formData.preExistingDetails}</div>` : ''}
            <div class="field"><span class="field-label">Current Medications:</span> ${formData.currentMedications || 'None'}</div>
          </div>
          
          <div class="section">
            <div class="section-title">Consent & Signature</div>
            <div class="field"><span class="field-label">Information Confirmed:</span> ${formData.informationConfirmed ? 'Yes' : 'No'}</div>
            <div class="field"><span class="field-label">Signature:</span> ${formData.signature}</div>
          </div>
          
          <div class="footer">
            <div>Generated by Insurance Form Solutions</div>
            <div>Date: ${new Date().toLocaleDateString()}</div>
          </div>
        </body>
        </html>
      `;
      
      // Create a new window for printing
      const printWindow = window.open('', '_blank');
      printWindow.document.write(printContent);
      printWindow.document.close();
      
      // Wait for content to load, then print
      printWindow.onload = () => {
        printWindow.print();
        printWindow.close();
      };
      
      setIsGenerated(true);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsGenerated(false);
      }, 3000);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    generatePDF();
  };

  return (
    <div className="form-page">
      <div className="form-back-button">
        <button className="back-button" onClick={onBack}>
          <ArrowLeftIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="form-container">
        <div className="form-sidebar">
          <div className="template-section">
            <h3>Upload Your Template</h3>
            <div className="template-upload">
              <CloudArrowUpIcon className="w-8 h-8" />
              <input
                type="file"
                id="template-upload"
                accept=".pdf"
                onChange={handleTemplateUpload}
                style={{ display: 'none' }}
              />
              <label htmlFor="template-upload" className="upload-button">
                Choose PDF Template
              </label>
              {uploadedTemplate && (
                <div className="template-info">
                  <DocumentTextIcon className="w-5 h-5" />
                  <span>{uploadedTemplate.name}</span>
                </div>
              )}
            </div>
          </div>

          <div className="form-preview">
            <h3>Form Preview</h3>
            <div className="preview-stats">
              <div className="stat">
                <span className="stat-label">Fields Completed:</span>
                <span className="stat-value">
                  {Object.values(formData).filter(value => value !== '' && value !== false).length} / {Object.keys(formData).length}
                </span>
              </div>
              <div className="stat">
                <span className="stat-label">Required Fields:</span>
                <span className="stat-value">
                  {Object.entries(formData).filter(([key, value]) => 
                    ['fullName', 'dateOfBirth', 'gender', 'phoneNumber', 'email', 'address', 'employerName', 'jobTitle', 'employmentStatus', 'planType', 'coverageStartDate', 'preExistingConditions'].includes(key) && value !== ''
                  ).length} / 12
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="form-content">
          <form onSubmit={handleSubmit} className="insurance-form">
            <div className="form-section">
              <h2>Personal Information</h2>
              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="dateOfBirth">Date of Birth *</label>
                  <input
                    type="date"
                    id="dateOfBirth"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="gender">Gender *</label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phoneNumber">Phone Number *</label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    required
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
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
                <label htmlFor="address">Address *</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  placeholder="123 Main Street, City, State ZIP"
                />
              </div>
            </div>

            <div className="form-section">
              <h2>Employment / Status</h2>
              <div className="form-group">
                <label htmlFor="employerName">Employer Name *</label>
                <input
                  type="text"
                  id="employerName"
                  name="employerName"
                  value={formData.employerName}
                  onChange={handleInputChange}
                  required
                  placeholder="Company Name"
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="jobTitle">Job Title *</label>
                  <input
                    type="text"
                    id="jobTitle"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleInputChange}
                    required
                    placeholder="Your Job Title"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="employmentStatus">Employment Status *</label>
                  <select
                    id="employmentStatus"
                    name="employmentStatus"
                    value={formData.employmentStatus}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Self-employed">Self-employed</option>
                    <option value="Unemployed">Unemployed</option>
                    <option value="Retired">Retired</option>
                    <option value="Student">Student</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2>Insurance Details</h2>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="planType">Type of Plan *</label>
                  <select
                    id="planType"
                    name="planType"
                    value={formData.planType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Plan Type</option>
                    <option value="Individual">Individual</option>
                    <option value="Family">Family</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="coverageStartDate">Coverage Start Date *</label>
                  <input
                    type="date"
                    id="coverageStartDate"
                    name="coverageStartDate"
                    value={formData.coverageStartDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="existingPolicyNumber">Existing Policy Number (if any)</label>
                <input
                  type="text"
                  id="existingPolicyNumber"
                  name="existingPolicyNumber"
                  value={formData.existingPolicyNumber}
                  onChange={handleInputChange}
                  placeholder="Enter existing policy number if applicable"
                />
              </div>
            </div>

            <div className="form-section">
              <h2>Family / Dependents</h2>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="spouseName">Spouse's Name</label>
                  <input
                    type="text"
                    id="spouseName"
                    name="spouseName"
                    value={formData.spouseName}
                    onChange={handleInputChange}
                    placeholder="Spouse's full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="spouseDateOfBirth">Spouse's Date of Birth</label>
                  <input
                    type="date"
                    id="spouseDateOfBirth"
                    name="spouseDateOfBirth"
                    value={formData.spouseDateOfBirth}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="childrenNames">Children's Names</label>
                <input
                  type="text"
                  id="childrenNames"
                  name="childrenNames"
                  value={formData.childrenNames}
                  onChange={handleInputChange}
                  placeholder="List all children's names (separated by commas)"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="childrenDatesOfBirth">Children's Dates of Birth</label>
                <input
                  type="text"
                  id="childrenDatesOfBirth"
                  name="childrenDatesOfBirth"
                  value={formData.childrenDatesOfBirth}
                  onChange={handleInputChange}
                  placeholder="List all children's birth dates (separated by commas)"
                />
              </div>
            </div>

            <div className="form-section">
              <h2>Health Questions (Basic)</h2>
              <div className="form-group">
                <label htmlFor="preExistingConditions">Any pre-existing conditions? *</label>
                <select
                  id="preExistingConditions"
                  name="preExistingConditions"
                  value={formData.preExistingConditions}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
              
              {formData.preExistingConditions === 'Yes' && (
                <div className="form-group">
                  <label htmlFor="preExistingDetails">Please provide details</label>
                  <textarea
                    id="preExistingDetails"
                    name="preExistingDetails"
                    value={formData.preExistingDetails}
                    onChange={handleInputChange}
                    placeholder="Please describe your pre-existing conditions"
                    rows="3"
                  />
                </div>
              )}
              
              <div className="form-group">
                <label htmlFor="currentMedications">Current medications?</label>
                <textarea
                  id="currentMedications"
                  name="currentMedications"
                  value={formData.currentMedications}
                  onChange={handleInputChange}
                  placeholder="List any current medications (if none, leave blank)"
                  rows="3"
                />
              </div>
            </div>

            <div className="form-section">
              <h2>Consent & Signature</h2>
              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="informationConfirmed"
                    checked={formData.informationConfirmed}
                    onChange={handleInputChange}
                    required
                  />
                  <span className="checkmark"></span>
                  I confirm the information provided is correct. *
                </label>
              </div>
              
              <div className="form-group">
                <label htmlFor="signature">E-signature (Type your full name) *</label>
                <input
                  type="text"
                  id="signature"
                  name="signature"
                  value={formData.signature}
                  onChange={handleInputChange}
                  required
                  placeholder="Type your full name as digital signature"
                />
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="generate-button"
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <div className="spinner"></div>
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <DocumentArrowDownIcon className="w-5 h-5" />
                    Generate PDF
                  </>
                )}
              </button>
              
              {isGenerated && (
                <div className="success-message">
                  <CheckCircleIcon className="w-6 h-6" />
                  PDF generated successfully!
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormPage;
