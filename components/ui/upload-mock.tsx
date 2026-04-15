"use client";

import type { MockDocument } from "@/lib/types";

type UploadMockProps = {
  documents: MockDocument[];
  onUpdate: (documents: MockDocument[]) => void;
};

export function UploadMock({ documents, onUpdate }: UploadMockProps) {
  const markUploaded = (name: string) => {
    onUpdate(
      documents.map((document) =>
        document.name === name ? { ...document, status: "Mock uploaded" } : document
      )
    );
  };

  return (
    <div className="upload-zone">
      <p className="supporting-text">
        This is a mock upload experience for the assignment. It simulates document attachment states
        without backend storage.
      </p>
      <ul className="upload-list">
        {documents.map((document) => (
          <li key={document.name}>
            <strong>{document.name}</strong>
            <p>{document.type}</p>
            <div className="upload-actions">
              <span className="helper-text">{document.status}</span>
              <button
                className="button button-ghost"
                type="button"
                onClick={() => markUploaded(document.name)}
              >
                Mock upload
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
