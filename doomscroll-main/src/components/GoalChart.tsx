import { Card } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { GoalData } from "@/lib/mockData";

interface GoalChartProps {
  data: GoalData[];
}

export const GoalChart = ({ data }: GoalChartProps) => {
  return (
    <Card className="p-6 bg-white border-warm-200 shadow-sm">
      <h3 className="text-lg font-medium text-soft-800 mb-4">
        Weekly Progress
      </h3>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#5f6368" }}
            />
            <YAxis hide />
            <ReferenceLine
              y={120}
              stroke="#4a87bf"
              strokeDasharray="3 3"
              opacity={0.6}
            />
            <Bar dataKey="actual" fill="#bba68c" radius={[2, 2, 0, 0]} />
            <Bar
              dataKey="goal"
              fill="#4a87bf"
              opacity={0.3}
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center gap-4 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-warm-500 rounded"></div>
          <span className="text-soft-600">Actual</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-calm-500 opacity-30 rounded"></div>
          <span className="text-soft-600">Goal</span>
        </div>
      </div>
    </Card>
  );
};
