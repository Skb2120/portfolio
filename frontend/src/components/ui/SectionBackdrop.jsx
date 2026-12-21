import React from 'react';

export default function SectionBackdrop({ src, srcSet, priority = false, className = '' }) {
  return (
    <div className={`section-backdrop ${className}`} aria-hidden="true">
      <img
        className="section-backdrop-image"
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? '100vw' : undefined}
        alt=""
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
      <div className="section-backdrop-shade" />
    </div>
  );
}
