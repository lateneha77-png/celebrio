package com.celebrio.celebrio_backend.controller;

import com.celebrio.celebrio_backend.entity.Booking;
import com.celebrio.celebrio_backend.repository.BookingRepository;

import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

/**
 * BookingPhotoController
 */
@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingPhotoController {

    private final BookingRepository bookingRepository;

    private final Path uploadFolder =
            Paths.get("uploads", "booking-photos").toAbsolutePath().normalize();

    public BookingPhotoController(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    @PostMapping("/{bookingId}/photos")
    public ResponseEntity<?> uploadPhoto(
            @PathVariable Long bookingId,
            @RequestParam("file") MultipartFile file) {

        try {
            Booking booking = bookingRepository.findById(bookingId)
                    .orElse(null);

            if (booking == null) {
                return ResponseEntity.badRequest().body("Booking not found");
            }

            if (file == null || file.isEmpty()) {
                return ResponseEntity.badRequest().body("Please select a photo");
            }

            if (file.getContentType() == null ||
                    !file.getContentType().startsWith("image/")) {
                return ResponseEntity.badRequest().body("Only image files are allowed");
            }

            Files.createDirectories(uploadFolder);

            String originalName = file.getOriginalFilename();
            String extension = "";

            if (originalName != null && originalName.contains(".")) {
                extension = originalName.substring(originalName.lastIndexOf("."));
            }

            String fileName = UUID.randomUUID() + extension;

            Path destination = uploadFolder.resolve(fileName).normalize();

            if (!destination.startsWith(uploadFolder)) {
                return ResponseEntity.badRequest().body("Invalid file name");
            }

            Files.copy(file.getInputStream(), destination);

            String photoUrl = "/api/bookings/" + bookingId
                    + "/photos/" + fileName;

            if (booking.getSetupPhotos() == null) {
                booking.setSetupPhotos(new java.util.ArrayList<>());
            }

            booking.getSetupPhotos().add(photoUrl);

            Booking savedBooking = bookingRepository.save(booking);

            return ResponseEntity.ok(savedBooking);

        } catch (IOException error) {
            return ResponseEntity.internalServerError()
                    .body("Photo upload failed");
        }
    }

    @GetMapping("/{bookingId}/photos/{fileName}")
    public ResponseEntity<Resource> getPhoto(
            @PathVariable Long bookingId,
            @PathVariable String fileName) {

        try {
            Booking booking = bookingRepository.findById(bookingId)
                    .orElse(null);

            if (booking == null || booking.getSetupPhotos() == null) {
                return ResponseEntity.notFound().build();
            }

            String photoUrl = "/api/bookings/" + bookingId
                    + "/photos/" + fileName;

            if (!booking.getSetupPhotos().contains(photoUrl)) {
                return ResponseEntity.notFound().build();
            }

            Path photoPath = uploadFolder.resolve(fileName).normalize();

            if (!photoPath.startsWith(uploadFolder) ||
                    !Files.exists(photoPath)) {
                return ResponseEntity.notFound().build();
            }

            Resource resource = new FileSystemResource(photoPath);

            String contentType = Files.probeContentType(photoPath);

            MediaType mediaType = contentType != null
                    ? MediaType.parseMediaType(contentType)
                    : MediaType.APPLICATION_OCTET_STREAM;

            return ResponseEntity.ok()
                    .contentType(mediaType)
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                    .body(resource);

        } catch (IOException error) {
            return ResponseEntity.internalServerError().build();
        }
    }

    public BookingRepository getBookingRepository() {
        return bookingRepository;
    }

    public Path getUploadFolder() {
        return uploadFolder;
    }
}