export default function StatusComponent({ status, winner }) {
  return (
    <section className={`status${winner ? " winner" : ""}`}>
      {status}
    </section>
  );
}
