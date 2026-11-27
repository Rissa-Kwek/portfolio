import Image from "next/image";

// Renders a real photo, or a tonal stand-in when no photo exists yet.
// The parent must be position: relative with a size or aspect-ratio.
export default function Picture({ item, sizes, priority = false, fit = "cover" }) {
  if (!item || item.placeholder || !item.src) {
    return (
      <div
        className={`ph tone-${item?.tone ?? 0}`}
        data-label={item?.label ?? "Your photo goes here"}
        role="img"
        aria-label={item?.alt ?? "Placeholder"}
      />
    );
  }
  return (
    <Image
      src={item.src}
      alt={item.alt ?? ""}
      fill
      sizes={sizes}
      priority={priority}
      style={{ objectFit: fit }}
    />
  );
}
