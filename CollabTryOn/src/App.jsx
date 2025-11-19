import { useState } from "react";

export default function App() {
  const [personFile, setPersonFile] = useState(null);
  const [jacketFile, setJacketFile] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!personFile || !jacketFile) {
      alert("Both images are required!");
      return;
    }

    const formData = new FormData();
    formData.append("person", personFile);
    formData.append("jacket", jacketFile);

    setLoading(true);
    setResultImage(null); // clear previous result

    try {
      const response = await fetch(
        "https://interpupillary-lorita-unoutlawed.ngrok-free.dev/tryon",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) throw new Error("Try-on generation failed");

      const blob = await response.blob();
      setResultImage(URL.createObjectURL(blob));
    } catch (err) {
      console.error(err);
      alert("Error generating try-on image");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Virtual Try-On</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-lg flex flex-col gap-6 w-full max-w-md"
      >
        <label className="flex flex-col">
          <span className="font-semibold text-gray-700 mb-2">Person Photo</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPersonFile(e.target.files[0])}
            className="border border-gray-300 rounded px-2 py-1"
          />
        </label>

        <label className="flex flex-col">
          <span className="font-semibold text-gray-700 mb-2">Jacket Photo</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setJacketFile(e.target.files[0])}
            className="border border-gray-300 rounded px-2 py-1"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading && (
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
          )}
          {loading ? "Generating..." : "Generate Try-On"}
        </button>
      </form>

      {resultImage && (
        <div className="mt-8 flex flex-col items-center">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Result</h2>
          <img
            src={resultImage}
            alt="Try-On Result"
            className="max-w-full rounded-2xl shadow-xl border border-gray-300"
          />
        </div>
      )}
    </div>
  );
}
