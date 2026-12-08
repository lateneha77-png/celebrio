
package com.celebrio.celebrio_backend.repository;

import com.celebrio.celebrio_backend.entity.StaffAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StaffAssignmentRepository
        extends JpaRepository<StaffAssignment, Long> {

    List<StaffAssignment> findByStaffName(String staffName);

    List<StaffAssignment> findByBookingId(Long bookingId);
}

