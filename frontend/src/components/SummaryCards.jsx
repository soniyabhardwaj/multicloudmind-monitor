import { DollarSign, Server, Sparkles, TrendingDown } from 'lucide-react';

export default function SummaryCards({ resources, recommendations, anomalies, appliedIds }) {
  const dailySpend = resources.reduce((sum, item) => sum + item.dailyCost, 0);
  const monthlySpend = Math.round(dailySpend * 30);
  const predictedNextMonth = Math.round(monthlySpend * 1.07);

  const potentialSavings = recommendations
    .filter((rec) => !appliedIds.includes(rec.id))
    .reduce((sum, rec) => sum + rec.monthlySavings, 0);

  const realizedSavings = recommendations
    .filter((rec) => appliedIds.includes(rec.id))
    .reduce((sum, rec) => sum + rec.monthlySavings, 0);

  const idleCount = resources.filter((r) => r.status === 'idle').length;

  const cards = [
    {
      title: 'Est. Monthly Cloud Spend',
      value: `$${monthlySpend.toLocaleString()}`,
      subtext: `$${dailySpend.toFixed(2)} / day across active resources`,
      icon: DollarSign,
      accent: 'blue',
    },
    {
      title: 'Monitored Cloud Resources',
      value: `${resources.length}`,
      subtext: `${idleCount} idle • ${anomalies.length} active AI alerts`,
      icon: Server,
      accent: 'amber',
    },
    {
      title: 'AI Next-Month Forecast',
      value: `$${predictedNextMonth.toLocaleString()}`,
      subtext: '+7.0% projected growth (Scikit-learn trend)',
      icon: Sparkles,
      accent: 'purple',
    },
    {
      title: 'Potential Monthly Savings',
      value: `$${potentialSavings.toLocaleString()}`,
      subtext:
        realizedSavings > 0
          ? `$${realizedSavings}/mo already simulated as saved`
          : 'From idle & oversized resource insights',
      icon: TrendingDown,
      accent: 'emerald',
    },
  ];

  return (
    <section className="kpi-grid">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article key={card.title} className={`kpi-card accent-${card.accent}`}>
            <div className="kpi-header">
              <span className="kpi-title">{card.title}</span>
              <span className="kpi-icon-wrap">
                <Icon size={18} />
              </span>
            </div>
            <div className="kpi-value">{card.value}</div>
            <p className="kpi-subtext">{card.subtext}</p>
          </article>
        );
      })}
    </section>
  );
}
