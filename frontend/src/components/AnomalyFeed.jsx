import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { PROVIDER_META } from '../data/mockCloudData';

export default function AnomalyFeed({ anomalies }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h3>Early Warning Anomaly Alerts</h3>
          <p>Unusual CPU or billing behavior flagged before major impact</p>
        </div>
        <span className="pill pill-warn">{anomalies.length} Active</span>
      </div>

      {anomalies.length === 0 ? (
        <div className="empty-state">
          <CheckCircle2 size={28} />
          <p>No anomalies detected for the selected cloud filter.</p>
        </div>
      ) : (
        <div className="stack-list">
          {anomalies.map((alert) => {
            const meta = PROVIDER_META[alert.provider];
            return (
              <article key={alert.id} className={`alert-item severity-${alert.severity}`}>
                <div className="alert-top">
                  <div className="alert-badges">
                    <span
                      className="provider-badge"
                      style={{ color: meta.color, backgroundColor: meta.badgeBg }}
                    >
                      {alert.provider}
                    </span>
                    <span className={`severity-badge ${alert.severity}`}>
                      <AlertTriangle size={12} /> {alert.severity.toUpperCase()}
                    </span>
                  </div>
                  <span className="muted-time">
                    <Clock size={12} /> {alert.time}
                  </span>
                </div>
                <h4>{alert.title}</h4>
                <p className="alert-resource">Resource: {alert.resource}</p>
                <p className="alert-detail">{alert.detail}</p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
