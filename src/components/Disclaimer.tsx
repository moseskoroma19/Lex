export function Disclaimer({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="text-xs text-muted">
        This is AI-generated legal information, not legal advice. This service is not a lawyer and does not create a lawyer-client
        relationship. Check important decisions with a licensed practitioner.
      </p>
    );
  }
  return (
    <p role="note" className="text-sm text-muted">
      This service is not a lawyer and
      using it does not create a lawyer-client relationship. Laws change and every situation is different, so confirm
      anything important with a licensed practitioner in your jurisdiction.
    </p>
  );
}
