package Sathya_Pro_Backend.Backend.service;

import java.io.FileInputStream;
import java.io.IOException;
import java.net.URLConnection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.cloud.storage.BlobInfo;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.cloud.StorageClient;

import Sathya_Pro_Backend.Backend.model.Upload;
import Sathya_Pro_Backend.Backend.repository.UploadRepository;
import jakarta.annotation.PostConstruct;

@Service
public class UploadService {

    @Autowired
    private UploadRepository uploadRepository;

    @PostConstruct
    public void initFirebase() throws IOException {
        FileInputStream serviceAccount = new FileInputStream("src/main/resources/firebase-service-account.json");

        FirebaseOptions options = FirebaseOptions.builder()
                .setCredentials(GoogleCredentials.fromStream(serviceAccount))
                .setStorageBucket("form-validation-a6796.appspot.com")
                .build();

        if (FirebaseApp.getApps().isEmpty()) {
            FirebaseApp.initializeApp(options);
        }
    }

    public Upload saveFile(String fileName, byte[] fileData, String custRefNum, String description) throws IOException {
        String uuid = UUID.randomUUID().toString().replace("-", "").substring(0, 8);
        String blobName = "uploads/" + uuid + "-" + fileName;

        // Detect content type (with fallback for text-based formats)
        String contentType = URLConnection.guessContentTypeFromName(fileName);
        String lowerName = fileName.toLowerCase();

        if (lowerName.endsWith(".js") || lowerName.endsWith(".json") || lowerName.endsWith(".log")
                || lowerName.endsWith(".html") || lowerName.endsWith(".txt") || lowerName.endsWith(".csv")) {
            contentType = "text/plain";
        } else if (contentType == null) {
            contentType = "application/octet-stream";
        }

        // Set browser behavior: inline or download
        String contentDisposition = shouldDisplayInline(contentType)
                ? "inline; filename=\"" + fileName + "\""
                : "attachment; filename=\"" + fileName + "\"";

        BlobInfo blobInfo = BlobInfo.newBuilder(
                StorageClient.getInstance().bucket().getName(),
                blobName)
                .setContentType(contentType)
                .setContentDisposition(contentDisposition)
                .build();

        // Upload file
        StorageClient.getInstance().bucket().create(blobName, fileData, blobInfo.getContentType());

        // Generate public Firebase link
        String fileLink = "https://firebasestorage.googleapis.com/v0/b/"
                + StorageClient.getInstance().bucket().getName()
                + "/o/" + blobName.replace("/", "%2F") + "?alt=media";

        Upload upload = new Upload();
        upload.setFileName(fileName);
        upload.setFileLink(fileLink);
        upload.setCustRefNum(custRefNum);
        upload.setDescription(description);
        return uploadRepository.save(upload);
    }

    private boolean shouldDisplayInline(String contentType) {
        return contentType != null && (
                contentType.startsWith("text/") ||
                contentType.startsWith("image/") ||
                contentType.startsWith("video/") ||
                contentType.startsWith("audio/") ||
                contentType.equals("application/pdf")
        );
    }

    // ========== STATISTICS METHODS ==========
    
    public Map<String, Object> getSystemStats() {
        Map<String, Object> stats = new HashMap<>();
        
        try {
            long totalFiles = uploadRepository.count();
            long todayUploads = uploadRepository.countTodayUploads();
            long activeUsers = uploadRepository.countDistinctUsers();
            
            // Calculate uptime (you can make this dynamic later)
            double uptime = 99.9;
            
            stats.put("totalFiles", totalFiles);
            stats.put("todayUploads", todayUploads);
            stats.put("activeUsers", activeUsers);
            stats.put("uptime", uptime);
            stats.put("status", "success");
            
        } catch (Exception e) {
            stats.put("status", "error");
            stats.put("message", e.getMessage());
        }
        
        return stats;
    }
    
    public Map<String, Object> getUserStats(String custRefNum) {
        Map<String, Object> userStats = new HashMap<>();
        
        try {
            long userFileCount = uploadRepository.countByCustRefNum(custRefNum);
            List<Upload> userUploads = uploadRepository.findByCustRefNum(custRefNum);
            
            // Get user's last upload time
            String lastUpload = "Never";
            if (!userUploads.isEmpty()) {
                Upload last = userUploads.get(userUploads.size() - 1);
                lastUpload = last.getUploadTime().toString();
            }
            
            // Calculate file type distribution for user
            Map<String, Integer> fileTypes = new HashMap<>();
            for (Upload upload : userUploads) {
                String fileName = upload.getFileName();
                String extension = getFileExtension(fileName);
                fileTypes.put(extension, fileTypes.getOrDefault(extension, 0) + 1);
            }
            
            userStats.put("userFileCount", userFileCount);
            userStats.put("lastUpload", lastUpload);
            userStats.put("fileTypes", fileTypes);
            userStats.put("totalUploads", userUploads.size());
            userStats.put("status", "success");
            
        } catch (Exception e) {
            userStats.put("status", "error");
            userStats.put("message", e.getMessage());
        }
        
        return userStats;
    }
    
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> dashboardStats = new HashMap<>();
        
        try {
            long totalFiles = uploadRepository.count();
            long todayUploads = uploadRepository.countTodayUploads();
            long activeUsers = uploadRepository.countDistinctUsers();
            long totalUsers = activeUsers; // For now, same as active users
            
            // File type distribution - simplified approach
            List<String> allFileNames = uploadRepository.findAllFileNames();
            Map<String, Long> fileTypeDistribution = new HashMap<>();
            for (String fileName : allFileNames) {
                String extension = getFileExtension(fileName);
                fileTypeDistribution.put(extension, fileTypeDistribution.getOrDefault(extension, 0L) + 1);
            }
            
            dashboardStats.put("totalFiles", totalFiles);
            dashboardStats.put("todayUploads", todayUploads);
            dashboardStats.put("activeUsers", activeUsers);
            dashboardStats.put("totalUsers", totalUsers);
            dashboardStats.put("fileTypeDistribution", fileTypeDistribution);
            dashboardStats.put("uptime", 99.9);
            dashboardStats.put("status", "success");
            
        } catch (Exception e) {
            dashboardStats.put("status", "error");
            dashboardStats.put("message", e.getMessage());
        }
        
        return dashboardStats;
    }
    
    private String getFileExtension(String fileName) {
        int lastDotIndex = fileName.lastIndexOf('.');
        if (lastDotIndex > 0 && lastDotIndex < fileName.length() - 1) {
            return fileName.substring(lastDotIndex + 1).toLowerCase();
        }
        return "unknown";
    } 
}