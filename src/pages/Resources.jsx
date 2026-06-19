import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import cardsData from "../data/cardsData";

function Resources() {
  const [showResources, setShowResources] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/loginpage");
  };

  useEffect(() => {
    document.title = "Resources Page";
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="resources-container">
      <h1 className="resources-title">Resources</h1>

      <button onClick={handleLogout}>Logout</button>

      <h2>Time on page: {seconds} seconds</h2>

      <p className="resources-subtitle">Everything you need to learn & grow</p>

      <img src="/resources.png" alt="resources" className="resources-img" />
      <button
        className="resources-btn"
        onClick={() => setShowResources(!showResources)}
      >
        {showResources ? "Hide Resources" : "View Resources"}
      </button>

      {showResources && (
        <div className="resources-grid">
          {cardsData.map((person) => (
            <div
              key={person.id}
              className="resources-card"
              onClick={() => navigate(`/person/${person.id}`)}
            >
              <h3>{person.name}</h3>
              <p>ID: {person.id}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Resources;
