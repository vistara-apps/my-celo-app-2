'use client';

import { useTheme } from '../components/ThemeProvider';

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-bg p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-fg mb-8">Theme Preview</h1>
        
        <div className="mb-8">
          <label className="block text-fg mb-2">Select Theme:</label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as 'default' | 'celo')}
            className="bg-bg border-2 border-border text-fg px-4 py-2"
          >
            <option value="default">Default</option>
            <option value="celo">CELO</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-bg border-2 border-border p-6">
            <h2 className="text-xl font-bold text-fg mb-4">Colors</h2>
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-bg border border-border"></div>
                <span className="text-fg">Background</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-fg"></div>
                <span className="text-fg">Foreground</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-accent"></div>
                <span className="text-fg">Accent</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-muted"></div>
                <span className="text-fg">Muted</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-border"></div>
                <span className="text-fg">Border</span>
              </div>
            </div>
          </div>

          <div className="bg-bg border-2 border-border p-6">
            <h2 className="text-xl font-bold text-fg mb-4">Components</h2>
            <div className="space-y-4">
              <button className="bg-accent text-bg px-4 py-2 border-2 border-accent hover:bg-bg hover:text-accent transition-colors">
                Primary Button
              </button>
              <button className="bg-bg text-fg px-4 py-2 border-2 border-border hover:bg-accent hover:text-bg transition-colors">
                Secondary Button
              </button>
              <div className="text-muted">
                This is muted text
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
