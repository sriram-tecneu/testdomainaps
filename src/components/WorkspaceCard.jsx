import { useNavigate } from "react-router-dom";

export default function WorkspaceCard({ name }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/c/${name}`)}
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        borderRadius: "8px",
        cursor: "pointer",
        marginBottom: "12px",
      }}
    >
      <h3>{name}</h3>
    </div>
  );
}