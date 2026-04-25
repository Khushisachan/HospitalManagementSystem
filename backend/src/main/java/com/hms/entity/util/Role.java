package com.hms.entity.util;

public enum Role {
    ADMIN,    // Hospital admin - manages doctors, departments, full access
    DOCTOR,   // Doctor - views their appointments, writes prescriptions
    PATIENT   // Patient - books appointments, views their records
}
