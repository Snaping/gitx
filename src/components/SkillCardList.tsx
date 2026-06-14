import { gitSkills, useGitStore } from "@/store/useGitStore";
import SkillCard from "./SkillCard";

export default function SkillCardList() {
  const {
    completedSkills,
    selectedSkillId,
    expandedHelpLinks,
    setSelectedSkillId,
    toggleSkillComplete,
    toggleHelpLinks,
  } = useGitStore();

  return (
    <div className="space-y-3">
      {gitSkills.map((skill) => (
        <SkillCard
          key={skill.id}
          skill={skill}
          isCompleted={!!completedSkills[skill.id]}
          isSelected={selectedSkillId === skill.id}
          showHelp={!!expandedHelpLinks[skill.id]}
          onSelect={() => setSelectedSkillId(skill.id)}
          onToggleComplete={() => toggleSkillComplete(skill.id)}
          onToggleHelp={() => toggleHelpLinks(skill.id)}
        />
      ))}
    </div>
  );
}
