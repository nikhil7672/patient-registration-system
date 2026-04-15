"use client";

import { PatientForm } from "@/components/patients/patient-form";

export default function RegisterPage() {
  return (
    <section className="grid-two-column">
      <div className="panel stack-md">
        <p className="eyebrow">Patient registration</p>
        <h1>Capture a complete profile in one flow.</h1>
        <p className="supporting-text">
          The form is designed to reduce missed details with inline validation, a structured
          layout, and a mock document upload section for future backend integration.
        </p>
        <div className="feature-list">
          <div>
            <strong>Usability</strong>
            <p>Grouping fields into identity, contact, medical context, and uploads.</p>
          </div>
          <div>
            <strong>Validation</strong>
            <p>Required fields, age and email checks, plus clear per-field error states.</p>
          </div>
          <div>
            <strong>Extensibility</strong>
            <p>Data is shaped for eventual API wiring without reworking the UI composition.</p>
          </div>
        </div>
      </div>
      <PatientForm />
    </section>
  );
}
