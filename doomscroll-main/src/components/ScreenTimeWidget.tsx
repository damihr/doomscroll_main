import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { ScreenTimeData } from "@/lib/mockData";

interface ScreenTimeWidgetProps {
  data: ScreenTimeData[];
  dailyGoal: number;
}

export const ScreenTimeWidget = ({
  data,
  dailyGoal,
}: ScreenTimeWidgetProps) => {
  const totalTime = data.reduce((sum, app) => sum + app.time, 0);
  const progressPercentage = Math.min((totalTime / dailyGoal) * 100, 100);

  return (
    <Card className="p-6 bg-white border-warm-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-soft-800">
          Today's Screen Time
        </h3>
        <span className="text-2xl font-bold text-soft-700">
          {Math.floor(totalTime / 60)}h {totalTime % 60}m
        </span>
      </div>

      <div className="space-y-3 mb-4">
        {data.map((app, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-lg">{app.icon}</span>
              <span className="text-soft-700 font-medium">{app.app}</span>
            </div>
            <span className="text-soft-600 text-sm">
              {Math.floor(app.time / 60)}h {app.time % 60}m
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm text-soft-600">
          <span>Progress to daily goal</span>
          <span>
            {totalTime}/{dailyGoal} min
          </span>
        </div>
        <Progress
          value={progressPercentage}
          className="h-2"
          style={{
            background: "rgb(244, 242, 237)",
          }}
        />
        {totalTime > dailyGoal && (
          <p className="text-calm-600 text-sm mt-2">
            💙 You've exceeded your goal. That's okay - tomorrow is a new day.
          </p>
        )}
      </div>
    </Card>
  );
};
