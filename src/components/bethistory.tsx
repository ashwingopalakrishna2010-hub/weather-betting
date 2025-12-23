interface BetHistoryProps {
  betHistory: Array<any>;
}

function BetHistory({ betHistory }: BetHistoryProps) {
  return (
    <ul>
      {betHistory.map((bet) => (
        <li key={crypto.randomUUID()}>
          {bet.amount} {bet.type} {bet.betTemp}°F
        </li>
      ))}
    </ul>
  );
}

export default BetHistory;
