import { useState, useEffect, useRef } from 'react';
import {
  Box, Typography, Button, IconButton, TextField,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Chip, Menu, MenuItem, ListItemIcon, Divider,
  CardMedia, CardContent, CardActions, Avatar, Tooltip,
  Dialog, DialogContent, AppBar, Toolbar
} from '@mui/material';
import {
  ContentCopy, Delete, Close, QrCode,
  OpenInNew, MoreVert, GridView, TableRows,
  Image, VideoFile, Description, InsertDriveFile,
  Fullscreen, FullscreenExit, Download,
  Search, CloudUpload
} from '@mui/icons-material';
import { toast, ToastContainer } from 'react-toastify';
import { QRCodeSVG } from 'qrcode.react';
import 'react-toastify/dist/ReactToastify.css';

const COLOR_THEMES = [
  { bg: '#eff6ff', border: '#bfdbfe', icon: '#2563eb', name: 'Blue' },
  { bg: '#f0fdf4', border: '#bbf7d0', icon: '#16a34a', name: 'Green' },
  { bg: '#fef2f2', border: '#fecaca', icon: '#dc2626', name: 'Red' },
  { bg: '#f5f3ff', border: '#ddd6fe', icon: '#7c3aed', name: 'Purple' },
  { bg: '#f8fafc', border: '#e5e7eb', icon: '#64748b', name: 'Gray' }
];

const MyUploadsPage = ({ initialUploads = [], onDelete, onClose, isFullSize: externalIsFullSize, setIsFullSize: externalSetIsFullSize, navigate }) => {
  const [uploads, setUploads] = useState(initialUploads);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedTheme, setSelectedTheme] = useState(COLOR_THEMES[0]);
  const [editingDescId, setEditingDescId] = useState(null);
  const [editedDesc, setEditedDesc] = useState('');
  const [qrOpen, setQrOpen] = useState(false);
  const [currentQrLink, setCurrentQrLink] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUploads, setFilteredUploads] = useState(initialUploads);
  const [internalIsFullSize, setInternalIsFullSize] = useState(false);

  const containerRef = useRef(null);

  // Use external fullscreen state if provided, otherwise use internal
  const isFullSize = externalIsFullSize !== undefined ? externalIsFullSize : internalIsFullSize;
  const setIsFullSize = externalSetIsFullSize || setInternalIsFullSize;

  // Safe file type detection function
  const getFileType = (fileName) => {
    if (!fileName || typeof fileName !== 'string') {
      return 'File';
    }
    
    try {
      const ext = fileName.split('.').pop().toLowerCase();
      const types = {
        'jpg': 'Image', 'jpeg': 'Image', 'png': 'Image', 'gif': 'Image', 'webp': 'Image',
        'mp4': 'Video', 'mov': 'Video', 'avi': 'Video', 'webm': 'Video',
        'pdf': 'PDF',
        'zip': 'Archive', 'rar': 'Archive', '7z': 'Archive', 'tar': 'Archive', 'gz': 'Archive',
        'txt': 'Text', 'doc': 'Document', 'docx': 'Document', 'xls': 'Spreadsheet', 'xlsx': 'Spreadsheet',
        'js': 'Code', 'html': 'Code', 'css': 'Code', 'json': 'Code', 'xml': 'Code'
      };
      return types[ext] || 'File';
    } catch (error) {
      console.warn('Error detecting file type:', error);
      return 'File';
    }
  };

  // Safe file icon function
  const getFileIcon = (fileName) => {
    if (!fileName || typeof fileName !== 'string') {
      return <InsertDriveFile sx={{ fontSize: 24 }} />;
    }
    
    try {
      const ext = fileName.split('.').pop().toLowerCase();
      const iconProps = { sx: { fontSize: 24 } };
      switch (ext) {
        case 'jpg': case 'jpeg': case 'png': case 'gif': case 'webp':
          return <Image {...iconProps} />;
        case 'mp4': case 'mov': case 'avi': case 'webm':
          return <VideoFile {...iconProps} />;
        case 'pdf':
          return <Description {...iconProps} />;
        case 'zip': case 'rar': case '7z': case 'tar': case 'gz':
          return <InsertDriveFile {...iconProps} />;
        default:
          return <InsertDriveFile {...iconProps} />;
      }
    } catch (error) {
      console.warn('Error getting file icon:', error);
      return <InsertDriveFile sx={{ fontSize: 24 }} />;
    }
  };

  // Safe preview check function
  const canPreviewFile = (fileName) => {
    if (!fileName || typeof fileName !== 'string') {
      return false;
    }
    
    try {
      const fileType = getFileType(fileName);
      return fileType !== 'Archive';
    } catch (error) {
      console.warn('Error checking file preview:', error);
      return false;
    }
  };

  // Enhanced fullscreen function
  const handleFullscreenToggle = async () => {
    try {
      if (!document.fullscreenElement) {
        // Enter fullscreen
        if (containerRef.current) {
          await containerRef.current.requestFullscreen?.();
        } else {
          await document.documentElement.requestFullscreen?.();
        }
        setIsFullSize(true);
      } else {
        // Exit fullscreen
        await document.exitFullscreen?.();
        setIsFullSize(false);
      }
    } catch (error) {
      console.warn('Fullscreen not supported, using fallback:', error);
      // Fallback: just toggle the state for CSS-based fullscreen
      setIsFullSize(!isFullSize);
    }
  };

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullSize(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [setIsFullSize]);

  // Filter uploads based on search term
  useEffect(() => {
    const filtered = uploads.filter(upload => {
      if (!upload || !upload.fileName) return false;
      
      const matchesName = upload.fileName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDesc = upload.description && upload.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesName || matchesDesc;
    });
    setFilteredUploads(filtered);
  }, [searchTerm, uploads]);

  const handleCopy = (link) => {
    navigator.clipboard.writeText(link);
    toast.success('Link copied to clipboard!');
  };

  const handleOpenQr = (link) => {
    setCurrentQrLink(link);
    setQrOpen(true);
    handleMenuClose();
  };

  const handleCloseQr = () => {
    setQrOpen(false);
    setCurrentQrLink('');
  };

  const handleMenuOpen = (e, file) => {
    setAnchorEl(e.currentTarget);
    setSelectedFile(file);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedFile(null);
  };

  // Enhanced file viewing function - Navigate to FileViewerPage
  const handleOpenFile = (file) => {
    if (!file || !file.fileName) {
      toast.error('Invalid file');
      return;
    }
    
    const fileType = getFileType(file.fileName);
    
    // For ZIP files, show warning and don't open
    if (fileType === 'Archive') {
      toast.warning('ZIP files cannot be previewed. Please use the link to access.');
      handleMenuClose();
      return;
    }
    
    // For viewable files, navigate to FileViewerPage
    if (navigate && typeof navigate === 'function') {
      navigate(`/view?file=${encodeURIComponent(file.fileLink)}&name=${encodeURIComponent(file.fileName)}`);
    } else {
      window.location.href = `/view?file=${encodeURIComponent(file.fileLink)}&name=${encodeURIComponent(file.fileName)}`;
    }
    handleMenuClose();
  };

  const handleClose = () => {
    if (onClose && typeof onClose === 'function') {
      onClose();
    } else {
      // Navigate to Content page (homepage)
      if (navigate && typeof navigate === 'function') {
        navigate('/datatype');
      } else {
        window.location.href = '/datatype';
      }
    }
  };

  const handleDelete = async (uploadId) => {
    const deleted = uploads.find(u => u.id === uploadId);
    const newList = uploads.filter(u => u.id !== uploadId);
    setUploads(newList);

    let undo = false;
    toast(({ closeToast }) => (
      <Box display="flex" alignItems="center" gap={2}>
        <span>File moved to trash</span>
        <Button
          size="small"
          variant="outlined"
          onClick={() => {
            undo = true;
            setUploads([...newList, deleted]);
            closeToast();
          }}
        >
          UNDO
        </Button>
      </Box>
    ), { autoClose: 5000 });

    setTimeout(async () => {
      if (!undo) {
        try {
          await fetch(`http://localhost:8097/api/upload/delete/${uploadId}`, { method: 'DELETE' });
          onDelete?.();
          toast.success('File permanently deleted');
        } catch {
          setUploads([...newList, deleted]);
          toast.error('Failed to delete file from server');
        }
      }
    }, 5000);
  };

  const handleDescriptionSave = async (uploadId, newDesc) => {
    setEditingDescId(null);
    try {
      const response = await fetch(`http://localhost:8097/api/upload/update/${uploadId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: newDesc })
      });
      if (response.ok) {
        setUploads((prev) =>
          prev.map((u) => u.id === uploadId ? { ...u, description: newDesc } : u)
        );
        toast.success('Description updated successfully');
      } else {
        throw new Error();
      }
    } catch {
      toast.error('Failed to update description');
    }
  };

  useEffect(() => {
    // Ensure initialUploads is an array and has valid data
    const validUploads = Array.isArray(initialUploads) 
      ? initialUploads.filter(upload => upload && upload.id && upload.fileName)
      : [];
    setUploads(validUploads);
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      try {
        setSelectedTheme(JSON.parse(savedTheme));
      } catch {
        setSelectedTheme(COLOR_THEMES[0]);
      }
    }
  }, [initialUploads]);

  useEffect(() => {
    localStorage.setItem('theme', JSON.stringify(selectedTheme));
  }, [selectedTheme]);

  const renderGridView = () => (
    <Box sx={{
      overflowY: 'auto',
      flexGrow: 1,
      height: '100%',
      padding: 3,
      '&::-webkit-scrollbar': { display: 'none' },
      msOverflowStyle: 'none',
      scrollbarWidth: 'none',
    }}>
      <Box sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 3,
        justifyContent: 'flex-start'
      }}>
        {filteredUploads.map((upload) => {
          if (!upload || !upload.id) return null;
          
          const canPreview = canPreviewFile(upload.fileName);
          
          return (
            <Paper
              key={upload.id}
              elevation={2}
              sx={{
                height: qrOpen && currentQrLink === upload.fileLink ? 320 : 280,
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: selectedTheme.bg,
                borderRadius: 3,
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.12)'
                },
                position: 'relative',
                overflow: 'hidden',
                border: `1px solid ${selectedTheme.border}`,
                cursor: canPreview ? 'pointer' : 'default'
              }}
              onClick={() => canPreview && handleOpenFile(upload)}
            >
              {qrOpen && currentQrLink === upload.fileLink ? (
                <Box sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: 4,
                  height: '100%'
                }}>
                  <QRCodeSVG value={upload.fileLink} size={160} />
                  <Typography variant="body2" sx={{ mt: 2, mb: 1, fontWeight: 'medium' }}>
                    Scan to Access
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Tooltip title="Copy Link">
                      <IconButton
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(upload.fileLink);
                        }}
                        size="small"
                        sx={{ bgcolor: 'rgba(0,0,0,0.04)' }}
                      >
                        <ContentCopy fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Close QR">
                      <IconButton
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCloseQr();
                        }}
                        size="small"
                        sx={{ bgcolor: 'rgba(0,0,0,0.04)' }}
                      >
                        <Close fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
              ) : (
                <>
                  {/* File Preview Area */}
                  {upload.fileLink && upload.fileLink.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                    <CardMedia
                      component="img"
                      image={upload.fileLink}
                      alt={upload.fileName || 'File'}
                      sx={{
                        height: 140,
                        objectFit: 'cover',
                        borderBottom: `3px solid ${selectedTheme.border}`,
                      }}
                    />
                  ) : (
                    <Box sx={{
                      height: 140,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(255,255,255,0.5)',
                      borderBottom: `3px solid ${selectedTheme.border}`,
                    }}>
                      <Avatar sx={{
                        width: 60,
                        height: 60,
                        bgcolor: selectedTheme.icon,
                        color: 'white'
                      }}>
                        {getFileIcon(upload.fileName)}
                      </Avatar>
                    </Box>
                  )}

                  <CardContent sx={{ flexGrow: 1, p: 2, pb: 1 }}>
                    <Typography variant="h6" noWrap sx={{
                      fontSize: '0.95rem',
                      fontWeight: 'bold',
                      mb: 0.5
                    }}>
                      {upload.fileName || 'Unnamed File'}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Chip
                        label={getFileType(upload.fileName)}
                        size="small"
                        sx={{
                          backgroundColor: selectedTheme.border,
                          color: 'white',
                          fontWeight: 'medium',
                          fontSize: '0.7rem'
                        }}
                      />
                      {!canPreview && (
                        <Chip
                          label="Link Access"
                          size="small"
                          variant="outlined"
                          sx={{
                            fontSize: '0.6rem',
                            height: 20
                          }}
                        />
                      )}
                    </Box>

                    <Typography variant="body2" color="text.secondary" sx={{
                      fontSize: '0.8rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {upload.description || 'No description available'}
                    </Typography>
                  </CardContent>

                  <CardActions sx={{
                    justifyContent: 'space-between',
                    p: 2,
                    pt: 1,
                    borderTop: '1px solid rgba(0,0,0,0.05)'
                  }}>
                    <Typography variant="caption" color="text.secondary">
                      {upload.uploadTime ? new Date(upload.uploadTime).toLocaleDateString() : 'Unknown date'}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Tooltip title="Access File">
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenFile(upload);
                          }}
                          size="small"
                          sx={{ 
                            color: selectedTheme.icon,
                            '&:hover': { 
                              backgroundColor: 'rgba(0,0,0,0.04)',
                              transform: 'scale(1.1)'
                            }
                          }}
                        >
                          <OpenInNew fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="QR Code">
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenQr(upload.fileLink);
                          }}
                          size="small"
                          sx={{ 
                            '&:hover': { 
                              backgroundColor: 'rgba(0,0,0,0.04)',
                              transform: 'scale(1.1)'
                            }
                          }}
                        >
                          <QrCode fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="More options">
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMenuOpen(e, upload);
                          }}
                          size="small"
                          sx={{ 
                            '&:hover': { 
                              backgroundColor: 'rgba(0,0,0,0.04)',
                              transform: 'scale(1.1)'
                            }
                          }}
                        >
                          <MoreVert fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </CardActions>
                </>
              )}
            </Paper>
          );
        })}
      </Box>
    </Box>
  );

  const renderTableView = () => (
    <Box sx={{
      overflowY: 'auto',
      flex: 1,
      height: '100%',
      '&::-webkit-scrollbar': { display: 'none' },
      msOverflowStyle: 'none',
      scrollbarWidth: 'none',
    }}>
      <TableContainer
        component={Paper}
        sx={{
          maxHeight: '100%',
          '&::-webkit-scrollbar': { display: 'none' },
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        }}
      >
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell sx={{
                bgcolor: selectedTheme.icon,
                color: 'white',
                fontWeight: 'bold',
                fontSize: '0.9rem'
              }}>#</TableCell>
              <TableCell sx={{
                bgcolor: selectedTheme.icon,
                color: 'white',
                fontWeight: 'bold',
                fontSize: '0.9rem'
              }}>File Name</TableCell>
              <TableCell sx={{
                bgcolor: selectedTheme.icon,
                color: 'white',
                fontWeight: 'bold',
                fontSize: '0.9rem'
              }}>Type</TableCell>
              <TableCell sx={{
                bgcolor: selectedTheme.icon,
                color: 'white',
                fontWeight: 'bold',
                fontSize: '0.9rem'
              }}>Description</TableCell>
              <TableCell sx={{
                bgcolor: selectedTheme.icon,
                color: 'white',
                fontWeight: 'bold',
                fontSize: '0.9rem'
              }}>Uploaded</TableCell>
              <TableCell sx={{
                bgcolor: selectedTheme.icon,
                color: 'white',
                fontWeight: 'bold',
                fontSize: '0.9rem'
              }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUploads.map((upload, index) => {
              if (!upload || !upload.id) return null;
              
              const canPreview = canPreviewFile(upload.fileName);
              
              return (
                <TableRow
                  key={upload.id}
                  hover
                  sx={{
                    '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.03) !important' },
                    '&:nth-of-type(even)': { backgroundColor: 'rgba(0, 0, 0, 0.02)' },
                    cursor: canPreview ? 'pointer' : 'default'
                  }}
                  onClick={() => canPreview && handleOpenFile(upload)}
                >
                  <TableCell>{index + 1}</TableCell>
                  <TableCell sx={{ display: 'flex', alignItems: 'center', minWidth: 200 }}>
                    <Avatar sx={{
                      mr: 2,
                      bgcolor: selectedTheme.border,
                      color: selectedTheme.icon,
                      width: 32,
                      height: 32
                    }}>
                      {getFileIcon(upload.fileName)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {upload.fileName || 'Unnamed File'}
                      </Typography>
                      {!canPreview && (
                        <Typography variant="caption" color="text.secondary">
                          Link access only
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={getFileType(upload.fileName)}
                      size="small"
                      sx={{
                        backgroundColor: selectedTheme.border,
                        color: 'white',
                        fontWeight: 'medium'
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ minWidth: 200 }}>
                    {editingDescId === upload.id ? (
                      <TextField
                        value={editedDesc}
                        onChange={(e) => setEditedDesc(e.target.value)}
                        size="small"
                        onBlur={() => handleDescriptionSave(upload.id, editedDesc)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            handleDescriptionSave(upload.id, editedDesc);
                          }
                        }}
                        autoFocus
                        fullWidth
                        placeholder="Add a description..."
                      />
                    ) : (
                      <Typography
                        sx={{
                          cursor: 'pointer',
                          minHeight: '32px',
                          display: 'flex',
                          alignItems: 'center',
                          fontSize: '0.9rem',
                          '&:hover': { color: selectedTheme.icon }
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingDescId(upload.id);
                          setEditedDesc(upload.description || '');
                        }}
                      >
                        {upload.description || 'Click to add description...'}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {upload.uploadTime ? new Date(upload.uploadTime).toLocaleDateString() : 'Unknown'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {upload.uploadTime ? new Date(upload.uploadTime).toLocaleTimeString() : ''}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Tooltip title="Access File">
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenFile(upload);
                          }}
                          sx={{ color: selectedTheme.icon }}
                        >
                          <OpenInNew fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="More options">
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMenuOpen(e, upload);
                          }}
                        >
                          <MoreVert fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );

  const renderEmptyState = () => (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '60vh',
      textAlign: 'center',
      gap: 3
    }}>
      <img
        src="/no_files.png"
        alt="No files"
        style={{
          maxWidth: '300px',
          opacity: 0.7,
          filter: 'grayscale(0.3)'
        }}
      />
      <Box>
        <Typography variant="h5" color="text.secondary" gutterBottom>
          No files uploaded yet
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ opacity: 0.7 }}>
          Upload your first file to get started with secure sharing
        </Typography>
      </Box>
      <Button
        variant="contained"
        startIcon={<CloudUpload />}
        onClick={() => navigate?.('/upload')}
        sx={{
          bgcolor: selectedTheme.icon,
          '&:hover': { bgcolor: selectedTheme.border }
        }}
      >
        Upload Your First File
      </Button>
    </Box>
  );

  return (
    <Box
      ref={containerRef}
      sx={{
        height: isFullSize ? '100vh' : '90vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'background.default',
        ...(isFullSize && {
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 9999,
        })
      }}
    >
      {/* Header with AppBar for better fullscreen experience */}
      <AppBar
        position="static"
        elevation={1}
        sx={{
          backgroundColor: 'background.paper',
          color: 'text.primary',
          borderBottom: `1px solid ${selectedTheme.border}`
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight="bold">
            My Files {filteredUploads.length > 0 && `(${filteredUploads.length})`}
          </Typography>

          <Box display="flex" gap={1} alignItems="center">
            {/* Search Box */}
            <TextField
              size="small"
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />,
              }}
              sx={{
                width: 200,
                '& .MuiOutlinedInput-root': {
                  backgroundColor: 'background.default'
                }
              }}
            />

            {/* View Mode Toggle */}
            <Tooltip title={viewMode === 'grid' ? "Table View" : "Grid View"}>
              <IconButton
                onClick={() => setViewMode(viewMode === 'grid' ? 'table' : 'grid')}
                color={viewMode === 'grid' ? 'primary' : 'default'}
              >
                {viewMode === 'grid' ? <TableRows /> : <GridView />}
              </IconButton>
            </Tooltip>

            {/* Fullscreen Toggle */}
            <Tooltip title={isFullSize ? "Exit Fullscreen" : "Enter Fullscreen"}>
              <IconButton onClick={handleFullscreenToggle}>
                {isFullSize ? <FullscreenExit /> : <Fullscreen />}
              </IconButton>
            </Tooltip>

            {/* Close Button */}
            <Tooltip title="Close">
              <IconButton onClick={handleClose}>
                <Close />
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Theme Selector */}
      <Box sx={{
        p: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        backgroundColor: 'grey.50',
        borderBottom: `1px solid ${selectedTheme.border}`
      }}>
        <Typography variant="body2" color="text.secondary" fontWeight="medium">
          Theme:
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {COLOR_THEMES.map((theme, index) => (
            <Tooltip key={index} title={theme.name}>
              <Box
                onClick={() => setSelectedTheme(theme)}
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  backgroundColor: theme.border,
                  cursor: 'pointer',
                  border: selectedTheme === theme ? '3px solid #333' : '2px solid transparent',
                  boxShadow: selectedTheme === theme ? 2 : 0,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    transform: 'scale(1.1)'
                  }
                }}
              />
            </Tooltip>
          ))}
        </Box>

        {/* File Count */}
        {filteredUploads.length > 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ ml: 'auto' }}>
            Showing {filteredUploads.length} of {uploads.length} files
          </Typography>
        )}
      </Box>

      {/* Content Area */}
      <Box sx={{
        flex: 1,
        overflow: 'hidden',
        padding: isFullSize ? 2 : 1,
        '&::-webkit-scrollbar': { display: 'none' },
        msOverflowStyle: 'none',
        scrollbarWidth: 'none',
      }}>
        {filteredUploads.length === 0
          ? renderEmptyState()
          : (viewMode === 'grid' ? renderGridView() : renderTableView())
        }
      </Box>

      {/* QR Code Dialog */}
      <Dialog
        open={qrOpen}
        onClose={handleCloseQr}
        maxWidth="sm"
        fullWidth
      >
        <DialogContent sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          py: 4
        }}>
          <Typography variant="h6" gutterBottom>
            Scan to Access
          </Typography>
          <QRCodeSVG value={currentQrLink} size={200} />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2, mb: 3 }}>
            {selectedFile?.fileName || 'File'}
          </Typography>
          <Button
            variant="outlined"
            onClick={handleCloseQr}
            startIcon={<Close />}
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>

      {/* Enhanced File Options Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          elevation: 8,
          sx: {
            borderRadius: 2,
            minWidth: 200,
            overflow: 'visible',
            filter: 'drop-shadow(0px 8px 24px rgba(0,0,0,0.15))',
            '&:before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
      >
        {selectedFile && canPreviewFile(selectedFile.fileName) && (
          <MenuItem
            onClick={() => handleOpenFile(selectedFile)}
            sx={{
              py: 1.5,
              '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.08)' }
            }}
          >
            <ListItemIcon sx={{ color: 'primary.main', minWidth: 40 }}>
              <OpenInNew fontSize="small" />
            </ListItemIcon>
            <Typography variant="body2" fontWeight="medium">Open File</Typography>
          </MenuItem>
        )}

        <MenuItem
          onClick={() => selectedFile && handleOpenQr(selectedFile.fileLink)}
          sx={{
            py: 1.5,
            '&:hover': { backgroundColor: 'rgba(156, 39, 176, 0.08)' }
          }}
        >
          <ListItemIcon sx={{ color: 'secondary.main', minWidth: 40 }}>
            <QrCode fontSize="small" />
          </ListItemIcon>
          <Typography variant="body2" fontWeight="medium">QR Code</Typography>
        </MenuItem>

        <MenuItem
          onClick={() => { 
            if (selectedFile) {
              handleCopy(selectedFile.fileLink); 
            }
            handleMenuClose(); 
          }}
          sx={{
            py: 1.5,
            '&:hover': { backgroundColor: 'rgba(255, 152, 0, 0.08)' }
          }}
        >
          <ListItemIcon sx={{ color: 'warning.main', minWidth: 40 }}>
            <ContentCopy fontSize="small" />
          </ListItemIcon>
          <Typography variant="body2" fontWeight="medium">Copy Link</Typography>
        </MenuItem>

        <Divider sx={{ my: 1 }} />

        <MenuItem
          onClick={() => { 
            if (selectedFile) {
              handleDelete(selectedFile.id); 
            }
            handleMenuClose(); 
          }}
          sx={{
            py: 1.5,
            '&:hover': { backgroundColor: 'rgba(244, 67, 54, 0.08)' }
          }}
        >
          <ListItemIcon sx={{ color: 'error.main', minWidth: 40 }}>
            <Delete fontSize="small" />
          </ListItemIcon>
          <Typography variant="body2" fontWeight="medium" color="error.main">
            Delete File
          </Typography>
        </MenuItem>
      </Menu>
      
      {/* Toast Notifications */}
      <ToastContainer
        position="bottom-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </Box>
  );
};

export default MyUploadsPage;