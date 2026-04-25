package com.hms.entity.util;

public enum AppointmentStatus {
    PENDING,    // just booked, waiting for doctor confirmation
    CONFIRMED,  // doctor/admin confirmed
    COMPLETED,  // appointment done
    CANCELLED   // cancelled by patient or admin
}
