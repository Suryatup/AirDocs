import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import DatatypePage from './components/DatatypesPage';
import UploadPage from './components/UploadPage';
import { NotificationsProvider } from '@toolpad/core/useNotifications';
import FileViewerPage from './components/FileViewerPage';


function App() {

  return (
    <NotificationsProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/datatype" element={<DatatypePage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/view" element={<FileViewerPage />} />
          
        </Routes>
      </Router>
    </NotificationsProvider>
  );
}

export default App;
