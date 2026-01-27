import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Landing from './pages/Landing';
function App() {
  return (
    <BrowserRouter>
        <Routes>
			<Route path="/" element={<Landing />} />
			<Route path="/HomePage" element={<HomePage />} />
        </Routes>
    </BrowserRouter>
  );
}
export default App;
