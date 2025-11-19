import { useState, useEffect } from "react";

function App() {
  const [personImage, setPersonImage] = useState(null);
  const [clothImage, setClothImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [connectionMessage, setConnectionMessage] = useState("");

  // 🔥 When app loads → check if backend is connected
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const res = await fetch("http://localhost:5000/ping");
        const data = await res.text();

        if (data === "pong") {
          console.log("Connected to backend!");
          setConnectionMessage("Connected to backend!");
        }
      } catch (err) {
        console.log("Backend not connected", err);
        setConnectionMessage("Backend not connected");
      }
    };

    checkConnection();
  }, []);

  // 🔥 Image upload + processing
  const handleSubmit = async () => {
    if (!personImage || !clothImage) {
      alert("Please upload both images.");
      return;
    }

    const formData = new FormData();
    formData.append("personImage", personImage);
    formData.append("clothImage", clothImage);

    setLoading(true);

    const res = await fetch("http://localhost:5000/tryon", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setLoading(false);

    if (data.image) {
      setResult(`data:image/png;base64,${data.image}`);
    } else {
      console.log(data);
      alert("Something went wrong!");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Virtual Try-On Demo</h2>

      <p style={{ color: "green" }}>{connectionMessage}</p>

      <label>Upload Person Photo:</label><br />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setPersonImage(e.target.files[0])}
      />
      <br /><br />

      <label>Upload Cloth Photo:</label><br />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setClothImage(e.target.files[0])}
      />

      <br /><br />
      <button onClick={handleSubmit}>
        {loading ? "Processing..." : "Try On"}
      </button>

      <br /><br />
      {result && (
        <div>
          <h3>Result:</h3>
          <img src={result} alt="result" width={300} />
        </div>
      )}
    </div>
  );
}

export default App;
