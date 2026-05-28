import React, { useState } from "react";
import useToaster from "../hooks/useToaster";
import CloseIcon from "./icons/CloseIcon";
import "./Toaster.css";
import { TOAST_AUTO_DISMISS_TIME, TOAST_TYPES } from "../utils/constants";

const bgByType = {
  success: "#10B981",
  failed: "#EF4444",
  warning: "#F59E0B",
};

const fgByType = {
  success: "#ffffff",
  failed: "#ffffff",
  warning: "#1a1a1a",
};

const Toaster = ({
  message,
  type = TOAST_TYPES.SUCCESS,
  durationMs = TOAST_AUTO_DISMISS_TIME,
}) => {
  const { visible } = useToaster(message, { durationMs });
  const [manuallyClosed, setManuallyClosed] = useState(false);

  if (!message) return null;

  const isVisible = visible && !manuallyClosed;

  if (!isVisible) return null;

  const bg = bgByType[type] ?? bgByType.failed;
  const fg = fgByType[type] ?? fgByType.failed;

  return (
    <div
      className="toaster"
      role="status"
      aria-live="polite"
      style={{ background: bg, color: fg, position: "absolute" }}
    >
      <button
        type="button"
        className="toaster__close"
        aria-label="Close notification"
        onClick={() => setManuallyClosed(true)}
        style={{
          color: fg,
        }}
      >
        <CloseIcon size={16} />
      </button>

      <div className="toaster__message" style={{ paddingRight: 34 }}>
        <span className="toaster__title">{message}</span>
      </div>
    </div>
  );
};

export default Toaster;
