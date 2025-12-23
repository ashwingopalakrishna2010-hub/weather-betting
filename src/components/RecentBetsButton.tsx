import { useNavigate } from "react-router-dom";

function RecentBetsButton() {
  const navigate = useNavigate();
  return (
    <div className="recentBets-container">
      <button
        className="recentBetsButton"
        onClick={() => {
          navigate("/betHistory");
        }}
      >
        Recent Bets
      </button>
    </div>
  );
}

export default RecentBetsButton;
