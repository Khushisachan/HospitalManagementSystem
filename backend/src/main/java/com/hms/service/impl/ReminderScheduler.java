package com.hms.service.impl;

import com.hms.entity.Appointment;
import com.hms.entity.util.AppointmentStatus;
import com.hms.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

/**
 * ReminderScheduler - a background job that automatically sends reminder emails.
 *
 * @Scheduled(cron = "0 0 9 * * *") means: run every day at 9:00 AM
 * Cron format: second minute hour day-of-month month day-of-week
 *
 * It finds all CONFIRMED appointments for tomorrow and emails each patient.
 */
@Service
@RequiredArgsConstructor
public class ReminderScheduler {

    private final AppointmentRepository appointmentRepository;
    private final EmailServiceImpl emailService;

    @Scheduled(cron = "0 0 9 * * *") // Every day at 9:00 AM
    public void sendTomorrowReminders() {
        LocalDate tomorrow = LocalDate.now().plusDays(1);

        // Get all appointments scheduled for tomorrow that are CONFIRMED
        List<Appointment> tomorrowAppointments = appointmentRepository.findAll()
                .stream()
                .filter(a -> a.getAppointmentDate().equals(tomorrow))
                .filter(a -> a.getStatus() == AppointmentStatus.CONFIRMED)
                .toList();

        for (Appointment appointment : tomorrowAppointments) {
            try {
                emailService.sendAppointmentReminder(appointment);
                System.out.println("Reminder sent for appointment: " + appointment.getAppointmentId());
            } catch (Exception e) {
                System.err.println("Reminder email failed: " + e.getMessage());
            }
        }
    }
}
