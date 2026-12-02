import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookmarkCheckIcon,
  BookmarkIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MessageCircleIcon,
  SendIcon,
  XIcon,
} from "lucide-react";
import { Card, SectionHeader } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { _c, cc, lc, vc } from "./mentorContent.js";
import { Cc, Dc, Ec, Oc, Tc, kc, wc } from "./mentorEngine.js";
import { usePersistentState } from "../../lib/usePersistentState.js";
import { PAID_PLANS } from "../../lib/billing.js";
function ChatBubble({ role, text, meta: n }) {
  let r = role === `mentor`;
  return (
    <div className={`flex ${r ? `justify-start` : `justify-end`}`}>
      <div
        className="flex items-end gap-2 max-w-[85%]"
        style={{
          flexDirection: r ? `row` : `row-reverse`,
        }}
      >
        {r && (
          <div
            className="rounded-full p-1.5 flex-shrink-0"
            style={{
              background: n.colorSoft,
            }}
          >
            <n.icon
              size={13}
              style={{
                color: n.color,
              }}
            />
          </div>
        )}
        <div
          className="rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed"
          style={{
            background: r ? `var(--surface-alt)` : `var(--cobalt)`,
            color: r ? `var(--ink)` : `var(--on-accent)`,
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
}
export function MentorsScreen({ goToMentor, savedAdvice, setSavedAdvice }) {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow={PAID_PLANS ? `Included with Premium` : `Advice built on your own numbers`}
        title="Your Mentors"
      />
      <p
        className="text-sm"
        style={{
          color: `var(--ink-soft)`,
        }}
      >
        Describe what's actually going on and get an answer built from your own figures — not a
        search result. Each Mentor covers its own specialty, and says so plainly when a question
        belongs to another one.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cc.map((t) => {
          let n = lc[t];
          return (
            <Card key={t} className="ss-card-hover cursor-pointer" onClick={() => goToMentor(t)}>
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="rounded-full p-2.5 flex-shrink-0"
                  style={{
                    background: n.colorSoft,
                  }}
                >
                  <n.icon
                    size={20}
                    style={{
                      color: n.color,
                    }}
                  />
                </div>
                <div
                  className="font-semibold"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {n.label}
                </div>
              </div>
              <p
                className="text-xs"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                {n.tagline}
              </p>
            </Card>
          );
        })}
      </div>
      {savedAdvice.length > 0 && (
        <div>
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-2 flex items-center gap-1.5"
            style={{
              color: `var(--amber)`,
            }}
          >
            <BookmarkCheckIcon size={12} />
            {` Saved advice`}
          </div>
          <div className="space-y-2">
            {savedAdvice.map((t) => (
              <div key={t.id} className="ss-card p-3.5 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div
                    className="text-sm font-medium truncate"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {t.title}
                  </div>
                  <div
                    className="text-[11px] truncate"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {t.path.join(` → `)}
                  </div>
                </div>
                <button
                  onClick={() => goToMentor(t.mentor)}
                  className="text-xs font-semibold flex-shrink-0 ss-focus"
                  style={{
                    color: `var(--cobalt)`,
                  }}
                >
                  Open
                </button>
                <button
                  onClick={() => setSavedAdvice((e) => e.filter((e) => e.id !== t.id))}
                  title="Remove"
                  className="ss-icon-btn ss-focus rounded-full p-1 flex-shrink-0"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  <XIcon size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
function MentorAnswer({ answer, onFollowUp, goTo, saved, onToggleSave }) {
  return (
    <div className="space-y-3 ss-fade-in">
      <Card>
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <div
            className="text-[11px] font-semibold uppercase tracking-wide"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {answer.path.join(` → `)}
          </div>
          <button
            onClick={onToggleSave}
            title={saved ? `Remove from saved advice` : `Save this advice`}
            className="ss-icon-btn ss-focus rounded-full p-1 flex-shrink-0"
            style={{
              color: saved ? `var(--amber)` : `var(--ink-faint)`,
            }}
          >
            {saved ? <BookmarkCheckIcon size={14} /> : <BookmarkIcon size={14} />}
          </button>
        </div>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: `var(--ink)`,
          }}
        >
          {answer.text}
        </p>
        {answer.emotions?.length > 0 && (
          <div className="flex gap-1.5 flex-wrap mt-2.5">
            {answer.emotions.map((e) => (
              <span
                key={e}
                className="text-[11px] px-2 py-0.5 rounded-full"
                style={{
                  background: `var(--surface-alt)`,
                  color: `var(--ink-faint)`,
                }}
              >
                {e}
              </span>
            ))}
          </div>
        )}
      </Card>
      {answer.steps?.length > 0 && (
        <Card>
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-2.5"
            style={{
              color: `var(--cobalt)`,
            }}
          >
            What to actually do
          </div>
          <div className="space-y-2">
            {answer.steps.map((e, t) => (
              <div key={t} className="flex items-start gap-2.5">
                <span
                  className="ss-mono text-[11px] font-semibold flex-shrink-0 rounded-full flex items-center justify-center"
                  style={{
                    width: 18,
                    height: 18,
                    background: `var(--cobalt-soft)`,
                    color: `var(--cobalt)`,
                    marginTop: 1,
                  }}
                >
                  {t + 1}
                </span>
                <span
                  className="text-sm leading-relaxed"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}
      {answer.tools?.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {answer.tools.map((e) => (
            <button
              key={e.label}
              onClick={() => goTo(e.tab)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ss-focus"
              style={{
                background: `var(--surface-alt)`,
                color: `var(--ink-soft)`,
                border: `1px solid var(--border)`,
              }}
            >
              {e.label}
              {` `}
              <ChevronRightIcon size={12} />
            </button>
          ))}
        </div>
      )}
      {answer.followUps?.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {answer.followUps.map((e) => (
            <button
              key={e}
              onClick={() => onFollowUp(e)}
              className="px-3 py-1.5 rounded-full text-xs font-medium ss-focus"
              style={{
                background: `transparent`,
                color: `var(--cobalt)`,
                border: `1px dashed var(--border)`,
              }}
            >
              {e}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export function MentorChat({
  mentorKey,
  mentorApp,
  goTo: n,
  goToMentor: r,
  savedAdvice: i,
  setSavedAdvice: a,
}) {
  let o = lc[mentorKey],
    [s, c] = usePersistentState(`mentorChat_${mentorKey}`, []),
    l = useMemo(
      () =>
        (Array.isArray(s) ? s : [])
          .filter((e) => e && typeof e == `object` && (e.role === `user` || e.role === `mentor`))
          .map((e) =>
            e.role === `mentor` && !e.kind
              ? {
                  role: `mentor`,
                  kind: `legacy`,
                  text: e.text || ``,
                }
              : e,
          )
          .filter((e) =>
            e.role === `user` || e.kind === `legacy` ? !!e.text : e.kind !== `answer` || !!e.answer,
          ),
      [s],
    ),
    u = (...e) => c([...l, ...e]),
    [d, f] = useState(``),
    [p, m] = usePersistentState(`mentorChatAt_${mentorKey}`, 0),
    [h, g] = useState(null),
    v = useRef(null);
  useEffect(() => {
    v.current?.scrollIntoView({
      behavior: `smooth`,
      block: `end`,
    });
  }, [l]);
  let y = useMemo(() => Oc(mentorApp), [mentorApp]),
    b = (mentorApp.profile?.name || ``).split(` `)[0] || ``,
    x = useMemo(() => Dc(mentorKey, y, vc[mentorKey]), [mentorKey, y]),
    S = (e) => {
      c([]);
      m(0);
      f(``);
      g(e);
    };
  useEffect(() => {
    let e = () => p > 0 && Date.now() - p > 600 * 1e3;
    if (e() && l.length) {
      S(`Your last chat timed out after 10 minutes of quiet, so it's been cleared.`);
      return;
    }
    let t = setInterval(() => {
      if (e()) {
        S(`Chat ended after 10 minutes without a message. Nothing was saved.`);
      }
    }, 3e4);
    return () => clearInterval(t);
  }, [p, l.length]);
  let C = (t) => {
      let n = String(t).trim();
      if (!n) {
        return;
      }
      g(null);
      let r = Cc(n);
      if (r === `endchat`) {
        S(`Chat ended. Nothing from it was saved.`);
        return;
      }
      if (r) {
        m(Date.now());
        u(
          {
            role: `user`,
            text: n,
          },
          {
            role: `mentor`,
            kind: `smalltalk`,
            intent: r,
            text: wc[r](o, b),
          },
        );
        f(``);
        return;
      }
      let i = Ec(n, mentorKey);
      if (i) {
        m(Date.now());
        u(
          {
            role: `user`,
            text: n,
          },
          {
            role: `mentor`,
            kind: `handoff`,
            mentor: i.mentor,
            title: i.situation.title,
          },
        );
        f(``);
        return;
      }
      m(Date.now());
      let a = Tc(n, mentorKey),
        s;
      s = a.needsClarifying
        ? {
            kind: `clarify`,
            options: a.options.map((e) => ({
              id: e.id,
              title: e.title,
              path: e.path,
            })),
          }
        : a.situation
          ? {
              kind: `answer`,
              answer: kc(a.situation, y),
            }
          : {
              kind: `unknown`,
            };
      u(
        {
          role: `user`,
          text: n,
        },
        {
          role: `mentor`,
          ...s,
        },
      );
      f(``);
    },
    w = (e) => {
      let t = _c.find((t) => t.id === e);
      if (t) {
        m(Date.now());
        g(null);
        u({
          role: `mentor`,
          kind: `answer`,
          answer: kc(t, y),
        });
      }
    },
    T = (t) =>
      a((n) =>
        n.some((e) => e.id === t.id)
          ? n.filter((e) => e.id !== t.id)
          : [
              {
                id: t.id,
                title: t.title,
                mentor: mentorKey,
                path: t.path,
              },
              ...n,
            ].slice(0, 30),
      );
  return (
    <div className="flex flex-col space-y-4">
      <button
        className="flex items-center gap-1 text-sm font-semibold ss-focus"
        style={{
          color: `var(--ink-soft)`,
        }}
        onClick={() => n(`mentors`)}
      >
        <ChevronLeftIcon size={16} />
        {` All Mentors`}
      </button>
      <div className="flex items-center gap-3">
        <div
          className="rounded-full p-2.5 flex-shrink-0"
          style={{
            background: o.colorSoft,
          }}
        >
          <o.icon
            size={20}
            style={{
              color: o.color,
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div
            className="ss-display font-bold"
            style={{
              color: `var(--ink)`,
            }}
          >
            {o.label}
          </div>
          <div
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {o.tagline}
          </div>
        </div>
        {l.length > 0 && (
          <button
            className="ss-btn-ghost text-xs py-1.5 px-3 flex-shrink-0 ss-focus"
            style={{
              color: `var(--coral)`,
            }}
            onClick={() => S(`Chat ended. Nothing from it was saved.`)}
          >
            End chat
          </button>
        )}
      </div>
      {h && (
        <Card className="ss-fade-in">
          <div className="flex items-start gap-3">
            <CheckIcon
              size={15}
              className="flex-shrink-0"
              style={{
                color: `var(--mint)`,
                marginTop: 2,
              }}
            />
            <p
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {h}
            </p>
          </div>
        </Card>
      )}
      {l.length === 0 && (
        <>
          <Card
            style={{
              background: Q,
              borderColor: `transparent`,
            }}
          >
            <p
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink)`,
              }}
            >
              {o.greeting}
            </p>
          </Card>
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Where you are right now
            </div>
            <p
              className="text-xs mb-2"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Picked from your own figures — tap one, or just type what's going on.
            </p>
            <div className="space-y-2">
              {x.map((e) => (
                <button
                  key={e.label}
                  onClick={() => (e.id ? w(e.id) : C(e.label))}
                  className="ss-card ss-card-hover w-full text-left p-3.5 flex items-center gap-3 ss-focus"
                >
                  <MessageCircleIcon
                    size={15}
                    className="flex-shrink-0"
                    style={{
                      color: o.color,
                    }}
                  />
                  <span
                    className="flex-1 text-sm"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.label}
                  </span>
                  <ChevronRightIcon
                    size={15}
                    className="flex-shrink-0"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </>
      )}
      <div className="space-y-3">
        {l.map((t, a) => {
          if (t.role === `user`) {
            return <ChatBubble key={a} role="user" text={t.text} meta={o} />;
          }
          if (t.kind === `clarify`) {
            return (
              <Card key={a} className="ss-fade-in">
                <p
                  className="text-sm leading-relaxed mb-3"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  That could mean a few different things, and the answers are genuinely different.
                  Which is closest?
                </p>
                <div className="space-y-2">
                  {t.options.map((e) => (
                    <button
                      key={e.id}
                      onClick={() => w(e.id)}
                      className="w-full text-left rounded-xl p-3 ss-focus"
                      style={{
                        background: `var(--surface-alt)`,
                      }}
                    >
                      <div
                        className="text-sm font-semibold"
                        style={{
                          color: `var(--ink)`,
                        }}
                      >
                        {e.title}
                      </div>
                      <div
                        className="text-[11px] mt-0.5"
                        style={{
                          color: `var(--ink-faint)`,
                        }}
                      >
                        {e.path.join(` → `)}
                      </div>
                    </button>
                  ))}
                </div>
              </Card>
            );
          }
          if (t.kind === `legacy` || t.kind === `smalltalk`) {
            return (
              <div key={a}>
                <ChatBubble role="mentor" text={t.text} meta={o} />
                {(t.intent === `greeting` ||
                  t.intent === `help` ||
                  t.intent === `confused` ||
                  t.intent === `affirm`) && (
                  <div className="flex gap-2 flex-wrap mt-2">
                    {x.slice(0, 3).map((e) => (
                      <button
                        key={e.label}
                        onClick={() => (e.id ? w(e.id) : C(e.label))}
                        className="px-3 py-1.5 rounded-full text-xs font-medium ss-focus"
                        style={{
                          background: `transparent`,
                          color: `var(--cobalt)`,
                          border: `1px dashed var(--border)`,
                        }}
                      >
                        {e.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          }
          if (t.kind === `handoff`) {
            let e = lc[t.mentor];
            return (
              <Card key={a} className="ss-fade-in">
                <p
                  className="text-sm leading-relaxed mb-3"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {`That one belongs to your `}
                  <strong>{e.label}</strong>
                  {` — they cover `}
                  {e.tagline.replace(/ — nothing else\.$/, ``)}. I'd rather hand you over than guess
                  at it.
                </p>
                <button
                  className="ss-btn-ghost w-full text-sm flex items-center justify-center gap-2 ss-focus"
                  onClick={() => r(t.mentor)}
                >
                  <e.icon
                    size={15}
                    style={{
                      color: e.color,
                    }}
                  />
                  {` Ask your `}
                  {e.label}
                  {` about `}
                  {t.title.toLowerCase()}
                </button>
              </Card>
            );
          }
          return t.kind === `unknown` ? (
            <Card key={a} className="ss-fade-in">
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink)`,
                }}
              >
                I don't have anything useful on that one, and I'd rather say so than improvise. Try
                one of the questions below, or another Mentor if it belongs to them.
              </p>
              <div className="flex gap-2 flex-wrap mt-3">
                {vc[mentorKey].slice(0, 3).map((e) => (
                  <button
                    key={e}
                    onClick={() => C(e)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium ss-focus"
                    style={{
                      background: `transparent`,
                      color: `var(--cobalt)`,
                      border: `1px dashed var(--border)`,
                    }}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </Card>
          ) : t.answer ? (
            <MentorAnswer
              key={a}
              answer={t.answer}
              goTo={n}
              onFollowUp={C}
              saved={i.some((e) => e.id === t.answer.id)}
              onToggleSave={() => T(t.answer)}
            />
          ) : null;
        })}
        <div ref={v} />
      </div>
      {l.length > 0 && (
        <button
          className="text-xs font-semibold mx-auto ss-focus"
          style={{
            color: `var(--ink-faint)`,
          }}
          onClick={() => S(`Chat ended. Nothing from it was saved.`)}
        >
          End chat and start fresh
        </button>
      )}
      <div
        className="sticky bottom-0 pt-2 flex items-center gap-2"
        style={{
          background: `var(--bg)`,
        }}
      >
        <input
          className="ss-input"
          placeholder={`Tell your ${o.label} what's going on, or type "end chat"`}
          value={d}
          onChange={(e) => f(e.target.value)}
          onKeyDown={(e) => e.key === `Enter` && C(d)}
        />
        <button
          className="ss-btn-primary ss-focus flex-shrink-0 p-2.5 rounded-full"
          onClick={() => C(d)}
          disabled={!d.trim()}
          title="Send"
        >
          <SendIcon size={16} />
        </button>
      </div>
    </div>
  );
}
