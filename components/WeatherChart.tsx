"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Props = {
  data: { date: string; temp: number }[];
  city: string;
};

export default function WeatherChart({ data, city }: Props) {
  return (
    <div className="w-full rounded-2xl bg-white shadow-md p-5">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-800">
         پیش بینی میانگین دمای ۳ روز پیش رو 
        </h2>
        <p className="text-sm text-gray-500">شهر: {city}</p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="date" tickMargin={16} tick={{ fontSize: 12 }} />
            <YAxis unit="°C" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="temp"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
