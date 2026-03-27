import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Newspaper, Settings, Search, List, Home } from 'lucide-react';
import { Toaster } from 'react-hot-toast';

import Dashboard from './pages/Dashboard';
import Keywords from './pages/Keywords';
import Sources from './pages/Sources';
import Articles from './pages/Articles';
import ConfigSettings from './pages/ConfigSettings';

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <div className="flex h-screen bg-gray-100">
        
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200">
          <div className="p-4 border-b border-gray-200 flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-800">News Curator</h1>
          </div>
          <nav className="p-4 space-y-1">
            <Link to="/" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 font-medium">
              <Home className="h-5 w-5 text-gray-400" /> Dashboard
            </Link>
            <Link to="/articles" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 font-medium">
              <List className="h-5 w-5 text-gray-400" /> All Articles
            </Link>
            <Link to="/keywords" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 font-medium">
              <Search className="h-5 w-5 text-gray-400" /> Keywords
            </Link>
            <Link to="/sources" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 font-medium">
              <Newspaper className="h-5 w-5 text-gray-400" /> Sources
            </Link>
            <Link to="/settings" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 font-medium">
              <Settings className="h-5 w-5 text-gray-400" /> Settings
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <header className="bg-white border-b border-gray-200 h-16 flex items-center px-6">
            <h2 className="text-lg font-semibold text-gray-800">Automated Web Automation</h2>
          </header>
          
          <div className="container mx-auto max-w-6xl">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/keywords" element={<Keywords />} />
              <Route path="/sources" element={<Sources />} />
              <Route path="/settings" element={<ConfigSettings />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
