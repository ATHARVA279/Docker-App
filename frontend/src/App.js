import React, { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api')
      .then((res) => res.json())
      .then((data) => setMessage(data.time))
      .catch((err) => console.error('Error fetching from backend:', err));
  }, []);

  return (
    <div>
      <h1>React + Express + Postgres App</h1>
      <p>{message ? message : 'Loading...'}</p>
    </div>
  );
}

export default App;