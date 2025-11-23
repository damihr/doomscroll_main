import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const Onboarding3 = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center p-8">
      <div className="text-center space-y-8 max-w-sm">
        {/* Large emoji icon */}
        <div className="text-8xl mb-8">🤝</div>

        {/* Main message */}
        <div className="space-y-4">
          <h1 className="text-3xl font-light text-gray-900 leading-tight">
            Join others on the same path.
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed">
            Connect with a supportive community working toward the same goals.
          </p>
        </div>

        {/* Get started button */}
        <div className="pt-8">
          <Button
            onClick={() => navigate("/signup")}
            className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-4 rounded-2xl text-lg font-medium shadow-lg transition-all duration-200 hover:scale-105"
            size="lg"
          >
            Get Started
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Progress indicators */}
        <div className="flex gap-2 justify-center pt-8">
          <div className="w-2 h-1.5 bg-gray-300 rounded-full"></div>
          <div className="w-2 h-1.5 bg-gray-300 rounded-full"></div>
          <div className="w-8 h-1.5 bg-purple-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding3;
