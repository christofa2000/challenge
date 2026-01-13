import { Loader2 } from "lucide-react";
import React from "react";

const Button = ({
  children,
  loading = false,
  disabled = false,
  className = "",
  ...props
}) => {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`rr-button-wrapper ${className}`}
    >
      {/* Texto */}
      <span style={{ visibility: loading ? "hidden" : "visible" }}>
        {children}
      </span>

      {/* Spinner */}
      {loading && (
        <span
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 1,
          }}
          aria-hidden="true"
        >
          <Loader2 className="rr-button-spinner" size={18} />
        </span>
      )}
    </button>
  );
};

export default Button;
