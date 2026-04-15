export type PatientStatus = "Active" | "Pending" | "Follow-up";

export type MockDocument = {
  name: string;
  type: string;
  status: string;
};

export type PatientRecord = {
  id: string;
  patientId: string;
  fullName: string;
  age: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  bloodGroup: string;
  visitType: string;
  primaryConcern: string;
  allergies: string;
  insuranceProvider: string;
  assignedDoctor: string;
  registrationDate: string;
  status: PatientStatus;
  documents: MockDocument[];
};

export type PatientFormValues = {
  fullName: string;
  age: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  bloodGroup: string;
  visitType: string;
  primaryConcern: string;
  allergies: string;
  insuranceProvider: string;
  assignedDoctor: string;
  documents: MockDocument[];
};
