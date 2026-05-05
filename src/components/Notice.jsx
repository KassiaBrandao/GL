export default function Notice() {
  return (
    <div className="notice" role="status" aria-live="polite">
      <span className="notice-dot" aria-hidden="true"></span>
      <span className="notice-text">
        <strong>em desenvolvimento.</strong>
        <span className="long">data de lançamento ainda não confirmada —</span>
        <em>anunciamos em breve.</em>
      </span>
    </div>
  );
}
