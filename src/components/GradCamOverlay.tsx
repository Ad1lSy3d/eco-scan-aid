import { Download, Eye } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface GradCamOverlayProps {
  heatmapUrl: string;
  onDownload: () => void;
}

const GradCamOverlay = ({ heatmapUrl, onDownload }: GradCamOverlayProps) => {
  return (
    <Card className="p-6 shadow-lg border-2 animate-in fade-in-50 slide-in-from-bottom-4 duration-700">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Visual Explanation</h3>
          </div>
          <Button onClick={onDownload} size="sm" variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
        
        <p className="text-sm text-muted-foreground">
          Highlighted areas show where the AI focused to make its diagnosis
        </p>

        <div className="relative rounded-xl overflow-hidden border-2 border-border bg-secondary/30">
          <img
            src={heatmapUrl}
            alt="Grad-CAM heatmap overlay"
            className="w-full h-auto"
          />
        </div>
      </div>
    </Card>
  );
};

export default GradCamOverlay;
