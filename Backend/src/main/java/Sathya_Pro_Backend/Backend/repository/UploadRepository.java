package Sathya_Pro_Backend.Backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import Sathya_Pro_Backend.Backend.model.Upload;

public interface UploadRepository extends JpaRepository<Upload, Long> {
    List<Upload> findByCustRefNum(String custRefNum);
    
    // Count total files - Already available via JpaRepository
    // long count(); - This is inherited from JpaRepository
    
    // Count files by user
    long countByCustRefNum(String custRefNum);
    
    // Count files uploaded today (database-agnostic approach)
    @Query("SELECT COUNT(u) FROM Upload u WHERE DATE(u.uploadTime) = CURRENT_DATE")
    long countTodayUploads();
    
    // Count distinct users (active users)
    @Query("SELECT COUNT(DISTINCT u.custRefNum) FROM Upload u")
    long countDistinctUsers();
    
    // Get file type distribution (simplified approach)
    @Query("SELECT u.fileName FROM Upload u")
    List<String> findAllFileNames();
}