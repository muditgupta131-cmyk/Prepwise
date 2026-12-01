import React from 'react';

// Stitch clay shadows (colors are CSS vars so dark mode works)
const CLAY = 'shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.9*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)]';
const CLAY_SM = 'shadow-[-3px_-3px_8px_rgb(var(--hl)/calc(0.9*var(--hl-a))),3px_3px_8px_rgb(var(--sh)/0.6)]';

// Material Symbols icon name for the chosen file
const fileIcon = (name) => {
  const ext = name.split('.').pop().toLowerCase();
  if (['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext)) return 'image';
  if (ext === 'pdf') return 'picture_as_pdf';
  return 'description';
};

// FileUpload: Stitch clay dropzone (PDF, image, text) + card for the selected file
function FileUpload({ selectedFile, onFileSelect, onRemove }) {
  return (
    <div className="flex flex-col gap-space-lg">
      {/* Dropzone: the transparent file input covers it, so click and drag & drop both work */}
      <div className="group relative rounded-lg p-space-xl bg-surface-container-low shadow-[inset_5px_5px_12px_rgb(var(--sh)/0.8),inset_-5px_-5px_12px_rgb(var(--hl)/calc(0.95*var(--hl-a)))] flex flex-col items-center justify-center text-center transition-all cursor-pointer hover:bg-surface-container/60 focus-within:ring-2 focus-within:ring-secondary">
        <input
          accept="image/*,.pdf,.txt,.png,.jpg,.jpeg,.webp"
          aria-label="Choose study material file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          id="file-input"
          type="file"
          onChange={onFileSelect}
        />
        <div className="w-20 h-20 rounded-full bg-surface flex items-center justify-center mb-space-md shadow-[-6px_-6px_14px_rgb(var(--hl)/calc(0.95*var(--hl-a))),6px_6px_16px_rgb(var(--sh)/0.7)] group-hover:scale-105 group-hover:shadow-[-8px_-8px_20px_rgb(var(--hl)/calc(1*var(--hl-a))),8px_8px_20px_rgb(var(--sh)/0.8)] transition-all">
          <span className="material-symbols-outlined text-[36px] text-primary">cloud_upload</span>
        </div>
        <h3 className="font-headline-sm text-headline-sm text-on-surface font-extrabold mb-space-xs">Drag &amp; drop lecture notes or slides</h3>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mb-space-md">
          PrepWise converts PDF chapters, text notes, and photos of handwritten pages into practice MCQs.
        </p>
        <div className={`inline-flex items-center gap-space-xs px-space-lg py-space-sm rounded-full bg-surface font-label-md text-label-md text-primary font-bold ${CLAY_SM}`}>
          <span className="material-symbols-outlined text-[18px]">folder_open</span>
          Browse Local Files
        </div>
        <div className="flex flex-wrap items-center justify-center gap-space-xs mt-space-lg">
          {['PDF', 'PNG / JPG / WEBP', 'Plain TXT'].map((f) => (
            <span key={f} className="font-label-sm text-label-sm px-space-sm py-1 rounded-full bg-surface-variant/50 text-on-surface-variant font-semibold">{f}</span>
          ))}
          <span className="font-label-sm text-label-sm text-on-surface-variant ml-1 font-medium">Max 15MB</span>
        </div>
      </div>

      {selectedFile && (
        <div className={`relative p-space-md md:p-space-lg rounded-lg bg-surface ${CLAY}`}>
          <div className="flex items-start justify-between gap-space-md">
            <div className="flex items-center gap-space-md min-w-0">
              <div className={`w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center ${CLAY_SM} shrink-0`}>
                <span className="material-symbols-outlined text-secondary text-[26px]">{fileIcon(selectedFile.name)}</span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-space-xs">
                  <h4 className="font-label-lg text-label-lg text-on-surface font-extrabold truncate">{selectedFile.name}</h4>
                  <span className="inline-flex items-center gap-0.5 px-space-xs py-0.5 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm font-extrabold shrink-0">
                    <span className="material-symbols-outlined text-[13px]">check_circle</span>
                    Ready
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">{(selectedFile.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Remove uploaded file"
              onClick={onRemove}
              className={`w-9 h-9 rounded-full bg-surface flex items-center justify-center text-on-surface-variant hover:text-error ${CLAY_SM} active:shadow-[inset_2px_2px_5px_rgb(var(--sh)/0.7),inset_-2px_-2px_5px_rgb(var(--hl)/calc(0.9*var(--hl-a)))] transition-all shrink-0`}
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default FileUpload;
