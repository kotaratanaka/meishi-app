import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConnect = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      // Initialize the client with the API key from the environment
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Call the model to correct the typo and greet
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "The user wrote 'こんには'. Please politely correct the typo to 'こんにちは', explain the difference briefly in English, and then give a cheerful greeting in Japanese.",
      });

      setResponse(result.text || "No text returned");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to connect to Gemini API. Check your GCP API Key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-50 p-6">
      <main className="max-w-xl w-full text-center space-y-8">
        
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">
            Current Text
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight">
            こんには
          </h1>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <p className="text-gray-600 mb-6">
            Test your GCP Project integration by asking Gemini to correct the text above.
          </p>
          
          <button
            onClick={handleConnect}
            disabled={loading}
            className={`
              px-8 py-3 rounded-full font-semibold text-white transition-all transform hover:scale-105 active:scale-95
              ${loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-200'
              }
            `}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Connecting to Gemini...
              </span>
            ) : (
              'Verify Connection & Correct'
            )}
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-lg bg-red-50 text-red-600 border border-red-100 text-sm">
            <strong>Connection Error:</strong> {error}
          </div>
        )}

        {response && (
          <div className="text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-2xl border border-indigo-100">
                <h3 className="text-indigo-900 font-semibold mb-2 flex items-center gap-2">
                  <span className="text-xl">✨</span> Gemini Response
                </h3>
                <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                  {response}
                </p>
             </div>
          </div>
        )}

      </main>
    </div>
  );
}