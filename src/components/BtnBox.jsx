import React from 'react';
import Link from 'next/link';

export default function BtnBox({ href, text, variant = "dark", className = "", textClassName = "", arrowClassName = "", asButton = false, onClick, ...props }) {
  const innerContent = (
    <>
      <span className={`btn-box-text ${textClassName}`}>{text}</span>
      <span className={`btn-box-arrow ${arrowClassName}`}>↳</span>
    </>
  );

  const finalClass = `btn-box group ${variant === "dark" ? "btn-box-dark" : "btn-box-glass"} ${className}`;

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
