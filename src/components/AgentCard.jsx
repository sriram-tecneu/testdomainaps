export default function AgentCard({
  name,
  role,
}) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "16px",
        borderRadius: "8px",
        marginBottom: "12px",
      }}
    >
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}