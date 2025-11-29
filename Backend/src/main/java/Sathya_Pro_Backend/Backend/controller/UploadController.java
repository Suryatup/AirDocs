package Sathya_Pro_Backend.Backend.controller;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import Sathya_Pro_Backend.Backend.model.Upload;
import Sathya_Pro_Backend.Backend.repository.UploadRepository;
import Sathya_Pro_Backend.Backend.service.UploadService;

@RestController
@RequestMapping("/api/upload")
public class UploadController {

    @Autowired
    private UploadService uploadService;

    @Autowired
    private UploadRepository uploadRepository;

    // ... your existing endpoints remain exactly the same ...

    @PostMapping("/file")
    public ResponseEntity<String> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam("custRefNum") String custRefNum,
            @RequestParam("description") String description) {
        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body("File is empty.");
            }

            Upload upload = uploadService.saveFile(file.getOriginalFilename(), file.getBytes(), custRefNum, description);
            return ResponseEntity.ok("Access File: " + upload.getFileLink());

        } catch (IOException e) {
            return ResponseEntity.badRequest().body("Upload failed: " + e.getMessage());
        }
    }

    @GetMapping("/link/{custRefNum}")
    public ResponseEntity<String> getFileLink(@PathVariable String custRefNum) {
        List<Upload> uploads = uploadRepository.findByCustRefNum(custRefNum);
        if (!uploads.isEmpty()) {
            String link = uploads.get(uploads.size() - 1).getFileLink();
            return ResponseEntity.ok(link);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/all/{custRefNum}")
    public ResponseEntity<List<Upload>> getAllUserUploads(@PathVariable String custRefNum) {
        List<Upload> uploads = uploadRepository.findByCustRefNum(custRefNum);
        return ResponseEntity.ok(uploads);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<String> updateDescription(@PathVariable Long id, @RequestBody Upload updatedUpload) {
        return uploadRepository.findById(id).map(upload -> {
            upload.setDescription(updatedUpload.getDescription());
            uploadRepository.save(upload);
            return ResponseEntity.ok("Description updated");
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteUpload(@PathVariable Long id) {
        return uploadRepository.findById(id).map(upload -> {
            uploadRepository.delete(upload);
            return ResponseEntity.ok("Upload deleted successfully");
        }).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/restore")
    public ResponseEntity<Upload> restoreUpload(@RequestBody Upload upload) {
        Upload restored = uploadRepository.save(upload);
        return ResponseEntity.ok(restored);
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<Upload> getFile(@PathVariable Long id) {
        Optional<Upload> upload = uploadRepository.findById(id);
        return upload.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // ========== NEW STATISTICS ENDPOINTS ==========
    
    @GetMapping("/stats/system")
    public ResponseEntity<Map<String, Object>> getSystemStats() {
        Map<String, Object> stats = uploadService.getSystemStats();
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/stats/user/{custRefNum}")
    public ResponseEntity<Map<String, Object>> getUserStats(@PathVariable String custRefNum) {
        Map<String, Object> userStats = uploadService.getUserStats(custRefNum);
        return ResponseEntity.ok(userStats);
    }
    
    @GetMapping("/stats/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> dashboardStats = uploadService.getDashboardStats();
        return ResponseEntity.ok(dashboardStats);
    }
    
    @GetMapping("/count")
    public ResponseEntity<Long> getTotalFileCount() {
        long count = uploadRepository.count();
        return ResponseEntity.ok(count);
    }
    
    @GetMapping("/count/user/{custRefNum}")
    public ResponseEntity<Long> getUserFileCount(@PathVariable String custRefNum) {
        long count = uploadRepository.countByCustRefNum(custRefNum);
        return ResponseEntity.ok(count);
    }
    
    @GetMapping("/count/today")
    public ResponseEntity<Long> getTodayUploadCount() {
        long count = uploadRepository.countTodayUploads();
        return ResponseEntity.ok(count);
    }
    
    @GetMapping("/count/users")
    public ResponseEntity<Long> getActiveUserCount() {
        long count = uploadRepository.countDistinctUsers();
        return ResponseEntity.ok(count);
    }

}