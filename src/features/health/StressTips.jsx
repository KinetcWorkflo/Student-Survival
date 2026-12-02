import { BrainIcon, LifeBuoyIcon } from "lucide-react";
import { Card, SectionHeader } from "../../components/ui.jsx";
import { Ds, Es } from "../../data/seed.js";
import { Q } from "../finance/financeLogic.js";
import { JournalPanel } from "./JournalPanel.jsx";
export function StressTips({ journalEntries, setJournalEntries }) {
  return (
    <div className="space-y-6">
      <JournalPanel entries={journalEntries} setEntries={setJournalEntries} />
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <SectionHeader eyebrow="When university feels like a lot" title="Quick stress tips" />
        <div className="space-y-2">
          {Es.map((e, t) => (
            <div key={t} className="flex items-start gap-2.5 text-sm">
              <BrainIcon
                size={14}
                className="flex-shrink-0 mt-0.5"
                style={{
                  color: `var(--cobalt)`,
                }}
              />
              <span
                className="break-words"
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
      <Card
        style={{
          background: Q,
          borderColor: `transparent`,
        }}
      >
        <div className="flex items-start gap-2.5 mb-3">
          <LifeBuoyIcon
            size={16}
            className="flex-shrink-0 mt-0.5"
            style={{
              color: `var(--cobalt)`,
            }}
          />
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-wide mb-1"
              style={{
                color: `var(--cobalt)`,
              }}
            >
              If you need support
            </div>
            <p
              className="text-xs leading-relaxed"
              style={{
                color: `var(--ink)`,
              }}
            >
              These are always here, whether things feel like a lot or you just want someone to talk
              to — you don't need to be in crisis to reach out.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Ds.map((e) => (
            <div
              key={e.name}
              className="rounded-xl p-3"
              style={{
                background: `var(--surface)`,
              }}
            >
              <div
                className="text-sm font-semibold mb-1"
                style={{
                  color: `var(--ink)`,
                }}
              >
                {e.name}
              </div>
              <p
                className="text-xs leading-relaxed break-words"
                style={{
                  color: `var(--ink-soft)`,
                }}
              >
                {e.desc}
              </p>
              {e.contact && (
                <div
                  className="ss-mono text-sm font-semibold mt-1.5"
                  style={{
                    color: `var(--cobalt)`,
                  }}
                >
                  {e.contact}
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
