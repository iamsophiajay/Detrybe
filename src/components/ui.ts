// Shared class names so buttons and cards look the same everywhere.

export const btnPrimary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-plum px-6 text-base font-semibold text-white transition hover:bg-purple disabled:cursor-not-allowed disabled:opacity-50";

/** White button for dark purple backgrounds. */
export const btnLight =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-base font-semibold text-plum transition hover:bg-tint";

/** Outline button for dark purple backgrounds. */
export const btnGhostLight =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-lavender bg-transparent px-6 text-base font-semibold text-white transition hover:bg-white/10";

export const btnOutline =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-purple bg-white px-6 text-base font-semibold text-plum transition hover:bg-tint";

export const btnWhatsApp =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 text-base font-semibold text-white transition hover:brightness-110";

export const card = "rounded-2xl border border-line bg-white";

export const chip = "inline-block rounded-md px-2 py-0.5 text-xs font-bold";

export const container = "mx-auto w-full max-w-[1200px] px-5 md:px-8";

export const fieldLabel = "mb-1.5 block text-sm font-semibold text-plum";

export const fieldInput =
  "h-11 w-full rounded-[10px] border border-field bg-white px-3 text-[15px] text-ink placeholder:text-muted/70 focus:border-purple focus:outline-none focus:ring-2 focus:ring-lavender";
