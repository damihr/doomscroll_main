import { TabNavigation } from "@/components/TabNavigation";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Target, TrendingUp, Clock, Award } from "lucide-react";
import {
  mockScreenTimeData,
  mockGoalData,
  mockMotivationalContent,
} from "@/lib/mockData";

const Dashboard = () => {
  const totalScreenTime = mockScreenTimeData.reduce(
    (sum, app) => sum + app.time,
    0,
  );
  const dailyGoal = 120; // 2 hours
  const isApproachingLimit = totalScreenTime > dailyGoal * 0.8;
  const progressPercentage = Math.min((totalScreenTime / dailyGoal) * 100, 100);
  const remainingTime = Math.max(dailyGoal - totalScreenTime, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* iOS-style header */}
      <div className="bg-white border-b border-gray-200 px-4 pt-12 pb-4">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900">Today</h1>
          <p className="text-sm text-gray-500 mt-1">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Alert banner - compact */}
        {isApproachingLimit && (
          <Alert className="border-amber-200 bg-amber-50 py-3">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <AlertDescription className="text-amber-800 text-sm">
              Nearly at your daily limit. Take a mindful break?
            </AlertDescription>
          </Alert>
        )}

        {/* Main screen time card - iOS style with goal info */}
        <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Target className="w-4 h-4 text-blue-600" />
                </div>
                <span className="font-medium text-gray-900">Screen Time</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {Math.floor(totalScreenTime / 60)}h {totalScreenTime % 60}m
              </span>
            </div>

            {/* Goal vs Actual */}
            <div className="flex items-center justify-between mb-3 text-sm">
              <span className="text-gray-600">
                Goal: {Math.floor(dailyGoal / 60)}h {dailyGoal % 60}m
              </span>
              <span
                className={`font-medium ${totalScreenTime <= dailyGoal ? "text-green-600" : "text-red-600"}`}
              >
                {totalScreenTime <= dailyGoal
                  ? `${Math.floor(remainingTime / 60)}h ${remainingTime % 60}m left`
                  : `${Math.floor((totalScreenTime - dailyGoal) / 60)}h ${(totalScreenTime - dailyGoal) % 60}m over`}
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  totalScreenTime <= dailyGoal ? "bg-green-500" : "bg-red-500"
                }`}
                style={{ width: `${Math.min(progressPercentage, 100)}%` }}
              />
            </div>

            {/* Top apps - horizontal layout */}
            <div className="space-y-2">
              <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                Top Apps Today
              </h4>
              <div className="space-y-2">
                {mockScreenTimeData.map((app, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{app.icon}</span>
                      <span className="font-medium text-gray-700 text-sm">
                        {app.app}
                      </span>
                    </div>
                    <span className="text-gray-500 text-sm font-medium">
                      {Math.floor(app.time / 60)}h {app.time % 60}m
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Weekly progress and stats row */}
        <div className="grid grid-cols-2 gap-3">
          {/* Weekly mini chart */}
          <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
            <div className="p-3">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 bg-green-100 rounded-md flex items-center justify-center">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                </div>
                <span className="font-medium text-gray-900 text-sm">
                  This Week
                </span>
              </div>

              {/* Mini bar chart */}
              <div className="flex items-end justify-between h-16 gap-1 mb-2">
                {mockGoalData.map((day, index) => {
                  // Better height calculation - use max value of 180 minutes (3 hours) for scaling
                  const maxValue = 180;
                  const height = Math.max((day.actual / maxValue) * 100, 8);
                  const isUnderGoal = day.actual <= day.goal;

                  return (
                    <div
                      key={index}
                      className="flex flex-col items-center flex-1"
                    >
                      <div className="flex flex-col justify-end h-full w-full">
                        <div
                          className={`w-full rounded-t-md transition-all duration-300 ${isUnderGoal ? "bg-green-500" : "bg-red-500"}`}
                          style={{ height: `${Math.min(height, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500 mt-1 font-medium">
                        {day.date.slice(0, 1)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center gap-3 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">Under goal</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-gray-600">Over goal</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Today's status */}
          <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
            <div className="p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-blue-100 rounded-md flex items-center justify-center">
                  <Clock className="w-3 h-3 text-blue-600" />
                </div>
                <span className="font-medium text-gray-900 text-sm">
                  Status
                </span>
              </div>

              <div className="space-y-1">
                <div className="text-lg font-bold text-gray-900">
                  {totalScreenTime <= dailyGoal ? "✅" : "⚠️"}
                </div>
                <div className="text-xs text-gray-600">
                  {totalScreenTime <= dailyGoal ? "On track" : "Over limit"}
                </div>
                <div className="text-xs text-gray-500">
                  {Math.round(progressPercentage)}% of goal
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Daily inspiration - compact */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 shadow-sm rounded-xl">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-blue-200 rounded-md flex items-center justify-center">
                <Award className="w-3 h-3 text-blue-700" />
              </div>
              <h3 className="font-medium text-gray-900 text-sm">
                Daily Inspiration
              </h3>
            </div>
            <blockquote className="text-sm text-gray-700 italic leading-relaxed">
              "{mockMotivationalContent.quote}"
            </blockquote>
            <cite className="block mt-2 text-xs text-gray-500 font-medium not-italic">
              — {mockMotivationalContent.author}
            </cite>
          </div>
        </Card>

        {/* Quick tip card */}
        <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200 shadow-sm rounded-xl">
          <div className="p-4 text-center">
            <div className="text-2xl mb-2">💡</div>
            <p className="text-sm text-gray-700 font-medium">
              {mockMotivationalContent.tip}
            </p>
          </div>
        </Card>
      </div>

      <TabNavigation />
    </div>
  );
};

export default Dashboard;
