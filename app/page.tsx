"use client";

import Link from "next/link";
import { usePatientStore } from "@/components/providers/patient-store";
import { StatusPill } from "@/components/ui/status-pill";

export default function HomePage() {
  const { patients } = usePatientStore();

  const activeCount = patients.filter((patient) => patient.status === "Active").length;
  const recentPatients = patients.slice(0, 3);

  return (
    <section className="stack-xl">
      <div className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Frontend assignment submission</p>
          <h1>Designed for quick intake, clean records, and faster follow-up.</h1>
          <p className="hero-text">
            This module covers registration, list management, and patient detail review using
            reusable components, local state, validation, and mock upload interactions.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/register">
              Register a patient
            </Link>
            <Link className="button button-secondary" href="/patients">
              Browse patient list
            </Link>
          </div>
        </div>
        <div className="hero-card">
          <p>Total patients</p>
          <strong>{patients.length}</strong>
          <span>{activeCount} active records</span>
        </div>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <span>Registered today</span>
          <strong>04</strong>
          <p>Mock activity indicator for intake velocity.</p>
        </article>
        <article className="stat-card">
          <span>Documents pending</span>
          <strong>11</strong>
          <p>Highlights mock follow-up actions after registration.</p>
        </article>
        <article className="stat-card">
          <span>Patients in system</span>
          <strong>{patients.length}</strong>
          <p>Seeded sample records plus any new registrations.</p>
        </article>
      </div>

      <section className="panel stack-md">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Recent patients</p>
            <h2>Quick access to the latest records</h2>
          </div>
          <Link className="text-link" href="/patients">
            View all patients
          </Link>
        </div>
        <div className="patient-preview-grid">
          {recentPatients.map((patient) => (
            <Link className="patient-preview-card" href={`/patients/${patient.id}`} key={patient.id}>
              <div className="patient-preview-header">
                <div>
                  <h3>{patient.fullName}</h3>
                  <p>
                    {patient.patientId} · {patient.gender}
                  </p>
                </div>
                <StatusPill status={patient.status} />
              </div>
              <dl className="detail-pairs compact">
                <div>
                  <dt>Primary concern</dt>
                  <dd>{patient.primaryConcern}</dd>
                </div>
                <div>
                  <dt>Contact</dt>
                  <dd>{patient.phone}</dd>
                </div>
              </dl>
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}
