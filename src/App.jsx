import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProjectDisplay from './pages/ProjectDisplay';
import SinglePage from './pages/SinglePage';
import WinXPFrame from './components/WinXPFrame';
import { ViewModeProvider, useViewMode } from './context/ViewModeContext';

function AppRoutes() {
  const { viewMode } = useViewMode();

  if (viewMode === 'winxp') {
    return (
      <Routes>
        <Route path='/' element={<WinXPFrame />} />
        <Route path='/project/:id' element={<ProjectDisplay />} />
        <Route path='*' element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  // default / original view
  return (
    <Routes>
      <Route path='/' element={<SinglePage />} />
      <Route path='/project/:id' element={<ProjectDisplay />} />
      <Route path='*' element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function AppContent() {
  return (
    <>
      <Navbar />
      <AppRoutes />
    </>
  );
}

function App() {
  return (
    <div className="App">
      <Router basename="/nimalportfolio">
        <ViewModeProvider>
          <AppContent />
        </ViewModeProvider>
      </Router>
    </div>
  );
}

export default App;
