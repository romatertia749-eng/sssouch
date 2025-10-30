function ImageWithFallback({ src, alt, className = '', style, fallback = 'https://placehold.co/600x400?text=Image', ...rest }) {
  const handleError = (e) => {
    if (e?.target && e.target.src !== fallback) {
      // eslint-disable-next-line no-console
      console.warn('Image failed, using fallback:', src)
      e.target.src = fallback
    }
  }

  return (
    <img src={src} alt={alt} className={className} style={style} onError={handleError} loading="lazy" {...rest} />
  )
}

export default ImageWithFallback


