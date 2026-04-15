"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";
import { usePatientStore } from "@/components/providers/patient-store";
import { StatusPill } from "@/components/ui/status-pill";

type PatientDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default function PatientDetailPage({ params }: PatientDetailPageProps) {
  const { id } = use(params);
  const { patients } = usePatientStore();
  const patient = patients.find((entry) => entry.id === id);

  if (!patient) {
    notFound();
  }

  return (
    <section className="stack-lg">
      <div className="section-heading">
        <div>
          <Link className="text-link" href="/patients">
            Back to patient list
          </Link>
          <h1>{patient.fullName}</h1>
          <p className="supporting-text">
            {patient.patientId} · Registered on {patient.registrationDate}
          </p>
        </div>
        <StatusPill status={patient.status} />
      </div>

      <div className="detail-grid">
        <article className="panel stack-md">
          <h2>Patient summary</h2>
          <dl className="detail-pairs">
            <div>
              <dt>Age</dt>
              <dd>{patient.age}</dd>
            </div>
            <div>
              <dt>Gender</dt>
              <dd>{patient.gender}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{patient.phone}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{patient.email}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>{patient.address}</dd>
            </div>
            <div>
              <dt>Emergency contact</dt>
              <dd>{patient.emergencyContact}</dd>
            </div>
          </dl>
        </article>

        <article className="panel stack-md">
          <h2>Clinical context</h2>
          <dl className="detail-pairs">
            <div>
              <dt>Blood group</dt>
              <dd>{patient.bloodGroup}</dd>
            </div>
            <div>
              <dt>Visit type</dt>
              <dd>{patient.visitType}</dd>
            </div>
            <div>
              <dt>Primary concern</dt>
              <dd>{patient.primaryConcern}</dd>
            </div>
            <div>
              <dt>Allergies</dt>
              <dd>{patient.allergies || "No known allergies"}</dd>
            </div>
            <div>
              <dt>Insurance</dt>
              <dd>{patient.insuranceProvider}</dd>
            </div>
            <div>
              <dt>Assigned doctor</dt>
              <dd>{patient.assignedDoctor}</dd>
            </div>
          </dl>
        </article>
      </div>

      <article className="panel stack-md">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Uploaded documents</p>
            <h2>Mock document checklist</h2>
          </div>
        </div>
        <div className="document-list">
          {patient.documents.map((document) => (
            <div className="document-card" key={document.name}>
              <strong>{document.name}</strong>
              <span>{document.type}</span>
              <p>{document.status}</p>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
