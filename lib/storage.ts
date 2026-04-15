import type { PatientFormValues, PatientRecord, PatientStatus } from "@/lib/types";

export const storageKey = "patient-registration-records";

export function validatePatientForm(values: PatientFormValues) {
  const errors: Record<string, string> = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  const age = Number(values.age);
  if (!values.age.trim()) {
    errors.age = "Age is required.";
  } else if (Number.isNaN(age) || age < 0 || age > 120) {
    errors.age = "Enter a valid age between 0 and 120.";
  }

  if (!/^\d{10}$/.test(values.phone.trim())) {
    errors.phone = "Phone number must be 10 digits.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.address.trim()) {
    errors.address = "Address is required.";
  }

  if (!values.emergencyContact.trim()) {
    errors.emergencyContact = "Emergency contact is required.";
  }

  if (!values.primaryConcern.trim()) {
    errors.primaryConcern = "Primary concern is required.";
  }

  return errors;
}

export function buildPatientRecord(values: PatientFormValues, patientCount: number): PatientRecord {
  const nextNumber = 1000 + patientCount + 1;
  const status: PatientStatus =
    values.visitType === "Emergency" ? "Active" : values.visitType === "Follow-up" ? "Follow-up" : "Pending";

  return {
    id: `p-${nextNumber}`,
    patientId: `PAT-${nextNumber}`,
    fullName: values.fullName.trim(),
    age: values.age.trim(),
    gender: values.gender,
    phone: values.phone.trim(),
    email: values.email.trim(),
    address: values.address.trim(),
    emergencyContact: values.emergencyContact.trim(),
    bloodGroup: values.bloodGroup,
    visitType: values.visitType,
    primaryConcern: values.primaryConcern.trim(),
    allergies: values.allergies.trim(),
    insuranceProvider: values.insuranceProvider.trim() || "Not provided",
    assignedDoctor: values.assignedDoctor,
    registrationDate: new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }),
    status,
    documents: values.documents
  };
}
