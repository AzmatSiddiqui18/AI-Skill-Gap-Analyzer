import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle, TrendingUp } from "lucide-react";

interface MissingSkill {
  skill: string;
  priority: "high" | "medium" | "low";
  estimatedTime: string;
}

interface RoadmapPhase {
  phase: string;
  duration: string;
  skills: string[];
  resources: string[];
  description: string;
}

interface AnalysisResult {
  requiredSkills: string[];
  existingSkills: string[];
  missingSkills: MissingSkill[];
  roadmap: RoadmapPhase[];
  summary: string;
}

interface SkillGapResultsProps {
  results: AnalysisResult;
}

const priorityColors = {
  high: "bg-destructive text-destructive-foreground",
  medium: "bg-warning text-warning-foreground",
  low: "bg-success text-success-foreground",
};

export const SkillGapResults = ({ results }: SkillGapResultsProps) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Summary */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 shadow-medium">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-full bg-primary/10">
            <TrendingUp className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">Analysis Summary</h3>
            <p className="text-foreground/80 leading-relaxed">{results.summary}</p>
          </div>
        </div>
      </Card>

      {/* Skills Overview */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Existing Skills */}
        <Card className="p-6 shadow-soft">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-success/10">
              <CheckCircle2 className="h-5 w-5 text-success" />
            </div>
            <h3 className="text-lg font-bold">Your Strengths</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {results.existingSkills.map((skill, index) => (
              <Badge key={index} variant="outline" className="border-success/30 text-success bg-success/5">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Missing Skills */}
        <Card className="p-6 shadow-soft">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-destructive/10">
              <AlertCircle className="h-5 w-5 text-destructive" />
            </div>
            <h3 className="text-lg font-bold">Skills to Develop</h3>
          </div>
          <div className="space-y-2">
            {results.missingSkills.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <span className="font-medium">{item.skill}</span>
                <div className="flex items-center gap-2">
                  <Badge className={priorityColors[item.priority]}>
                    {item.priority}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{item.estimatedTime}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Learning Roadmap */}
      <Card className="p-6 shadow-medium">
        <h3 className="text-2xl font-bold mb-6">Your Learning Roadmap</h3>
        <div className="space-y-6">
          {results.roadmap.map((phase, index) => (
            <div key={index} className="relative pl-8 pb-8 last:pb-0 border-l-2 border-primary/20 last:border-transparent">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary shadow-glow" />
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <h4 className="text-lg font-bold">{phase.phase}</h4>
                  <Badge variant="secondary">{phase.duration}</Badge>
                </div>
                
                <p className="text-foreground/70">{phase.description}</p>
                
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Focus Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {phase.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="border-primary/30">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Recommended Resources:</p>
                  <ul className="space-y-1">
                    {phase.resources.map((resource, resourceIndex) => (
                      <li key={resourceIndex} className="text-sm text-foreground/70 flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{resource}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
