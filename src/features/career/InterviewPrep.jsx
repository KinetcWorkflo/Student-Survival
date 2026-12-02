import { useState } from "react";
import { CheckIcon, PlusIcon } from "lucide-react";
import { Card, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { hs, ms, ps } from "../../data/seed.js";
import { $u } from "./careerLogic.js";
import { useToast } from "../../lib/contexts.js";
export function InterviewPrep({ interviewPrep, setInterviewPrep }) {
  let n = useToast(),
    [r, i] = useState(``),
    [a, o] = useState(``),
    [s, c] = useState(null),
    l = (e) =>
      setInterviewPrep((t) => {
        let n = t.checklist.map((t, n) => (n === e ? !t : t));
        return {
          ...t,
          checklist: n,
        };
      }),
    u = (e) =>
      setInterviewPrep((t) => ({
        ...t,
        customChecklist: t.customChecklist.map((t) =>
          t.id === e
            ? {
                ...t,
                done: !t.done,
              }
            : t,
        ),
      })),
    d = (e) =>
      setInterviewPrep((t) => ({
        ...t,
        questionsPractised: t.questionsPractised.map((t, n) => (n === e ? !t : t)),
      })),
    f = (e) =>
      setInterviewPrep((t) => ({
        ...t,
        customQuestions: t.customQuestions.map((t) =>
          t.id === e
            ? {
                ...t,
                done: !t.done,
              }
            : t,
        ),
      })),
    p = () => {
      let e = r.trim();
      if (e) {
        setInterviewPrep((t) => ({
          ...t,
          customChecklist: [
            ...t.customChecklist,
            {
              id: Date.now(),
              label: e,
              done: false,
            },
          ],
        }));
        i(``);
      }
    },
    m = () => {
      let e = a.trim();
      if (e) {
        setInterviewPrep((t) => ({
          ...t,
          customQuestions: [
            ...t.customQuestions,
            {
              id: Date.now(),
              label: e,
              done: false,
            },
          ],
        }));
        o(``);
      }
    },
    h = (e, t, n, r) =>
      c(
        t === `baseline`
          ? {
              kind: e,
              mode: t,
              idx: n,
              label: r,
            }
          : {
              kind: e,
              mode: t,
              id: n,
              label: r,
            },
      ),
    g = () => {
      if (!s.label.trim()) {
        n(`Give it some text first.`, {
          tone: `danger`,
        });
        return;
      }
      let e = s.label.trim();
      setInterviewPrep((t) =>
        s.kind === `checklist`
          ? s.mode === `baseline`
            ? {
                ...t,
                checklistEdits: {
                  ...t.checklistEdits,
                  [s.idx]: e,
                },
              }
            : {
                ...t,
                customChecklist: t.customChecklist.map((t) =>
                  t.id === s.id
                    ? {
                        ...t,
                        label: e,
                      }
                    : t,
                ),
              }
          : s.mode === `baseline`
            ? {
                ...t,
                questionEdits: {
                  ...t.questionEdits,
                  [s.idx]: e,
                },
              }
            : {
                ...t,
                customQuestions: t.customQuestions.map((t) =>
                  t.id === s.id
                    ? {
                        ...t,
                        label: e,
                      }
                    : t,
                ),
              },
      );
      c(null);
    },
    v = () => {
      setInterviewPrep((e) =>
        s.kind === `checklist`
          ? s.mode === `baseline`
            ? {
                ...e,
                checklistRemoved: [...e.checklistRemoved, s.idx],
              }
            : {
                ...e,
                customChecklist: e.customChecklist.filter((e) => e.id !== s.id),
              }
          : s.mode === `baseline`
            ? {
                ...e,
                questionsRemoved: [...e.questionsRemoved, s.idx],
              }
            : {
                ...e,
                customQuestions: e.customQuestions.filter((e) => e.id !== s.id),
              },
      );
      c(null);
      n(`Removed`, {
        tone: `success`,
      });
    },
    y = $u(
      hs,
      interviewPrep.checklist,
      interviewPrep.checklistRemoved,
      interviewPrep.customChecklist,
    ),
    b = $u(
      ps,
      interviewPrep.questionsPractised,
      interviewPrep.questionsRemoved,
      interviewPrep.customQuestions,
    );
  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader eyebrow="I don't know how to prepare" title="The STAR method" />
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {ms.map((e) => (
            <div
              key={e.letter}
              className="rounded-xl p-3"
              style={{
                background: `var(--surface-alt)`,
              }}
            >
              <div
                className="ss-mono text-lg font-semibold mb-1"
                style={{
                  color: `var(--cobalt)`,
                }}
              >
                {e.letter}
              </div>
              <div
                className="text-sm font-semibold"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e.label}
              </div>
              <div
                className="text-xs mt-1"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {e.desc}
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionHeader
          eyebrow="Tap any item to edit or remove it"
          title="Preparation checklist"
          action={
            <span
              className="text-xs ss-mono"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {y.doneCount}/{y.total}
            </span>
          }
        />
        <div className="space-y-1">
          {hs.map((t, n) => {
            if (interviewPrep.checklistRemoved.includes(n)) {
              return null;
            }
            let r = interviewPrep.checklistEdits[n] ?? t;
            return (
              <div key={n} className="flex items-center gap-3 py-1.5">
                <button
                  onClick={() => l(n)}
                  className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${interviewPrep.checklist[n] ? `ss-pop` : ``}`}
                  style={{
                    background: interviewPrep.checklist[n] ? `var(--mint)` : `var(--surface-alt)`,
                    border: `1px solid var(--border)`,
                  }}
                >
                  {interviewPrep.checklist[n] && <CheckIcon size={13} color="white" />}
                </button>
                <button
                  onClick={() => h(`checklist`, `baseline`, n, r)}
                  className="text-sm flex-1 text-left ss-strike ss-focus"
                  style={{
                    color: interviewPrep.checklist[n] ? `var(--ink-faint)` : `var(--ink)`,
                    textDecoration: interviewPrep.checklist[n] ? `line-through` : `none`,
                  }}
                  title="Tap to edit or remove this item"
                >
                  {r}
                </button>
              </div>
            );
          })}
          {interviewPrep.customChecklist.map((e) => (
            <div key={e.id} className="flex items-center gap-3 py-1.5">
              <button
                onClick={() => u(e.id)}
                className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${e.done ? `ss-pop` : ``}`}
                style={{
                  background: e.done ? `var(--mint)` : `var(--surface-alt)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e.done && <CheckIcon size={13} color="white" />}
              </button>
              <button
                onClick={() => h(`checklist`, `custom`, e.id, e.label)}
                className="text-sm flex-1 text-left ss-strike ss-focus"
                style={{
                  color: e.done ? `var(--ink-faint)` : `var(--ink)`,
                  textDecoration: e.done ? `line-through` : `none`,
                }}
                title="Tap to edit or remove this item"
              >
                {e.label}
              </button>
            </div>
          ))}
        </div>
        <div
          className="flex items-center gap-2 mt-4 pt-4 border-t"
          style={{
            borderColor: `var(--border)`,
          }}
        >
          <input
            className="ss-input"
            placeholder="Add your own checklist item…"
            value={r}
            onChange={(e) => i(e.target.value)}
            onKeyDown={(e) => e.key === `Enter` && p()}
          />
          <button
            className="ss-btn-primary ss-focus flex-shrink-0"
            onClick={p}
            disabled={!r.trim()}
          >
            <PlusIcon size={16} />
          </button>
        </div>
      </Card>
      <Card>
        <SectionHeader
          eyebrow="Tap any question to edit or remove it"
          title="Common questions"
          action={
            <span
              className="text-xs ss-mono"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {b.doneCount}/{b.total}
              {` practised`}
            </span>
          }
        />
        <div className="space-y-1">
          {ps.map((t, n) => {
            if (interviewPrep.questionsRemoved.includes(n)) {
              return null;
            }
            let r = interviewPrep.questionEdits[n] ?? t;
            return (
              <div key={n} className="flex items-center gap-3 py-1.5">
                <button
                  onClick={() => d(n)}
                  className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${interviewPrep.questionsPractised[n] ? `ss-pop` : ``}`}
                  style={{
                    background: interviewPrep.questionsPractised[n]
                      ? `var(--mint)`
                      : `var(--surface-alt)`,
                    border: `1px solid var(--border)`,
                  }}
                >
                  {interviewPrep.questionsPractised[n] && <CheckIcon size={13} color="white" />}
                </button>
                <button
                  onClick={() => h(`question`, `baseline`, n, r)}
                  className="text-sm flex-1 text-left ss-focus"
                  style={{
                    color: `var(--ink)`,
                  }}
                  title="Tap to edit or remove this question"
                >
                  {r}
                </button>
              </div>
            );
          })}
          {interviewPrep.customQuestions.map((e) => (
            <div key={e.id} className="flex items-center gap-3 py-1.5">
              <button
                onClick={() => f(e.id)}
                className={`ss-check w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ss-focus ${e.done ? `ss-pop` : ``}`}
                style={{
                  background: e.done ? `var(--mint)` : `var(--surface-alt)`,
                  border: `1px solid var(--border)`,
                }}
              >
                {e.done && <CheckIcon size={13} color="white" />}
              </button>
              <button
                onClick={() => h(`question`, `custom`, e.id, e.label)}
                className="text-sm flex-1 text-left ss-focus"
                style={{
                  color: `var(--ink)`,
                }}
                title="Tap to edit or remove this question"
              >
                {e.label}
              </button>
            </div>
          ))}
        </div>
        <div
          className="flex items-center gap-2 mt-4 pt-4 border-t"
          style={{
            borderColor: `var(--border)`,
          }}
        >
          <input
            className="ss-input"
            placeholder="Add your own question…"
            value={a}
            onChange={(e) => o(e.target.value)}
            onKeyDown={(e) => e.key === `Enter` && m()}
          />
          <button
            className="ss-btn-primary ss-focus flex-shrink-0"
            onClick={m}
            disabled={!a.trim()}
          >
            <PlusIcon size={16} />
          </button>
        </div>
      </Card>
      <Modal
        open={!!s}
        onClose={() => c(null)}
        title={s?.kind === `question` ? `Edit question` : `Edit checklist item`}
      >
        <Field label={s?.kind === `question` ? `Question` : `Item`}>
          <input
            className="ss-input"
            value={s?.label || ``}
            onChange={(e) =>
              c((t) => ({
                ...t,
                label: e.target.value,
              }))
            }
          />
        </Field>
        <button className="ss-btn-primary w-full mt-1 ss-focus" onClick={g}>
          Save changes
        </button>
        <button
          className="ss-btn-ghost w-full mt-2 text-sm ss-focus"
          style={{
            color: `var(--coral)`,
          }}
          onClick={v}
        >
          Remove
        </button>
      </Modal>
      <Card>
        <SectionHeader title="Confidence level" />
        <Field label={`How confident do you feel right now — ${interviewPrep.confidence}/10`}>
          <input
            type="range"
            min="1"
            max="10"
            className="ss-range"
            value={interviewPrep.confidence}
            onChange={(e) =>
              setInterviewPrep((t) => ({
                ...t,
                confidence: parseInt(e.target.value),
              }))
            }
          />
        </Field>
      </Card>
    </div>
  );
}
