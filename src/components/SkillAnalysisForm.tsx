import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

interface SkillAnalysisFormProps {
  onAnalyze: (currentSkills: string, targetRole: string) => void;
  isLoading: boolean;
}

export const SkillAnalysisForm = ({ onAnalyze, isLoading }: SkillAnalysisFormProps) => {
  const [currentSkills, setCurrentSkills] = useState("");
  const [targetRole, setTargetRole] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentSkills.trim() && targetRole.trim()) {
      onAnalyze(currentSkills, targetRole);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="targetRole" className="text-base font-semibold">
          Target Job Role
        </Label>
        <Input
          id="targetRole"
          placeholder="e.g., Senior Full Stack Developer, Data Scientist, Product Manager"
          value={targetRole}
          onChange={(e) => setTargetRole(e.target.value)}
          className="h-12 text-base"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="currentSkills" className="text-base font-semibold">
          Your Current Skills
        </Label>
        <Textarea
          id="currentSkills"
          placeholder="List your current skills, experience, and knowledge areas. Be specific! For example: JavaScript, React, Node.js, 3 years of web development, basic Python, SQL databases, etc."
          value={currentSkills}
          onChange={(e) => setCurrentSkills(e.target.value)}
          className="min-h-32 text-base resize-none"
          required
        />
        <p className="text-sm text-muted-foreground">
          Include technical skills, tools, frameworks, and relevant experience
        </p>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isLoading || !currentSkills.trim() || !targetRole.trim()}
        className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary-glow hover:opacity-90 transition-opacity shadow-medium"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Analyzing Your Skills...
          </>
        ) : (
          "Analyze Skill Gap"
        )}
      </Button>
    </form>
  );
};
