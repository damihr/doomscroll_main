import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const Onboarding1 = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center p-8">
      <div className="text-center space-y-8 max-w-sm">
        {/* Large emoji icon */}
        <div className="text-8xl mb-8">📱</div>

        {/* Main message */}
        <div className="space-y-4">
          <h1 className="text-3xl font-light text-gray-900 leading-tight">
            Doomscrolling steals your time.
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed">
            Endless scrolling can consume hours without you realizing it.
          </p>
        </div>

        {/* Continue button */}
        <div className="pt-8">
          <Button
            onClick={() => navigate("/onboarding2")}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-medium shadow-lg transition-all duration-200 hover:scale-105"
            size="lg"
          >
            Continue
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Progress indicators */}
        <div className="flex gap-2 justify-center pt-8">
          <div className="w-8 h-1.5 bg-blue-500 rounded-full"></div>
          <div className="w-2 h-1.5 bg-gray-300 rounded-full"></div>
          <div className="w-2 h-1.5 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding1;
