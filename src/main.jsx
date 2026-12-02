import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import "./styles/app.css";
import { App } from "./App.jsx";
import { SetupScreen } from "./features/auth/AuthScreen.jsx";
import { isSetUp } from "./lib/dataMode.js";
import { ToastProvider } from "./components/ToastProvider.jsx";
import { DEFAULT_APPEARANCE, TEXT_SIZE_SCALE } from "./data/seed.js";
import { ThemeContext } from "./lib/contexts.js";
import { usePersistentState } from "./lib/usePersistentState.js";
function Root() {
  let [e, t] = usePersistentState(`appearance`, DEFAULT_APPEARANCE),
    n = {
      ...DEFAULT_APPEARANCE,
      ...(e || {}),
    },
    r = n.themeMode === `light` ? `light` : `dark`;
  useEffect(() => {
    let e = document.documentElement,
      t = e.style.fontSize;
    e.style.fontSize = `${16 * (TEXT_SIZE_SCALE[n.textSize] || 1)}px`;
    return () => {
      e.style.fontSize = t;
    };
  }, [n.textSize]);
  return (
    <div className={`ss-root theme-${r}${n.reduceMotion ? ` ss-reduce-motion` : ``}`}>
      <ThemeContext.Provider value={r}>
        <ToastProvider>
          {isSetUp() ? <App theme={r} appearance={n} setAppearance={t} /> : <SetupScreen />}
        </ToastProvider>
      </ThemeContext.Provider>
    </div>
  );
}
createRoot(document.getElementById(`root`)).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
