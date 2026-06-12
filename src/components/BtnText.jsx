import React from 'react';
import Link from 'next/link';

export default function BtnText({ href, text, variant = "primary", className = "", arrowPos = "right", asButton = false, onClick, ...props }) {
  const arrow = <span className="font-normal text-[18px] ml-1">↳</span>;
  const arrowLeft = <span className="font-normal text-[18px] mr-1">↳</span>;

  const innerContent = (
    <>
      {arrowPos === "left" && arrowLeft}
      {text}
      {arrowPos === "right" && arrow}
    </>
  );

  const finalClass = `btn-text-link ${variant === "primary" ? "btn-text-link-primary" : "text-white/90 hover:text-white"} ${className}`;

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
