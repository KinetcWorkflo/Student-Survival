import { CheckIcon } from "lucide-react";
import { EditableList } from "../../components/EditableList.jsx";
import { Card, SectionHeader } from "../../components/ui.jsx";
import { useToast } from "../../lib/contexts.js";
export function CareerProfilePanel({ profile, careerProfile, setCareerProfile, experienceItems }) {
  let i = useToast();
  return (
    <div className="space-y-6">
      <Card
        style={{
          background: `linear-gradient(135deg, var(--cobalt-soft), var(--mint-soft))`,
          borderColor: `transparent`,
        }}
      >
        <SectionHeader
          eyebrow="What employers will see — a factual summary, not a score"
          title="Your career profile"
        />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div>
            <div
              className="text-sm font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {profile.course}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {profile.university}
              {` · `}
              {profile.year}
            </div>
          </div>
          <div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {careerProfile.skills.length}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              skills listed
            </div>
          </div>
          <div>
            <div
              className="ss-mono text-2xl font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {experienceItems.length}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              activities logged
            </div>
          </div>
          <div>
            <div
              className="text-sm font-semibold"
              style={{
                color: `var(--ink)`,
              }}
            >
              {careerProfile.cvCreated ? `Draft started` : `No draft yet`}
            </div>
            <div
              className="text-xs"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              CV
            </div>
          </div>
        </div>
        <p
          className="text-xs mt-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Education is pulled from your account Profile — update it there if it changes.
        </p>
      </Card>
      <Card>
        <SectionHeader eyebrow="Shown to employers on your profile" title="Skills" />
        <EditableList
          items={careerProfile.skills}
          onAdd={(e) =>
            setCareerProfile((t) => ({
              ...t,
              skills: [...new Set([...t.skills, e])],
            }))
          }
          onRemove={(e) =>
            setCareerProfile((t) => ({
              ...t,
              skills: t.skills.filter((t) => t !== e),
            }))
          }
          placeholder="Add a skill, e.g. Excel"
        />
      </Card>
      <Card>
        <SectionHeader
          eyebrow="Things you've built, researched, or contributed to"
          title="Projects"
        />
        <EditableList
          items={careerProfile.projects}
          onAdd={(e) =>
            setCareerProfile((t) => ({
              ...t,
              projects: [...new Set([...t.projects, e])],
            }))
          }
          onRemove={(e) =>
            setCareerProfile((t) => ({
              ...t,
              projects: t.projects.filter((t) => t !== e),
            }))
          }
          placeholder="Add a project, e.g. Petrol taxation research"
        />
      </Card>
      <Card>
        <SectionHeader eyebrow="What draws you to a role or industry" title="Interests" />
        <EditableList
          items={careerProfile.interests}
          onAdd={(e) =>
            setCareerProfile((t) => ({
              ...t,
              interests: [...new Set([...t.interests, e])],
            }))
          }
          onRemove={(e) =>
            setCareerProfile((t) => ({
              ...t,
              interests: t.interests.filter((t) => t !== e),
            }))
          }
          placeholder="Add an interest, e.g. Sustainable finance"
        />
      </Card>
      <Card>
        <SectionHeader eyebrow="What are you working towards" title="Career goal" />
        <textarea
          className="ss-input"
          rows={3}
          placeholder="e.g. A finance placement in my third year."
          value={careerProfile.goal}
          onChange={(e) =>
            setCareerProfile((t) => ({
              ...t,
              goal: e.target.value,
            }))
          }
        />
      </Card>
      <Card>
        <SectionHeader
          eyebrow="No upload needed — this just tracks that you've started"
          title="CV"
        />
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setCareerProfile((e) => ({
                ...e,
                cvCreated: !e.cvCreated,
              }));
              if (!careerProfile.cvCreated) {
                i(`Nice — first CV milestone unlocked.`, {
                  tone: `celebrate`,
                });
              }
            }}
            className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${careerProfile.cvCreated ? `ss-pop` : ``}`}
            style={{
              background: careerProfile.cvCreated ? `var(--mint)` : `var(--surface-alt)`,
              border: `1px solid var(--border)`,
            }}
          >
            {careerProfile.cvCreated && <CheckIcon size={13} color="white" />}
          </button>
          <span
            className="text-sm"
            style={{
              color: `var(--ink)`,
            }}
          >
            I've put together a first draft of my CV
          </span>
        </div>
      </Card>
    </div>
  );
}
