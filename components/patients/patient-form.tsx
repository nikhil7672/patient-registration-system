"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { usePatientStore } from "@/components/providers/patient-store";
import { UploadMock } from "@/components/ui/upload-mock";
import { validatePatientForm } from "@/lib/storage";
import type { PatientFormValues } from "@/lib/types";

const initialValues: PatientFormValues = {
  fullName: "",
  age: "",
  gender: "Female",
  phone: "",
  email: "",
  address: "",
  emergencyContact: "",
  bloodGroup: "O+",
  visitType: "First-time",
  primaryConcern: "",
  allergies: "",
  insuranceProvider: "",
  assignedDoctor: "Dr. Neha Kapoor",
  documents: [
    { name: "Government ID", type: "PDF / JPG", status: "Mock uploaded" },
    { name: "Insurance Card", type: "PDF / JPG", status: "Pending upload" }
  ]
};

export function PatientForm() {
  const router = useRouter();
  const { addPatient } = usePatientStore();
  const [values, setValues] = useState<PatientFormValues>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: keyof PatientFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validatePatientForm(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const patient = addPatient(values);
    setValues(initialValues);
    router.push(`/patients/${patient.id}`);
  };

  return (
    <form className="panel form-card" onSubmit={handleSubmit}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">New patient form</p>
          <h2>Registration details</h2>
        </div>
      </div>

      <fieldset className="fieldset">
        <legend>Identity</legend>
        <div className="field-grid">
          <FormField
            label="Full name"
            value={values.fullName}
            error={errors.fullName}
            onChange={(value) => handleChange("fullName", value)}
            placeholder="Enter patient full name"
          />
          <FormField
            label="Age"
            value={values.age}
            error={errors.age}
            onChange={(value) => handleChange("age", value)}
            placeholder="Enter age"
            type="number"
          />
          <SelectField
            label="Gender"
            value={values.gender}
            onChange={(value) => handleChange("gender", value)}
            options={["Female", "Male", "Other"]}
          />
          <SelectField
            label="Blood group"
            value={values.bloodGroup}
            onChange={(value) => handleChange("bloodGroup", value)}
            options={["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]}
          />
        </div>
      </fieldset>

      <fieldset className="fieldset">
        <legend>Contact information</legend>
        <div className="field-grid">
          <FormField
            label="Phone number"
            value={values.phone}
            error={errors.phone}
            onChange={(value) => handleChange("phone", value)}
            placeholder="10-digit mobile number"
          />
          <FormField
            label="Email address"
            value={values.email}
            error={errors.email}
            onChange={(value) => handleChange("email", value)}
            placeholder="patient@example.com"
            type="email"
          />
          <FormField
            label="Emergency contact"
            value={values.emergencyContact}
            error={errors.emergencyContact}
            onChange={(value) => handleChange("emergencyContact", value)}
            placeholder="Name and phone"
          />
          <FormField
            label="Insurance provider"
            value={values.insuranceProvider}
            onChange={(value) => handleChange("insuranceProvider", value)}
            placeholder="Optional"
          />
        </div>
        <TextAreaField
          label="Address"
          value={values.address}
          error={errors.address}
          onChange={(value) => handleChange("address", value)}
          placeholder="Street, city, state, postal code"
        />
      </fieldset>

      <fieldset className="fieldset">
        <legend>Visit details</legend>
        <div className="field-grid">
          <SelectField
            label="Visit type"
            value={values.visitType}
            onChange={(value) => handleChange("visitType", value)}
            options={["First-time", "Follow-up", "Emergency"]}
          />
          <SelectField
            label="Assigned doctor"
            value={values.assignedDoctor}
            onChange={(value) => handleChange("assignedDoctor", value)}
            options={["Dr. Neha Kapoor", "Dr. Rohan Mehta", "Dr. Ananya Iyer"]}
          />
        </div>
        <TextAreaField
          label="Primary concern"
          value={values.primaryConcern}
          error={errors.primaryConcern}
          onChange={(value) => handleChange("primaryConcern", value)}
          placeholder="Briefly describe symptoms or reason for visit"
        />
        <TextAreaField
          label="Allergies"
          value={values.allergies}
          onChange={(value) => handleChange("allergies", value)}
          placeholder="List known allergies, if any"
        />
      </fieldset>

      <fieldset className="fieldset">
        <legend>Documents</legend>
        <UploadMock
          documents={values.documents}
          onUpdate={(documents) => setValues((current) => ({ ...current, documents }))}
        />
      </fieldset>

      <div className="upload-actions">
        <button className="button button-primary" type="submit">
          Save patient record
        </button>
        <button className="button button-ghost" type="button" onClick={() => setValues(initialValues)}>
          Reset form
        </button>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  type?: "text" | "email" | "number";
};

function FormField({ label, value, onChange, placeholder, error, type = "text" }: FieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        className={`input ${error ? "input-error" : ""}`.trim()}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <span className="error-text">{error}</span> : null}
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <select className="input" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  error
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea
        className={`textarea ${error ? "input-error" : ""}`.trim()}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <span className="error-text">{error}</span> : null}
    </label>
  );
}
