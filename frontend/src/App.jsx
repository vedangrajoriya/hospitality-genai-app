import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // Force dark mode for the premium look
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:8000/api/generate', {
        prompt: prompt
      });

      setResult({
        description: response.data.description,
        imageUrl: response.data.image_url
      });
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail || 'Failed to generate concept. Please check if the backend is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-[100dvh] flex flex-col relative overflow-hidden">

      <header className="flex items-center justify-between p-6 pt-12 relative z-10 w-full max-w-5xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent-neon rounded-xl flex items-center justify-center neon-border">
            <span className="material-symbols-outlined text-white">architecture</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Studio</h1>
        </div>
        <button className="w-10 h-10 rounded-full glass flex items-center justify-center border border-primary/30 hover:bg-primary/20 transition-colors">
          <span className="material-symbols-outlined text-primary">account_circle</span>
        </button>
      </header>

      <main className="flex-1 px-6 space-y-8 pb-32 w-full max-w-5xl mx-auto relative z-10 mt-4">

        <section className="text-center space-y-2 mb-10">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-accent-neon pb-2 animate-pulse">
            Hospitality GenAI
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base">Design the future of luxury hospitality</p>
        </section>

        {error && (
          <div className="glass text-red-400 border-red-500/50 p-4 rounded-xl text-center text-sm shadow-lg mb-6 max-w-2xl mx-auto">
            {error}
          </div>
        )}

        <section className="relative w-full max-w-2xl mx-auto group">
          <div className="glass rounded-2xl p-4 md:p-6 neon-border border-primary/40 relative overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(175,37,244,0.3)]">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 blur-3xl rounded-full"></div>

            <label className="block text-xs font-semibold uppercase tracking-wider text-primary mb-2 ml-1">
              Concept Prompt
            </label>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 text-lg md:text-xl placeholder:text-slate-600 resize-none h-24 md:h-32 text-slate-100 outline-none"
              placeholder="e.g. A futuristic desert resort with glass domes and AI concierge..."
              disabled={loading}
            ></textarea>

            <div className="flex flex-wrap gap-2 mb-4">
              {['Eco-friendly treehouse', 'Arctic glass igloo', 'Floating island resort'].map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(suggestion)}
                  disabled={loading}
                  className="px-3 py-1.5 glass text-[10px] font-bold uppercase tracking-wider text-slate-300 rounded-full border border-primary/30 hover:text-primary transition-colors hover:border-primary cursor-pointer disabled:opacity-50"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-primary to-accent-neon text-white font-bold text-base neon-glow flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              <span className="material-symbols-outlined">{loading ? 'bolt' : 'auto_awesome'}</span>
              {loading ? 'Generating Concept...' : 'Generate Concept'}
            </button>
          </div>
        </section>


        {/* Result Area */}
        {result && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full animate-fade-in-up mt-12">

            <div className="glass rounded-2xl overflow-hidden border-primary/20 flex flex-col h-full hover:border-primary/40 transition-colors">
              <div className="p-6 md:p-8 flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-primary text-lg">menu_book</span>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Architectural Narrative</h3>
                </div>
                <div className="text-slate-300 leading-relaxed text-sm md:text-base whitespace-pre-line overflow-y-auto max-h-[400px] custom-scrollbar">
                  {result.description}
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl overflow-hidden border-primary/20 relative group h-full min-h-[300px] md:min-h-[450px]">
              {result.imageUrl ? (
                <img
                  alt="Generated Concept"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                  src={result.imageUrl}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-slate-500 flex-col gap-3">
                  <span className="material-symbols-outlined text-4xl animate-pulse">image</span>
                  <span className="text-sm font-medium">Image generation failed or not provided</span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent pointer-events-none"></div>

              {result.imageUrl && (
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={result.imageUrl}
                    download="generated-concept.jpg"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 glass rounded-full flex items-center justify-center text-white border-white/10 hover:bg-primary z-10 transition-colors"
                  >
                    <span className="material-symbols-outlined">download</span>
                  </a>
                </div>
              )}

              <div className="absolute bottom-4 left-4 xl:bottom-6 xl:left-6">
                <span className="px-3 py-1.5 glass text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary rounded-full border border-primary/30 shadow-black/50 shadow-lg backdrop-blur-md">
                  Concept Visualization
                </span>
              </div>
            </div>

          </section>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 glass border-t border-primary/20 pb-6 pt-3 px-6 flex justify-around items-center z-50">
        <a className="flex flex-col items-center gap-1 text-primary group" href="#">
          <span className="material-symbols-outlined transition-transform group-hover:-translate-y-1" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          <span className="text-[10px] font-bold uppercase tracking-widest">Studio</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-slate-500 hover:text-primary transition-colors group" href="#">
          <span className="material-symbols-outlined transition-transform group-hover:-translate-y-1">grid_view</span>
          <span className="text-[10px] font-bold uppercase tracking-widest">Gallery</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-slate-500 hover:text-primary transition-colors group" href="#">
          <span className="material-symbols-outlined transition-transform group-hover:-translate-y-1">deployed_code</span>
          <span className="text-[10px] font-bold uppercase tracking-widest">Models</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-slate-500 hover:text-primary transition-colors group" href="#">
          <span className="material-symbols-outlined transition-transform group-hover:-translate-y-1">settings</span>
          <span className="text-[10px] font-bold uppercase tracking-widest">Settings</span>
        </a>
      </nav>

      {/* Background ambient light */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        <div className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-primary/5 rounded-full blur-[100px] lg:blur-[150px] mix-blend-screen animate-pulse duration-10000"></div>
      </div>

    </div>
  );
}

export default App;
