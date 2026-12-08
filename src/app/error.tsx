"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="page-hero wrap">
      <p className="eyebrow">Something slipped</p>
      <h1>This page did not open.</h1>
      <p className="lede">You can try it again. If it keeps failing, use the menu to go back to the shop.</p>
      <button className="btn btn-solid" type="button" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
