import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  LinearProgress,
  Chip,
  Fade,
  Paper
} from '@mui/material';
import {
  CheckCircle,
  CloudUpload,
  Description,
  Link as LinkIcon,
  FileCopy,
  ArrowBack
} from '@mui/icons-material';
import { useNotifications } from '@toolpad/core/useNotifications';
import { useNavigate } from 'react-router-dom';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const notifications = useNotifications();
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setUploadProgress(0);
    setUploadComplete(false);
    setShowProgress(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setUploadProgress(0);
      setUploadComplete(false);
      setShowProgress(false);
    }
  };

  const getProgressBarColor = () => {
    if (uploadProgress < 40) return '#ff6b6b';
    if (uploadProgress < 100) return '#ffd93d';
    return '#6bcb77';
  };

  const handleUpload = () => {
    const custRefNum = localStorage.getItem("custRefNum");
    if (!file || !custRefNum) {
      notifications.show("Missing file or login info", { severity: "error", autoHideDuration: 2500 });
      return;
    }

    setShowProgress(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("custRefNum", custRefNum);
    formData.append("description", description);

    const xhr = new XMLHttpRequest();
    let simulatedProgress = 0;
    let actualProgress = 0;

    xhr.open("POST", "http://localhost:8097/api/upload/file");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        actualProgress = Math.round((event.loaded / event.total) * 100);
      }
    };

    const simulate = setInterval(() => {
      if (simulatedProgress < actualProgress) {
        simulatedProgress += 1;
        setUploadProgress(simulatedProgress);
      }
      if (simulatedProgress >= 100) {
        clearInterval(simulate);
        setUploadComplete(true);
      }
    }, 50);

    xhr.onload = async () => {
      clearInterval(simulate);
      setUploadProgress(100);
      setUploadComplete(true);
      const link = xhr.responseText.replace("Access File: ", "").trim();

      try {
        await navigator.clipboard.writeText(link);
        notifications.show("Upload successful! Link copied ✅", {
          severity: "success",
          autoHideDuration: 3000,
        });
      } catch {
        notifications.show("Upload successful! Click below to copy the link ⬇️", {
          severity: "info",
          autoHideDuration: 3000,
        });
      }

      setFile(null);
      setDescription('');

      setTimeout(() => {
        setShowProgress(false);
        setUploadProgress(0);
        setUploadComplete(false);
      }, 3000);
    };

    xhr.onerror = () => {
      clearInterval(simulate);
      notifications.show("Upload failed ❌", { severity: "error" });
      setShowProgress(false);
    };

    xhr.send(formData);
  };

  const handleCopyLink = async () => {
    const custRefNum = localStorage.getItem("custRefNum");
    if (!custRefNum) {
      notifications.show("Missing login info", { severity: "error", autoHideDuration: 2500 });
      return;
    }

    try {
      const response = await fetch(`http://localhost:8097/api/upload/link/${custRefNum}`);
      const link = await response.text();
      await navigator.clipboard.writeText(link);
      notifications.show("Copied to clipboard ✅", {
        severity: "success",
        autoHideDuration: 2000,
      });
    } catch (err) {
      console.error(err);
      notifications.show("Failed to copy link ❌", { severity: "error" });
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      width: '98.2%', 
      height: '96vh', 
      marginLeft: '0.9%', 
      marginTop: "0.8%", 
      borderRadius: "17px", 
      bgcolor: '#1a1a2e', 
      color: 'white',
      overflow: 'hidden',
      boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
    }}>
      {/* Left Panel */}
      <Box
        sx={{
          position: 'relative',
          width: '45%',
          bgcolor: '#16213e',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: 6,
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #0f3460 0%, #1a1a2e 100%)',
        }}
      >
        {/* Back Button */}
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(-1)}
          sx={{
            position: 'absolute',
            top: 20,
            left: 20,
            color: 'white',
            textTransform: 'none',
            '&:hover': {
              bgcolor: 'rgba(255,255,255,0.1)'
            }
          }}
        >
          Back
        </Button>

        <Box sx={{ textAlign: 'center', zIndex: 2 }}>
          <CloudUpload sx={{ fontSize: 60, color: '#6bcb77', mb: 2 }} />
          <Typography variant="h3" sx={{ mb: 2, fontWeight: 'bold', background: 'linear-gradient(45deg, #ffffff, #a0a0a0)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            Secure Upload
          </Typography>
          <Typography variant="body1" sx={{ color: '#b0b0b0', textAlign: 'center', mb: 4, fontSize: '1.1rem' }}>
            Share your files with end-to-end encryption and get instant shareable links
          </Typography>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
            <Chip icon={<CheckCircle />} label="Secure" sx={{ bgcolor: 'rgba(107, 203, 119, 0.2)', color: '#6bcb77' }} />
            <Chip icon={<CheckCircle />} label="Fast" sx={{ bgcolor: 'rgba(255, 217, 61, 0.2)', color: '#ffd93d' }} />
            <Chip icon={<CheckCircle />} label="Reliable" sx={{ bgcolor: 'rgba(86, 171, 255, 0.2)', color: '#56abff' }} />
          </Box>
        </Box>

        {/* Animated background elements */}
        <Box sx={{
          position: 'absolute',
          top: '20%',
          right: '-50px',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(107, 203, 119, 0.2) 0%, transparent 70%)',
          animation: 'float 6s ease-in-out infinite',
        }} />
        <Box sx={{
          position: 'absolute',
          bottom: '30%',
          left: '-50px',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(86, 171, 255, 0.2) 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite',
        }} />
      </Box>

      {/* Right Panel */}
      <Box sx={{ 
        width: '55%', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        p: 6, 
        gap: 3,
        background: 'linear-gradient(135deg, #1e1e2f 0%, #29293d 100%)'
      }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1, color: '#ffffff' }}>
          Upload Your File
        </Typography>

        {/* File Upload Area */}
        <Paper
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input').click()}
          sx={{
            p: 4,
            border: `2px dashed ${isDragging ? '#6bcb77' : '#444'}`,
            borderRadius: 3,
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            bgcolor: isDragging ? 'rgba(107, 203, 119, 0.1)' : '#2d2d44',
            '&:hover': {
              borderColor: '#6bcb77',
              bgcolor: 'rgba(107, 203, 119, 0.1)'
            }
          }}
        >
          <CloudUpload sx={{ fontSize: 48, color: isDragging ? '#6bcb77' : '#666', mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 1, color: isDragging ? '#6bcb77' : '#fff' }}>
            {isDragging ? 'Drop your file here' : 'Drag & Drop or Click to Upload'}
          </Typography>
          <Typography variant="body2" sx={{ color: '#888' }}>
            Supports all file types • Max 100MB
          </Typography>
          <input
            id="file-input"
            type="file"
            hidden
            onChange={handleFileChange}
          />
        </Paper>

        {file && (
          <Fade in={true}>
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 2, 
              p: 2, 
              bgcolor: 'rgba(107, 203, 119, 0.1)', 
              borderRadius: 2,
              border: '1px solid rgba(107, 203, 119, 0.3)'
            }}>
              <Description sx={{ color: '#6bcb77' }} />
              <Box sx={{ flex: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  {file.name}
                </Typography>
                <Typography variant="caption" sx={{ color: '#888' }}>
                  {formatFileSize(file.size)}
                </Typography>
              </Box>
              <Button 
                size="small" 
                onClick={() => setFile(null)}
                sx={{ color: '#ff6b6b' }}
              >
                Remove
              </Button>
            </Box>
          </Fade>
        )}

        {/* Description Field */}
        <TextField
          multiline
          minRows={3}
          placeholder="Describe your file... (optional)"
          variant="outlined"
          fullWidth
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          sx={{
            '& .MuiOutlinedInput-root': {
              color: 'white',
              '& fieldset': {
                borderColor: '#444',
              },
              '&:hover fieldset': {
                borderColor: '#6bcb77',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#6bcb77',
              },
            }
          }}
        />

        {/* Progress Bar */}
        {showProgress && (
          <Fade in={true}>
            <Box sx={{ width: '100%' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ color: '#888' }}>
                  Uploading...
                </Typography>
                <Typography variant="body2" sx={{ color: '#888' }}>
                  {uploadProgress}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={uploadProgress}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: '#2d2d44',
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: getProgressBarColor(),
                    borderRadius: 4,
                    transition: 'all 0.4s ease'
                  }
                }}
              />
            </Box>
          </Fade>
        )}

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <Button
            variant="contained"
            startIcon={<CloudUpload />}
            onClick={handleUpload}
            disabled={!file || showProgress}
            sx={{
              flex: 1,
              py: 1.5,
              background: 'linear-gradient(45deg, #6bcb77, #4caf50)',
              fontWeight: 'bold',
              textTransform: 'none',
              fontSize: '1rem',
              '&:hover': {
                background: 'linear-gradient(45deg, #4caf50, #6bcb77)',
                transform: 'translateY(-1px)',
              },
              '&:disabled': {
                background: '#444',
              }
            }}
          >
            Upload File
          </Button>

          <Button
            variant="outlined"
            startIcon={<LinkIcon />}
            onClick={handleCopyLink}
            sx={{
              py: 1.5,
              borderColor: '#56abff',
              color: '#56abff',
              textTransform: 'none',
              fontSize: '1rem',
              '&:hover': {
                borderColor: '#56abff',
                bgcolor: 'rgba(86, 171, 255, 0.1)',
              }
            }}
          >
            Get Link
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default UploadPage;