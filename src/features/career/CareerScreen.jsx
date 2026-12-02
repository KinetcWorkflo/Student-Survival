import { PillTabs, SectionHeader } from "../../components/ui.jsx";
import { CareerOverview } from "./CareerOverview.jsx";
import { CareerProfilePanel } from "./CareerProfilePanel.jsx";
import { CareerRoadmap } from "./CareerRoadmap.jsx";
import { CvChecklist } from "./CvChecklist.jsx";
import { ExperienceSnapshot } from "./ExperienceSnapshot.jsx";
import { InterviewPrep } from "./InterviewPrep.jsx";
import { InterviewsPanel } from "./InterviewsPanel.jsx";
import { SkillTracker } from "./SkillTracker.jsx";
export function CareerScreen({
  profile,
  placements,
  setPlacements,
  careerProfile,
  setCareerProfile,
  skillTracker,
  setSkillTracker,
  roadmapChecks,
  setRoadmapChecks,
  customRoadmapItems,
  setCustomRoadmapItems,
  roadmapItemEdits,
  setRoadmapItemEdits,
  roadmapRemovedItems,
  setRoadmapRemovedItems,
  interviewPrep,
  setInterviewPrep,
  experienceItems,
  setExperienceItems,
  cvChecklist,
  setCvChecklist,
  section,
  setSection: S,
}) {
  let C = (e) => S(e);
  return (
    <div className="ss-fade-in space-y-6">
      <SectionHeader eyebrow="Career" title="I know what I need to do next" />
      <PillTabs
        options={[
          `Overview`,
          `Profile`,
          `Roadmap`,
          `Skills`,
          `Experience`,
          `CV Checklist`,
          `Interview Prep`,
          `Interviews`,
        ]}
        active={section}
        onChange={S}
      />
      {section === `Overview` && (
        <CareerOverview
          profile={profile}
          placements={placements}
          careerProfile={careerProfile}
          skillTracker={skillTracker}
          interviewPrep={interviewPrep}
          experienceItems={experienceItems}
          goToTab={C}
        />
      )}
      {section === `Profile` && (
        <CareerProfilePanel
          profile={profile}
          careerProfile={careerProfile}
          setCareerProfile={setCareerProfile}
          experienceItems={experienceItems}
        />
      )}
      {section === `Roadmap` && (
        <CareerRoadmap
          profile={profile}
          roadmapChecks={roadmapChecks}
          setRoadmapChecks={setRoadmapChecks}
          customRoadmapItems={customRoadmapItems}
          setCustomRoadmapItems={setCustomRoadmapItems}
          roadmapItemEdits={roadmapItemEdits}
          setRoadmapItemEdits={setRoadmapItemEdits}
          roadmapRemovedItems={roadmapRemovedItems}
          setRoadmapRemovedItems={setRoadmapRemovedItems}
        />
      )}
      {section === `Skills` && (
        <SkillTracker skillTracker={skillTracker} setSkillTracker={setSkillTracker} />
      )}
      {section === `Experience` && (
        <ExperienceSnapshot
          experienceItems={experienceItems}
          setExperienceItems={setExperienceItems}
        />
      )}
      {section === `CV Checklist` && (
        <CvChecklist cvChecklist={cvChecklist} setCvChecklist={setCvChecklist} />
      )}
      {section === `Interview Prep` && (
        <InterviewPrep interviewPrep={interviewPrep} setInterviewPrep={setInterviewPrep} />
      )}
      {section === `Interviews` && (
        <InterviewsPanel placements={placements} setPlacements={setPlacements} goToTab={C} />
      )}
    </div>
  );
}
