import AgentCard from "../../components/AgentCard";

export default function Agents() {
  return (
    <>
      <h2>Agents</h2>

      <AgentCard name="Support Agent" role="Customer Help" />
      <AgentCard name="Sales Agent" role="Lead Follow-up" />
    </>
  );
}