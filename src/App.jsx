import { useState, useEffect } from 'react';
import { getFeedback } from './actions/feedback';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import './index.css';

function App() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load initial feedback data simulating a server fetch
  useEffect(() => {
    async function loadData() {
      try {
        const data = await getFeedback();
        setFeedbackList(data);
      } catch (error) {
        console.error("Failed to load feedback", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleFeedbackSuccess = (newData) => {
    // Update the state with the newly returned list from the server action
    setFeedbackList(newData);
  };

  return (
    <div className="app-container">
      <h1>Smart Feedback App</h1>
      
      <main>
        <FeedbackForm onSuccess={handleFeedbackSuccess} />
        
        {loading ? (
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <div className="spinner" style={{ 
              display: 'inline-block', 
              width: '30px', 
              height: '30px', 
              border: '3px solid rgba(255,255,255,0.3)', 
              borderRadius: '50%', 
              borderTopColor: 'var(--primary-color)' 
            }}></div>
            <p style={{ color: 'var(--text-secondary)' }}>Loading feedback...</p>
          </div>
        ) : (
          <FeedbackList feedbackList={feedbackList} />
        )}
      </main>
    </div>
  );
}

export default App;
