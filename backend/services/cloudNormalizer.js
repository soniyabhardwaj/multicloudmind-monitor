/**
 * Normalizes provider-specific monitoring and billing payloads
 * (AWS CloudWatch, Azure Monitor, GCP Cloud Monitoring)
 * into one unified schema for MongoDB and the React dashboard.
 */

function deriveStatus(cpu, memory) {
  if (cpu <= 12 && memory <= 25) return 'idle';
  if (cpu >= 85 || memory >= 85) return 'warning';
  return 'healthy';
}

export function normalizeAwsMetric(raw) {
  const cpu = Math.round(raw.CPUUtilization);
  const memory = Math.round(raw.MemoryUtilization);
  return {
    id: raw.InstanceId,
    name: raw.Tags?.Name || raw.InstanceId,
    provider: 'AWS',
    service: raw.ServiceLabel,
    region: raw.Region,
    cpu,
    memory,
    dailyCost: Number(raw.BlendedCostUSD.toFixed(2)),
    status: deriveStatus(cpu, memory),
  };
}

export function normalizeAzureMetric(raw) {
  const cpu = Math.round(raw['Percentage CPU']);
  const memory = Math.round(raw['Memory Percentage']);
  return {
    id: raw.resourceId,
    name: raw.vmName,
    provider: 'Azure',
    service: raw.skuName,
    region: raw.location,
    cpu,
    memory,
    dailyCost: Number(raw.costInBillingCurrency.toFixed(2)),
    status: deriveStatus(cpu, memory),
  };
}

export function normalizeGcpMetric(raw) {
  const cpu = Math.round(raw['compute.googleapis.com/instance/cpu/utilization'] * 100);
  const memory = Math.round(raw['agent.googleapis.com/memory/percent_used']);
  return {
    id: raw.instance_id,
    name: raw.resource_name,
    provider: 'GCP',
    service: raw.machine_type,
    region: raw.zone,
    cpu,
    memory,
    dailyCost: Number(raw.net_cost_usd.toFixed(2)),
    status: deriveStatus(cpu, memory),
  };
}

export function normalizeCloudPayload(provider, rawRecord) {
  switch (provider) {
    case 'AWS':
      return normalizeAwsMetric(rawRecord);
    case 'Azure':
      return normalizeAzureMetric(rawRecord);
    case 'GCP':
      return normalizeGcpMetric(rawRecord);
    default:
      throw new Error(`Unsupported cloud provider: ${provider}`);
  }
}
