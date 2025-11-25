
import React, { useState, useCallback } from 'react';
import { generateLogosFromPrompt } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import LogoGrid from './components/LogoGrid';
import { DEFAULT_COMPANY_NAME, DEFAULT_IMAGE_BASE64, LOGO_STYLES } from './constants';

const App: React.FC = () => {
  const [companyName, setCompanyName] = useState<string>(DEFAULT_COMPANY_NAME);
  const [sourceImage, setSourceImage] = useState<string>(DEFAULT_IMAGE_BASE64);
  const [selectedStyle, setSelectedStyle] = useState<string>('Modern');
  const [generatedLogos, setGeneratedLogos] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateLogos = useCallback(async () => {
    if (!companyName.trim()) {
      setError("Please enter a company name.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedLogos([]);

    const prompt = `Generate a collection of 4 ${selectedStyle.toLowerCase()} logos for a company named '${companyName}'. The design aesthetic should be inspired by a symbol that merges a heart and an infinity loop, conveying connectivity and care. Use a sophisticated color palette with gradients of vibrant pink and purple against a deep navy blue background like the reference. The logos must be clean, vector-style, and suitable for a modern technology or solutions corporation. Ensure each logo is presented on a solid, dark background, is well-balanced, and looks professional.`;

    try {
      const logos = await generateLogosFromPrompt(prompt, 4);
      setGeneratedLogos(logos);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [companyName, selectedStyle]);

  return (
    <div className="min-h-screen bg-[#1a1a2e] text-white font-sans">
      <header className="py-6 px-4 sm:px-8 bg-[#16213e]/50 backdrop-blur-sm border-b border-white/10">
        <h1 className="text-3xl font-bold text-center tracking-wider">
          AI Logo Generator
        </h1>
        <p className="text-center text-gray-400 mt-1">
          Create stunning logos with the power of Gemini
        </p>
      </header>
      
      <main className="flex flex-col lg:flex-row gap-8 p-4 sm:p-8 max-w-7xl mx-auto">
        {/* Controls Panel */}
        <div className="w-full lg:w-1/3 lg:max-w-md bg-[#1e1e3f] rounded-2xl p-6 shadow-2xl border border-white/10 flex flex-col gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-2 text-pink-400">1. Inspiration Image</h2>
            <p className="text-sm text-gray-400 mb-4">Upload an image to inspire the AI's style, colors, and mood.</p>
            <ImageUploader sourceImage={sourceImage} onImageChange={setSourceImage} />
          </div>
          
          <div>
            <label htmlFor="companyName" className="text-xl font-semibold mb-2 text-purple-400 block">2. Company Name</label>
            <p className="text-sm text-gray-400 mb-4">Enter the name you want to see in the logos.</p>
            <input
              id="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g., Meta Solution Corp"
              className="w-full bg-[#1a1a2e] border-2 border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2 text-teal-400">3. Choose a Style</h2>
            <p className="text-sm text-gray-400 mb-4">Select a style to guide the logo design.</p>
            <div className="flex flex-wrap gap-2">
              {LOGO_STYLES.map((style) => (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={`font-semibold py-2 px-4 rounded-full transition-all duration-200 text-sm ${
                    selectedStyle === style
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
          
          <button
            onClick={handleGenerateLogos}
            disabled={isLoading}
            className="w-full mt-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? 'Generating...' : '✨ Generate Logos'}
          </button>
          
          {error && <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-center">{error}</div>}
        </div>

        {/* Results Panel */}
        <div className="w-full lg:w-2/3 flex-1">
          <LogoGrid logos={generatedLogos} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
};

export default App;
