export default function ChatWindow() {
  const messages = [
    { id: 1, sender: "User", text: "Hello Agent" },
    { id: 2, sender: "AI", text: "Hi! How can I help?" },
  ];

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        borderRadius: "8px",
      }}
    >
      {messages.map((msg) => (
        <div key={msg.id} style={{ marginBottom: "12px" }}>
          <strong>{msg.sender}:</strong> {msg.text}
        </div>
      ))}
    </div>
  );
}