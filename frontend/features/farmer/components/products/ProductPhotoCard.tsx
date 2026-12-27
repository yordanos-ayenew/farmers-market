"use client";

import { useRef, useState } from "react";
import { FarmerIcon } from "../navigation/FarmerIcon";

interface ProductPhotoCardProps {
  imageUrl?: string | null;
  mode: "create" | "edit";
}

export function ProductPhotoCard({ imageUrl, mode }: ProductPhotoCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const displayedUrl = previewUrl ?? imageUrl ?? null;

  const choosePhoto = () => inputRef.current?.click();
  const updatePreview = (file: File | undefined) => {
    if (file === undefined) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
  };

  return (
    <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-5 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
      <h2 className="text-2xl font-semibold tracking-tight text-[var(--farmer-text)]">Product photo</h2>
      <div className="mt-4 grid min-h-48 place-items-center overflow-hidden rounded-[14px] border border-dashed border-[#d7decd] bg-[linear-gradient(180deg,#f3f7ee_0%,#e9efe0_100%)]">
        {displayedUrl ? <div aria-label="Selected product preview" className="h-full min-h-48 w-full bg-cover bg-center" role="img" style={{ backgroundImage: `url("${displayedUrl}")` }} /> : <div className="px-6 py-8 text-center text-[var(--farmer-green-700)]"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-white/80 shadow-sm ring-1 ring-[var(--farmer-border)]"><FarmerIcon className="size-7" name="plus" /></span><p className="mt-3 font-semibold text-[var(--farmer-text)]">Optional photo</p><p className="mt-1 text-sm text-[var(--farmer-muted)]">A clear image helps customers recognize your produce.</p></div>}
      </div>
      <p className="mt-4 text-sm text-[var(--farmer-muted)]">Use a clear photo of the produce.</p>
      <p className="mt-1 text-sm text-[var(--farmer-muted)]">Preview only until the image-upload API is confirmed.</p>
      <input accept="image/*" className="sr-only" onChange={(event) => updatePreview(event.target.files?.[0])} ref={inputRef} type="file" />
      <button className="mt-4 inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-white px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" onClick={choosePhoto} type="button">{mode === "edit" ? "Replace photo" : "Upload photo"}</button>
    </section>
  );
}
