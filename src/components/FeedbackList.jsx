export default function FeedbackList({ feedbackList }) {
  if (!feedbackList || feedbackList.length === 0) {
    return (
      <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
        <p style={{ color: 'var(--text-secondary)' }}>No feedback yet. Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="feedback-list">
      {feedbackList.map((feedback) => (
        <div key={feedback.id} className="glass-panel feedback-card">
          <div className="feedback-header">
            <h4 style={{ margin: 0, fontWeight: '600' }}>{feedback.name}</h4>
            <div className="rating-stars" aria-label={`Rating: ${feedback.rating} out of 5`}>
              {'⭐'.repeat(feedback.rating)}
            </div>
          </div>
          <div className="feedback-body">
            <p style={{ margin: 0 }}>{feedback.message}</p>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'right', marginTop: '0.5rem' }}>
            {new Date(feedback.createdAt).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
