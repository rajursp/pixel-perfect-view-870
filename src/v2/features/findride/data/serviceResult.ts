export type ServiceResult<T> = { ok: true; data: T } | { ok: false; error: string };

/** Expected service failures cross the RPC boundary as data, never thrown errors. */
export async function toServiceResult<T>(operation: () => Promise<T>): Promise<ServiceResult<T>> {
  try {
    return { ok: true, data: await operation() };
  } catch {
    return { ok: false, error: "We couldn’t connect to the ride service. Please try again." };
  }
}