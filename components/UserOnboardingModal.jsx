import React, { useState, useEffect } from 'react';

/**
 * UserOnboardingModal
 *
 * Shows on every page load.
 * Saves { name, function, organisation } to localStorage.
 * Calls the optional `onSubmit` prop after saving so the
 * parent page can immediately update its state without a reload.
 */
export default function UserOnboardingModal({ onSubmit }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    function: 'sales',
    organisation: ''
  });

  useEffect(() => {
    // Check if user info already exists to prevent popping up on every refresh
    const stored = localStorage.getItem('n8n_user_info');
    if (!stored) {
      setIsOpen(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Persist to localStorage so module pages can read it
    localStorage.setItem('n8n_user_info', JSON.stringify(formData));
    setIsOpen(false);
    // Let the parent know so it can re-read localStorage immediately
    if (typeof onSubmit === 'function') onSubmit(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          {/* Decorative icon */}
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'linear-gradient(135deg,#ff4d6d,#ea580c)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px', fontSize: '1.8rem',
            boxShadow: '0 8px 24px rgba(255,77,109,0.35)'
          }}>🚀</div>
          <h2>Welcome to N8N Mastery</h2>
          <p>Tell us a bit about yourself so we can personalise your learning journey.</p>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="modal-name">Full Name</label>
            <input
              type="text"
              id="modal-name"
              name="name"
              className="form-control"
              placeholder="Enter your name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="modal-function">Department / Function</label>
            <select
              id="modal-function"
              name="function"
              className="form-control"
              required
              value={formData.function}
              onChange={handleChange}
            >
              <option value="sales">Sales</option>
              <option value="marketing">Marketing</option>
              <option value="operations">Operations</option>
              <option value="hr">HR</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="modal-organisation">Organisation</label>
            <input
              type="text"
              id="modal-organisation"
              name="organisation"
              className="form-control"
              placeholder="Your company name"
              required
              value={formData.organisation}
              onChange={handleChange}
            />
          </div>

          <button
            id="modal-submit-btn"
            type="submit"
            className="btn primary lg-btn modal-submit"
          >
            Let&apos;s Go! <span aria-hidden="true">→</span>
          </button>
        </form>
      </div>
    </div>
  );
}
