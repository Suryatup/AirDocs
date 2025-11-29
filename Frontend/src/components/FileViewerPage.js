import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Typography,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  IconButton,
  Snackbar,
} from "@mui/material";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloseIcon from "@mui/icons-material/Close";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DescriptionIcon from "@mui/icons-material/Description";
import ArticleIcon from "@mui/icons-material/Article";
import TableChartIcon from "@mui/icons-material/TableChart";
import SlideshowIcon from "@mui/icons-material/Slideshow";

const MotionCard = motion(Card);

const FileViewerPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [fileLink, setFileLink] = useState("");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [fileContent, setFileContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [correctedFileLink, setCorrectedFileLink] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const file = queryParams.get("file");
    const name = queryParams.get("name");

    if (file) {
      const decodedFile = decodeURIComponent(file);
      const decodedName = name ? decodeURIComponent(name) : getFileNameFromUrl(decodedFile);

      setFileLink(decodedFile);
      setFileName(decodedName);

      // Fix the Firebase Storage URL format
      const correctedUrl = fixFirebaseUrl(decodedFile);
      setCorrectedFileLink(correctedUrl);

      // Load text files content
      if (getFileType(decodedName) === 'text') {
        loadTextFile(correctedUrl);
      } else {
        setLoading(false);
      }
    }
    else {
      setError("No file link provided.");
      setLoading(false);
    }
  }, [location]);

  // Fix Firebase Storage URL format
  const fixFirebaseUrl = (url) => {
    try {
      if (url.includes('firebasestorage.googleapis.com')) {
        const urlObj = new URL(url);
        const pathname = urlObj.pathname;

        const pathMatch = pathname.match(/\/o\/(.+)/);

        if (pathMatch) {
          const filePath = pathMatch[1];
          if (filePath.includes('/') && !filePath.includes('%2F')) {
            const encodedPath = filePath.replace(/\//g, '%2F');
            return `https://firebasestorage.googleapis.com/v0/b/form-validation-a6796.appspot.com/o/${encodedPath}?alt=media`;
          }
        }

        return url;
      }
      return url;
    } catch (error) {
      return url;
    }
  };

  const getFileNameFromUrl = (url) => {
    try {
      const urlObj = new URL(url);
      const pathname = urlObj.pathname;

      const matches = pathname.match(/\/o\/(?:uploads%2F|uploads\/)([^?]+)/);
      if (matches && matches[1]) {
        return decodeURIComponent(matches[1]);
      }

      return pathname.split('/').pop() || "file";
    } catch {
      return "file";
    }
  };

  const getFileType = (name) => {
    if (!name) return 'other';

    const ext = name.split('.').pop()?.toLowerCase();

    if (["png", "jpg", "jpeg", "gif", "bmp", "webp", "svg"].includes(ext)) return "image";
    if (["mp4", "webm", "ogg", "mov", "avi", "mkv"].includes(ext)) return "video";
    if (["pdf"].includes(ext)) return "pdf";
    if (["doc", "docx"].includes(ext)) return "document";
    if (["xls", "xlsx", "csv"].includes(ext)) return "spreadsheet";
    if (["ppt", "pptx"].includes(ext)) return "presentation";
    if (["txt", "js", "html", "css", "json", "xml", "md"].includes(ext)) return "text";
    if (["zip", "rar", "7z", "tar", "gz"].includes(ext)) return "archive";
    return "other";
  };

  const loadTextFile = async (url) => {
    try {
      const response = await fetch(url);
      if (response.ok) {
        const text = await response.text();
        setFileContent(text);
      } else {
        setFileContent(`Unable to load file content: ${response.status} ${response.statusText}`);
      }
    } catch (err) {
      setFileContent(`Unable to load file content: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Copy link to clipboard
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(correctedFileLink);
      setSnackbarMessage("File link copied to clipboard!");
      setSnackbarOpen(true);
    } catch (err) {
      setError("Failed to copy link to clipboard");
    }
  };

  const handleImageError = (e) => {
    setError("Failed to load file. The file may have been deleted or is not accessible.");
  };

  const handleOpenInNewTab = () => {
    if (correctedFileLink) {
      window.open(correctedFileLink, '_blank');
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const fileType = getFileType(fileName);

  const renderDocumentPreview = () => {
    return (
      <Box sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        color: "white",
        textAlign: "center",
        p: 4
      }}>
        <ArticleIcon sx={{ fontSize: 64, color: "#38bdf8", mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          Document Preview
        </Typography>
        <Typography variant="body1" sx={{ mb: 3, maxWidth: 500 }}>
          Word documents can be opened with Microsoft Word or other compatible applications.
        </Typography>
        <Box sx={{ display: "flex", gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button
            variant="outlined"
            onClick={handleCopyLink}
            startIcon={<ContentCopyIcon />}
          >
            Copy Link
          </Button>
        </Box>
      </Box>
    );
  };

  const renderFileContent = () => {
    if (loading) {
      return (
        <Box sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          color: "white"
        }}>
          <CircularProgress sx={{ color: "#38bdf8", mb: 2 }} />
          <Typography>Loading file...</Typography>
        </Box>
      );
    }

    if (error) {
      return (
        <Box sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          color: "white",
          textAlign: "center",
          p: 4
        }}>
          <Typography variant="h5" gutterBottom>
            Unable to Load File
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {error}
          </Typography>
          <Box sx={{ display: "flex", gap: 2, mt: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button
              variant="outlined"
              onClick={handleOpenInNewTab}
            >
              Open in New Tab
            </Button>
            <Button
              variant="outlined"
              onClick={handleCopyLink}
              startIcon={<ContentCopyIcon />}
            >
              Copy Link
            </Button>
          </Box>
        </Box>
      );
    }

    // Create proxy URL for all file types
    const proxyUrl = `http://localhost:8097/api/upload/serve-file?url=${encodeURIComponent(correctedFileLink)}`;

    switch (fileType) {
      case "image":
        return (
          <Box sx={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <motion.img
              src={proxyUrl}  // ← USING PROXY URL
              alt={fileName || "Image Preview"}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
              onError={(e) => {
                console.error("Proxy failed, falling back to direct URL");
                e.target.src = correctedFileLink;
              }}
              onLoad={() => {
                setLoading(false);
                setError("");
              }}
            />
          </Box>
        );

      case "video":
        return (
          <Box sx={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <motion.video
              src={proxyUrl}  // ← USING PROXY URL
              controls
              autoPlay
              loop
              muted
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
              onError={(e) => {
                console.error("Proxy failed, falling back to direct URL");
                e.target.src = correctedFileLink;
              }}
            />
          </Box>
        );

      case "pdf":
        return (
          <Box sx={{ width: "100%", height: "100%" }}>
            <iframe
              src={proxyUrl}  // ← USING PROXY URL
              title={fileName || "PDF Document"}
              width="100%"
              height="100%"
              style={{ border: 'none' }}
              onError={(e) => {
                console.error("Proxy failed, falling back to direct URL");
                e.target.src = correctedFileLink;
              }}
            />
          </Box>
        );

      case "document":
        return renderDocumentPreview();

      case "spreadsheet":
        return renderDocumentPreview();

      case "presentation":
        return renderDocumentPreview();

      case "text":
        return (
          <Box sx={{
            width: "100%",
            height: "100%",
            p: 3,
            backgroundColor: "white",
            overflow: "auto"
          }}>
            <Typography
              component="pre"
              sx={{
                whiteSpace: 'pre-wrap',
                fontFamily: 'monospace',
                fontSize: '0.875rem',
                margin: 0,
                color: 'black'
              }}
            >
              {fileContent || "No content available"}
            </Typography>
          </Box>
        );

      case "archive":
        return (
          <Box sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            color: "white",
            textAlign: "center",
            p: 4
          }}>
            <Typography variant="h5" gutterBottom>
              Archive File
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              ZIP and other archive files cannot be previewed in the browser.
            </Typography>
            <Button
              variant="outlined"
              onClick={handleCopyLink}
              startIcon={<ContentCopyIcon />}
            >
              Copy Link
            </Button>
          </Box>
        );

      default:
        return (
          <Box sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            color: "white",
            textAlign: "center",
            p: 4
          }}>
            <DescriptionIcon sx={{ fontSize: 64, color: "#38bdf8", mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              File Preview
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Online preview is not available for this file type.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
              <Button
                variant="outlined"
                onClick={handleOpenInNewTab}
              >
                Open Directly
              </Button>
              <Button
                variant="outlined"
                onClick={handleCopyLink}
                startIcon={<ContentCopyIcon />}
              >
                Copy Link
              </Button>
            </Box>
          </Box>
        );
    }
  };

  const getFileTypeDisplayName = () => {
    const typeMap = {
      image: "Image",
      video: "Video",
      pdf: "PDF",
      document: "Word Document",
      spreadsheet: "Excel Spreadsheet",
      presentation: "PowerPoint Presentation",
      text: "Text File",
      archive: "Archive File",
      other: "File"
    };
    return typeMap[fileType] || "File";
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <AppBar
        position="static"
        sx={{
          background: "rgba(15, 23, 42, 0.8)",
          backdropFilter: "blur(20px)",
        }}
      >
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => navigate(-1)}
            sx={{ mr: 2 }}
          >
            <ArrowBackIcon />
          </IconButton>

          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" noWrap>
              {fileName || "File Viewer"}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              {getFileTypeDisplayName()}
            </Typography>
          </Box>

          <Button
            color="inherit"
            onClick={handleCopyLink}
            startIcon={<ContentCopyIcon />}
            sx={{ mr: 1 }}
          >
            Copy Link
          </Button>

          <IconButton
            edge="end"
            color="inherit"
            onClick={() => navigate(-1)}
          >
            <CloseIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* File Content */}
      <Box sx={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "stretch",
        p: ["text", "pdf"].includes(fileType) ? 0 : 2
      }}>
        <MotionCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          sx={{
            width: "100%",
            maxWidth: 1200,
            borderRadius: ["text", "pdf"].includes(fileType) ? 0 : "12px",
            bgcolor: ["text", "pdf"].includes(fileType) ? "white" : "rgba(255,255,255,0.05)",
            border: ["text", "pdf"].includes(fileType) ? "none" : "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* File Preview Area */}
          <Box sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
            backgroundColor: ["text", "pdf"].includes(fileType) ? "white" : "transparent",
            minHeight: "400px"
          }}>
            {renderFileContent()}
          </Box>
        </MotionCard>
      </Box>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        message={snackbarMessage}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Box>
  );
};

export default FileViewerPage;