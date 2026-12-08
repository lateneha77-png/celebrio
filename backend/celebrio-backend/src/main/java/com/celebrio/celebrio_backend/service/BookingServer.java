
package com.celebrio.celebrio_backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.celebrio.celebrio_backend.entity.Booking;
import com.celebrio.celebrio_backend.repository.BookingRepository;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingServer {

    private final BookingRepository repository;
    private final ObjectMapper objectMapper;

    public BookingServer(
            BookingRepository repository,
            ObjectMapper objectMapper
    ) {
        this.repository = repository;
        this.objectMapper = objectMapper;
    }

    // Save a new booking
    @PostMapping
    public Booking addBooking(@RequestBody Booking booking) {
        if (booking.getStatus() == null || booking.getStatus().isBlank()) {
            booking.setStatus("Pending");
        }

        return repository.save(booking);
    }

    // Get all bookings
    @GetMapping
    public List<Booking> getBookings() {
        return repository.findAll();
    }

    // Get one booking by ID
    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update selected booking fields without clearing the other fields
    @PatchMapping("/{id}")
    public ResponseEntity<Booking> updateBooking(
            @PathVariable Long id,
            @RequestBody JsonNode changes
    ) {
        Optional<Booking> optionalBooking = repository.findById(id);

        if (optionalBooking.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        try {
            Booking booking = optionalBooking.get();

            objectMapper.readerForUpdating(booking).readValue(changes);

            return ResponseEntity.ok(repository.save(booking));

        } catch (Exception error) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Delete a booking
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
