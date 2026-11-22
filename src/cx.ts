export type ClassValue = string | false | null | undefined;

/** Tiny class-name joiner. Keeps `@ryandingle/ui` free of runtime dependencies. */
export function cx(...values: ClassValue[]): string {
  return values.filter((value): value is string => Boolean(value)).join(' ');
}
