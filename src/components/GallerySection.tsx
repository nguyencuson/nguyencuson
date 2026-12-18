import { Eye } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassCard, GlassCounter, GlassTabs } from '@/components/liquid-glass'
import { GALLERY_ALBUMS, type GalleryPhoto, type GalleryVideo } from '@/data/gallery'
import {
  formatViews,
  mediaViewKey,
  prefetchMediaView,
  recordMediaView,
  useMediaViewCount,
} from '@/lib/views'

type GallerySectionProps = {
  theme: 'dark' | 'light'
  onOpenPhoto: (photos: GalleryPhoto[], index: number) => void
}

type AlbumFilter = 'all' | string

function PhotoTile({
  photo,
  onClick,
}: {
  photo: GalleryPhoto
  onClick: () => void
}) {
  const figRef = useRef<HTMLElement>(null)
  const key = useMemo(() => mediaViewKey('img', photo.src), [photo.src])
  const views = useMediaViewCount(key)

  useEffect(() => {
    const el = figRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          void prefetchMediaView(key)
          io.disconnect()
        }
      },
      { rootMargin: '140px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [key])

  const cls = [
    'group relative cursor-zoom-in overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card)] transition-colors hover:border-[var(--acc)]',
    photo.wide ? 'w2' : '',
    photo.tall ? 'h2' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <figure
      ref={figRef}
      tabIndex={0}
      role="button"
      aria-label={`View photo: ${photo.alt}`}
      className={cls}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      }}
    >
      <img
        loading="lazy"
        src={photo.src}
        alt={photo.alt}
        style={photo.pos ? { objectPosition: photo.pos } : { objectPosition: '50% 30%' }}
        className="block h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
      />

      {/* Per-photo frosted glass view badge */}
      <span
        aria-label={`${views ?? 0} lượt xem`}
        title="Lượt xem ảnh"
        className="font-mono-code pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white/95 shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:scale-105"
      >
        <Eye className="size-3 text-sky-300" />
        <span>{views === null ? '…' : formatViews(views)}</span>
      </span>

      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-3.5 pt-8 pb-3 text-xs text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
        {photo.alt}
      </figcaption>
    </figure>
  )
}

function VideoTile({
  video,
  theme,
  single,
}: {
  video: GalleryVideo
  theme: 'dark' | 'light'
  single?: boolean
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const key = useMemo(() => mediaViewKey('vid', video.src), [video.src])
  const views = useMediaViewCount(key)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          void prefetchMediaView(key)
          io.disconnect()
        }
      },
      { rootMargin: '180px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [key])

  const handlePlay = () => {
    void recordMediaView(key)
  }

  return (
    <div ref={wrapRef}>
      <GlassCard
        tint={theme === 'dark' ? 0.56 : 0.78}
        blur={5}
        className="overflow-hidden rounded-[22px] p-2.5"
      >
        <video
          controls
          preload="metadata"
          playsInline
          poster={video.poster}
          onPlay={handlePlay}
          className={
            single
              ? 'block max-h-[76vh] w-full rounded-[15px] bg-black'
              : `block w-full rounded-[15px] bg-black object-contain ${
                  video.tall ? 'aspect-[9/16]' : 'aspect-video'
                }`
          }
        >
          <source src={video.src} type="video/mp4" />
          Trình duyệt của bạn không hỗ trợ video.
        </video>

        <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 pt-3 pb-1">
          <p className="font-mono-code text-xs text-[var(--mut)]">{video.label}</p>
          <span
            title="Lượt xem video"
            className="font-mono-code inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--line)] bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[var(--tx)] dark:bg-white/[0.06]"
          >
            <Eye className="size-3 text-[var(--acc)]" />
            {views === null ? (
              <span>…</span>
            ) : (
              <GlassCounter value={views} className="leading-none" />
            )}
            <span className="text-[var(--mut)]">lượt xem</span>
          </span>
        </div>
      </GlassCard>
    </div>
  )
}

export function GallerySection({ theme, onOpenPhoto }: GallerySectionProps) {
  const [selectedAlbum, setSelectedAlbum] = useState<AlbumFilter>('all')

  const totalPhotos = useMemo(
    () => GALLERY_ALBUMS.reduce((sum, album) => sum + album.photos.length, 0),
    [],
  )

  const tabOptions = useMemo(
    () => [
      { value: 'all', label: `All (${totalPhotos})` },
      ...GALLERY_ALBUMS.map((album) => ({
        value: album.id,
        label: album.shortLabel,
      })),
    ],
    [totalPhotos],
  )

  const visibleAlbums = useMemo(
    () =>
      selectedAlbum === 'all'
        ? GALLERY_ALBUMS
        : GALLERY_ALBUMS.filter((a) => a.id === selectedAlbum),
    [selectedAlbum],
  )

  // Flat list of currently displayed photos so Lightbox prev/next cycles seamlessly
  const flatPhotos = useMemo(
    () => visibleAlbums.flatMap((a) => a.photos),
    [visibleAlbums],
  )

  let runningOffset = 0

  return (
    <section id="gallery" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-6">
        <p className="font-mono-code rv mb-3 text-xs tracking-[0.2em] text-[var(--acc)]">
          ● BEYOND CODE
        </p>
        <h2 className="rv mb-3 text-[clamp(30px,4.4vw,52px)] leading-[1.08] font-medium tracking-[-0.03em]">
          A few moments
          <br />
          outside the terminal
        </h2>
        <p className="rv mb-8 max-w-[600px] text-[var(--mut)]">
          Một vài khoảnh khắc trong cuộc sống: thời học sinh, những năm đại học, thời quân ngũ và
          những người đã đồng hành cùng mình.
        </p>

        {/* Travelling Liquid Glass Lens Album Filter */}
        <div className="rv mb-12 overflow-x-auto pb-2">
          <GlassTabs<AlbumFilter>
            aria-label="Filter gallery albums"
            size="md"
            value={selectedAlbum}
            onValueChange={setSelectedAlbum}
            options={tabOptions}
            className="bg-black/[0.06] dark:bg-white/[0.08]"
            highlightClassName="bg-white dark:bg-slate-700"
          />
        </div>

        <div className="flex flex-col gap-16">
          {visibleAlbums.map((album) => {
            const albumStartIdx = runningOffset
            runningOffset += album.photos.length

            return (
              <div key={album.id}>
                <h3 className="mb-5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1 text-2xl font-medium">
                  <span className="font-mono-code text-xs font-medium text-[var(--acc)]">
                    {album.period}
                  </span>
                  <span>{album.title}</span>
                  <small className="text-[13px] font-normal text-[var(--mut)]">
                    {album.subtitle}
                  </small>
                </h3>

                {/* Photo bento grid */}
                <div className="gallery-grid mb-8">
                  {album.photos.map((photo, idx) => {
                    const globalIdx = albumStartIdx + idx
                    return (
                      <PhotoTile
                        key={photo.src + idx}
                        photo={photo}
                        onClick={() => onOpenPhoto(flatPhotos, globalIdx)}
                      />
                    )
                  })}
                </div>

                {/* Videos */}
                {album.videos.length === 1 && (
                  <VideoTile video={album.videos[0]} theme={theme} single />
                )}

                {album.videos.length > 1 && (
                  <div
                    className={
                      album.videos[0].tall
                        ? 'mx-auto grid max-w-[1000px] grid-cols-1 gap-4 md:grid-cols-3'
                        : 'grid grid-cols-1 gap-4 md:grid-cols-3'
                    }
                  >
                    {album.videos.map((vid) => (
                      <VideoTile key={vid.src} video={vid} theme={theme} />
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
