import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PROVIDER_META } from '../data/mockCloudData';

export default function ChartsSection({
  utilizationSeries,
  costForecast,
  resources,
  providerFilter,
  showForecast = true,
}) {
  const providerTotals = ['AWS', 'Azure', 'GCP']
    .filter((p) => providerFilter === 'ALL' || providerFilter === p)
    .map((provider) => {
      const monthlyCost = Math.round(
        resources
          .filter((r) => r.provider === provider)
          .reduce((sum, r) => sum + r.dailyCost * 30, 0)
      );
      return {
        provider,
        cost: monthlyCost,
        color: PROVIDER_META[provider].color,
      };
    });

  const activeProviders =
    providerFilter === 'ALL' ? ['AWS', 'Azure', 'GCP'] : [providerFilter];

  return (
    <section className="charts-grid">
      <div className="panel">
        <div className="panel-header">
          <div>
            <h3>Unified CPU Utilization (%)</h3>
            <p>Normalized live & historical compute usage across clouds</p>
          </div>
          <span className="pill">Common Metric Format</span>
        </div>
        <div className="chart-box">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={utilizationSeries}>
              <defs>
                <linearGradient id="gradAWS" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF9900" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#FF9900" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradAzure" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradGCP" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34D399" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#34D399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="label" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} unit="%" domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid rgba(148,163,184,0.25)',
                  borderRadius: '10px',
                  color: '#f8fafc',
                }}
              />
              <Legend />
              {activeProviders.map((provider) => (
                <Area
                  key={provider}
                  type="monotone"
                  dataKey={provider}
                  stroke={PROVIDER_META[provider].color}
                  fill={`url(#grad${provider})`}
                  strokeWidth={2.2}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <h3>Monthly Spend by Provider</h3>
            <p>Estimated 30-day billing breakdown (USD)</p>
          </div>
          <span className="pill">Billing API</span>
        </div>
        <div className="chart-box">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={providerTotals} barSize={46}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="provider" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} unit="$" />
              <Tooltip
                formatter={(value) => [`$${value}/mo`, 'Estimated Spend']}
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid rgba(148,163,184,0.25)',
                  borderRadius: '10px',
                  color: '#f8fafc',
                }}
              />
              <Bar dataKey="cost" radius={[8, 8, 0, 0]}>
                {providerTotals.map((entry) => (
                  <Cell key={entry.provider} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {showForecast && (
        <div className="panel panel-wide">
          <div className="panel-header">
            <div>
              <h3>AI Cost Prediction & Anomaly Spike Detection</h3>
              <p>
                Solid line shows actual daily spend (notice the Day 11 spike); dashed line shows ML forecast
              </p>
            </div>
            <span className="pill pill-ai">Python ML Forecast</span>
          </div>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={costForecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} unit="$" />
                <Tooltip
                  formatter={(value) => (value ? [`$${value}/day`, 'Daily Spend'] : ['-', ''])}
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid rgba(148,163,184,0.25)',
                    borderRadius: '10px',
                    color: '#f8fafc',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="actual"
                  name="Actual Spend ($)"
                  stroke="#38BDF8"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                  connectNulls={false}
                />
                <Line
                  type="monotone"
                  dataKey="predicted"
                  name="AI Predicted Spend ($)"
                  stroke="#A855F7"
                  strokeWidth={2.5}
                  strokeDasharray="6 6"
                  dot={{ r: 4 }}
                  connectNulls={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </section>
  );
}
