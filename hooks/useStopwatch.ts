import { useState, useRef, useCallback } from 'react';

export const useStopwatch = () => {
  const [time, setTime] = useState(0);
  const [laps, setLaps] = useState<number[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const lastLapTimeRef = useRef<number>(0);
  const accumulatedTimeRef = useRef<number>(0);

  const animate = useCallback(() => {
    setTime(accumulatedTimeRef.current + (performance.now() - (startTimeRef.current ?? 0)));
    timerRef.current = requestAnimationFrame(animate);
  }, []);

  const start = useCallback(() => {
    if (isRunning) return;
    setIsRunning(true);
    startTimeRef.current = performance.now();
    lastLapTimeRef.current = accumulatedTimeRef.current;
    timerRef.current = requestAnimationFrame(animate);
  }, [animate, isRunning]);

  const stop = useCallback(() => {
    if (!isRunning) return;
    setIsRunning(false);
    if (timerRef.current) {
      cancelAnimationFrame(timerRef.current);
    }
    accumulatedTimeRef.current = time;
  }, [isRunning, time]);

  const reset = useCallback(() => {
    setIsRunning(false);
    if (timerRef.current) {
      cancelAnimationFrame(timerRef.current);
    }
    setTime(0);
    setLaps([]);
    startTimeRef.current = null;
    lastLapTimeRef.current = 0;
    accumulatedTimeRef.current = 0;
  }, []);

  const lap = useCallback(() => {
    if (!isRunning) return;
    const lapTime = time - lastLapTimeRef.current;
    setLaps(prev => [...prev, lapTime]);
    lastLapTimeRef.current = time;
  }, [isRunning, time]);
  
  return { time, laps, isRunning, start, stop, reset, lap };
};
