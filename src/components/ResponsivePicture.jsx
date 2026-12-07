import React from 'react';

export default function ResponsivePicture({
  desktopSrc,
  mobileSrc,
  alt,
  className = '',
  loading = 'lazy'
}) {
  return (
    <picture className={className}>
      {mobileSrc && <source media="(max-width: 720px)" srcSet={mobileSrc} />}
      <img src={desktopSrc} alt={alt} loading={loading} />
    </picture>
  );
}
