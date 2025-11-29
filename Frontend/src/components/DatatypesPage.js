import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Content from './Content';
import Menu from './Menu';
import MyUploadsPage from './ViewFiles';
import { Box, Button, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Fotter from './Fotter'

const DatatypePage = () => {
  const [step, setStep] = useState(0);
  const [showFiles, setShowFiles] = useState(false);
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isFullSize, setIsFullSize] = useState(false); // This is the state
  const custRefNum = localStorage.getItem("custRefNum");
  const navigate = useNavigate();

  const fetchUploads = async () => {
    if (!custRefNum) return;

    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8097/api/upload/all/${custRefNum}`);
      if (!response.ok) throw new Error('Failed to fetch uploads');
      const data = await response.json();
      setUploads(Array.isArray(data) ? data.reverse() : []);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2500);

    if (showFiles) {
      fetchUploads();
    }

    return () => clearInterval(interval);
  }, [showFiles]);

  return (
    <>
      {/* Blurred Header Area */}
      <Box sx={{
        filter: showFiles ? 'blur(3px)' : 'none',
        transition: 'filter 0.3s ease'
      }}>
        <Navbar setShowFiles={setShowFiles} />
        <Menu />
      </Box>

      {/* Blurred Content Area */}
      <Box sx={{
        filter: showFiles ? 'blur(3px)' : 'none',
        transition: 'filter 0.3s ease'
      }}>
        <Content step={step} />
      </Box>

      <Fotter/>

      {/* Files Overlay */}
      {showFiles && (
        <Box sx={{
          position: 'fixed',
          top: isFullSize ? 0 : '10%',
          left: isFullSize ? 0 : '10%',
          right: isFullSize ? 0 : '10%',
          bottom: isFullSize ? 0 : 'auto',
          height: isFullSize ? '100%' : '80%',
          width: isFullSize ? '100%' : 'auto',
          zIndex: 1000,
          bgcolor: 'background.paper',
          borderRadius: isFullSize ? 0 : 2,
          boxShadow: 24,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <CircularProgress />
            </Box>
          ) : (
            <MyUploadsPage
              initialUploads={uploads}
              onDelete={fetchUploads}
              onClose={() => setShowFiles(false)}
              isFullSize={isFullSize}
              setIsFullSize={setIsFullSize} // Pass the setter function
              navigate={navigate} // Pass navigate function
            />
          )}
        </Box>
      )}
      
    </>
  );
};

export default DatatypePage;