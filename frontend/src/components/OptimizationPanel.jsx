import { Check, Lightbulb, RotateCcw } from 'lucide-react';
import { PROVIDER_META } from '../data/mockCloudData';

export default function OptimizationPanel({ recommendations, appliedIds, onToggleApply }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h3>Cost Optimization Recommendations</h3>
          <p>Simple, human-readable actions to eliminate wasted cloud spend</p>
        </div>
        <span className="pill pill-success">Auto-Advisor</span>
      </div>

      {recommendations.length === 0 ? (
        <div className="empty-state">
          <Lightbulb size={28} />
          <p>All resources in this filter look well-sized!</p>
        </div>
      ) : (
        <div className="stack-list">
          {recommendations.map((rec) => {
            const meta = PROVIDER_META[rec.provider];
            const isApplied = appliedIds.includes(rec.id);
            return (
              <article key={rec.id} className={`rec-item ${isApplied ? 'applied' : ''}`}>
                <div className="rec-top">
                  <div className="alert-badges">
                    <span
                      className="provider-badge"
                      style={{ color: meta.color, backgroundColor: meta.badgeBg }}
                    >
                      {rec.provider}
                    </span>
                    <span className="impact-tag">{rec.impact}</span>
                  </div>
                  <span className="savings-amount">+${rec.monthlySavings}/mo</span>
                </div>

                <h4>{rec.issue}</h4>
                <p className="rec-resource">{rec.resource}</p>
                <p className="rec-action">{rec.action}</p>

                <div className="rec-footer">
                  <button
                    type="button"
                    className={`btn-action ${isApplied ? 'btn-applied' : ''}`}
                    onClick={() => onToggleApply(rec.id)}
                  >
                    {isApplied ? (
                      <>
                        <RotateCcw size={14} /> Undo Simulation
                      </>
                    ) : (
                      <>
                        <Check size={14} /> Apply Recommendation
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
