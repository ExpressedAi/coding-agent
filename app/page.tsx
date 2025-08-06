'use client';

import { useState } from 'react';

export default function Home() {
  const [artifactOpen, setArtifactOpen] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white">
      {/* Left Sidebar */}
      <div className="w-64 bg-[#1a1a1a] border-r border-[#2a2a2a] flex flex-col">
        <div className="p-4 border-b border-[#2a2a2a]">
          <h1 className="text-lg font-medium">Claude Agent</h1>
        </div>
        
        <div className="flex-1 p-4">
          <div className="space-y-2">
            <button className="w-full text-left p-3 text-sm text-gray-300 hover:bg-[#333] rounded-lg transition-colors">
              New Chat
            </button>
            <button className="w-full text-left p-3 text-sm text-gray-300 hover:bg-[#333] rounded-lg transition-colors">
              Agent Fleet
            </button>
            <button className="w-full text-left p-3 text-sm text-gray-300 hover:bg-[#333] rounded-lg transition-colors">
              Functions
            </button>
            <button className="w-full text-left p-3 text-sm text-gray-300 hover:bg-[#333] rounded-lg transition-colors">
              History
            </button>
            <button 
              onClick={() => setArtifactOpen(!artifactOpen)}
              className="w-full text-left p-3 text-sm text-gray-300 hover:bg-[#333] rounded-lg transition-colors"
            >
              Artifacts
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${artifactOpen ? 'mr-96' : ''}`}>
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                U
              </div>
              <div className="flex-1">
                <p className="text-gray-200">Ready to build your agent fleet?</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-sm font-medium">
                C
              </div>
              <div className="flex-1">
                <p className="text-gray-200">Absolutely! I'm here to help orchestrate your coding infrastructure. What would you like to work on first?</p>
              </div>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-[#2a2a2a] p-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message Claude..."
                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-white transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2 21l21-9L2 3v7l15 2-15 2v7z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Artifact Panel */}
      <div className={`fixed right-0 top-0 h-full bg-[#1a1a1a] border-l border-[#2a2a2a] transition-transform duration-300 ${
        artifactOpen ? 'transform translate-x-0' : 'transform translate-x-full'
      }`} style={{ width: '384px' }}>
        <div className="p-4 border-b border-[#2a2a2a] flex items-center justify-between">
          <h3 className="font-medium">Artifacts</h3>
          <button 
            onClick={() => setArtifactOpen(false)}
            className="text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>
        <div className="p-4">
          <div className="text-gray-400 text-sm">
            Code and artifacts will appear here when generated.
          </div>
        </div>
      </div>
    </div>
  );
}
