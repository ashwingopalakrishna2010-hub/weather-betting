import { useState, useEffect } from "react";

interface WeatherProps {
  balance: number;
  setBalance: (balance: number) => void;
  betHistory: Array<any>;
  setBetHistory: (betHistory: Array<any>) => void;
}

function Weather({
  balance,
  setBalance,
  betHistory,
  setBetHistory,
}: WeatherProps) {
  const [betType, setBetType] = useState("");
  const [comfirmedBet, setComfirmedBet] = useState("");
  const [betAmount, setBetAmount] = useState("");
  const [prediction, setPrediction] = useState<number | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const apiKey = "a59e6e68711041e7a3c233318252212";
        const city = "New York";

        const response = await fetch(
          `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=2&aqi=no&alerts=no`
        );
        const data = await response.json();
        const average = data.forecast.forecastday[1].day;
        setPrediction(Math.round(average.avgtemp_f));
      } catch (error) {
        console.error("WeatherAPI failed:", error);
      }
    }
    fetchData();
  }, []);

  function handleClick(bet: string) {
    console.log(bet);
    setBetType(bet);
    const newBalance = balance - Number(betAmount);
    setBalance(newBalance);
    setBetAmount("");
    setComfirmedBet(betAmount);
    if (betAmount !== "") {
      setBetHistory([
        ...betHistory,
        { amount: betAmount, type: bet, betTemp: prediction },
      ]);
    }
  }
  return (
    <div className="betWeather">
      <p className="betWeather-title">
        Bet On Tommorow's Predicted Average Temperature
      </p>
      <p className="betWeather-predicted">{prediction}°F</p>
      <input
        className="betWeather-input"
        type="number"
        placeholder="Enter your bet amount"
        value={betAmount}
        onChange={(e) => setBetAmount(e.target.value)}
      />
      <div className="betWeather-buttons">
        <button
          className="betWeather-button"
          id="over"
          onClick={() => handleClick("over")}
          disabled={Number(betAmount) > balance}
        >
          Over
        </button>
        <button
          className="betWeather-button"
          id="under"
          onClick={() => handleClick("under")}
          disabled={Number(betAmount) > balance}
        >
          Under
        </button>
      </div>
      <div className="comfirmedBet">
        {comfirmedBet === "" ? (
          <p>No bet placed</p>
        ) : (
          <p style={{ visibility: betType ? "visible" : "hidden" }}>
            You bet {comfirmedBet} on {betType} {prediction}°F
          </p>
        )}
      </div>
    </div>
  );
}

export default Weather;
