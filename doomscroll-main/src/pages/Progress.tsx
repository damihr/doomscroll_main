import { TabNavigation } from "@/components/TabNavigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, TrendingDown, Target, Award, Star } from "lucide-react";
import {
  mockScreenTimeData,
  mockGoalData,
  getAvatarForScreenTime,
  getBadges,
} from "@/lib/mockData";

const Progress = () => {
  const totalScreenTime = mockScreenTimeData.reduce(
    (sum, app) => sum + app.time,
    0,
  );
  const currentStreak = 3;
  const weeklyAverage =
    mockGoalData.reduce((sum, day) => sum + day.actual, 0) /
    mockGoalData.length;
  const goalsMet = mockGoalData.filter((day) => day.actual <= day.goal).length;
  const avatar = getAvatarForScreenTime(totalScreenTime);
  const badges = getBadges(currentStreak);

  const getStatusMessage = () => {
    if (totalScreenTime > 180) return "Take it easy today";
    if (totalScreenTime > 120) return "You're making progress";
    return "Amazing focus today!";
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* iOS-style header */}
      <div className="bg-white border-b border-gray-200 px-4 pt-12 pb-4">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900">Progress</h1>
          <p className="text-sm text-gray-500 mt-1">Your mindful journey</p>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Avatar and streak - hero section */}
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-sm rounded-xl">
          <div className="p-6 text-center">
            <div className="text-6xl mb-3">{avatar}</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {currentStreak}
            </div>
            <div className="text-sm text-gray-600 mb-2">
              day{currentStreak !== 1 ? "s" : ""} streak
            </div>
            <p className="text-sm text-gray-700">{getStatusMessage()}</p>

            {/* Badges */}
            {badges.length > 0 && (
              <div className="flex flex-wrap gap-2 justify-center mt-3">
                {badges.slice(0, 2).map((badge, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="text-xs bg-blue-100 text-blue-800"
                  >
                    {badge}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Stats grid - 2x2 layout */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
            <div className="p-4 text-center">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Calendar className="w-5 h-5 text-orange-600" />
              </div>
              <div className="text-xl font-bold text-gray-900">
                {currentStreak}
              </div>
              <div className="text-xs text-gray-500">Day Streak</div>
            </div>
          </Card>

          <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
            <div className="p-4 text-center">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <TrendingDown className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-xl font-bold text-gray-900">
                {Math.round(weeklyAverage)}m
              </div>
              <div className="text-xs text-gray-500">Weekly Avg</div>
            </div>
          </Card>

          <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
            <div className="p-4 text-center">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Target className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-xl font-bold text-gray-900">
                {goalsMet}/7
              </div>
              <div className="text-xs text-gray-500">Goals Met</div>
            </div>
          </Card>

          <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
            <div className="p-4 text-center">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Star className="w-5 h-5 text-purple-600" />
              </div>
              <div className="text-xl font-bold text-gray-900">87m</div>
              <div className="text-xs text-gray-500">Best Day</div>
            </div>
          </Card>
        </div>

        {/* Recent achievements - compact list */}
        <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Award className="w-4 h-4 text-yellow-600" />
              </div>
              <span className="font-medium text-gray-900">
                Recent Achievements
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">🎯</div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      First Day Free
                    </div>
                    <div className="text-gray-500 text-xs">3 days ago</div>
                  </div>
                </div>
                <Badge className="bg-blue-100 text-blue-800 text-xs">New</Badge>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">⚡</div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      Goal Setter
                    </div>
                    <div className="text-gray-500 text-xs">1 week ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Encouragement card */}
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 shadow-sm rounded-xl">
          <div className="p-4 text-center">
            <h3 className="font-medium text-gray-900 mb-2">Keep Going! 🌟</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Every mindful choice builds a healthier relationship with
              technology.
            </p>
          </div>
        </Card>
      </div>

      <TabNavigation />
    </div>
  );
};

export default Progress;
