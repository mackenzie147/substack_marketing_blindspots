"use client";
import { useState } from 'react';

export default function SettingsModal({ isOpen, onClose, currentKey, onSave }) {
  const [apiKey, setApiKey] = useState(currentKey || '');

  const handleSave = () => {
    localStorage.setItem('openai_api_key', apiKey);
    onSave(apiKey);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h3 className="text-2xl font-serif font-bold mb-4">API Settings</h3>
        <p className="text-gray-600 mb-4 text-sm">
          To use this tool, you'll need an OpenAI API key. Get one at{' '}
          <a href="https://platform.openai.com/api-keys" target="_blank" className="text-orange-600 underline">
            platform.openai.com
          </a>
        </p>
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          placeholder="sk-proj-..."
          className="w-full p-3 border border-gray-300 rounded mb-4 font-mono text-sm"
        />
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="flex-1 bg-orange-600 text-white px-4 py-2 rounded font-medium hover:bg-orange-700"
          >
            Save Key
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}