# Clinic Patient Record System API Documentation

## Base URL
`http://localhost:5000/api`

## Endpoints

### Patients (`/patients`)
- `GET /`: Get all patients.
- `GET /:id`: Get a specific patient by ID.
- `POST /`: Create a new patient.
- `PUT /:id`: Update a patient.
- `DELETE /:id`: Delete a patient.

### Doctors (`/doctors`)
- `GET /`: Get all doctors.
- `GET /:id`: Get a specific doctor by ID.
- `POST /`: Create a new doctor.
- `PUT /:id`: Update a doctor.
- `DELETE /:id`: Delete a doctor.

### Appointments (`/appointments`)
- `GET /`: Get all appointments (includes patient and doctor names).
- `GET /:id`: Get a specific appointment.
- `POST /`: Schedule a new appointment.
- `PUT /:id`: Update an appointment (date, status, etc.).
- `DELETE /:id`: Delete an appointment.

### Medical Records (`/medical-records`)
- `GET /`: Get all medical records.
- `GET /:id`: Get a specific medical record.
- `POST /`: Create a new medical record.
- `PUT /:id`: Update a medical record.
- `DELETE /:id`: Delete a medical record.

### Prescriptions (`/prescriptions`)
- `GET /`: Get all prescriptions.
- `GET /:id`: Get a specific prescription.
- `POST /`: Create a new prescription.
- `PUT /:id`: Update a prescription.
- `DELETE /:id`: Delete a prescription.

### Billing (`/billing`)
- `GET /`: Get all billing records.
- `GET /:id`: Get a specific bill.
- `POST /`: Create a new bill.
- `PUT /:id`: Update a bill (amount, status).
- `DELETE /:id`: Delete a bill record.
