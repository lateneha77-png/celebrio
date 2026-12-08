package com.celebrio.celebrio_backend.controller;

import com.celebrio.celebrio_backend.entity.Booking;
import com.celebrio.celebrio_backend.entity.StaffAssignment;
import com.celebrio.celebrio_backend.repository.BookingRepository;
import com.celebrio.celebrio_backend.repository.StaffAssignmentRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/staff")
@CrossOrigin(origins = "*")
public class AdminStaffController {

    private final StaffAssignmentRepository repository;
    private final BookingRepository bookingRepository;

    public AdminStaffController(
            StaffAssignmentRepository repository,
            BookingRepository bookingRepository
    ) {
        this.repository = repository;
        this.bookingRepository = bookingRepository;
    }

    @GetMapping("/assignments")
    public List<StaffAssignment> getAllAssignments() {
        return repository.findAll();
    }

    @PostMapping("/assignments")
    public ResponseEntity<?> createAssignment(
            @RequestBody AssignmentRequest request
    ) {
        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElse(null);

        if (booking == null) {
            return ResponseEntity.badRequest()
                    .body("Booking not found");
        }

        if (request.getStaffEmail() == null ||
                request.getStaffEmail().isBlank()) {
            return ResponseEntity.badRequest()
                    .body("Staff email is required");
        }

        StaffAssignment assignment = new StaffAssignment();
        assignment.setBookingId(request.getBookingId());
        assignment.setStaffName(
                request.getStaffName() == null
                        ? request.getStaffEmail()
                        : request.getStaffName()
        );
        assignment.setStatus("Assigned");

        booking.setAssignedStaffEmail(request.getStaffEmail());
        booking.setWorkStatus("Not Started");

        bookingRepository.save(booking);

        return ResponseEntity.ok(repository.save(assignment));
    }

    @GetMapping("/assignments/staff/{staffName}")
    public List<StaffAssignment> getStaffAssignments(
            @PathVariable String staffName
    ) {
        return repository.findByStaffName(staffName);
    }

    @PutMapping("/assignments/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestBody StatusRequest request
    ) {
        StaffAssignment assignment = repository.findById(id)
                .orElse(null);

        if (assignment == null) {
            return ResponseEntity.notFound().build();
        }

        assignment.setStatus(request.getStatus());

        return ResponseEntity.ok(repository.save(assignment));
    }

    @DeleteMapping("/assignments/{id}")
    public ResponseEntity<Void> deleteAssignment(
            @PathVariable Long id
    ) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    public static class AssignmentRequest {
        private Long bookingId;
        private String staffName;
        private String staffEmail;

        public Long getBookingId() {
            return bookingId;
        }

        public void setBookingId(Long bookingId) {
            this.bookingId = bookingId;
        }

        public String getStaffName() {
            return staffName;
        }

        public void setStaffName(String staffName) {
            this.staffName = staffName;
        }

        public String getStaffEmail() {
            return staffEmail;
        }

        public void setStaffEmail(String staffEmail) {
            this.staffEmail = staffEmail;
        }
    }

    public static class StatusRequest {
        private String status;

        public StatusRequest() {}

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }
    }
}