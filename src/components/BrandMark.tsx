import {useId, type SVGProps} from 'react';

interface BrandMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
  accent?: boolean;
}

function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 90);
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(' ');
}

const HEX_CENTERS = [
  {cx: 100, cy: 52},
  {cx: 58.43, cy: 76},
  {cx: 141.57, cy: 76},
  {cx: 100, cy: 100},
  {cx: 58.43, cy: 124},
  {cx: 141.57, cy: 124},
  {cx: 100, cy: 148},
] as const;

export function BrandMark({
  size = 32,
  accent = true,
  className = '',
  ...props
}: BrandMarkProps) {
  const gradientId = useId();
  const strokePaint = accent ? `url(#${gradientId})` : 'currentColor';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${
        accent ? 'drop-shadow-[0_0_10px_rgba(209,29,36,0.65)]' : ''
      } ${className}`}
      aria-hidden="true"
      {...props}
    >
      {accent && (
        <defs>
          <linearGradient
            id={gradientId}
            x1="20"
            y1="20"
            x2="180"
            y2="180"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FF3B42" />
            <stop offset="55%" stopColor="#D11D24" />
            <stop offset="100%" stopColor="#7A0B10" />
          </linearGradient>
        </defs>
      )}
      <line
        x1="58.43"
        y1="76"
        x2="100"
        y2="52"
        stroke={strokePaint}
        strokeWidth="17"
        strokeLinecap="round"
      />
      <line
        x1="58.43"
        y1="124"
        x2="100"
        y2="148"
        stroke={strokePaint}
        strokeWidth="17"
        strokeLinecap="round"
      />
      <line
        x1="100"
        y1="100"
        x2="141.57"
        y2="76"
        stroke={strokePaint}
        strokeWidth="17"
        strokeLinecap="round"
      />
      <line
        x1="100"
        y1="100"
        x2="141.57"
        y2="124"
        stroke={strokePaint}
        strokeWidth="17"
        strokeLinecap="round"
      />
      {HEX_CENTERS.map((node, index) => (
        <polygon
          key={index}
          points={hexPoints(node.cx, node.cy, 19.5)}
          fill={strokePaint}
          stroke={strokePaint}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
