interface BalanceProps {
  balance: number;
}
function Balance({ balance }: BalanceProps) {
  return (
    <div className="balance">
      <p className="balance-title">Your Balance</p>
      <p className="balance-amount">${balance}</p>
    </div>
  );
}

export default Balance;
