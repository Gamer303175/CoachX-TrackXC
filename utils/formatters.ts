import { RUNNING_EVENTS } from '../constants';

/**
 * Parses a performance mark string into a single numerical value for charting.
 * - Converts time (MM:SS.ms) to total seconds.
 * - Converts imperial distance (feet-inches) to total inches.
 * - Handles simple numbers (metric distances).
 * @param mark The performance mark string (e.g., "4:32.1", "15-06.50", "1.85").
 * @returns A numerical representation of the mark, or null if parsing fails.
 */
export const parseMarkToNumber = (mark: string): number | null => {
  try {
    // Handle time formats (e.g., 4:32.1 or 55.12)
    if (mark.includes(':')) {
      const parts = mark.split(':').map(Number);
      if (parts.some(isNaN)) return null;
      let seconds = 0;
      if (parts.length === 2) { // MM:SS.ms
        seconds = parts[0] * 60 + parts[1];
      } else if (parts.length === 3) { // HH:MM:SS.ms
        seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
      }
      return seconds;
    }

    // Handle imperial distance format (e.g., 15-06.50 for 15 feet, 6.5 inches)
    if (mark.includes('-')) {
      const parts = mark.split('-').map(Number);
      if (parts.length !== 2 || parts.some(isNaN)) return null;
      const feet = parts[0];
      const inches = parts[1];
      return feet * 12 + inches;
    }

    // Handle simple number format (e.g., 10.84s or 6.50m)
    const numericValue = parseFloat(mark);
    return isNaN(numericValue) ? null : numericValue;

  } catch (error) {
    console.error(`Could not parse mark: "${mark}"`, error);
    return null;
  }
};

/**
 * Checks if a given event is a running event.
 * @param event The name of the event.
 * @returns True if it's a running event, false otherwise.
 */
export const isRunningEvent = (event: string): boolean => {
  return RUNNING_EVENTS.includes(event);
};

/**
 * Formats a numeric value back into a human-readable mark for chart axes.
 * @param value The numeric value.
 * @param isTime Whether the value represents time in seconds.
 * @returns A formatted string.
 */
export const formatMark = (value: number, isTime: boolean): string => {
    if (isTime) {
        if (value < 60) {
            return value.toFixed(2);
        }
        const minutes = Math.floor(value / 60);
        const seconds = value % 60;
        return `${minutes}:${seconds.toFixed(2).padStart(5, '0')}`;
    }
    // For distance/height, just format to a reasonable precision
    return value.toFixed(2);
}

/**
 * Formats milliseconds into MM:SS.ms format for stopwatch display.
 * @param time The time in milliseconds.
 * @returns A formatted time string.
 */
export const formatStopwatchTime = (time: number): string => {
  const milliseconds = Math.floor((time % 1000) / 10);
  const seconds = Math.floor((time / 1000) % 60);
  const minutes = Math.floor((time / (1000 * 60)) % 60);

  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
};
