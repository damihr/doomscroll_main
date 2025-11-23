import { TabNavigation } from "@/components/TabNavigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Book,
  FileText,
  Lightbulb,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { mockMotivationalContent } from "@/lib/mockData";

const Motivation = () => {
  const { book, article, tip } = mockMotivationalContent;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* iOS-style header */}
      <div className="bg-white border-b border-gray-200 px-4 pt-12 pb-4">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900">Motivation</h1>
          <p className="text-sm text-gray-500 mt-1">
            Daily inspiration for your journey
          </p>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Daily tip - hero card */}
        <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-orange-200 shadow-sm rounded-xl">
          <div className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">Daily Tip</h2>
                <p className="text-xs text-gray-600">
                  For your mindful practice
                </p>
              </div>
            </div>
            <p className="text-gray-800 leading-relaxed">{tip}</p>
          </div>
        </Card>

        {/* Today's book - compact */}
        <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
          <div className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
                <Book className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm">
                    Today's Book
                  </h3>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
                <h4 className="font-medium text-gray-800 mb-1">{book.title}</h4>
                <p className="text-gray-600 text-xs mb-2">by {book.author}</p>
                <blockquote className="text-gray-700 text-sm italic leading-relaxed">
                  "{book.quote}"
                </blockquote>
              </div>
            </div>
          </div>
        </Card>

        {/* Featured article - compact */}
        <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
          <div className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm">
                    Featured Article
                  </h3>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
                <h4 className="font-medium text-gray-800 mb-1">
                  {article.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {article.preview}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Mindful practices - compact steps */}
        <Card className="bg-white border-gray-200 shadow-sm rounded-xl">
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-3">
              Quick Practices
            </h3>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-orange-600 text-xs font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">
                    Morning Intention
                  </h4>
                  <p className="text-gray-600 text-xs">
                    Set intent before checking phone
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-blue-600 text-xs font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">
                    Pause Practice
                  </h4>
                  <p className="text-gray-600 text-xs">
                    Three breaths before social apps
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-purple-600 text-xs font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">
                    Evening Reflection
                  </h4>
                  <p className="text-gray-600 text-xs">
                    Journal about digital habits
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Encouragement card */}
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 shadow-sm rounded-xl">
          <div className="p-4 text-center">
            <h3 className="font-semibold text-gray-900 mb-2">Remember 💜</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Progress isn't about perfection. It's about awareness and small,
              consistent choices.
            </p>
          </div>
        </Card>
      </div>

      <TabNavigation />
    </div>
  );
};

export default Motivation;
