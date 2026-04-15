type StatusPillProps = {
  status: "Active" | "Pending" | "Follow-up";
};

export function StatusPill({ status }: StatusPillProps) {
  const className =
    status === "Active"
      ? "status-pill status-active"
      : status === "Pending"
        ? "status-pill status-pending"
        : "status-pill status-follow-up";

  return <span className={className}>{status}</span>;
}
