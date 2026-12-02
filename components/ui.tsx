"use client";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { X } from "lucide-react";

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-auto bg-black/60 p-8" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className={`card w-full ${wide ? "max-w-4xl" : "max-w-lg"} p-5 border-neutral-700 shadow-2xl paper:shadow-[0_2px_4px_rgba(15,23,42,.04),0_12px_32px_rgba(15,23,42,.10)]`} onMouseDown={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">{title}</h2>
          <button className="btn btn-ghost btn-sm" aria-label="Close" onClick={onClose}><X size={16} aria-hidden /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ErrorText({ error }: { error: string | null | undefined }) {
  if (!error) return null;
  return <div className="rounded-(--radius) border border-red-900 bg-red-950/60 px-3 py-2 text-sm text-red-200">{error}</div>;
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
    </label>
  );
}

/* ------------------------------------------------------------------ */
/* Imperative in-app dialogs: themed replacements for the native
   prompt() / confirm() / alert(), which the browser draws and no app
   CSS can restyle. Rendered into document.body with createRoot so any
   component can `await showPrompt(...)` like it used to use prompt(). */

export function showPrompt({
  title,
  message,
  initial = "",
  placeholder,
  confirmLabel = "OK",
}: {
  title?: string;
  message?: string;
  initial?: string;
  placeholder?: string;
  confirmLabel?: string;
} = {}): Promise<string | null> {
  return new Promise((resolve) => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);
    const finish = (v: string | null) => {
      root.unmount();
      host.remove();
      resolve(v);
    };
    root.render(
      <PromptDialog
        title={title}
        message={message}
        initial={initial}
        placeholder={placeholder}
        confirmLabel={confirmLabel}
        onDone={finish}
      />
    );
  });
}

export function showConfirm({
  title,
  message,
  confirmLabel = "Confirm",
  danger = false,
}: {
  title?: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
}): Promise<boolean> {
  return new Promise((resolve) => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);
    const finish = (v: boolean) => {
      root.unmount();
      host.remove();
      resolve(v);
    };
    root.render(
      <ConfirmDialog
        title={title}
        message={message}
        confirmLabel={confirmLabel}
        danger={danger}
        onDone={finish}
      />
    );
  });
}

export function showNotice({ title, message }: { title?: string; message: string }): void {
  const host = document.createElement("div");
  document.body.appendChild(host);
  const root = createRoot(host);
  const done = () => {
    root.unmount();
    host.remove();
  };
  root.render(
    <Modal title={title ?? "Notice"} onClose={done}>
      <p className="text-sm whitespace-pre-line text-neutral-300">{message}</p>
      <div className="mt-4 flex justify-end">
        <button className="btn btn-primary" onClick={done}>
          OK
        </button>
      </div>
    </Modal>
  );
}

function PromptDialog({
  title,
  message,
  initial,
  placeholder,
  confirmLabel,
  onDone,
}: {
  title?: string;
  message?: string;
  initial: string;
  placeholder?: string;
  confirmLabel?: string;
  onDone: (v: string | null) => void;
}) {
  const [value, setValue] = useState(initial);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
    input.current?.select();
  }, []);
  return (
    <Modal title={title ?? "Input"} onClose={() => onDone(null)}>
      {message && <p className="mb-3 text-sm text-neutral-400">{message}</p>}
      <input
        ref={input}
        className="input w-full"
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onDone(value);
          }
        }}
      />
      <div className="mt-4 flex justify-end gap-2">
        <button className="btn btn-ghost" onClick={() => onDone(null)}>
          Cancel
        </button>
        <button className="btn btn-primary" onClick={() => onDone(value)}>
          {confirmLabel ?? "OK"}
        </button>
      </div>
    </Modal>
  );
}

function ConfirmDialog({
  title,
  message,
  confirmLabel,
  danger,
  onDone,
}: {
  title?: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
  onDone: (v: boolean) => void;
}) {
  return (
    <Modal title={title ?? "Are you sure?"} onClose={() => onDone(false)}>
      <p className="text-sm whitespace-pre-line text-neutral-300">{message}</p>
      <div className="mt-4 flex justify-end gap-2">
        <button className="btn btn-ghost" onClick={() => onDone(false)}>
          Cancel
        </button>
        <button
          className={`btn ${danger ? "btn-danger" : "btn-primary"}`}
          onClick={() => onDone(true)}
        >
          {confirmLabel ?? "Confirm"}
        </button>
      </div>
    </Modal>
  );
}
