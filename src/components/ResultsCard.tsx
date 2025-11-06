import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { AlertCircle, CheckCircle, Sparkles } from "lucide-react";

interface ResultsCardProps {
  disease: string;
  confidence: number;
  remedy: string;
}

const ResultsCard = ({ disease, confidence, remedy }: ResultsCardProps) => {
  const isHighConfidence = confidence >= 70;

  return (
    <Card className="p-6 shadow-lg border-2 animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
      <div className="space-y-6">
        {/* Disease Detection Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              {isHighConfidence ? (
                <CheckCircle className="h-5 w-5 text-success" />
              ) : (
                <AlertCircle className="h-5 w-5 text-warning" />
              )}
              <h3 className="text-lg font-semibold text-foreground">Detection Result</h3>
            </div>
            <p className="text-2xl font-bold text-primary">{disease}</p>
          </div>
          <Badge 
            variant={isHighConfidence ? "default" : "secondary"}
            className="text-base px-4 py-1.5 font-semibold"
          >
            {confidence.toFixed(1)}%
          </Badge>
        </div>

        {/* Confidence Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Confidence Level</span>
            <span className="font-medium">{isHighConfidence ? "High" : "Moderate"}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                isHighConfidence ? "bg-success" : "bg-warning"
              }`}
              style={{ width: `${confidence}%` }}
            />
          </div>
        </div>

        {/* Remedy Section */}
        <div className="space-y-3 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 p-4 border border-primary/20">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h4 className="font-semibold text-foreground">Organic Remedy</h4>
          </div>
          <div className="max-h-48 overflow-y-auto rounded-lg bg-card/50 p-4 text-sm text-card-foreground leading-relaxed">
            {remedy}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ResultsCard;
