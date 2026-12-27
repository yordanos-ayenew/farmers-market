const displayDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export function parseUtcDate(value: string): Date {
  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    throw new RangeError(`Invalid ISO date: ${value}`);
  }

  return parsed;
}

export function formatDate(value: string): string {
  return displayDateFormatter.format(parseUtcDate(value));
}
