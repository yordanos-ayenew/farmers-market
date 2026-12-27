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
    <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-5">
      <h2 className="text-2xl font-semibold">Product photo</h2>
      <div className="mt-4 grid min-h-44 place-items-center overflow-hidden rounded-[var(--farmer-radius-control)] bg-[var(--farmer-sage-100)]">
        {displayedUrl ? <div aria-label="Selected product preview" className="h-full w-full bg-cover bg-center" role="img" style={{ backgroundImage: `url("${displayedUrl}")` }} /> : <div className="text-center text-[var(--farmer-green-700)]"><span className="mx-auto grid size-14 place-items-center rounded-xl bg-[var(--farmer-surface)]"><FarmerIcon className="size-7" name="plus" /></span><p className="mt-3 font-semibold">Optional photo</p></div>}
      </div>
      <p className="mt-4 text-[var(--farmer-muted)]">Use a clear photo of the produce.</p>
      <p className="mt-1 text-sm text-[var(--farmer-muted)]">Preview only until the image-upload API is confirmed.</p>
      <input accept="image/*" className="sr-only" onChange={(event) => updatePreview(event.target.files?.[0])} ref={inputRef} type="file" />
      <button className="mt-4 min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" onClick={choosePhoto} type="button">{mode === "edit" ? "Replace photo" : "Upload photo"}</button>
    </section>
  );
}
