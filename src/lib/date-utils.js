/**
 * UTC-safe date utilities.
 * Input format: YYYY-MM-DD
 */

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function validateDateParts(year, month, day) {
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    throw new Error('Invalid date format. Use YYYY-MM-DD.');
  }

  if (month < 1 || month > 12) {
    throw new Error('Invalid month in date.');
  }

  if (day < 1 || day > 31) {
    throw new Error('Invalid day in date.');
  }
}

function parseDateUTC(dateStr) {
  if (typeof dateStr !== 'string') {
    throw new Error('Date must be a string in YYYY-MM-DD format.');
  }

  const parts = dateStr.split('-');
  if (parts.length !== 3) {
    throw new Error('Invalid date format. Use YYYY-MM-DD.');
  }

  const [year, month, day] = parts.map(Number);
  validateDateParts(year, month, day);

  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error('Invalid calendar date.');
  }

  return date;
}

function formatDateUTC(date) {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isBusinessDayUTC(date) {
  const day = date.getUTCDay();
  return day !== 0 && day !== 6;
}

export function daysBetween(startStr, endStr, options = {}) {
  const { inclusive = false, businessDays = false } = options;

  const start = parseDateUTC(startStr);
  const end = parseDateUTC(endStr);

  const direction = end >= start ? 1 : -1;
  let current = new Date(start);
  let count = 0;

  while (direction === 1 ? current < end : current > end) {
    if (!businessDays || isBusinessDayUTC(current)) {
      count++;
    }
    current = new Date(current.getTime() + direction * MS_PER_DAY);
  }

  if (inclusive) {
    if (!businessDays || isBusinessDayUTC(end)) {
      count++;
    }
  }

  return count;
}

export function shiftDays(dateStr, days, options = {}) {
  const { businessDays = false } = options;

  if (!Number.isInteger(days)) {
    throw new Error('Days must be an integer.');
  }

  let date = parseDateUTC(dateStr);

  if (!businessDays) {
    return formatDateUTC(
      new Date(date.getTime() + days * MS_PER_DAY)
    );
  }

  let remaining = Math.abs(days);
  const direction = days >= 0 ? 1 : -1;

  while (remaining > 0) {
    date = new Date(date.getTime() + direction * MS_PER_DAY);
    if (isBusinessDayUTC(date)) {
      remaining--;
    }
  }

  return formatDateUTC(date);
}