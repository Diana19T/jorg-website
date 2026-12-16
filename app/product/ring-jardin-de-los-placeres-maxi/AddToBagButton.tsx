"use client";

export function AddToBagButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("jorg:open-cart"))}>
      Add to Bag
    </button>
  );
}
