import Balance from "./components/Balance";
import Weather from "./components/weather";
import RecentBetsButton from "./components/RecentBetsButton";
import { useState } from "react";
import BetHistory from "./components/bethistory";
import { Routes, Route } from "react-router-dom";

function App() {
  const [balance, setBalance] = useState(10000);
  const [betHistory, setBetHistory] = useState<any[]>([]);
  console.log(betHistory);

  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Balance balance={balance} />
              <Weather
                balance={balance}
                setBalance={setBalance}
                betHistory={betHistory}
                setBetHistory={setBetHistory}
              />
              <RecentBetsButton />
            </>
          }
        />
        <Route
          path="/betHistory"
          element={<BetHistory betHistory={betHistory} />}
        />
      </Routes>
    </div>
  );
}

export default App;
