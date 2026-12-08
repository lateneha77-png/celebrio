
package com.celebrio.celebrio_backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "staff_assignments")
public class StaffAssignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long bookingId;
    private String staffName;
    private String status = "Assigned";

    public StaffAssignment() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getBookingId() { return bookingId; }
    public void setBookingId(Long bookingId) {
        this.bookingId = bookingId;
    }

    public String getStaffName() { return staffName; }
    public void setStaffName(String staffName) {
        this.staffName = staffName;
    }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}

