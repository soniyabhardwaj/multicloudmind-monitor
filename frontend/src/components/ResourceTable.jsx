import { Search } from 'lucide-react';
import { useState } from 'react';
import { PROVIDER_META } from '../data/mockCloudData';

export default function ResourceTable({ resources }) {
  const [query, setQuery] = useState('');

  const filtered = resources.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.service.toLowerCase().includes(query.toLowerCase()) ||
      r.region.toLowerCase().includes(query.toLowerCase()) ||
      r.provider.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="panel">
      <div className="panel-header table-header">
        <div>
          <h3>Unified Multi-Cloud Resource Inventory</h3>
          <p>Live & historical health, CPU, memory, and daily cost across AWS, Azure, and GCP</p>
        </div>
        <label className="search-box">
          <Search size={15} />
          <input
            type="text"
            placeholder="Search instance, service, region..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>Resource Name</th>
              <th>Service Type</th>
              <th>Region</th>
              <th>CPU</th>
              <th>Memory</th>
              <th>Daily Cost</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => {
              const meta = PROVIDER_META[item.provider];
              return (
                <tr key={item.id}>
                  <td>
                    <span
                      className="provider-badge"
                      style={{ color: meta.color, backgroundColor: meta.badgeBg }}
                    >
                      {item.provider}
                    </span>
                  </td>
                  <td>
                    <div className="res-name">{item.name}</div>
                    <div className="res-id">{item.id}</div>
                  </td>
                  <td>{item.service}</td>
                  <td>{item.region}</td>
                  <td>
                    <div className="metric-bar-cell">
                      <span>{item.cpu}%</span>
                      <div className="bar-track">
                        <div
                          className={`bar-fill ${
                            item.cpu > 85 ? 'fill-high' : item.cpu < 15 ? 'fill-idle' : 'fill-ok'
                          }`}
                          style={{ width: `${item.cpu}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="metric-bar-cell">
                      <span>{item.memory}%</span>
                      <div className="bar-track">
                        <div className="bar-fill fill-mem" style={{ width: `${item.memory}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="cost-cell">${item.dailyCost.toFixed(2)}/day</td>
                  <td>
                    <span className={`status-pill status-${item.status}`}>{item.status}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
