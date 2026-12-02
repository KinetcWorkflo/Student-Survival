import { useMemo, useState } from "react";
import {
  BookmarkCheckIcon,
  BookmarkIcon,
  BookOpenIcon,
  BriefcaseIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  LockIcon,
  SearchIcon,
  SparklesIcon,
  WalletIcon,
} from "lucide-react";
import { Badge, Card, SectionHeader } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { $ } from "../health/ExercisePlan.jsx";
import { Bo, Fo, Ho, Ko, Po, Uo, Vo, zo } from "./resources.js";
import { usePlan, useToast } from "../../lib/contexts.js";
const Bl = {
  Finance: {
    icon: WalletIcon,
    color: `var(--cobalt)`,
  },
  Academics: {
    icon: BookOpenIcon,
    color: `var(--mint)`,
  },
  Career: {
    icon: BriefcaseIcon,
    color: `var(--amber)`,
  },
  "Health & Wellbeing": {
    icon: HeartIcon,
    color: `var(--coral)`,
  },
};
const Vl = {
  Beginner: {
    color: `var(--mint)`,
    bg: `var(--mint-soft)`,
  },
  Intermediate: {
    color: `var(--amber)`,
    bg: `var(--amber-soft)`,
  },
  Advanced: {
    color: `var(--coral)`,
    bg: `var(--coral-soft)`,
  },
};
function ResourceCard({ r: e, state, bookmarked, onOpen, reason }) {
  let a = Bl[e.category];
  return (
    <Card hover={true} className="cursor-pointer flex flex-col gap-2" onClick={onOpen}>
      <div className="flex items-start gap-3">
        <div
          className="rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            width: 34,
            height: 34,
            background: `var(--surface-alt)`,
          }}
        >
          <a.icon
            size={16}
            style={{
              color: a.color,
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <span
              className="ss-display text-sm font-semibold leading-snug"
              style={{
                color: `var(--ink)`,
              }}
            >
              {e.title}
            </span>
            {bookmarked && (
              <BookmarkIcon
                size={13}
                className="flex-shrink-0 mt-0.5"
                style={{
                  color: `var(--amber)`,
                  fill: `var(--amber)`,
                }}
              />
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap mt-1">
            <span
              className="text-[11px]"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {e.category}
            </span>
            <span
              className="text-[11px]"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              ·
            </span>
            <span
              className="text-[11px]"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {zo(e)}
              {` min read`}
            </span>
            <Badge color={Vl[e.difficulty].color} bg={Vl[e.difficulty].bg}>
              {e.difficulty}
            </Badge>
            {state === `read` && (
              <span
                className="text-[11px] font-semibold"
                style={{
                  color: `var(--mint)`,
                }}
              >
                Read
              </span>
            )}
            {state === `reading` && (
              <span
                className="text-[11px] font-semibold"
                style={{
                  color: `var(--cobalt)`,
                }}
              >
                In progress
              </span>
            )}
          </div>
        </div>
      </div>
      {reason ? (
        <p
          className="text-xs leading-relaxed"
          style={{
            color: `var(--cobalt)`,
          }}
        >
          {reason}
        </p>
      ) : (
        <p
          className="text-xs leading-relaxed"
          style={{
            color: `var(--ink-soft)`,
            display: `-webkit-box`,
            WebkitLineClamp: 2,
            WebkitBoxOrient: `vertical`,
            overflow: `hidden`,
          }}
        >
          {e.intro}
        </p>
      )}
    </Card>
  );
}
function ResourceChecklist({ r: e, ctx, progress, setProgress, onBack, onOpen: a }) {
  let o = useToast(),
    s = usePlan() === `Premium`,
    c = progress[e.id] || {},
    l = c.checked || [],
    u = useMemo(() => Ko(e, ctx), [e, ctx]),
    d = (t) =>
      setProgress((n) => ({
        ...n,
        [e.id]: {
          ...(n[e.id] || {}),
          ...t,
        },
      })),
    f = (t) => {
      let n = l.includes(t) ? l.filter((e) => e !== t) : [...l, t];
      d({
        checked: n,
        done: n.length === e.checklist.length || c.done,
      });
      if (n.length === e.checklist.length) {
        o(`Checklist complete`, {
          tone: `celebrate`,
        });
      }
    },
    p = Bl[e.category];
  return (
    <div className="ss-fade-in space-y-5">
      <div className="flex items-center justify-between gap-2">
        <button
          className="flex items-center gap-1 text-sm font-semibold ss-focus"
          style={{
            color: `var(--ink-soft)`,
          }}
          onClick={onBack}
        >
          <ChevronLeftIcon size={16} />
          {` All resources`}
        </button>
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              d({
                bookmarked: !c.bookmarked,
              });
              o(c.bookmarked ? `Bookmark removed` : `Saved for later`, {
                tone: c.bookmarked ? `danger` : `success`,
              });
            }}
            title={c.bookmarked ? `Remove bookmark` : `Save for later`}
            className="ss-icon-btn ss-focus rounded-full p-2"
            style={{
              color: c.bookmarked ? `var(--amber)` : `var(--ink-faint)`,
            }}
          >
            {c.bookmarked ? <BookmarkCheckIcon size={16} /> : <BookmarkIcon size={16} />}
          </button>
          <button
            onClick={() => {
              d({
                done: !c.done,
              });
              o(c.done ? `Marked unread` : `Marked as read`, {
                tone: `success`,
              });
            }}
            title={c.done ? `Mark unread` : `Mark as read`}
            className="ss-icon-btn ss-focus rounded-full p-2"
            style={{
              color: c.done ? `var(--mint)` : `var(--ink-faint)`,
            }}
          >
            <CheckIcon size={16} />
          </button>
        </div>
      </div>
      <div>
        <div className="flex items-center gap-2 mb-2">
          <p.icon
            size={15}
            style={{
              color: p.color,
            }}
          />
          <span
            className="text-xs font-semibold uppercase tracking-wide"
            style={{
              color: p.color,
            }}
          >
            {e.category}
          </span>
        </div>
        <h2
          className="ss-display text-2xl font-semibold leading-tight mb-2"
          style={{
            color: `var(--ink)`,
          }}
        >
          {e.title}
        </h2>
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <span
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {zo(e)}
            {` min read`}
          </span>
          <Badge color={Vl[e.difficulty].color} bg={Vl[e.difficulty].bg}>
            {e.difficulty}
          </Badge>
        </div>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {e.intro}
        </p>
      </div>
      {u &&
        (s ? (
          <Card
            style={{
              background: Q,
              borderColor: `transparent`,
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <SparklesIcon
                size={14}
                style={{
                  color: `var(--cobalt)`,
                }}
              />
              <span
                className="text-xs font-semibold uppercase tracking-wide"
                style={{
                  color: `var(--cobalt)`,
                }}
              >
                Applied to you
              </span>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink)`,
              }}
            >
              {u}
            </p>
          </Card>
        ) : (
          <Card>
            <div className="flex items-start gap-3">
              <LockIcon
                size={15}
                className="flex-shrink-0 mt-0.5"
                style={{
                  color: `var(--ink-faint)`,
                }}
              />
              <div>
                <div
                  className="text-sm font-semibold mb-1"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  Premium reads this against your own numbers
                </div>
                <p
                  className="text-xs leading-relaxed"
                  style={{
                    color: `var(--ink-soft)`,
                  }}
                >
                  The whole article stays free — this adds a line at the top telling you what it
                  means for your actual budget, marks or sleep.
                </p>
              </div>
            </div>
          </Card>
        ))}
      <Card>
        <div
          className="text-xs font-semibold uppercase tracking-wide mb-2.5"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Key takeaways
        </div>
        <div className="space-y-2">
          {e.takeaways.map((e, t) => (
            <div key={t} className="flex items-start gap-2.5">
              <span
                className="rounded-full flex-shrink-0"
                style={{
                  width: 5,
                  height: 5,
                  background: p.color,
                  marginTop: 8,
                }}
              />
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
      <div className="space-y-4">
        {e.sections.map((e, t) => (
          <div key={t}>
            <h3
              className="ss-display text-base font-semibold mb-1.5"
              style={{
                color: `var(--ink)`,
              }}
            >
              {e.heading}
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              {e.body}
            </p>
          </div>
        ))}
      </div>
      <Card>
        <SectionHeader eyebrow="What should I do next?" title="Action checklist" />
        <div className="space-y-1">
          {e.checklist.map((e, t) => {
            let n = l.includes(t);
            return (
              <button
                key={t}
                onClick={() => f(t)}
                className="flex items-start gap-2.5 w-full text-left py-2 ss-focus rounded-lg"
              >
                <span
                  className="ss-check flex-shrink-0 rounded-md flex items-center justify-center"
                  style={{
                    width: 19,
                    height: 19,
                    marginTop: 1,
                    background: n ? `var(--mint)` : `transparent`,
                    border: `1.5px solid ${n ? `var(--mint)` : `var(--border)`}`,
                  }}
                >
                  {n && <CheckIcon size={12} color="#fff" />}
                </span>
                <span
                  className="text-sm leading-relaxed"
                  style={{
                    color: n ? `var(--ink-faint)` : `var(--ink)`,
                    textDecoration: n ? `line-through` : `none`,
                  }}
                >
                  {e}
                </span>
              </button>
            );
          })}
        </div>
        <div
          className="text-xs mt-2"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          {l.length}
          {` of `}
          {e.checklist.length}
          {` done`}
        </div>
      </Card>
      <Card>
        <div
          className="text-xs font-semibold uppercase tracking-wide mb-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          Common questions
        </div>
        <div className="space-y-3">
          {e.faqs.map((e, t) => (
            <div key={t}>
              <div
                className="text-sm font-semibold mb-1"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e.q}
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {e.a}
              </p>
            </div>
          ))}
        </div>
      </Card>
      {e.related.length > 0 && (
        <div>
          <div
            className="text-xs font-semibold uppercase tracking-wide mb-2"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Read next
          </div>
          <div className="space-y-2">
            {e.related
              .map((e) => Vo(e))
              .filter(Boolean)
              .map((e) => (
                <button
                  key={e.id}
                  onClick={() => a(e.id)}
                  className="ss-card ss-card-hover w-full text-left p-3.5 flex items-center gap-3 ss-focus"
                >
                  <span
                    className="flex-1 text-sm font-medium"
                    style={{
                      color: `var(--ink)`,
                    }}
                  >
                    {e.title}
                  </span>
                  <span
                    className="text-xs flex-shrink-0"
                    style={{
                      color: `var(--ink-faint)`,
                    }}
                  >
                    {zo(e)}
                    {` min`}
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
      )}
    </div>
  );
}
export function ResourcesScreen(props) {
  let { progress: t, setProgress: n } = props,
    [r, i] = useState(null),
    [a, o] = useState(``),
    [s, c] = useState(`All`),
    l = (e) => (t[e]?.done ? `read` : t[e]?.openedAt ? `reading` : null),
    u = (e) => {
      i(e);
      n((t) => ({
        ...t,
        [e]: {
          ...(t[e] || {}),
          openedAt: $,
        },
      }));
    },
    d = useMemo(() => {
      let e = Fo;
      if (Po.includes(s)) {
        e = e.filter((e) => e.category === s);
      } else {
        if (s === `Beginner` || s === `Advanced`) {
          e = e.filter((e) => e.difficulty === s);
        } else {
          if (s === `Recently added`) {
            e = [...e].sort((e, t) => t.added.localeCompare(e.added));
          } else {
            if (s === `Essentials`) {
              e = e.filter((e) => e.essential);
            } else {
              if (s === `Saved`) {
                e = e.filter((e) => t[e.id]?.bookmarked);
              }
            }
          }
        }
      }
      return Bo(e, a);
    }, [s, a, t]),
    f = r ? Vo(r) : null;
  if (f) {
    return (
      <ResourceChecklist
        key={f.id}
        r={f}
        ctx={props}
        progress={t}
        setProgress={n}
        onBack={() => i(null)}
        onOpen={u}
      />
    );
  }
  let p = Fo.filter((e) => t[e.id]?.openedAt && !t[e.id]?.done).slice(0, 3),
    m = Uo(props),
    h = Ho($),
    g = h.ids.map((e) => Vo(e)).filter(Boolean),
    v = a.trim() || s !== `All`;
  return (
    <div className="ss-fade-in space-y-5">
      <SectionHeader eyebrow="Free, and staying free" title="Resources" />
      <p
        className="text-sm -mt-3"
        style={{
          color: `var(--ink-soft)`,
        }}
      >
        {`Practical guidance for the parts of university nobody explains. `}
        {Fo.length}
        {` guides across money, study, career and wellbeing.`}
      </p>
      <div className="relative">
        <SearchIcon
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            color: `var(--ink-faint)`,
          }}
        />
        <input
          className="ss-input"
          style={{
            paddingLeft: 34,
          }}
          placeholder="Search resources..."
          value={a}
          onChange={(e) => o(e.target.value)}
        />
      </div>
      <div className="flex gap-2 overflow-x-auto ss-scroll pb-1">
        {[`All`, ...Po, `Essentials`, `Recently added`, `Beginner`, `Advanced`, `Saved`].map(
          (e) => (
            <button
              key={e}
              onClick={() => c(e)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 ss-focus"
              style={{
                background: s === e ? `var(--cobalt)` : `var(--surface-alt)`,
                color: s === e ? `var(--on-accent)` : `var(--ink-soft)`,
                border: `1px solid var(--border)`,
              }}
            >
              {e}
            </button>
          ),
        )}
      </div>
      {v ? (
        <div className="space-y-3">
          {d.map((e) => (
            <ResourceCard
              key={e.id}
              r={e}
              state={l(e.id)}
              bookmarked={t[e.id]?.bookmarked}
              onOpen={() => u(e.id)}
            />
          ))}
          {d.length === 0 && (
            <Card className="text-center py-8">
              <SearchIcon
                size={24}
                className="mx-auto mb-2"
                style={{
                  color: `var(--ink-faint)`,
                }}
              />
              <p
                className="text-sm"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {a.trim()
                  ? `Nothing matches "${a.trim()}".`
                  : s === `Saved`
                    ? `Nothing saved yet — tap the bookmark on any resource.`
                    : `Nothing here yet.`}
              </p>
            </Card>
          )}
        </div>
      ) : (
        <>
          {p.length > 0 && (
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-2"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                Continue reading
              </div>
              <div className="space-y-3">
                {p.map((e) => (
                  <ResourceCard
                    key={e.id}
                    r={e}
                    state="reading"
                    bookmarked={t[e.id]?.bookmarked}
                    onOpen={() => u(e.id)}
                  />
                ))}
              </div>
            </div>
          )}
          {m.length > 0 && (
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-1"
                style={{
                  color: `var(--cobalt)`,
                }}
              >
                Recommended for you
              </div>
              <p
                className="text-xs mb-2"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                Chosen from what you've recorded — each one says why.
              </p>
              <div className="space-y-3">
                {m.map(({ id, reason: n }) => (
                  <ResourceCard
                    key={id}
                    r={Vo(id)}
                    state={l(id)}
                    bookmarked={t[id]?.bookmarked}
                    onOpen={() => u(id)}
                    reason={n}
                  />
                ))}
              </div>
            </div>
          )}
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {h.title}
            </div>
            <p
              className="text-xs mb-2"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              {h.blurb}
            </p>
            <div className="space-y-3">
              {g.map((e) => (
                <ResourceCard
                  key={e.id}
                  r={e}
                  state={l(e.id)}
                  bookmarked={t[e.id]?.bookmarked}
                  onOpen={() => u(e.id)}
                />
              ))}
            </div>
          </div>
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              Start here
            </div>
            <p
              className="text-xs mb-2"
              style={{
                color: `var(--ink-faint)`,
              }}
            >
              The guides worth reading first, whatever year you're in.
            </p>
            <div className="space-y-3">
              {Fo.filter((e) => e.essential).map((e) => (
                <ResourceCard
                  key={e.id}
                  r={e}
                  state={l(e.id)}
                  bookmarked={t[e.id]?.bookmarked}
                  onOpen={() => u(e.id)}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
