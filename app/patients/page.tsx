"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePatientStore } from "@/components/providers/patient-store";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusPill } from "@/components/ui/status-pill";

export default function PatientsPage() {
  const { patients } = usePatientStore();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const matchesSearch =
        patient.fullName.toLowerCase().includes(search.toLowerCase()) ||
        patient.patientId.toLowerCase().includes(search.toLowerCase()) ||
        patient.phone.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || patient.status === statusFilter;
      const matchesGender = genderFilter === "All" || patient.gender === genderFilter;

      return matchesSearch && matchesStatus && matchesGender;
    });
  }, [genderFilter, patients, search, statusFilter]);

  return (
    <section className="stack-lg">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Patient records</p>
          <h1>Search, filter, and review profiles quickly.</h1>
        </div>
        <Link className="button button-primary" href="/register">
          New registration
        </Link>
      </div>

      <div className="toolbar panel">
        <label className="field">
          <span>Search patients</span>
          <input
            className="input"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, patient ID, or phone"
          />
        </label>
        <label className="field">
          <span>Status</span>
          <select
            className="input"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>All</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Follow-up</option>
          </select>
        </label>
        <label className="field">
          <span>Gender</span>
          <select
            className="input"
            value={genderFilter}
            onChange={(event) => setGenderFilter(event.target.value)}
          >
            <option>All</option>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
          </select>
        </label>
      </div>

      {filteredPatients.length === 0 ? (
        <EmptyState
          title="No matching patients"
          description="Adjust the filters or add a new patient to see results here."
          ctaHref="/register"
          ctaLabel="Register a patient"
        />
      ) : (
        <div className="table-shell panel">
          <table className="patient-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Age</th>
                <th>Contact</th>
                <th>Visit Type</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>
                    <div className="table-primary">
                      <strong>{patient.fullName}</strong>
                      <span>{patient.patientId}</span>
                    </div>
                  </td>
                  <td>{patient.age}</td>
                  <td>
                    <div className="table-primary">
                      <strong>{patient.phone}</strong>
                      <span>{patient.email}</span>
                    </div>
                  </td>
                  <td>{patient.visitType}</td>
                  <td>
                    <StatusPill status={patient.status} />
                  </td>
                  <td>
                    <Link className="text-link" href={`/patients/${patient.id}`}>
                      View details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
