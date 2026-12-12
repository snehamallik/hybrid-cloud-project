import { useEffect, useState } from "react";

function App() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/status")
      .then((response) => response.json())
      .then((data) => {
        setStatus(data);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }, []);

  return (
    <div>
      <h1>Hybrid Cloud Management System</h1>

      <h2>Cloud Environment</h2>

      {status && (
        <div>
          <p>Private Cloud: {status.private_cloud}</p>
          <p>Public Cloud: {status.public_cloud}</p>
          <p>CI/CD Tool: {status.ci_cd}</p>
          <p>Container Platform: {status.container}</p>
        </div>
      )}
    </div>
  );
}

export default App;