import React from "react";

interface DashboardCardProps {
  icon?: React.ReactNode;
  title: string;
  percent: number;
  color?: string;
  value: string | number;
}

export default function DashboardCard({
  icon,
  title,
  percent,
  color,
  value,
}: DashboardCardProps) {
  return (
    <div>
      <div>
        <div>
          <div>{icon}</div>
          <h4>{title}</h4>
          <p style={{ color: color || "black" }}>{percent}%</p>
          <h2>{value}</h2>
        </div>
      </div>
    </div>
  );
}
