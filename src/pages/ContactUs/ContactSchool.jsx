import React, { useEffect, useState } from 'react';
import theme from '../../utils/theme';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { sendSchoolInquiry } from '../../api/contactService';

const ContactSchool = ({ embedded = false, defaultInquiryType = '' }) => {
  const isMobile = useIsMobile();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    childName: '',
    inquiryType: defaultInquiryType || '',
    classApplying: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!defaultInquiryType) return;
    setFormData((prev) => ({ ...prev, inquiryType: defaultInquiryType }));
    setErrors((prev) => (prev?.inquiryType ? { ...prev, inquiryType: '' } : prev));
  }, [defaultInquiryType]);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number (min 10 digits)';
    }

    if (!formData.inquiryType) {
      newErrors.inquiryType = 'Please select an inquiry type';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setStatus({ type: 'error', message: 'Please fix the errors in the form' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await sendSchoolInquiry(formData);
      if (response.status === 200) {
        setStatus({
          type: 'success',
          message: 'Thank you for your interest. We will get back to you with admission details.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          childName: '',
          inquiryType: '',
          classApplying: '',
          message: ''
        });
        setErrors({});

        setTimeout(() => {
          setStatus({ type: '', message: '' });
        }, 5000);
      }
    } catch (error) {
      console.error('Error sending school form:', {
        message: error.message,
        code: error.code,
        status: error.response?.status,
        data: error.response?.data,
        url: error.config?.url,
        timestamp: new Date().toISOString()
      });

      setStatus({
        type: 'error',
        message: "Oops! It's not you, it's us. Please try again in sometime.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: embedded ? 'auto' : '100vh',
      background: embedded
        ? 'transparent'
        : `linear-gradient(135deg, ${theme.colors.dark.primary} 0%, ${theme.colors.dark.secondary} 50%, ${theme.colors.dark.tertiary} 100%)`,
      padding: embedded ? 0 : (isMobile ? '2rem 1rem' : '3rem 1rem'),
      fontFamily: "'Inter', sans-serif"
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{
          textAlign: 'center',
          marginBottom: embedded ? (isMobile ? '1.5rem' : '2rem') : (isMobile ? '2rem' : '3rem')
        }}>
          <div style={{ fontSize: isMobile ? '3rem' : '4rem', marginBottom: '1rem' }}>{theme.services.school.icon}</div>
          <h1 style={{
            fontSize: embedded ? (isMobile ? '1.6rem' : '2.2rem') : (isMobile ? '1.8rem' : '2.5rem'),
            fontWeight: '700',
            background: theme.services.school.gradient,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.5rem',
            padding: isMobile ? '0 0.5rem' : '0'
          }}>Enquire About Admission</h1>
          <p style={{ color: theme.colors.text.secondary, fontSize: isMobile ? '1rem' : '1.1rem', padding: isMobile ? '0 0.5rem' : '0' }}>
            Champaran Heritage School, Laukariya — session 2027–2028
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{
          background: theme.colors.dark.card,
          backdropFilter: 'blur(20px)',
          border: `1px solid ${theme.colors.border.default}`,
          borderRadius: '1.5rem',
          padding: embedded ? (isMobile ? '1.25rem' : '2rem') : (isMobile ? '1.5rem' : '2.5rem'),
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '1rem' : '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', color: theme.colors.text.primary, marginBottom: '0.5rem', fontWeight: '500' }}>
                Parent / Guardian Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  background: theme.colors.dark.secondary,
                  border: `1px solid ${errors.name ? '#ef4444' : theme.colors.border.default}`,
                  borderRadius: '0.75rem',
                  color: theme.colors.text.primary,
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => { e.target.style.borderColor = theme.services.school.primary; }}
                onBlur={(e) => {
                  if (!errors.name) e.target.style.borderColor = theme.colors.border.default;
                }}
              />
              {errors.name && (
                <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                  {errors.name}
                </span>
              )}
            </div>
            <div>
              <label style={{ display: 'block', color: theme.colors.text.primary, marginBottom: '0.5rem', fontWeight: '500' }}>
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  background: theme.colors.dark.secondary,
                  border: `1px solid ${errors.email ? '#ef4444' : theme.colors.border.default}`,
                  borderRadius: '0.75rem',
                  color: theme.colors.text.primary,
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => { e.target.style.borderColor = theme.services.school.primary; }}
                onBlur={(e) => {
                  if (!errors.email) e.target.style.borderColor = theme.colors.border.default;
                }}
              />
              {errors.email && (
                <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                  {errors.email}
                </span>
              )}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '1rem' : '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', color: theme.colors.text.primary, marginBottom: '0.5rem', fontWeight: '500' }}>
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98011 54761"
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  background: theme.colors.dark.secondary,
                  border: `1px solid ${errors.phone ? '#ef4444' : theme.colors.border.default}`,
                  borderRadius: '0.75rem',
                  color: theme.colors.text.primary,
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => { e.target.style.borderColor = theme.services.school.primary; }}
                onBlur={(e) => {
                  if (!errors.phone) e.target.style.borderColor = theme.colors.border.default;
                }}
              />
              {errors.phone && (
                <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                  {errors.phone}
                </span>
              )}
            </div>
            <div>
              <label style={{ display: 'block', color: theme.colors.text.primary, marginBottom: '0.5rem', fontWeight: '500' }}>
                Child's Name
              </label>
              <input
                type="text"
                name="childName"
                value={formData.childName}
                onChange={handleChange}
                placeholder="Optional"
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  background: theme.colors.dark.secondary,
                  border: `1px solid ${theme.colors.border.default}`,
                  borderRadius: '0.75rem',
                  color: theme.colors.text.primary,
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => { e.target.style.borderColor = theme.services.school.primary; }}
                onBlur={(e) => { e.target.style.borderColor = theme.colors.border.default; }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '1rem' : '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', color: theme.colors.text.primary, marginBottom: '0.5rem', fontWeight: '500' }}>
                Inquiry Type *
              </label>
              <select
                name="inquiryType"
                value={formData.inquiryType}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  background: theme.colors.dark.secondary,
                  border: `1px solid ${errors.inquiryType ? '#ef4444' : theme.colors.border.default}`,
                  borderRadius: '0.75rem',
                  color: theme.colors.text.primary,
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => { e.target.style.borderColor = theme.services.school.primary; }}
                onBlur={(e) => {
                  if (!errors.inquiryType) e.target.style.borderColor = theme.colors.border.default;
                }}
              >
                <option value="">Select Type</option>
                <option value="admission">Admission Enquiry</option>
                <option value="visit">Campus Visit</option>
                <option value="general">General Inquiry</option>
              </select>
              {errors.inquiryType && (
                <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                  {errors.inquiryType}
                </span>
              )}
            </div>
            <div>
              <label style={{ display: 'block', color: theme.colors.text.primary, marginBottom: '0.5rem', fontWeight: '500' }}>
                Class Applying For
              </label>
              <select
                name="classApplying"
                value={formData.classApplying}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  background: theme.colors.dark.secondary,
                  border: `1px solid ${theme.colors.border.default}`,
                  borderRadius: '0.75rem',
                  color: theme.colors.text.primary,
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => { e.target.style.borderColor = theme.services.school.primary; }}
                onBlur={(e) => { e.target.style.borderColor = theme.colors.border.default; }}
              >
                <option value="">Select class (optional)</option>
                <option value="Nursery">Nursery</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
                <option value="1">Class 1</option>
                <option value="2">Class 2</option>
                <option value="3">Class 3</option>
                <option value="4">Class 4</option>
                <option value="5">Class 5</option>
                <option value="6">Class 6</option>
                <option value="7">Class 7</option>
                <option value="8">Class 8</option>
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', color: theme.colors.text.primary, marginBottom: '0.5rem', fontWeight: '500' }}>
              Message *
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              placeholder="Share the class you are considering and any questions about admission..."
              style={{
                width: '100%',
                padding: '0.875rem 1rem',
                background: theme.colors.dark.secondary,
                border: `1px solid ${errors.message ? '#ef4444' : theme.colors.border.default}`,
                borderRadius: '0.75rem',
                color: theme.colors.text.primary,
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                resize: 'vertical',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
                minHeight: '120px'
              }}
              onFocus={(e) => { e.target.style.borderColor = theme.services.school.primary; }}
              onBlur={(e) => {
                if (!errors.message) e.target.style.borderColor = theme.colors.border.default;
              }}
            />
            {errors.message && (
              <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                {errors.message}
              </span>
            )}
          </div>

          {status.message && (
            <div style={{
              padding: '1rem',
              borderRadius: '0.75rem',
              marginBottom: '1.5rem',
              background: status.type === 'success' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              border: `1px solid ${status.type === 'success' ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
              color: status.type === 'success' ? '#4ade80' : '#f87171'
            }}>
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: 'clamp(0.875rem, 2vw, 1rem)',
              background: loading
                ? theme.colors.dark.secondary
                : theme.services.school.gradient,
              border: 'none',
              borderRadius: '0.75rem',
              color: theme.colors.dark.primary,
              fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              opacity: loading ? 0.7 : 1,
              boxSizing: 'border-box'
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 10px 25px rgba(255, 136, 0, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            {loading ? 'Sending...' : '🎓 Submit Enquiry'}
          </button>

          <p style={{
            marginTop: '1rem',
            textAlign: 'center',
            color: theme.colors.text.secondary,
            fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
            lineHeight: '1.5'
          }}>
            Admission starts January 2027 · Nursery to 10th · Hospital Road, Laukariya
          </p>
        </form>
      </div>
    </div>
  );
};

export default ContactSchool;
