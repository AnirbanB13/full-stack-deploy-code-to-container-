import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/api/message")
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch((error) => console.error("Error fetching data:", error));
        // Handle the fetched data
  }, []);

  return (
    <>
      <h1> Welcome to ChaiCode Frontend </h1>
      <h2> data { message } </h2>
    </>
  )
}

export default App
