import React from "react";

/**
 * SplitText — splits text into individual <span class="rv-char"> letters so
 * GSAP can animate them with stagger. Spaces become non-breaking spacers.
 *
 * Usage:
 *   <SplitText className="hero-h1">Pronti a muoversi?</SplitText>
 *
 * Then animate ".rv-split .rv-char" with stagger.
 */
export default function SplitText({ children, className = "", as: Tag = "span" }) {
  const text = String(children || "");
  const chars = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === " ") {
      chars.push(<span key={`s${i}`} className="rv-space" aria-hidden="true">&nbsp;</span>);
    } else if (ch === "\n") {
      chars.push(<br key={`br${i}`} />);
    } else {
      chars.push(
        <span key={i} className="rv-char">
          {ch}
        </span>
      );
    }
  }
  return (
    <Tag className={`rv-split ${className}`} aria-label={text}>
      {chars}
    </Tag>
  );
}
