const API_URL = 'http://localhost:5000/api';

const createCrudObject = (resource) => ({
    async getAll() {
        const response = await fetch(`${API_URL}/${resource}`);
        if (!response.ok) throw new Error(`Failed to fetch ${resource}`);
        return await response.json();
    },

    async getById(id) {
        const response = await fetch(`${API_URL}/${resource}/${id}`);
        if (!response.ok) throw new Error(`Failed to fetch ${resource}`);
        return await response.json();
    },

    async create(data) {
        const response = await fetch(`${API_URL}/${resource}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error(`Failed to create ${resource}`);
        return await response.json();
    },

    async update(id, data) {
        const response = await fetch(`${API_URL}/${resource}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error(`Failed to update ${resource}`);
        return await response.json();
    },

    async delete(id) {
        const response = await fetch(`${API_URL}/${resource}/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error(`Failed to delete ${resource}`);
        return await response.json();
    }
});

export const patientApi = createCrudObject('patients');
export const doctorApi = createCrudObject('doctors');
export const appointmentApi = createCrudObject('appointments');
export const medicalRecordApi = createCrudObject('medical-records');
export const prescriptionApi = createCrudObject('prescriptions');
export const billingApi = createCrudObject('billing');
