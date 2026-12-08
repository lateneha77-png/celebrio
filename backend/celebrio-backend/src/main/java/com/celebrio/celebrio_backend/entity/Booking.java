package com.celebrio.celebrio_backend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String phone;
    private String ownerEmail;

    private String event;
    private LocalDate eventDate;
    private String venue;
    private Integer guests;
    private String budget;

    private String theme;
    private String colors;
    private String ideas;
    private String customRequirements;

    private String status = "Pending";

    // Admin and Staff connection
    private String assignedStaffEmail;
    private String workStatus = "Not Started";
    private String adminInstructions;
    private String staffUpdate;

    // Completed staff tasks
    @ElementCollection
    @CollectionTable(
        name = "booking_completed_tasks",
        joinColumns = @JoinColumn(name = "booking_id")
    )
    @Column(name = "task_name")
    private List<String> completedTasks = new ArrayList<>();

    // Staff setup photos
    @ElementCollection
    @CollectionTable(
        name = "booking_setup_photos",
        joinColumns = @JoinColumn(name = "booking_id")
    )
    @Column(name = "photo_path")
    private List<String> setupPhotos = new ArrayList<>();

    // Payment details
    private Double agreedAmount = 0.0;
    private Double amountPaid = 0.0;
    private String paymentType;
    private String paymentStatus = "Unpaid";
    private String paymentPlan;

    // Payment history stored in a separate database table
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(
        name = "booking_payment_history",
        joinColumns = @JoinColumn(name = "booking_id")
    )
    @OrderColumn(name = "payment_order")
    private List<PaymentRecord> paymentHistory = new ArrayList<>();

    public Booking() {}

    @Embeddable
    public static class PaymentRecord {

        @Column(name = "payment_record_id")
        private Long id;

        @Column(name = "amount")
        private Double amount;

        @Column(name = "payment_type")
        private String type;

        @Column(name = "payment_date")
        private String date;

        @Column(name = "payment_date_iso")
        private String dateISO;

        public PaymentRecord() {}

        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public Double getAmount() {
            return amount;
        }

        public void setAmount(Double amount) {
            this.amount = amount;
        }

        public String getType() {
            return type;
        }

        public void setType(String type) {
            this.type = type;
        }

        public String getDate() {
            return date;
        }

        public void setDate(String date) {
            this.date = date;
        }

        public String getDateISO() {
            return dateISO;
        }

        public void setDateISO(String dateISO) {
            this.dateISO = dateISO;
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getOwnerEmail() {
        return ownerEmail;
    }

    public void setOwnerEmail(String ownerEmail) {
        this.ownerEmail = ownerEmail;
    }

    public String getEvent() {
        return event;
    }

    public void setEvent(String event) {
        this.event = event;
    }

    public LocalDate getEventDate() {
        return eventDate;
    }

    public void setEventDate(LocalDate eventDate) {
        this.eventDate = eventDate;
    }

    public String getVenue() {
        return venue;
    }

    public void setVenue(String venue) {
        this.venue = venue;
    }

    public Integer getGuests() {
        return guests;
    }

    public void setGuests(Integer guests) {
        this.guests = guests;
    }

    public String getBudget() {
        return budget;
    }

    public void setBudget(String budget) {
        this.budget = budget;
    }

    public String getTheme() {
        return theme;
    }

    public void setTheme(String theme) {
        this.theme = theme;
    }

    public String getColors() {
        return colors;
    }

    public void setColors(String colors) {
        this.colors = colors;
    }

    public String getIdeas() {
        return ideas;
    }

    public void setIdeas(String ideas) {
        this.ideas = ideas;
    }

    public String getCustomRequirements() {
        return customRequirements;
    }

    public void setCustomRequirements(String customRequirements) {
        this.customRequirements = customRequirements;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getAssignedStaffEmail() {
        return assignedStaffEmail;
    }

    public void setAssignedStaffEmail(String assignedStaffEmail) {
        this.assignedStaffEmail = assignedStaffEmail;
    }

    public String getWorkStatus() {
        return workStatus;
    }

    public void setWorkStatus(String workStatus) {
        this.workStatus = workStatus;
    }

    public String getAdminInstructions() {
        return adminInstructions;
    }

    public void setAdminInstructions(String adminInstructions) {
        this.adminInstructions = adminInstructions;
    }

    public String getStaffUpdate() {
        return staffUpdate;
    }

    public void setStaffUpdate(String staffUpdate) {
        this.staffUpdate = staffUpdate;
    }

    public List<String> getCompletedTasks() {
        return completedTasks;
    }

    public void setCompletedTasks(List<String> completedTasks) {
        this.completedTasks = completedTasks;
    }

    public List<String> getSetupPhotos() {
        return setupPhotos;
    }

    public void setSetupPhotos(List<String> setupPhotos) {
        this.setupPhotos = setupPhotos;
    }

    public Double getAgreedAmount() {
        return agreedAmount;
    }

    public void setAgreedAmount(Double agreedAmount) {
        this.agreedAmount = agreedAmount;
    }

    public Double getAmountPaid() {
        return amountPaid;
    }

    public void setAmountPaid(Double amountPaid) {
        this.amountPaid = amountPaid;
    }

    public String getPaymentType() {
        return paymentType;
    }

    public void setPaymentType(String paymentType) {
        this.paymentType = paymentType;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    public String getPaymentPlan() {
        return paymentPlan;
    }

    public void setPaymentPlan(String paymentPlan) {
        this.paymentPlan = paymentPlan;
    }

    public List<PaymentRecord> getPaymentHistory() {
        return paymentHistory;
    }

    public void setPaymentHistory(List<PaymentRecord> paymentHistory) {
        this.paymentHistory = paymentHistory != null
                ? paymentHistory
                : new ArrayList<>();
    }
}