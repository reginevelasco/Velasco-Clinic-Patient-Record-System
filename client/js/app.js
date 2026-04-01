import { patientApi, doctorApi, appointmentApi } from './api.js';

// DOM Elements
const sections = document.querySelectorAll('.content-section');
const navLinks = document.querySelectorAll('.nav-links li');
const sectionTitle = document.getElementById('section-title');

// Forms
const patientForm = document.getElementById('patient-form');
const doctorForm = document.getElementById('doctor-form');
const appointmentForm = document.getElementById('appointment-form');

// Lists
const patientList = document.getElementById('patient-list');
const doctorList = document.getElementById('doctor-list');
const appointmentList = document.getElementById('appointment-list');

// Selects
const aptPatientSelect = document.getElementById('apt_patient_id');
const aptDoctorSelect = document.getElementById('apt_doctor_id');

// Navigation Logic
navLinks.forEach(link => {
    link.onclick = () => {
        const targetSection = link.getAttribute('data-section');
        
        // Update Nav
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        // Update Sections
        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(`${targetSection}-section`).classList.add('active');

        // Update Title
        sectionTitle.innerText = link.innerText.trim() + ' Records';

        // Reset Patient Form if switching
        resetPatientForm();

        // Load Data
        loadDataForSection(targetSection);
    };
});

async function loadDataForSection(section) {
    switch(section) {
        case 'patients': loadPatients(); break;
        case 'doctors': loadDoctors(); break;
        case 'appointments': loadAppointments(); break;
    }
}

// --- PATIENTS ---
async function loadPatients() {
    try {
        const patients = await patientApi.getAll();
        patientList.innerHTML = '';
        patients.forEach(patient => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${patient.first_name} ${patient.last_name}</td>
                <td>${patient.dob ? new Date(patient.dob).toISOString().split('T')[0] : 'N/A'}</td>
                <td>${patient.phone || 'N/A'}</td>
                <td>${patient.email || 'N/A'}</td>
                <td>
                    <button class="btn-edit" data-id="${patient.patient_id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-delete" data-id="${patient.patient_id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            patientList.appendChild(row);
        });

        // Edit Event
        patientList.querySelectorAll('.btn-edit').forEach(btn => {
            btn.onclick = async () => {
                try {
                    const patient = await patientApi.getById(btn.dataset.id);
                    document.getElementById('patient_id').value = patient.patient_id;
                    document.getElementById('first_name').value = patient.first_name;
                    document.getElementById('last_name').value = patient.last_name;
                    document.getElementById('dob').value = patient.dob ? new Date(patient.dob).toISOString().split('T')[0] : '';
                    document.getElementById('phone').value = patient.phone || '';
                    document.getElementById('email').value = patient.email || '';
                    
                    document.getElementById('patient-form-title').innerText = 'Edit Patient';
                    document.getElementById('patient-submit-btn').innerText = 'Update Patient';
                    
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } catch (err) {
                    alert('Error loading patient data: ' + err.message);
                }
            };
        });

        // Delete Event
        patientList.querySelectorAll('.btn-delete').forEach(btn => {
            btn.onclick = async () => {
                if(confirm('Delete this patient?')) {
                    try {
                        await patientApi.delete(btn.dataset.id);
                        loadPatients();
                    } catch (err) {
                        alert('Error deleting patient: ' + err.message);
                    }
                }
            };
        });
    } catch (err) { 
        console.error(err);
        patientList.innerHTML = '<tr><td colspan="5" style="text-align:center; color:red;">Failed to load patients. Is the server running?</td></tr>';
    }
}

patientForm.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('patient_id').value;
    const data = {
        first_name: document.getElementById('first_name').value,
        last_name: document.getElementById('last_name').value,
        dob: document.getElementById('dob').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value
    };
    try {
        if (id) {
            await patientApi.update(id, data);
        } else {
            await patientApi.create(data);
        }
        resetPatientForm();
        loadPatients();
    } catch (err) {
        alert('Error saving patient: ' + err.message);
    }
};

function resetPatientForm() {
    patientForm.reset();
    document.getElementById('patient_id').value = '';
    document.getElementById('patient-form-title').innerText = 'Add New Patient';
    document.getElementById('patient-submit-btn').innerText = 'Add Patient';
}

// --- DOCTORS ---
async function loadDoctors() {
    try {
        const doctors = await doctorApi.getAll();
        doctorList.innerHTML = '';
        doctors.forEach(doc => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${doc.first_name} ${doc.last_name}</td>
                <td>${doc.specialization || 'N/A'}</td>
                <td>${doc.license_number || 'N/A'}</td>
                <td>
                    <button class="btn-delete" data-id="${doc.doctor_id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            doctorList.appendChild(row);
        });

        doctorList.querySelectorAll('.btn-delete').forEach(btn => {
            btn.onclick = async () => {
                if(confirm('Delete this doctor?')) {
                    await doctorApi.delete(btn.dataset.id);
                    loadDoctors();
                }
            };
        });
    } catch (err) { console.error(err); }
}

doctorForm.onsubmit = async (e) => {
    e.preventDefault();
    const data = {
        first_name: document.getElementById('doc_first_name').value,
        last_name: document.getElementById('doc_last_name').value,
        specialization: document.getElementById('specialization').value,
        license_number: document.getElementById('license_number').value
    };
    await doctorApi.create(data);
    doctorForm.reset();
    loadDoctors();
};

// --- APPOINTMENTS ---
async function loadAppointments() {
    try {
        // Load lists for selects
        const [patients, doctors, appointments] = await Promise.all([
            patientApi.getAll(),
            doctorApi.getAll(),
            appointmentApi.getAll()
        ]);

        // Populate Patient Select
        aptPatientSelect.innerHTML = '<option value="">Select Patient</option>';
        patients.forEach(p => {
            aptPatientSelect.innerHTML += `<option value="${p.patient_id}">${p.first_name} ${p.last_name}</option>`;
        });

        // Populate Doctor Select
        aptDoctorSelect.innerHTML = '<option value="">Select Doctor</option>';
        doctors.forEach(d => {
            aptDoctorSelect.innerHTML += `<option value="${d.doctor_id}">${d.first_name} ${d.last_name}</option>`;
        });

        // Populate Appointments Table
        appointmentList.innerHTML = '';
        appointments.forEach(a => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${a.patient_first} ${a.patient_last}</td>
                <td>${a.doctor_first} ${a.doctor_last}</td>
                <td>${new Date(a.appointment_datetime).toLocaleString()}</td>
                <td><span class="status-badge ${a.status.toLowerCase()}">${a.status}</span></td>
                <td>
                    <button class="btn-delete" data-id="${a.appointment_id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            appointmentList.appendChild(row);
        });

        appointmentList.querySelectorAll('.btn-delete').forEach(btn => {
            btn.onclick = async () => {
                if(confirm('Delete this appointment?')) {
                    await appointmentApi.delete(btn.dataset.id);
                    loadAppointments();
                }
            };
        });
    } catch (err) { console.error(err); }
}

appointmentForm.onsubmit = async (e) => {
    e.preventDefault();
    const data = {
        patient_id: aptPatientSelect.value,
        doctor_id: aptDoctorSelect.value,
        appointment_datetime: document.getElementById('appointment_datetime').value,
        status: document.getElementById('status').value
    };
    await appointmentApi.create(data);
    appointmentForm.reset();
    loadAppointments();
};

// Initial Load
loadPatients();
loadDoctors();
loadAppointments();
