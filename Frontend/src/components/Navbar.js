import { useEffect, useState, useCallback } from 'react';
import { Box, Button, Modal, Badge, Typography } from '@mui/material';
import MyUploadsPage from './ViewFiles';

const Navbar = () => {
  const [openPopup, setOpenPopup] = useState(false);
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const custRefNum = localStorage.getItem("custRefNum");

  const fetchUploads = useCallback(async () => {
    if (!custRefNum) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`http://localhost:8097/api/upload/all/${custRefNum}`);
      if (!response.ok) throw new Error('Failed to fetch uploads');
      const data = await response.json();
      setUploads(Array.isArray(data) ? data.reverse() : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [custRefNum]);

  // Fetch uploads on component mount and when custRefNum changes
  useEffect(() => {
    fetchUploads();

    // Set up interval to periodically refresh uploads
    const intervalId = setInterval(fetchUploads, 10000); // Refresh every 10 seconds

    return () => clearInterval(intervalId); // Cleanup on unmount
  }, [fetchUploads]);

  // Also fetch when modal opens to ensure fresh data
  useEffect(() => {
    if (openPopup) {
      fetchUploads();
    }
  }, [openPopup, fetchUploads]);

  return (
    <>
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        px: 3,
        bgcolor: 'skyblue',
        color: 'white',
        mb: 3,
        height: 80
      }}>
        <img src="/logo.png" alt="Logo" style={{ height: 70 }} />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Badge
            badgeContent={uploads.length}
            color="error"
            sx={{
              '& .MuiBadge-badge': {
                right: -10,
                top: -4,
                border: '2px solid white',
                padding: '0 6px',
                height: 22,
                minWidth: 22,
                fontSize: '0.8rem',
                fontWeight: 'bold',
                background: 'linear-gradient(45deg, #ff6b6b, #ff3838)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                animation: uploads.length > 0 ? 'pulse 2s infinite' : 'none',
                '@keyframes pulse': {
                  '0%': { transform: 'scale(1)' },
                  '50%': { transform: 'scale(1.1)' },
                  '100%': { transform: 'scale(1)' }
                }
              }
            }}
          >
            <Button
              variant="contained"
              size="medium"
              sx={{
                textTransform: 'none',
                fontWeight: 'bold',
                minWidth: 140,
                height: 40,
                background: 'linear-gradient(45deg, #1faadd, #0d8bc8)',
                boxShadow: '0 3px 5px rgba(0,0,0,0.2)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #0d8bc8, #1faadd)',
                  boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
                }
              }}
              onClick={() => setOpenPopup(true)}
              disabled={!custRefNum}
            >
              View My Data
            </Button>
          </Badge>

          {custRefNum && (
            <Typography variant="body2" sx={{
              background: 'rgba(255,255,255,0.2)',
              px: 1.5,
              py: 0.5,
              borderRadius: 2,
              fontSize: '0.75rem'
            }}>
              ID: {custRefNum}
            </Typography>
          )}

          <Button
            variant="contained"
            size="medium"
            sx={{
              textTransform: 'none',
              background: 'linear-gradient(45deg, #e43333, #c62828)',
              fontWeight: 'bold',
              height: 40,
              minWidth: 100,
              boxShadow: '0 3px 5px rgba(0,0,0,0.2)',
              '&:hover': {
                background: 'linear-gradient(45deg, #c62828, #e43333)',
                boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
              }
            }}
            disabled={!custRefNum}
            onClick={() => {
              localStorage.removeItem("custRefNum");
              window.location.href = "./";
            }}
          >
            Logout
          </Button>
        </Box>
      </Box>

      <Modal open={openPopup} onClose={() => setOpenPopup(false)}>
        <Box sx={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '95%',
          maxWidth: 1100,
          height: '90vh',
          bgcolor: 'background.paper',
          borderRadius: 4,
          boxShadow: 24,
          p: 4,
          overflowY: 'auto'
        }}>
          {error ? (
            <Box sx={{ textAlign: 'center', p: 4 }}>
              <Typography color="error" gutterBottom>
                Error: {error}
              </Typography>
              <Button
                variant="contained"
                onClick={fetchUploads}
                sx={{ mt: 2 }}
              >
                Retry
              </Button>
            </Box>
          ) : (
            <MyUploadsPage
              initialUploads={uploads}
              onDelete={fetchUploads}
              loading={loading}
            />
          )}
        </Box>
      </Modal>
    </>
  );
};

export default Navbar;