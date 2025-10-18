import { useState } from 'react';
import './styles/globals.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-secondary-50 p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header>
          <h1 className="mb-2 text-4xl font-bold text-secondary-900">React Component Library</h1>
          <p className="text-lg text-secondary-600">
            Built with Vite, TypeScript, Tailwind CSS, and Storybook
          </p>
        </header>
      </div>
    </div>
  );
}

export default App;
