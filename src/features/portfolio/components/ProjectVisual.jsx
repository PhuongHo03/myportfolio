import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from '../../../shared/components/Icon'

function ProjectPlaceholder() {
  return <div className="project-visual project-placeholder" aria-hidden="true">
    <div className="orb" />
    <div className="code-lines"><i /><i /><i /><i /></div>
    <span>AI / SYSTEM</span>
  </div>
}

export function ProjectVisual({ images = [], projectTitle, projectColor }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [failedSources, setFailedSources] = useState(() => new Set())
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const pointerStart = useRef(null)
  const openButton = useRef(null)
  const availableImages = images.filter((image) => image?.src && !failedSources.has(image.src))
  const imageCount = availableImages.length

  useEffect(() => {
    if (!lightboxOpen) return undefined
    const previousOverflow = document.body.style.overflow
    const page = document.getElementById('root')
    const opener = openButton.current
    document.body.style.overflow = 'hidden'
    page.inert = true
    return () => {
      document.body.style.overflow = previousOverflow
      page.inert = false
      opener?.focus()
    }
  }, [lightboxOpen])

  if (imageCount === 0) return <ProjectPlaceholder />

  const currentIndex = activeIndex % imageCount
  const currentImage = availableImages[currentIndex]
  const showPrevious = () => setActiveIndex((index) => (index - 1 + imageCount) % imageCount)
  const showNext = () => setActiveIndex((index) => (index + 1) % imageCount)

  const handleKeyDown = (event) => {
    if (imageCount < 2) return
    if (event.key === 'ArrowLeft') showPrevious()
    if (event.key === 'ArrowRight') showNext()
  }

  const handleLightboxKeyDown = (event) => {
    if (event.key === 'Escape') setLightboxOpen(false)
    if (event.key === 'ArrowLeft' && imageCount > 1) showPrevious()
    if (event.key === 'ArrowRight' && imageCount > 1) showNext()
  }

  const handlePointerUp = (event) => {
    if (pointerStart.current === null || imageCount < 2) return
    const distance = event.clientX - pointerStart.current
    pointerStart.current = null
    if (Math.abs(distance) < 45) return
    distance > 0 ? showPrevious() : showNext()
  }

  const handleImageError = () => {
    setFailedSources((sources) => new Set([...sources, currentImage.src]))
  }

  return <>
    <div
      className="project-visual project-gallery"
      role="group"
      aria-label={`${projectTitle} image gallery`}
      tabIndex={imageCount > 1 ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onPointerDown={(event) => { pointerStart.current = event.clientX }}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { pointerStart.current = null }}
    >
      <button ref={openButton} className="gallery-open" type="button" onClick={() => setLightboxOpen(true)} aria-label={`View ${projectTitle} image full size`}>
        <img
          key={currentImage.src}
          src={currentImage.src}
          srcSet={currentImage.srcSet}
          sizes="(max-width: 900px) 100vw, 45vw"
          width={currentImage.width}
          height={currentImage.height}
          alt={currentImage.alt || `${projectTitle} project screenshot`}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: currentImage.position || 'center' }}
          onError={handleImageError}
        />
        <span className="gallery-expand"><Icon name="external" size={14} /> View full</span>
      </button>

      {imageCount > 1 && <>
        <button className="gallery-button previous" type="button" onClick={showPrevious} aria-label="Previous image"><Icon name="arrow" /></button>
        <button className="gallery-button next" type="button" onClick={showNext} aria-label="Next image"><Icon name="arrow" /></button>
        <div className="gallery-dots" role="group" aria-label={`Image ${currentIndex + 1} of ${imageCount}`}>
          {availableImages.map((image, index) => <button
            type="button"
            key={image.src}
            className={index === currentIndex ? 'active' : ''}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show image ${index + 1}`}
            aria-current={index === currentIndex ? 'true' : undefined}
          />)}
        </div>
      </>}
    </div>

    {lightboxOpen && createPortal(
      <div
        className={`project-lightbox tone-${projectColor}`}
        role="dialog"
        aria-modal="true"
        aria-label={`${projectTitle} full-size gallery`}
        onKeyDown={handleLightboxKeyDown}
        onClick={(event) => { if (event.target === event.currentTarget) setLightboxOpen(false) }}
      >
        <div className="lightbox-header">
          <div><strong>{projectTitle}</strong>{currentImage.caption && <span>{currentImage.caption}</span>}</div>
          <span className="lightbox-counter">{currentIndex + 1} / {imageCount}</span>
          <button type="button" onClick={() => setLightboxOpen(false)} aria-label="Close full-size gallery" autoFocus><Icon name="close" /></button>
        </div>
        <div className="lightbox-stage">
          <img src={currentImage.full} alt={currentImage.alt || `${projectTitle} project screenshot`} />
          {imageCount > 1 && <>
            <button className="lightbox-button previous" type="button" onClick={showPrevious} aria-label="Previous image"><Icon name="arrow" /></button>
            <button className="lightbox-button next" type="button" onClick={showNext} aria-label="Next image"><Icon name="arrow" /></button>
          </>}
        </div>
      </div>,
      document.body,
    )}
  </>
}
