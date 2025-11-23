import { useLocation, useNavigate } from "react-router-dom";
import { Home, TrendingUp, MessageCircle, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { path: "/dashboard", icon: Home, label: "Home" },
  { path: "/progress", icon: TrendingUp, label: "Progress" },
  { path: "/chat", icon: MessageCircle, label: "Chat" },
  { path: "/motivation", icon: Heart, label: "Motivation" },
];

export const TabNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200 px-2 pb-safe">
      {/* iOS-style tab bar with blur effect */}
      <div className="flex justify-around items-center max-w-md mx-auto h-16">
        {tabs.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;

          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all duration-200 min-w-[60px]",
                isActive
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-gray-700",
              )}
            >
              <Icon
                size={22}
                className={cn(
                  "transition-all duration-200",
                  isActive ? "scale-110" : "scale-100",
                )}
              />
              <span
                className={cn(
                  "text-xs font-medium transition-all duration-200",
                  isActive ? "font-semibold" : "font-normal",
                )}
              >
                {label}
              </span>
              {/* Active indicator dot */}
              {isActive && (
                <div className="w-1 h-1 bg-blue-600 rounded-full mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
