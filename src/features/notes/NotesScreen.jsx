import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import {
  ArchiveIcon,
  ArchiveRestoreIcon,
  BoldIcon,
  CheckIcon,
  ChevronLeftIcon,
  ClockIcon,
  FolderOpenIcon,
  ImagePlusIcon,
  ListChecksIcon,
  ListIcon,
  PinIcon,
  PinOffIcon,
  PlusIcon,
  SearchIcon,
  SmileIcon,
  SparklesIcon,
  StickyNoteIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";
import { Badge, Card, DateTimeField, Field, Modal, SectionHeader } from "../../components/ui.jsx";
import { Q } from "../finance/financeLogic.js";
import { $ } from "../health/ExercisePlan.jsx";
import { Ac, Mc, Nc, Vc, jc } from "./noteHelpers.js";
import { useToast } from "../../lib/contexts.js";
import { daysUntil, formatLongDate } from "../../lib/dates.js";
const ml = {
  title: ``,
  body: ``,
  category: `Personal`,
  colour: `none`,
  pinned: false,
  archived: false,
  reminder: ``,
  images: [],
  applied: [],
};
const hl = 1440 * 60 * 1e3;
const gl = (e) => !!((e.title || ``).trim() || (e.body || ``).trim() || (e.images || []).length);
function _l(e, t) {
  let n = hl - (t - e);
  if (n <= 0) {
    return `gone`;
  }
  let r = Math.ceil(n / 6e4);
  return r >= 60 ? `gone in ${Math.floor(r / 60)}h` : `gone in ${r}m`;
}
const vl = () => `${$}T${new Date().toTimeString().slice(0, 8)}`;
function yl(e) {
  let t = (e || ``).slice(0, 10);
  if (!t) {
    return ``;
  }
  let n = daysUntil(t);
  return n === 0
    ? `Today`
    : n === -1
      ? `Yesterday`
      : n < 0 && n > -7
        ? `${-n} days ago`
        : formatLongDate(new Date(t));
}
function bl(e) {
  let t = daysUntil(e);
  return t < 0
    ? {
        text: `Overdue`,
        color: `var(--coral)`,
      }
    : t === 0
      ? {
          text: `Today`,
          color: `var(--coral)`,
        }
      : t === 1
        ? {
            text: `Tomorrow`,
            color: `var(--amber)`,
          }
        : t <= 7
          ? {
              text: `In ${t} days`,
              color: `var(--amber)`,
            }
          : {
              text: `In ${t} days`,
              color: `var(--ink-soft)`,
            };
}
function xl(e, t = 720) {
  return new Promise((n, r) => {
    let i = new FileReader();
    i.onerror = () => r(Error(`Could not read that file.`));
    i.onload = () => {
      let e = new Image();
      e.onerror = () => r(Error(`That doesn't look like an image.`));
      e.onload = () => {
        let r = Math.min(1, t / Math.max(e.width, e.height)),
          i = document.createElement(`canvas`);
        i.width = Math.max(1, Math.round(e.width * r));
        i.height = Math.max(1, Math.round(e.height * r));
        i.getContext(`2d`).drawImage(e, 0, 0, i.width, i.height);
        n(i.toDataURL(`image/jpeg`, 0.6));
      };
      e.src = i.result;
    };
    i.readAsDataURL(e);
  });
}
function Sl(props) {
  return props
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((e, t) =>
      e.startsWith(`**`) && e.endsWith(`**`) ? (
        <strong
          key={t}
          style={{
            fontWeight: 700,
          }}
        >
          {e.slice(2, -2)}
        </strong>
      ) : (
        <Fragment key={t}>{e}</Fragment>
      ),
    );
}
function NoteBody({ body, onToggleLine }) {
  return (
    <div className="space-y-1.5">
      {body
        .split(
          `
`,
        )
        .map((e, n) => {
          let r = e.match(/^\s*\[([ xX])\]\s?(.*)$/);
          if (r) {
            let e = r[1].toLowerCase() === `x`;
            return (
              <button
                key={n}
                onClick={() => onToggleLine(n)}
                className="flex items-start gap-2.5 w-full text-left ss-focus rounded-lg py-0.5"
              >
                <span
                  className="ss-check flex-shrink-0 mt-[3px] rounded-md flex items-center justify-center"
                  style={{
                    width: 18,
                    height: 18,
                    background: e ? `var(--mint)` : `transparent`,
                    border: `1.5px solid ${e ? `var(--mint)` : `var(--border)`}`,
                  }}
                >
                  {e && <CheckIcon size={12} color="#fff" />}
                </span>
                <span
                  className="text-sm ss-strike"
                  style={{
                    color: e ? `var(--ink-faint)` : `var(--ink)`,
                    textDecoration: e ? `line-through` : `none`,
                  }}
                >
                  {Sl(r[2])}
                </span>
              </button>
            );
          }
          let i = e.match(/^\s*[-•]\s?(.*)$/);
          return i ? (
            <div key={n} className="flex items-start gap-2.5">
              <span
                className="flex-shrink-0 rounded-full"
                style={{
                  width: 5,
                  height: 5,
                  marginTop: 8,
                  background: `var(--ink-faint)`,
                }}
              />
              <span
                className="text-sm leading-relaxed"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {Sl(i[1])}
              </span>
            </div>
          ) : e.trim() ? (
            <p
              key={n}
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink)`,
              }}
            >
              {Sl(e)}
            </p>
          ) : (
            <div
              key={n}
              style={{
                height: 8,
              }}
            />
          );
        })}
    </div>
  );
}
function NoteEditor({ note, folders, onCommit, onBack, onDelete, onApplySuggestion }) {
  let o = useToast(),
    [s, c] = useState(note),
    [l, u] = useState(note.title || note.body ? `read` : `write`),
    [d, f] = useState(false),
    p = useRef(null),
    m = useRef(null),
    h = useRef(s);
  h.current = s;
  useEffect(() => () => onCommit(h.current), []);
  let g = (e) =>
      c((t) => ({
        ...t,
        ...e,
      })),
    v = (e) => {
      let t = {
        ...h.current,
        ...e,
      };
      c(t);
      onCommit(t);
    },
    y = (e, { ownLine = false } = {}) => {
      let n = p.current,
        r = n ? n.selectionStart : s.body.length,
        i = s.body.slice(0, r),
        a = s.body.slice(r),
        o =
          (ownLine &&
          i !== `` &&
          !i.endsWith(`
`)
            ? `
`
            : ``) + e;
      g({
        body: i + o + a,
      });
      requestAnimationFrame(() => {
        if (n) {
          n.focus();
          let e = r + o.length;
          n.setSelectionRange(e, e);
        }
      });
    },
    b = () => {
      let e = p.current;
      if (!e) {
        return y(`****`);
      }
      let { selectionStart, selectionEnd } = e;
      if (selectionStart === selectionEnd) {
        return y(`**bold**`);
      }
      g({
        body: `${s.body.slice(0, selectionStart)}**${s.body.slice(selectionStart, selectionEnd)}**${s.body.slice(selectionEnd)}`,
      });
      requestAnimationFrame(() => {
        e.focus();
        e.setSelectionRange(selectionStart, selectionEnd + 4);
      });
    },
    x = (e) => {
      let t = s.body.split(`
`);
      t[e] = t[e].replace(
        /^(\s*)\[([ xX])\]/,
        (e, t, n) => `${t}[${n.toLowerCase() === `x` ? ` ` : `x`}]`,
      );
      v({
        body: t.join(`
`),
      });
    },
    S = async (e) => {
      if (e) {
        if ((s.images || []).length >= 4) {
          o(`Four images per note is the limit.`, {
            tone: `warning`,
          });
          return;
        }
        try {
          let t = await xl(e);
          if (t.length > 4e5) {
            o(`That image is too large to store on the device.`, {
              tone: `danger`,
            });
            return;
          }
          v({
            images: [...(s.images || []), t],
          });
          o(`Image added`, {
            tone: `success`,
          });
        } catch (e) {
          o(e.message || `Couldn't add that image.`, {
            tone: `danger`,
          });
        }
      }
    },
    C = Mc(s.colour),
    w = folders,
    T = useMemo(() => Vc(s, $).filter((e) => !(s.applied || []).includes(e.key)), [s]),
    ee = (e) => {
      onApplySuggestion(e);
      v({
        applied: [...(h.current.applied || []), e.key],
      });
    };
  return (
    <div className="space-y-4 ss-fade-in">
      <div className="flex items-center justify-between gap-2">
        <button
          className="flex items-center gap-1 text-sm font-semibold ss-focus"
          style={{
            color: `var(--ink-soft)`,
          }}
          onClick={onBack}
        >
          <ChevronLeftIcon size={16} />
          {` All notes`}
        </button>
        <div className="flex items-center gap-1">
          <button
            onClick={() =>
              v({
                pinned: !s.pinned,
              })
            }
            title={s.pinned ? `Unpin` : `Pin to top`}
            className="ss-icon-btn ss-focus rounded-full p-2"
            style={{
              color: s.pinned ? `var(--amber)` : `var(--ink-faint)`,
            }}
          >
            {s.pinned ? <PinIcon size={16} /> : <PinOffIcon size={16} />}
          </button>
          <button
            onClick={() => {
              v({
                archived: !s.archived,
              });
              o(s.archived ? `Restored from archive` : `Archived`, {
                tone: `success`,
              });
            }}
            title={s.archived ? `Restore` : `Archive`}
            className="ss-icon-btn ss-focus rounded-full p-2"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            {s.archived ? <ArchiveRestoreIcon size={16} /> : <ArchiveIcon size={16} />}
          </button>
          <button
            onClick={() => onDelete(h.current)}
            title="Delete note"
            className="ss-icon-btn ss-focus rounded-full p-2"
            style={{
              color: `var(--coral)`,
            }}
          >
            <Trash2Icon size={16} />
          </button>
        </div>
      </div>
      <Card
        style={{
          borderLeft: `4px solid ${C.color}`,
        }}
      >
        <input
          className="w-full bg-transparent border-none outline-none ss-display text-xl font-semibold mb-1"
          style={{
            color: `var(--ink)`,
          }}
          placeholder="Note title"
          value={s.title}
          onChange={(e) =>
            g({
              title: e.target.value,
            })
          }
        />
        <div
          className="flex items-center gap-2 flex-wrap text-xs mb-3"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          <span>
            {`Updated `}
            {yl(s.updatedAt)}
          </span>
          {s.reminder && (
            <>
              <span>·</span>
              <span
                className="flex items-center gap-1"
                style={{
                  color: bl(s.reminder).color,
                }}
              >
                <ClockIcon size={11} />
                {` `}
                {bl(s.reminder).text}
              </span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1.5 mb-3">
          {[
            [`read`, `Read`],
            [`write`, `Write`],
          ].map(([e, t]) => (
            <button
              key={e}
              onClick={() => u(e)}
              className="px-3 py-1 rounded-full text-xs font-semibold ss-focus"
              style={{
                background: l === e ? `var(--cobalt)` : `var(--surface-alt)`,
                color: l === e ? `var(--on-accent)` : `var(--ink-soft)`,
                border: `1px solid var(--border)`,
              }}
            >
              {t}
            </button>
          ))}
          {l === `write` && (
            <div className="flex items-center gap-0.5 ml-auto">
              <button
                onClick={() =>
                  y(`- `, {
                    ownLine: true,
                  })
                }
                title="Bullet"
                className="ss-icon-btn ss-focus rounded-lg p-1.5"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                <ListIcon size={15} />
              </button>
              <button
                onClick={() =>
                  y(`[ ] `, {
                    ownLine: true,
                  })
                }
                title="Checklist item"
                className="ss-icon-btn ss-focus rounded-lg p-1.5"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                <ListChecksIcon size={15} />
              </button>
              <button
                onClick={b}
                title="Bold"
                className="ss-icon-btn ss-focus rounded-lg p-1.5"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                <BoldIcon size={15} />
              </button>
              <button
                onClick={() => f((e) => !e)}
                title="Emoji"
                className="ss-icon-btn ss-focus rounded-lg p-1.5"
                style={{
                  color: d ? `var(--cobalt)` : `var(--ink-soft)`,
                }}
              >
                <SmileIcon size={15} />
              </button>
              <button
                onClick={() => m.current?.click()}
                title="Add image"
                className="ss-icon-btn ss-focus rounded-lg p-1.5"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                <ImagePlusIcon size={15} />
              </button>
            </div>
          )}
        </div>
        {d && l === `write` && (
          <div
            className="flex flex-wrap gap-1 mb-3 p-2 rounded-xl"
            style={{
              background: `var(--surface-alt)`,
            }}
          >
            {Nc.map((e) => (
              <button
                key={e}
                className="text-lg px-1.5 py-0.5 rounded-lg ss-icon-btn ss-focus"
                onClick={() => y(e)}
              >
                {e}
              </button>
            ))}
          </div>
        )}
        <input
          ref={m}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            S(e.target.files?.[0]);
            e.target.value = ``;
          }}
        />
        {l === `write` ? (
          <textarea
            ref={p}
            className="ss-input w-full leading-relaxed"
            style={{
              minHeight: 320,
              resize: `vertical`,
            }}
            placeholder="Start writing..."
            value={s.body}
            onChange={(e) =>
              g({
                body: e.target.value,
              })
            }
          />
        ) : s.body.trim() || (s.images || []).length ? (
          <div
            style={{
              minHeight: 120,
            }}
          >
            <NoteBody body={s.body} onToggleLine={x} />
          </div>
        ) : (
          <button
            className="text-sm ss-focus"
            style={{
              color: `var(--ink-faint)`,
              minHeight: 120,
            }}
            onClick={() => u(`write`)}
          >
            Start writing...
          </button>
        )}
        {(s.images || []).length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {s.images.map((e, t) => (
              <div key={t} className="relative">
                <img
                  src={e}
                  alt=""
                  className="rounded-xl object-cover"
                  style={{
                    width: 104,
                    height: 104,
                    border: `1px solid var(--border)`,
                  }}
                />
                {l === `write` && (
                  <button
                    onClick={() =>
                      v({
                        images: s.images.filter((e, n) => n !== t),
                      })
                    }
                    className="absolute -top-1.5 -right-1.5 rounded-full p-1 ss-focus"
                    style={{
                      background: `var(--coral)`,
                      color: `#fff`,
                    }}
                  >
                    <XIcon size={11} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
      {T.length > 0 && !s.archived && (
        <Card
          style={{
            background: Q,
            borderColor: `transparent`,
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <SparklesIcon
              size={15}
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
              File this somewhere
            </span>
          </div>
          <div className="space-y-2.5">
            {T.map((e) => (
              <div key={e.key} className="flex items-center justify-between gap-3 flex-wrap">
                <span
                  className="text-sm flex-1 min-w-[180px]"
                  style={{
                    color: `var(--ink)`,
                  }}
                >
                  {e.prompt}
                </span>
                <button
                  className="ss-btn-ghost text-xs py-1.5 px-3 ss-focus flex-shrink-0"
                  onClick={() => ee(e)}
                >
                  {e.cta}
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <Field label="Folder">
            <select
              className="ss-input"
              value={s.category}
              onChange={(e) =>
                v({
                  category: e.target.value,
                })
              }
            >
              {w.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </Field>
          <DateTimeField
            label="Reminder"
            date={s.reminder}
            time={s.reminderTime}
            onDate={(e) =>
              v({
                reminder: e,
              })
            }
            onTime={(e) =>
              v({
                reminderTime: e,
              })
            }
          />
        </div>
        <Field label="Colour label">
          <div className="flex flex-wrap gap-2">
            {jc.map((e) => (
              <button
                key={e.key}
                onClick={() =>
                  v({
                    colour: e.key,
                  })
                }
                title={e.label}
                className="rounded-full ss-focus flex items-center justify-center"
                style={{
                  width: 30,
                  height: 30,
                  background: e.bg,
                  border: `2px solid ${s.colour === e.key ? e.color : `transparent`}`,
                }}
              >
                <span
                  className="rounded-full"
                  style={{
                    width: 12,
                    height: 12,
                    background: e.color,
                  }}
                />
              </button>
            ))}
          </div>
        </Field>
      </Card>
    </div>
  );
}
function NoteCard({ note: e, onOpen }) {
  let n = Mc(e.colour),
    r = e.body
      .split(
        `
`,
      )
      .map((e) => e.replace(/^\s*(\[[ xX]\]|[-•])\s*/, ``).trim())
      .filter(Boolean)
      .join(` · `),
    i = e.reminder ? bl(e.reminder) : null,
    a = (e.body.match(/^\s*\[ \]/gm) || []).length;
  return (
    <Card
      hover={true}
      className="cursor-pointer flex flex-col gap-2"
      onClick={onOpen}
      style={{
        borderLeft: `4px solid ${n.color}`,
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className="ss-display text-sm font-semibold leading-snug"
          style={{
            color: `var(--ink)`,
          }}
        >
          {e.title || `Untitled note`}
        </span>
        {e.pinned && (
          <PinIcon
            size={13}
            className="flex-shrink-0 mt-0.5"
            style={{
              color: `var(--amber)`,
            }}
          />
        )}
      </div>
      {r && (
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
          {r}
        </p>
      )}
      {(e.images || []).length > 0 && (
        <div className="flex gap-1.5">
          {e.images.slice(0, 3).map((e, t) => (
            <img
              key={t}
              src={e}
              alt=""
              className="rounded-lg object-cover"
              style={{
                width: 34,
                height: 34,
                border: `1px solid var(--border)`,
              }}
            />
          ))}
        </div>
      )}
      <div className="flex items-center gap-2 flex-wrap mt-auto pt-1">
        <Badge color={n.color} bg={n.bg}>
          {e.category}
        </Badge>
        {a > 0 && (
          <span
            className="text-[11px] font-semibold flex items-center gap-1"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            <ListChecksIcon size={11} />
            {` `}
            {a}
            {` left`}
          </span>
        )}
        {i && (
          <span
            className="text-[11px] font-semibold flex items-center gap-1"
            style={{
              color: i.color,
            }}
          >
            <ClockIcon size={11} />
            {` `}
            {i.text}
          </span>
        )}
        <span
          className="text-[11px] ml-auto"
          style={{
            color: `var(--ink-faint)`,
          }}
        >
          {yl(e.updatedAt)}
        </span>
      </div>
    </Card>
  );
}
export function NotesScreen({
  notes,
  setNotes,
  folders: n,
  setFolders,
  removedCategories,
  setRemovedCategories,
  bin,
  setBin,
  goTo,
  setEvents,
  setPlacements,
  setCustomStudyTasks,
}) {
  let f = useToast(),
    [p, m] = useState(null),
    [h, g] = useState(``),
    [v, y] = useState(`All Notes`),
    [b, x] = useState(`notes`),
    S = b === `archived`,
    [C, w] = useState(false),
    [T, ee] = useState(``),
    [E, D] = useState(null),
    [O, te] = useState(() => Date.now()),
    A = useMemo(
      () => [...Ac.filter((e) => !(removedCategories || []).includes(e)), ...n],
      [removedCategories, n],
    ),
    ne = useMemo(() => (bin || []).filter((e) => O - e.at < hl), [bin, O]);
  useEffect(() => {
    let e = setInterval(() => te(Date.now()), 3e4);
    return () => clearInterval(e);
  }, []);
  useEffect(() => {
    if ((bin || []).some((e) => O - e.at >= hl)) {
      setBin((e) => (e || []).filter((e) => O - e.at < hl));
    }
  }, [O, bin, setBin]);
  let j = notes.find((e) => e.id === p) || null,
    re = useMemo(() => {
      let t = h.trim().toLowerCase();
      return notes
        .filter((e) => !!e.archived === S)
        .filter((e) => v === `All Notes` || e.category === v)
        .filter((e) => !t || `${e.title} ${e.body}`.toLowerCase().includes(t))
        .sort(
          (e, t) =>
            !!t.pinned - +!!e.pinned || String(t.updatedAt).localeCompare(String(e.updatedAt)),
        );
    }, [notes, h, v, S]),
    M = re.filter((e) => e.pinned),
    N = re.filter((e) => !e.pinned),
    ie = () => {
      let e = Date.now(),
        n = A.includes(v) ? v : A[0] || `Personal`;
      setNotes((t) => [
        {
          ...ml,
          id: e,
          category: n,
          createdAt: vl(),
          updatedAt: vl(),
        },
        ...t,
      ]);
      m(e);
    },
    ae = (e) =>
      setNotes((t) =>
        t.map((t) => {
          if (t.id !== e.id) {
            return t;
          }
          let n =
            [`title`, `body`, `category`, `colour`, `pinned`, `archived`, `reminder`].some(
              (n) => t[n] !== e[n],
            ) || (t.images || []).length !== (e.images || []).length;
          return {
            ...e,
            updatedAt: n ? vl() : t.updatedAt,
          };
        }),
      ),
    oe = (e) => {
      if ((setNotes((t) => t.filter((t) => t.id !== e.id)), m(null), !gl(e))) {
        f(`Empty note discarded`, {
          tone: `default`,
        });
        return;
      }
      setBin((t) => [
        {
          id: `n${e.id}-${Date.now()}`,
          at: Date.now(),
          kind: `note`,
          label: e.title || `Untitled note`,
          note: e,
        },
        ...(t || []),
      ]);
      f(`"${e.title || `Untitled note`}" moved to the Bin`, {
        tone: `danger`,
        action: {
          label: `Bin`,
          onClick: () => {
            y(`All Notes`);
            x(`bin`);
          },
        },
      });
    },
    se = (e) => {
      if ((setBin((t) => (t || []).filter((t) => t.id !== e.id)), e.kind === `note`)) {
        let n = A.includes(e.note.category) ? e.note.category : A[0] || `Personal`;
        setNotes((t) => [
          {
            ...e.note,
            category: n,
          },
          ...t.filter((t) => t.id !== e.note.id),
        ]);
        f(`"${e.label}" restored`, {
          tone: `success`,
        });
      } else {
        if (e.builtIn) {
          setRemovedCategories((t) => (t || []).filter((t) => t !== e.label));
        } else {
          setFolders((t) => (t.includes(e.label) ? t : [...t, e.label]));
        }
        let n = (e.notes || []).map((e) => e.id);
        setNotes((t) => [...(e.notes || []), ...t.filter((e) => !n.includes(e.id))]);
        f(`Folder "${e.label}" restored`, {
          tone: `success`,
        });
      }
      x(`notes`);
    },
    ce = (e) => {
      setBin((t) => (t || []).filter((t) => t.id !== e.id));
      f(e.kind === `note` ? `Note deleted permanently` : `Folder deleted permanently`, {
        tone: `danger`,
      });
    },
    le = () => {
      setBin([]);
      f(`Bin emptied`, {
        tone: `danger`,
      });
    },
    ue = (e) => {
      if (e.kind === `event`) {
        setEvents((t) => [
          ...t,
          {
            id: Date.now(),
            title: e.payload.title,
            date: e.payload.date,
            category: e.payload.category,
          },
        ]);
        f(e.payload.dateKnown ? `Added to Events` : `Added to Events — set the date there`, {
          tone: `success`,
          action: {
            label: `Open`,
            onClick: () => goTo(`events`),
          },
        });
      } else {
        if (e.kind === `interview`) {
          setPlacements((t) => [
            {
              id: Date.now(),
              ...e.payload,
            },
            ...t,
          ]);
          f(`Logged in Career`, {
            tone: `success`,
            action: {
              label: `Open`,
              onClick: () => goTo(`career`),
            },
          });
        } else {
          if (e.kind === `study`) {
            setCustomStudyTasks((t) => ({
              ...t,
              [$]: [
                ...(t[$] || []),
                {
                  id: Date.now(),
                  text: e.payload.text,
                  done: false,
                },
              ],
            }));
            f(`Added to today's study plan`, {
              tone: `success`,
              action: {
                label: `Open`,
                onClick: () => goTo(`academics`),
              },
            });
          }
        }
      }
    },
    de = () => {
      let e = T.trim();
      if (!e) {
        f(`Give the folder a name first.`, {
          tone: `danger`,
        });
        return;
      }
      if (A.some((t) => t.toLowerCase() === e.toLowerCase())) {
        f(`You already have a folder with that name.`, {
          tone: `danger`,
        });
        return;
      }
      let t = Ac.find((t) => t.toLowerCase() === e.toLowerCase());
      if (t) {
        setRemovedCategories((e) => (e || []).filter((e) => e !== t));
      } else {
        setFolders((t) => [...t, e]);
      }
      y(e);
      ee(``);
      w(false);
      f(`Folder "${e}" created`, {
        tone: `success`,
      });
    },
    P = (n) => {
      let i = Ac.includes(n),
        o = notes.filter((e) => e.category === n).filter(gl);
      if (
        (i
          ? setRemovedCategories((e) => [...(e || []), n])
          : setFolders((e) => e.filter((e) => e !== n)),
        setNotes((e) => e.filter((e) => e.category !== n)),
        v === n && y(`All Notes`),
        D(null),
        !o.length)
      ) {
        f(`Folder "${n}" deleted`, {
          tone: `danger`,
        });
        return;
      }
      setBin((e) => [
        {
          id: `f${n}-${Date.now()}`,
          at: Date.now(),
          kind: `folder`,
          label: n,
          builtIn: i,
          notes: o,
        },
        ...(e || []),
      ]);
      f(`"${n}" and ${o.length} ${o.length === 1 ? `note` : `notes`} moved to the Bin`, {
        tone: `danger`,
        action: {
          label: `Bin`,
          onClick: () => {
            y(`All Notes`);
            x(`bin`);
          },
        },
      });
    };
  if (j) {
    return (
      <NoteEditor
        key={j.id}
        note={j}
        folders={A}
        onApplySuggestion={ue}
        onCommit={ae}
        onBack={() => m(null)}
        onDelete={(e) => oe(e || j)}
      />
    );
  }
  let fe = notes.filter((e) => e.archived).length;
  return (
    <div className="space-y-5 ss-fade-in">
      <SectionHeader
        eyebrow="Your notebook"
        title="Notes"
        action={
          <button className="ss-btn-primary flex items-center gap-1.5 ss-focus" onClick={ie}>
            <PlusIcon size={16} />
            {` New note`}
          </button>
        }
      />
      <p
        className="text-sm -mt-3"
        style={{
          color: `var(--ink-soft)`,
        }}
      >
        Capture your thoughts, ideas, and important information.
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
          placeholder="Search notes..."
          value={h}
          onChange={(e) => g(e.target.value)}
        />
      </div>
      <div className="flex gap-2 overflow-x-auto ss-scroll pb-1">
        <button
          onClick={() => y(`All Notes`)}
          className="px-3.5 py-1.5 rounded-full text-sm font-semibold flex-shrink-0 ss-focus"
          style={{
            background: v === `All Notes` ? `var(--cobalt)` : `var(--surface-alt)`,
            color: v === `All Notes` ? `var(--on-accent)` : `var(--ink-soft)`,
            border: `1px solid var(--border)`,
            transition: `background .15s ease`,
          }}
        >
          All Notes
        </button>
        {A.map((e) => {
          let t = v === e;
          return (
            <div
              key={e}
              className="px-3.5 py-1.5 rounded-full text-sm font-semibold flex-shrink-0 flex items-center gap-1.5"
              style={{
                background: t ? `var(--cobalt)` : `var(--surface-alt)`,
                color: t ? `var(--on-accent)` : `var(--ink-soft)`,
                border: `1px solid var(--border)`,
                transition: `background .15s ease`,
              }}
            >
              <span
                role="button"
                tabIndex={0}
                className="cursor-pointer ss-focus rounded"
                onClick={() => y(e)}
                onKeyDown={(t) => t.key === `Enter` && y(e)}
              >
                {e}
              </span>
              {t && A.length > 1 && (
                <button
                  className="ss-chip-x ss-focus rounded-full flex items-center justify-center"
                  title={`Delete "${e}"`}
                  style={{
                    color: `white`,
                    opacity: 0.85,
                  }}
                  onClick={() => D(e)}
                >
                  <XIcon size={13} />
                </button>
              )}
            </div>
          );
        })}
        <button
          onClick={() => w(true)}
          className="px-3 py-1.5 rounded-full text-sm font-semibold flex-shrink-0 flex items-center gap-1 ss-focus"
          style={{
            background: `transparent`,
            color: `var(--ink-faint)`,
            border: `1px dashed var(--border)`,
          }}
        >
          <FolderOpenIcon size={13} />
          {` New folder`}
        </button>
      </div>
      {b === `bin` ? (
        <>
          <Card>
            <SectionHeader
              eyebrow="Deleted notes and folders are kept for 24 hours"
              title="Bin"
              action={
                ne.length > 0 ? (
                  <button
                    className="text-xs font-semibold ss-focus"
                    style={{
                      color: `var(--coral)`,
                    }}
                    onClick={le}
                  >
                    Empty bin
                  </button>
                ) : null
              }
            />
            <p
              className="text-sm leading-relaxed"
              style={{
                color: `var(--ink-soft)`,
              }}
            >
              Anything you delete with writing in it is kept here for 24 hours, then deleted for
              good. Empty notes and empty folders aren't kept — there's nothing in them to bring
              back.
            </p>
          </Card>
          {ne.length === 0 ? (
            <Card className="text-center py-8">
              <Trash2Icon
                size={26}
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
                The bin is empty.
              </p>
            </Card>
          ) : (
            <div className="space-y-2">
              {ne.map((e) => (
                <Card key={e.id}>
                  <div className="flex items-start gap-3">
                    <span
                      className="rounded-full p-2 flex-shrink-0 mt-0.5"
                      style={{
                        background: `var(--surface-alt)`,
                      }}
                    >
                      {e.kind === `folder` ? (
                        <FolderOpenIcon
                          size={15}
                          style={{
                            color: `var(--ink-faint)`,
                          }}
                        />
                      ) : (
                        <StickyNoteIcon
                          size={15}
                          style={{
                            color: `var(--ink-faint)`,
                          }}
                        />
                      )}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div
                        className="text-sm font-semibold truncate"
                        style={{
                          color: `var(--ink)`,
                        }}
                      >
                        {e.label}
                      </div>
                      <div
                        className="text-xs"
                        style={{
                          color: `var(--ink-faint)`,
                        }}
                      >
                        {e.kind === `folder`
                          ? `Folder · ${e.notes.length} ${e.notes.length === 1 ? `note` : `notes`} · `
                          : `Note · `}
                        {_l(e.at, O)}
                      </div>
                      {e.kind === `folder` && e.notes.length > 0 && (
                        <div
                          className="text-xs mt-1 truncate"
                          style={{
                            color: `var(--ink-soft)`,
                          }}
                        >
                          {e.notes.map((e) => e.title || `Untitled note`).join(`, `)}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      className="ss-btn-primary flex-1 text-sm ss-focus"
                      onClick={() => se(e)}
                    >
                      Restore
                    </button>
                    <button
                      className="ss-btn-ghost text-sm ss-focus"
                      style={{
                        color: `var(--coral)`,
                      }}
                      onClick={() => ce(e)}
                    >
                      Delete now
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </>
      ) : (
        <>
          {M.length > 0 && (
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wide mb-2 flex items-center gap-1.5"
                style={{
                  color: `var(--ink-faint)`,
                }}
              >
                <PinIcon size={12} />
                {` Pinned`}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {M.map((e) => (
                  <NoteCard key={e.id} note={e} onOpen={() => m(e.id)} />
                ))}
              </div>
            </div>
          )}
          {N.length > 0 && (
            <div>
              {M.length > 0 && (
                <div
                  className="text-xs font-semibold uppercase tracking-wide mb-2"
                  style={{
                    color: `var(--ink-faint)`,
                  }}
                >
                  {S ? `Archived` : `All notes`}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {N.map((e) => (
                  <NoteCard key={e.id} note={e} onOpen={() => m(e.id)} />
                ))}
              </div>
            </div>
          )}
          {re.length === 0 && (
            <Card className="text-center py-8">
              <StickyNoteIcon
                size={26}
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
                {h.trim()
                  ? `Nothing matches "${h.trim()}".`
                  : S
                    ? `Nothing archived.`
                    : v === `All Notes`
                      ? `No notes yet — tap New note to start one.`
                      : `Nothing in ${v} yet.`}
              </p>
            </Card>
          )}
        </>
      )}
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {(fe > 0 || S) && (
          <button
            className="text-xs font-semibold flex items-center gap-1.5 ss-focus"
            style={{
              color: `var(--ink-faint)`,
            }}
            onClick={() => x((e) => (e === `archived` ? `notes` : `archived`))}
          >
            <ArchiveIcon size={12} />
            {` `}
            {S ? `Back to your notes` : `Archived (${fe})`}
          </button>
        )}
        {(ne.length > 0 || b === `bin`) && (
          <button
            className="text-xs font-semibold flex items-center gap-1.5 ss-focus"
            style={{
              color: `var(--ink-faint)`,
            }}
            onClick={() => x((e) => (e === `bin` ? `notes` : `bin`))}
          >
            <Trash2Icon size={12} />
            {` `}
            {b === `bin` ? `Back to your notes` : `Bin (${ne.length})`}
          </button>
        )}
      </div>
      <Modal open={C} onClose={() => w(false)} title="New folder">
        <Field label="Folder name">
          <input
            className="ss-input"
            value={T}
            onChange={(e) => ee(e.target.value)}
            placeholder="e.g. Placement year"
          />
        </Field>
        <button className="ss-btn-primary w-full mt-2 ss-focus" onClick={de}>
          Create folder
        </button>
      </Modal>
      <Modal open={!!E} onClose={() => D(null)} title={`Delete "${E}"?`}>
        <p
          className="text-sm leading-relaxed mb-4"
          style={{
            color: `var(--ink-soft)`,
          }}
        >
          {(() => {
            let t = notes.filter((e) => e.category === E).filter(gl).length;
            return t
              ? `The folder and its ${t} ${t === 1 ? `note` : `notes`} move to the Bin. You have 24 hours to bring them back, then they're deleted for good.`
              : `The folder is empty, so it goes straight away — there's nothing in it to keep.`;
          })()}
        </p>
        <button
          className="ss-btn-primary w-full ss-focus"
          style={{
            background: `var(--coral)`,
          }}
          onClick={() => P(E)}
        >
          Delete folder
        </button>
        <button className="ss-btn-ghost w-full mt-2 text-sm ss-focus" onClick={() => D(null)}>
          Keep it
        </button>
      </Modal>
    </div>
  );
}
