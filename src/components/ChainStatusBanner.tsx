import { useTodos } from "../hooks/useTodos";

export default function ChainStatusBanner() {
  const { chainStatus } = useTodos();

  if (chainStatus.isValid) {
    return null;
  }

  return (
    <section className="chain-alert" role="alert" aria-live="assertive">
      <strong>REDACTED / TAMPERED</strong>
      <span>{chainStatus.message}</span>
    </section>
  );
}
