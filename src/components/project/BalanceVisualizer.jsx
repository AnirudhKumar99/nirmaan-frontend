import { formatCurrency } from '../../utils/formatters';

export default function BalanceVisualizer({ sumReceivables, sumPayments }) {
  const netDifference = sumReceivables - sumPayments;
  const totalVolume = sumReceivables + sumPayments;
  const recPercent = totalVolume > 0 ? (sumReceivables / totalVolume) * 100 : 50;
  const payPercent = totalVolume > 0 ? (sumPayments / totalVolume) * 100 : 50;

  return (
    <div className="balance-visualizer-container">
      <div className="balance-bar-wrapper">
        <div className="balance-labels">
          <span className="label-receivables">Receivables</span>
          <span className={`balance-net-indicator ${netDifference > 0 ? 'text-green' : netDifference < 0 ? 'text-red' : ''}`}>
            {netDifference > 0
              ? `+ ${formatCurrency(Math.abs(netDifference))} Surplus`
              : netDifference < 0
                ? `- ${formatCurrency(Math.abs(netDifference))} Deficit`
                : `${formatCurrency(0)} Balanced`}
          </span>
          <span className="label-payments">Payments</span>
        </div>

        <div className="split-balance-bar">
          <div className="receivables-fill" style={{ width: `${recPercent}%` }} />
          <div className="payments-fill" style={{ width: `${payPercent}%` }} />
        </div>

        <div className="balance-bar-subtext">
          <span>{formatCurrency(sumReceivables)}</span>
          <span>{formatCurrency(sumPayments)}</span>
        </div>
      </div>
    </div>
  );
}
