import React, { useState, useRef, useLayoutEffect } from 'react';
import { formatMark } from '../utils/formatters';

export interface ChartDataPoint {
  date: Date;
  value: number;
  originalMark: string;
}

export interface ChartSeries {
  name: string;
  data: ChartDataPoint[];
  color: string;
}

interface PerformanceChartProps {
  series: ChartSeries[];
  invertYAxis: boolean;
}

interface TooltipData {
  x: number;
  y: number;
  seriesName: string;
  seriesColor: string;
  date: Date;
  originalMark: string;
}

const PerformanceChart: React.FC<PerformanceChartProps> = ({ series, invertYAxis }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);

  useLayoutEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    window.addEventListener('resize', updateSize);
    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, []);
  
  const allPoints = series.flatMap(s => s.data);

  if (!dimensions.width || !dimensions.height || allPoints.length === 0) {
    return <div ref={containerRef} className="w-full h-full"></div>;
  }

  const { width, height } = dimensions;
  const margin = { top: 20, right: 20, bottom: 60, left: 60 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const dates = allPoints.map(d => d.date.getTime());
  const values = allPoints.map(d => d.value);

  const xMin = Math.min(...dates);
  const xMax = Math.max(...dates);
  let yMin = Math.min(...values);
  let yMax = Math.max(...values);
  
  const yPadding = (yMax - yMin) * 0.1 || 1;
  yMin -= yPadding;
  yMax += yPadding;
  if(yMin < 0 && !invertYAxis) yMin = 0;

  const xScale = (date: Date) => {
    if (xMax === xMin) return margin.left + innerWidth / 2;
    return margin.left + ((date.getTime() - xMin) / (xMax - xMin)) * innerWidth;
  };

  const yScale = (value: number) => {
    const domain = invertYAxis ? [yMax, yMin] : [yMin, yMax];
    if (domain[1] === domain[0]) return margin.top + innerHeight / 2;
    const range = [innerHeight + margin.top, margin.top];
    return range[0] + ((value - domain[0]) / (domain[1] - domain[0])) * (range[1] - range[0]);
  };
  
  const yAxisTicks = 5;
  const yDomain = invertYAxis ? [yMax, yMin] : [yMin, yMax];
  
  // FIX: Replaced unreliable date parsing. `new Date(date.toLocaleDateString())` is not robust
  // as the string format can be ambiguous. This new approach normalizes dates to UTC midnight
  // to correctly group data points by day, fixing the type error.
  const uniqueDatesMap = new Map<number, Date>();
  allPoints.forEach(point => {
    const date = new Date(point.date);
    date.setUTCHours(0, 0, 0, 0);
    uniqueDatesMap.set(date.getTime(), date);
  });
  const uniqueDates = Array.from(uniqueDatesMap.values()).sort((a,b) => a.getTime() - b.getTime());

  return (
    <div ref={containerRef} className="w-full h-full flex flex-col">
      <div className="flex-grow relative">
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
          <g clipPath={`url(#clip)`}>
            {/* Axes */}
            <line x1={margin.left} y1={margin.top} x2={margin.left} y2={innerHeight + margin.top} stroke="rgba(255,255,255,0.2)" />
            <line x1={margin.left} y1={innerHeight + margin.top} x2={innerWidth + margin.left} y2={innerHeight + margin.top} stroke="rgba(255,255,255,0.2)" />
            
            {/* Y-Axis Ticks & Labels */}
            <text x={10} y={height / 2} transform={`rotate(-90 10,${height/2})`} fill="rgba(255,255,255,0.5)" textAnchor="middle" fontSize="12">Mark</text>
            {Array.from({ length: yAxisTicks }).map((_, i) => {
                const value = yDomain[0] + (i / (yAxisTicks - 1)) * (yDomain[1] - yDomain[0]);
                const y = yScale(value);
                return (
                    <g key={i}>
                        <line x1={margin.left - 5} y1={y} x2={margin.left} y2={y} stroke="rgba(255,255,255,0.2)" />
                        <text x={margin.left - 10} y={y + 4} fill="rgba(255,255,255,0.5)" textAnchor="end" fontSize="10">
                            {formatMark(value, invertYAxis)}
                        </text>
                    </g>
                );
            })}

            {/* X-Axis Ticks & Labels */}
            <text x={width / 2} y={height - 25} fill="rgba(255,255,255,0.5)" textAnchor="middle" fontSize="12">Date</text>
            {uniqueDates.map((d, i) => {
                const x = xScale(d);
                return (
                    <g key={i}>
                        <line x1={x} y1={innerHeight + margin.top} x2={x} y2={innerHeight + margin.top + 5} stroke="rgba(255,255,255,0.2)" />
                        <text x={x} y={innerHeight + margin.top + 20} fill="rgba(255,255,255,0.5)" textAnchor="middle" fontSize="10">
                            {d.toLocaleDateString(undefined, { month: '2-digit', day: '2-digit', year: '2-digit', timeZone: 'UTC' })}
                        </text>
                    </g>
                )
            })}
            
            <defs>
              <clipPath id="clip">
                <rect x={margin.left} y={margin.top} width={innerWidth} height={innerHeight} />
              </clipPath>
            </defs>

            {/* Data Lines & Points */}
            {series.map(s => {
              const linePath = s.data
                .map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(d.date)},${yScale(d.value)}`)
                .join(' ');
              return (
                <g key={s.name}>
                  {s.data.length > 1 && <path d={linePath} fill="none" stroke={s.color} strokeWidth="2" />}
                  {s.data.map((d, i) => (
                    <circle
                      key={i}
                      cx={xScale(d.date)}
                      cy={yScale(d.value)}
                      r="5"
                      fill={s.color}
                      stroke="#1a202c"
                      strokeWidth="2"
                      onMouseEnter={() => setTooltip({ x: xScale(d.date), y: yScale(d.value), seriesName: s.name, seriesColor: s.color, date: d.date, originalMark: d.originalMark })}
                      onMouseLeave={() => setTooltip(null)}
                      style={{ cursor: 'pointer' }}
                    />
                  ))}
                </g>
              );
            })}
          </g>
        </svg>

        {tooltip && (
          <div 
            className="absolute p-2 text-xs text-white bg-black/50 backdrop-blur-md rounded-md border border-white/20 pointer-events-none shadow-lg"
            style={{ 
              top: tooltip.y, 
              left: tooltip.x,
              transform: `translate(-50%, -120%)`,
            }}
          >
            <div className="font-bold text-sm" style={{ color: tooltip.seriesColor }}>{tooltip.seriesName.split(' - ')[0]}</div>
            <div className="text-gray-200 text-xs mb-1">{tooltip.seriesName.split(' - ')[1]}</div>
            <div className="font-semibold text-base">{tooltip.originalMark}</div>
            <div className="text-gray-300">{tooltip.date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })}</div>
          </div>
        )}
      </div>

      <div className="flex-shrink-0 pt-2 h-14 overflow-x-auto">
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1">
          {series.map(s => (
            <div key={s.name} className="flex items-center text-xs text-gray-200">
              <span className="h-3 w-3 rounded-full mr-2 flex-shrink-0" style={{ backgroundColor: s.color }} />
              <span>{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PerformanceChart;
