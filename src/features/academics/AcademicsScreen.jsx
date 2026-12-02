import { PillTabs, SectionHeader } from "../../components/ui.jsx";
import { AcademicsOverview } from "./AcademicsOverview.jsx";
import { AssessmentsPanel } from "./AssessmentsPanel.jsx";
import { AssignmentsPanel } from "./AssignmentsPanel.jsx";
import { ModulesNeedingAttention } from "./ModulesNeedingAttention.jsx";
import { ModulesPanel } from "./ModulesPanel.jsx";
import { StudyPlanPanel } from "./StudyPlanPanel.jsx";
export function AcademicsScreen({
  timetable,
  setTimetable,
  assignments,
  setAssignments,
  moduleDetails,
  setModuleDetails,
  profile,
  studySessionsThisWeek,
  setStudySessionsThisWeek,
  customStudyTasks,
  setCustomStudyTasks,
  onStudyLogged,
  section,
  setSection,
  focusAssignmentId,
}) {
  let h = (e) => setSection(e);
  return (
    <div className="ss-fade-in space-y-6">
      <SectionHeader eyebrow="Academics" title="What should I do next to stay on top of my work?" />
      <PillTabs
        options={[
          `Overview`,
          `Assignments`,
          `Study Planner`,
          `Assessments`,
          `Grade Calculator`,
          `Progress`,
        ]}
        active={section}
        onChange={setSection}
      />
      {section === `Overview` && (
        <AcademicsOverview
          timetable={timetable}
          setTimetable={setTimetable}
          assignments={assignments}
          moduleDetails={moduleDetails}
          studySessionsThisWeek={studySessionsThisWeek}
          goToTab={h}
        />
      )}
      {section === `Assignments` && (
        <AssignmentsPanel
          assignments={assignments}
          setAssignments={setAssignments}
          moduleDetails={moduleDetails}
          goToTab={h}
          focusAssignmentId={focusAssignmentId}
        />
      )}
      {section === `Study Planner` && (
        <StudyPlanPanel
          assignments={assignments}
          moduleDetails={moduleDetails}
          studySessionsThisWeek={studySessionsThisWeek}
          setStudySessionsThisWeek={setStudySessionsThisWeek}
          customStudyTasks={customStudyTasks}
          setCustomStudyTasks={setCustomStudyTasks}
          onStudyLogged={onStudyLogged}
          goToTab={h}
        />
      )}
      {section === `Assessments` && (
        <AssessmentsPanel
          moduleDetails={moduleDetails}
          setModuleDetails={setModuleDetails}
          goToTab={h}
        />
      )}
      {section === `Grade Calculator` && (
        <ModulesPanel moduleDetails={moduleDetails} setModuleDetails={setModuleDetails} />
      )}
      {section === `Progress` && (
        <ModulesNeedingAttention
          assignments={assignments}
          moduleDetails={moduleDetails}
          studySessionsThisWeek={studySessionsThisWeek}
          goToTab={h}
        />
      )}
    </div>
  );
}
