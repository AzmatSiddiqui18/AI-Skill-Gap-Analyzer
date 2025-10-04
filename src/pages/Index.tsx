import { useState } from "react";
import { SkillAnalysisForm } from "@/components/SkillAnalysisForm";
import { SkillGapResults } from "@/components/SkillGapResults";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Target, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = async (currentSkills: string, targetRole: string) => {
    setIsLoading(true);
    setResults(null);

    try {
      const { data, error } = await supabase.functions.invoke('analyze-skills', {
        body: { currentSkills, targetRole }
      });

      if (error) throw error;

      if (data.error) {
        toast.error(data.error);
        return;
      }

      setResults(data);
      toast.success("Analysis complete! Check your personalized roadmap below.");
    } catch (error) {
      console.error('Error analyzing skills:', error);
      toast.error("Failed to analyze skills. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm animate-in fade-in slide-in-from-top duration-500">
              <Sparkles className="h-4 w-4" />
              AI-Powered Career Analysis
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent animate-in fade-in slide-in-from-top duration-700">
              Bridge Your Skill Gap
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-top duration-1000">
              Get a personalized roadmap to your dream job role. Our AI analyzes your current skills and creates a step-by-step learning plan tailored just for you.
            </p>

            <div className="flex items-center justify-center gap-8 pt-4 text-sm text-muted-foreground animate-in fade-in duration-1000">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span>Instant Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span>Personalized Roadmap</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success" />
                <span>Curated Resources</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 pb-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Analysis Form */}
          <div className="bg-card rounded-2xl shadow-medium p-6 md:p-8 border border-border/50 animate-in fade-in slide-in-from-bottom duration-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Start Your Analysis</h2>
            </div>
            <SkillAnalysisForm onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>

          {/* Results */}
          {results && <SkillGapResults results={results} />}
        </div>
      </section>
    </div>
  );
};

export default Index;
