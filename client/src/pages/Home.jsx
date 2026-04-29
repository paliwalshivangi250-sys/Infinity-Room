import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>

      <h1>Welcome to Infinity Room</h1>

      <button onClick={() => navigate("/rooms")}>
        Enter Rooms
      </button>

    </div>
  );
}