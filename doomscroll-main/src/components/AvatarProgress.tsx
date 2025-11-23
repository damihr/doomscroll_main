import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAvatarForScreenTime, getBadges } from "@/lib/mockData";

interface AvatarProgressProps {
  totalScreenTime: number;
  streak: number;
}

export const AvatarProgress = ({
  totalScreenTime,
  streak,
}: AvatarProgressProps) => {
  const avatar = getAvatarForScreenTime(totalScreenTime);
  const badges = getBadges(streak);

  const getStatusMessage = () => {
    if (totalScreenTime > 180) {
      return "Take it easy today - small steps lead to big changes";
    } else if (totalScreenTime > 120) {
      return "You're making progress - keep it up";
    } else {
      return "Amazing focus today! You're inspiring others";
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-warm-50 to-calm-50 border-warm-200 shadow-sm text-center">
      <div className="text-6xl mb-4 animate-pulse">{avatar}</div>

      <div className="space-y-3">
        <div>
          <p className="text-2xl font-bold text-soft-800">{streak}</p>
          <p className="text-soft-600 text-sm">
            day{streak !== 1 ? "s" : ""} streak
          </p>
        </div>

        <p className="text-soft-700 text-sm leading-relaxed">
          {getStatusMessage()}
        </p>

        {badges.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-center mt-4">
            {badges.map((badge, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-calm-100 text-calm-700 border-calm-200"
              >
                {badge}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};
