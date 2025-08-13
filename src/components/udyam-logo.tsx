import type { SVGProps } from "react";

export function UdyamLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 50"
      width="220"
      height="50"
      {...props}
    >
      <style>
        {`
          .logo-text { font-family: 'Inter', sans-serif; font-size: 32px; font-weight: 700; letter-spacing: -1px; }
          .logo-text-main { fill: hsl(var(--primary)); }
          .logo-text-secondary { fill: hsl(var(--foreground)); }
        `}
      </style>
      <text x="10" y="35" className="logo-text">
        <tspan className="logo-text-main">Udyam</tspan>
        <tspan className="logo-text-secondary">FormReplicator</tspan>
      </text>
    </svg>
  );
}
