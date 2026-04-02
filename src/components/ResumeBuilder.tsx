import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

export default function ResumeBuilder() {
  const [jobTitle, setJobTitle] = useState('');
  const [experience, setExperience] = useState('');
  const [skills, setSkills] = useState('');
  const [background, setBackground] = useState('');
  
  const [generatedCV, setGeneratedCV] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!jobTitle || !skills) {
      setError('Please provide at least a target job title and some key skills.');
      return;
    }
    
    setIsGenerating(true);
    setError('');
    
    try {
      // Initialize Gemini API
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `You are an expert resume writer. Create a professional resume draft for a ${jobTitle}.
      
      Details provided by the user:
      - Years of Experience: ${experience || 'Not specified'}
      - Key Skills: ${skills}
      - Background/Experience: ${background || 'Not specified'}
      
      Format the resume clearly with standard sections such as PROFESSIONAL SUMMARY, WORK EXPERIENCE, EDUCATION, and SKILLS. 
      Use professional language and bullet points for readability. Do not include markdown formatting like ** or #, just use plain text with clear spacing, newlines, and capitalization for section headers, as this will be placed in a standard text editor.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
      });

      if (response.text) {
        setGeneratedCV(response.text);
      } else {
        setError('Failed to generate content. Please try again.');
      }
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      setError(err.message || 'An error occurred while generating the resume.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">AI Resume Builder</h2>
        <p className="text-gray-600 mt-2">Fill in your details below and let Gemini AI draft a professional resume for you.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-xl font-semibold mb-4">Your Details</h3>
          
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Job Title *</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g. Senior Frontend Developer"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience</label>
              <input
                type="text"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g. 5 years"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Key Skills *</label>
              <textarea
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g. React, TypeScript, Node.js, Team Leadership"
                rows={3}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Brief Background / Achievements</label>
              <textarea
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Briefly describe your past roles and major accomplishments..."
                rows={4}
              />
            </div>
            
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Draft...
                </>
              ) : (
                'Generate Resume with AI'
              )}
            </button>
          </div>
        </div>
        
        {/* Output / Editor */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
          <h3 className="text-xl font-semibold mb-4">Generated Resume Draft</h3>
          <p className="text-sm text-gray-500 mb-4">
            Review and edit your AI-generated resume below.
          </p>
          
          <textarea
            value={generatedCV}
            onChange={(e) => setGeneratedCV(e.target.value)}
            className="flex-grow w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm resize-none min-h-[500px]"
            placeholder="Your generated resume will appear here..."
          />
          
          {generatedCV && (
            <button 
              className="mt-4 bg-gray-900 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              onClick={() => {
                navigator.clipboard.writeText(generatedCV);
                alert('Copied to clipboard!');
              }}
            >
              Copy to Clipboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
