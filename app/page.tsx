"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [copied, setCopied] = useState(false);

  // Typing effect
  useEffect(() => {
    if (!result) return;

    let i = 0;
    setDisplayedText("");

    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + result.charAt(i));
      i++;
      if (i >= result.length) clearInterval(interval);
    }, 15);

    return () => clearInterval(interval);
  }, [result]);

  const generateContent = async () => {
    if (!prompt) return;

    setLoading(true);
    setResult("");

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    setResult(data.result);
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative transition-all duration-500"
      style={{
        backgroundImage:
          "url('https://plus.unsplash.com/premium_photo-1722945626480-4b89af6987bf?q=80&w=1882&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      }}
    >
      {/* Overlay */}
      <div
        className={`absolute inset-0 ${
          darkMode ? "bg-black/70" : "bg-black/40"
        }`}
      ></div>

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* Navbar */}
        <nav
          className={`flex justify-between items-center px-8 py-4 backdrop-blur-md ${
            darkMode
              ? "bg-gray-900/70 text-white"
              : "bg-white/70 text-gray-800"
          }`}
        >
          <h1 className="font-bold text-xl">🚀 AI SaaS</h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </nav>

        {/* Main Content */}
        <div className="flex items-center justify-center p-6">
          <div className="w-full max-w-2xl rounded-2xl p-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_40px_rgba(139,92,246,0.6)]">
            
            <div
              className={`rounded-2xl p-8 space-y-6 transition-all duration-500 ${
                darkMode
                  ? "bg-gray-800/90 text-white backdrop-blur-xl"
                  : "bg-white/95 text-gray-800 backdrop-blur-xl"
              }`}
            >
              <h2 className="text-3xl font-bold text-center">
                AI LinkedIn Post Generator
              </h2>

              <textarea
                placeholder="Turn this into a LinkedIn post..."
                className={`w-full h-32 p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                  darkMode
                    ? "bg-gray-700 border-gray-600 text-white"
                    : "bg-white"
                }`}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />

              <button
                onClick={generateContent}
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 disabled:opacity-50"
              >
                {loading ? "Generating..." : "Generate Post"}
              </button>

              {/* Result */}
              {displayedText && (
                <div className="relative mt-4 animate-fadeIn">
                  <div
                    className={`p-4 rounded-lg whitespace-pre-wrap max-h-80 overflow-y-auto ${
                      darkMode ? "bg-gray-700" : "bg-gray-100"
                    }`}
                  >
                    {displayedText}
                  </div>

                  <button
                    onClick={copyToClipboard}
                    className="absolute top-2 right-2 text-sm px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
