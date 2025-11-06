import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageUpload from "@/components/ImageUpload";
import ResultsCard from "@/components/ResultsCard";
import GradCamOverlay from "@/components/GradCamOverlay";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";

// Configure your backend URL here for easy deployment
const API_ENDPOINT = "http://localhost:8000/predict";

interface PredictionResult {
  disease: string;
  confidence: number;
  remedy: string;
  heatmapUrl: string;
}

const Index = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const { toast } = useToast();

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setResult(null);
  };

  const handleClear = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsLoading(true);
    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      
      // Assuming backend returns: { disease, confidence, remedy, gradcam_image_base64 }
      setResult({
        disease: data.disease || "Unknown Disease",
        confidence: data.confidence || 0,
        remedy: data.remedy || "No remedy information available.",
        heatmapUrl: data.gradcam_image_base64 
          ? `data:image/png;base64,${data.gradcam_image_base64}`
          : "",
      });

      toast({
        title: "Analysis Complete",
        description: "Your plant has been analyzed successfully.",
      });
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Unable to connect to the analysis service. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadHeatmap = () => {
    if (!result?.heatmapUrl) return;

    const link = document.createElement("a");
    link.href = result.heatmapUrl;
    link.download = `gradcam-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Download Started",
      description: "Your heatmap image is being downloaded.",
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background to-secondary/30">
      <Header />
      
      <main className="container mx-auto flex-1 px-4 py-8">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-3 animate-in fade-in-50 slide-in-from-top-4 duration-700">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              Detect Plant Diseases Instantly
            </h2>
            <p className="text-muted-foreground md:text-lg">
              Upload a leaf image to get AI-powered diagnosis and organic treatment recommendations
            </p>
          </div>

          {/* Upload Section */}
          <div className="animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
            <ImageUpload
              onImageSelect={handleImageSelect}
              selectedImage={previewUrl}
              onClear={handleClear}
              isLoading={isLoading}
            />
          </div>

          {/* Analyze Button */}
          {selectedFile && !result && (
            <div className="flex justify-center animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
              <Button
                onClick={handleAnalyze}
                disabled={isLoading}
                size="lg"
                className="gap-2 px-8 text-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Analyze Plant
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Results Section */}
          {result && (
            <div className="space-y-6">
              <ResultsCard
                disease={result.disease}
                confidence={result.confidence}
                remedy={result.remedy}
              />
              
              {result.heatmapUrl && (
                <GradCamOverlay
                  heatmapUrl={result.heatmapUrl}
                  onDownload={handleDownloadHeatmap}
                />
              )}

              <div className="flex justify-center">
                <Button
                  onClick={handleClear}
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  Analyze Another Plant
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
