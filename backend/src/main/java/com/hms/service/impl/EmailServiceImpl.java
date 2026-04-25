package com.hms.service.impl;

import com.hms.entity.Appointment;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

/**
 * EmailServiceImpl - sends emails for appointment confirmation and reminders.
 * Uses JavaMailSender (Spring's mail abstraction) configured with Gmail SMTP.
 */
@Service
@RequiredArgsConstructor
public class EmailServiceImpl {

    private final JavaMailSender mailSender;

    public void sendAppointmentConfirmation(Appointment appointment) throws Exception {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setTo(appointment.getPatient().getUser().getEmail());
        helper.setSubject("HMS - Appointment Confirmation #" + appointment.getAppointmentId());
        helper.setText(buildConfirmationEmail(appointment), true); // true = HTML

        mailSender.send(message);
    }

    public void sendAppointmentReminder(Appointment appointment) throws Exception {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setTo(appointment.getPatient().getUser().getEmail());
        helper.setSubject("HMS - Reminder: Tomorrow's Appointment");
        helper.setText(buildReminderEmail(appointment), true);

        mailSender.send(message);
    }

    private String buildConfirmationEmail(Appointment a) {
        return "<h2>Appointment Confirmed!</h2>" +
               "<p>Dear " + a.getPatient().getUser().getFullName() + ",</p>" +
               "<p>Your appointment has been booked.</p>" +
               "<ul>" +
               "<li><b>Doctor:</b> Dr. " + a.getDoctor().getUser().getFullName() + "</li>" +
               "<li><b>Date:</b> " + a.getAppointmentDate() + "</li>" +
               "<li><b>Time:</b> " + a.getAppointmentTime() + "</li>" +
               "<li><b>Reason:</b> " + a.getReasonForVisit() + "</li>" +
               "</ul>" +
               "<p>Please arrive 10 minutes early.</p>";
    }

    private String buildReminderEmail(Appointment a) {
        return "<h2>Reminder: Appointment Tomorrow</h2>" +
               "<p>Dear " + a.getPatient().getUser().getFullName() + ",</p>" +
               "<p>This is a reminder for your appointment tomorrow at " +
               a.getAppointmentTime() + " with Dr. " +
               a.getDoctor().getUser().getFullName() + ".</p>";
    }
}
