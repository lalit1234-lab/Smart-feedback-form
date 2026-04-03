import { useActionState as useActions, useEffect, useState } from 'react';
import { submitFeedback } from '../actions/feedback';

export default function FeedbackForm({ onSuccess }) {
  // useActions is React 19's specialized hook for form actions (server actions pattern)
  const [state, formAction, isPending] = useActions(submitFeedback, {
    success: false,
    message: '',
    error: '',
    data: []
  });

  // Controlled inputs
  const [name, setName] = useState('');
  const [rating, setRating] = useState('5');
  const [message, setMessage] = useState('');

  // Handle successful submission side-effects
  useEffect(() => {
    if (state?.success) {
      // Clear form
      setName('');
      setRating('5');
      setMessage('');
      
      // Notify parent to update the list
      if (onSuccess && state.data) {
        onSuccess(state.data);
      }
    }
  }, [state?.success, state?.data, onSuccess]);

  return (
    <div className="glass-panel" style={{ marginBottom: '2rem' }}>
      <h3>Share Your Thoughts</h3>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        We value your feedback. Let us know how we can improve.
      </p>

      {/* action prop integrates with useActions */}
      <form action={formAction}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            className="form-control" 
            placeholder="John Doe"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating</label>
          <select 
            id="rating" 
            name="rating" 
            className="form-control"
            required
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="5">⭐⭐⭐⭐⭐ (5) Excellent</option>
            <option value="4">⭐⭐⭐⭐ (4) Very Good</option>
            <option value="3">⭐⭐⭐ (3) Good</option>
            <option value="2">⭐⭐ (2) Fair</option>
            <option value="1">⭐ (1) Poor</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="message">Your Feedback</label>
          <textarea 
            id="message" 
            name="message" 
            className="form-control"
            placeholder="What did you like or dislike?..."
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="btn" 
          disabled={isPending}
        >
          {isPending ? (
            <>
              <svg className="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeDasharray="32" strokeLinecap="round" opacity="0.3"></circle>
                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round"></path>
              </svg>
              Submitting...
            </>
          ) : (
            'Submit Feedback'
          )}
        </button>
      </form>

      {/* Status Messages */}
      {state?.error && (
        <div className="message-box message-error">
          <svg style={{marginRight: '8px', minWidth: '20px'}} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {state.error}
        </div>
      )}
      
      {state?.success && (
        <div className="message-box message-success">
          <svg style={{marginRight: '8px', minWidth: '20px'}} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          {state.message}
        </div>
      )}
    </div>
  );
}
