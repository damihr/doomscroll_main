import { Card } from "@/components/ui/card";

interface MotivationalQuoteProps {
  quote: string;
  author: string;
}

export const MotivationalQuote = ({
  quote,
  author,
}: MotivationalQuoteProps) => {
  return (
    <Card className="p-6 bg-warm-50 border-warm-200 shadow-sm">
      <blockquote className="text-soft-700 text-base leading-relaxed italic">
        "{quote}"
      </blockquote>
      <cite className="block mt-3 text-soft-500 text-sm font-medium not-italic">
        — {author}
      </cite>
    </Card>
  );
};
