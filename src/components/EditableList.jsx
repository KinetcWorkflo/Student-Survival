import { useState } from "react";
import { PlusIcon, XIcon } from "lucide-react";
export function EditableList({ items, onAdd, onRemove, placeholder }) {
  let [i, a] = useState(``),
    o = () => {
      if (i.trim()) {
        onAdd(i.trim());
        a(``);
      }
    };
  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input
          className="ss-input"
          placeholder={placeholder}
          value={i}
          onChange={(e) => a(e.target.value)}
          onKeyDown={(e) => e.key === `Enter` && o()}
        />
        <button className="ss-btn-ghost flex-shrink-0 ss-focus" onClick={o}>
          <PlusIcon size={16} />
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((e) => (
          <span
            key={e}
            className="ss-badge"
            style={{
              color: `var(--cobalt)`,
              background: `var(--cobalt-soft)`,
            }}
          >
            {e}
            <button
              onClick={() => onRemove(e)}
              className="ss-chip-x ss-focus"
              style={{
                display: `inline-flex`,
              }}
            >
              <XIcon size={11} />
            </button>
          </span>
        ))}
        {items.length === 0 && (
          <span
            className="text-xs"
            style={{
              color: `var(--ink-faint)`,
            }}
          >
            Nothing added yet.
          </span>
        )}
      </div>
    </div>
  );
}
