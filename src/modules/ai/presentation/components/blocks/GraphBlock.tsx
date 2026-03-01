"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function GraphBlock({
  data,
}: {
  data: {
    x: number[];
    y: number[];
    label: string;
  };
}) {
  const chartData = data.x.map((xVal, index) => ({
    x: xVal,
    y: data.y[index],
  }));

  return (
    <LineChart width={500} height={300} data={chartData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="x" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="y" stroke="#8884d8" />
    </LineChart>
  );
}