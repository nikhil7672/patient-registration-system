"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { samplePatients } from "@/lib/sample-data";
import { buildPatientRecord, storageKey } from "@/lib/storage";
import type { PatientFormValues, PatientRecord } from "@/lib/types";

type PatientStoreValue = {
  patients: PatientRecord[];
  addPatient: (values: PatientFormValues) => PatientRecord;
};

const PatientStoreContext = createContext<PatientStoreValue | null>(null);

export function PatientStoreProvider({ children }: { children: React.ReactNode }) {
  const [patients, setPatients] = useState<PatientRecord[]>(samplePatients);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) {
      window.localStorage.setItem(storageKey, JSON.stringify(samplePatients));
      return;
    }

    try {
      const parsed = JSON.parse(stored) as PatientRecord[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        setPatients(parsed);
      }
    } catch {
      window.localStorage.setItem(storageKey, JSON.stringify(samplePatients));
    }
  }, []);

  const value = useMemo<PatientStoreValue>(
    () => ({
      patients,
      addPatient: (values) => {
        const nextPatient = buildPatientRecord(values, patients.length);
        const nextPatients = [nextPatient, ...patients];
        setPatients(nextPatients);
        window.localStorage.setItem(storageKey, JSON.stringify(nextPatients));
        return nextPatient;
      }
    }),
    [patients]
  );

  return <PatientStoreContext.Provider value={value}>{children}</PatientStoreContext.Provider>;
}

export function usePatientStore() {
  const context = useContext(PatientStoreContext);

  if (!context) {
    throw new Error("usePatientStore must be used inside PatientStoreProvider");
  }

  return context;
}
