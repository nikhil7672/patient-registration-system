import type { PatientRecord } from "@/lib/types";

export const samplePatients: PatientRecord[] = [
  {
    id: "p-1001",
    patientId: "PAT-1001",
    fullName: "Aarav Sharma",
    age: "34",
    gender: "Male",
    phone: "9876543210",
    email: "aarav.sharma@example.com",
    address: "12 Park Street, Kolkata",
    emergencyContact: "Riya Sharma · 9876500012",
    bloodGroup: "B+",
    visitType: "Follow-up",
    primaryConcern: "Post-surgery review and pain management follow-up.",
    allergies: "Penicillin",
    insuranceProvider: "Care Shield",
    assignedDoctor: "Dr. Rohan Mehta",
    registrationDate: "14 Apr 2026",
    status: "Follow-up",
    documents: [
      { name: "Government ID", type: "PDF / JPG", status: "Mock uploaded" },
      { name: "Insurance Card", type: "PDF / JPG", status: "Mock uploaded" }
    ]
  },
  {
    id: "p-1002",
    patientId: "PAT-1002",
    fullName: "Sana Iqbal",
    age: "27",
    gender: "Female",
    phone: "9823001456",
    email: "sana.iqbal@example.com",
    address: "88 MG Road, Bengaluru",
    emergencyContact: "Adeel Iqbal · 9823001450",
    bloodGroup: "O+",
    visitType: "First-time",
    primaryConcern: "Persistent migraine episodes over the past week.",
    allergies: "",
    insuranceProvider: "MediSure",
    assignedDoctor: "Dr. Neha Kapoor",
    registrationDate: "15 Apr 2026",
    status: "Pending",
    documents: [
      { name: "Government ID", type: "PDF / JPG", status: "Mock uploaded" },
      { name: "Insurance Card", type: "PDF / JPG", status: "Pending upload" }
    ]
  },
  {
    id: "p-1003",
    patientId: "PAT-1003",
    fullName: "Joseph Mathew",
    age: "46",
    gender: "Male",
    phone: "9811122233",
    email: "joseph.mathew@example.com",
    address: "5 Marine Drive, Kochi",
    emergencyContact: "Clara Mathew · 9811122200",
    bloodGroup: "A-",
    visitType: "Emergency",
    primaryConcern: "Chest discomfort and shortness of breath.",
    allergies: "Shellfish",
    insuranceProvider: "HealthWay",
    assignedDoctor: "Dr. Ananya Iyer",
    registrationDate: "15 Apr 2026",
    status: "Active",
    documents: [
      { name: "Government ID", type: "PDF / JPG", status: "Mock uploaded" },
      { name: "Insurance Card", type: "PDF / JPG", status: "Mock uploaded" }
    ]
  }
];
