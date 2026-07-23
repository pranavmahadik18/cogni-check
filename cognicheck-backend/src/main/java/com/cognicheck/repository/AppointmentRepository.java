package com.cognicheck.repository;

import com.cognicheck.model.Appointment;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository extends MongoRepository<Appointment, String> {

    List<Appointment> findByPatientIdOrderByCreatedAtDesc(String patientId);

    List<Appointment> findByDoctorIdOrderByCreatedAtDesc(String doctorId);

    List<Appointment> findByStatus(String status);
}
