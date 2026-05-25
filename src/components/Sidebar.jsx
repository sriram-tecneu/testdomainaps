import { NavLink, useParams } from "react-router-dom";

export default function Sidebar() {
  const { workspaceId } = useParams();

  const menu = [
    "workspaces",
    "chat",
    "agents",
    "knowledge",
    "settings",
  ];

  return (
    <div style={{ width: "220px", background: "#111", color: "#fff", padding: "20px" }}>
      <h2>{workspaceId}</h2>

      {menu.map((item) => (
        <div key={item} style={{ margin: "12px 0" }}>
          <NavLink
            to={`/c/${workspaceId}/${item}`}
            style={{ color: "white", textDecoration: "none" }}
          >
            {item}
          </NavLink>
        </div>
      ))}
    </div>
  );
}