'use client';
import { TrendPoint } from '../types/covid';
import { numberWithCommas } from '../lib/data';

interface TrendSectionProps {
  timelineData: TrendPoint[];
}

export default function TrendSection({ timelineData }: TrendSectionProps) {
  const width = 1000;
  const height = 350;
  const paddingLeft = 60;
  const paddingBottom = 40;
  const paddingTop = 20;
  const paddingRight = 40;

  const chartW = width - paddingLeft - paddingRight;
  const chartH = height - paddingTop - paddingBottom;

  const minCases = 5000000;
  const maxCases = 6500000;

  const points = timelineData.map((item, index) => {
    const x = paddingLeft + (index / (timelineData.length - 1)) * chartW;
    const y = paddingTop + chartH - ((item.cases - minCases) / (maxCases - minCases)) * chartH;
    return { x, y, ...item };
  });

  const pathD = points.reduce((acc, pt, i) => i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`, '');

  const gridYValues = [5200000, 5400000, 5600000, 5800000, 6000000];

  return (
    <section className="s_section dark-theme" id="trend-section">
      <div className="section-header">
        <div className="section-title-group">
          <h2>Trend</h2>
          <p>Trajectory of global cases over recent days</p>
        </div>
      </div>

      <div className="w-full max-w-[1050px] h-[400px] relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          {gridYValues.map(val => {
            const y = paddingTop + chartH - ((val - minCases) / (maxCases - minCases)) * chartH;
            const labelText = `${(val / 1000000).toFixed(1)}m`;
            return (
              <g key={val}>
                <line 
                  x1={paddingLeft} 
                  y1={y} 
                  x2={width - paddingRight} 
                  y2={y} 
                  stroke="rgba(255,255,255,0.08)" 
                  strokeDasharray="4 4" 
                />
                <text x={paddingLeft - 10} y={y + 4} textAnchor="end" className="font-mono text-xs fill-gray-400">
                  {labelText}
                </text>
              </g>
            );
          })}

          <path 
            d={pathD} 
            fill="none" 
            stroke="#ea3656" 
            strokeWidth="3" 
            className="transition-all duration-1000 ease-out"
          />

          {points.map((pt, i) => (
            <g key={i}>
              <circle cx={pt.x} cy={pt.y} r="14" fill="rgba(234, 54, 86, 0.25)" />
              <circle 
                cx={pt.x} 
                cy={pt.y} 
                r="6" 
                fill="#ea3656" 
                className="hover:r-8 hover:fill-white cursor-pointer transition-all duration-300"
              >
                <title>{pt.date}: {numberWithCommas(pt.cases)} cases</title>
              </circle>
              <text x={pt.x} y={height - 10} textAnchor="middle" className="font-mono text-sm fill-white">
                {pt.date}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
