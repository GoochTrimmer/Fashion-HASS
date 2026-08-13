export default function CroppedImage({ src, alt, crop, className = "" }) {
  if (!crop) {
    return (
      <img
        src={src}
        alt={alt}
        className={`w-full aspect-[480/785] object-cover ${className}`}
        loading="lazy"
      />
    );
  }

  return (
    <div className={`relative overflow-hidden aspect-[480/785] ${className}`}>
      <img
        src={src}
        alt={alt}
        className="absolute object-cover max-w-none"
        style={{
          width: `${crop.size}%`,
          height: `${crop.size}%`,
          top: `${crop.top}%`,
          left: `${crop.left}%`,
        }}
        loading="lazy"
      />
    </div>
  );
}
