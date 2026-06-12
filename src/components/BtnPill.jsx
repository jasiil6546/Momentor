import React from 'react';
import Link from 'next/link';

export default function BtnPill({ href, text, variant = "dark", className = "", textClassName = "", asButton = false, onClick, ...props }) {
  const innerContent = (
    <>
      <span className={`btn-pill-text ${textClassName}`}>{text}</span>
      <span className="btn-pill-arrow">↳</span>
    </>
  );

  const finalClass = `btn-pill group ${variant === "dark" ? "btn-pill-dark" : ""} ${className}`;

  if (asButton || onClick || !href) {
    return (
      <button onClick={onClick} className={finalClass} {...props}>
        {innerContent}
      </button>
    );
  }

  const isExternal = href?.startsWith("http") || href?.startsWith("#");
  const Component = isExternal ? "a" : Link;

  return (
    <Component href={href} className={finalClass} {...props}>
      {innerContent}
    </Component>
  );
}
