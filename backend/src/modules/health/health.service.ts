export type HealthStatus = { status: 'ok' };

// Business/service layer: controllers remain HTTP adapters only.
export function getHealthStatus(): HealthStatus {
  return { status: 'ok' };
}
