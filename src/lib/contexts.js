import { createContext, useContext } from "react";
import {
  CheckIcon,
  PartyPopperIcon,
  SparklesIcon,
  Trash2Icon,
  TriangleAlertIcon,
} from "lucide-react";
export const ToastContext = createContext(() => {});
export const PlanContext = createContext(`Free`);
export const ThemeContext = createContext(`dark`);
export const usePlan = () => useContext(PlanContext);
export const useToast = () => useContext(ToastContext);
export const useTheme = () => useContext(ThemeContext);
export const TOAST_TONES = {
  default: {
    icon: SparklesIcon,
    color: `var(--skyblue)`,
    bg: `var(--skyblue-soft)`,
  },
  success: {
    icon: CheckIcon,
    color: `var(--mint)`,
    bg: `var(--mint-soft)`,
  },
  warning: {
    icon: TriangleAlertIcon,
    color: `var(--amber)`,
    bg: `var(--amber-soft)`,
  },
  danger: {
    icon: Trash2Icon,
    color: `var(--coral)`,
    bg: `var(--coral-soft)`,
  },
  celebrate: {
    icon: PartyPopperIcon,
    color: `var(--mint)`,
    bg: `var(--mint-soft)`,
  },
};
