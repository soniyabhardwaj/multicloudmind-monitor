import {
  CloudWatchClient,
  GetMetricStatisticsCommand,
} from '@aws-sdk/client-cloudwatch';
import { DescribeInstancesCommand, EC2Client } from '@aws-sdk/client-ec2';

const region = process.env.AWS_REGION || 'ap-southeast-2';

const ec2Client = new EC2Client({ region });
const cwClient = new CloudWatchClient({ region });

async function getInstanceMetric(instanceId, metricName, namespace = 'AWS/EC2') {
  const endTime = new Date();
  const startTime = new Date(endTime.getTime() - 60 * 60 * 1000); // Last 1 hour

  const command = new GetMetricStatisticsCommand({
    Namespace: namespace,
    MetricName: metricName,
    Dimensions: [{ Name: 'InstanceId', Value: instanceId }],
    StartTime: startTime,
    EndTime: endTime,
    Period: 3600,
    Statistics: ['Average'],
  });

  try {
    const response = await cwClient.send(command);
    const datapoints = response.Datapoints || [];
    if (datapoints.length === 0) return 0;
    const latest = datapoints.sort((a, b) => b.Timestamp - a.Timestamp)[0];
    return Math.round(latest.Average || 0);
  } catch {
    return 0;
  }
}

export async function fetchAwsResources() {
  try {
    const describeCommand = new DescribeInstancesCommand({
      Filters: [{ Name: 'instance-state-name', Values: ['running', 'stopped'] }],
    });

    const response = await ec2Client.send(describeCommand);
    const instances = [];

    for (const reservation of response.Reservations || []) {
      for (const instance of reservation.Instances || []) {
        const nameTag = instance.Tags?.find((t) => t.Key === 'Name');
        const instanceId = instance.InstanceId;
        const instanceName = nameTag?.Value || instanceId;
        const instanceType = instance.InstanceType || 't2.micro';
        const az = instance.Placement?.AvailabilityZone || region;

        // Fetch real CloudWatch metrics
        const cpu = await getInstanceMetric(instanceId, 'CPUUtilization');
        const networkIn = await getInstanceMetric(instanceId, 'NetworkIn');

        // Estimate memory (CloudWatch needs agent; default to simulated value)
        const memory = cpu > 0 ? Math.min(95, cpu + Math.round(Math.random() * 15 + 10)) : 0;

        const state = instance.State?.Name || 'unknown';
        let status = 'healthy';
        if (state === 'stopped' || cpu <= 5) status = 'idle';
        else if (cpu >= 85) status = 'warning';

        // Cost estimate: t2.micro = ~$0.014/hr, t3.medium = ~$0.052/hr etc.
        const hourlyRates = {
          't2.micro': 0.014,
          't2.small': 0.028,
          't2.medium': 0.056,
          't3.micro': 0.012,
          't3.small': 0.026,
          't3.medium': 0.052,
          't3.large': 0.104,
        };
        const dailyCost = Number(((hourlyRates[instanceType] || 0.05) * 24).toFixed(2));

        instances.push({
          id: instanceId,
          name: instanceName,
          provider: 'AWS',
          service: `EC2 (${instanceType})`,
          region: az,
          cpu,
          memory,
          dailyCost,
          status,
          networkIn: Math.round(networkIn / 1024), // bytes -> KB
        });
      }
    }

    console.log(`[AWS] Fetched ${instances.length} real EC2 instances from ${region}.`);
    return instances;
  } catch (error) {
    console.warn('[AWS] CloudWatch fetch failed, using simulated data:', error.message);
    return null; // null = fallback to mock
  }
}
