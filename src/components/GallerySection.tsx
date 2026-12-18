import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { GALLERY_ALBUMS, type GalleryPhoto } from '@/data/gallery'

type GallerySectionProps = {
  theme: 'dark' | 'light'
  onOpenPhoto: (photos: GalleryPhoto[], index: number) => void
}

type AlbumFilter = 'all' | string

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
                    const cls = [
                      'group relative cursor-zoom-in overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card)] transition-colors hover:border-[var(--acc)]',
                      photo.wide ? 'w2' : '',
                      photo.tall ? 'h2' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')

                    return (
                      <figure
                        key={photo.src + idx}
                        tabIndex={0}
                        role="button"
                        aria-label={`View photo: ${photo.alt}`}
                        className={cls}
                        onClick={() => onOpenPhoto(flatPhotos, globalIdx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            onOpenPhoto(flatPhotos, globalIdx)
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
                        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-3.5 pt-8 pb-3 text-xs text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
                          {photo.alt}
                        </figcaption>
                      </figure>
                    )
                  })}
                </div>

                {/* Videos */}
                {album.videos.length === 1 && (
                  <GlassCard
                    tint={theme === 'dark' ? 0.56 : 0.78}
                    blur={5}
                    className="overflow-hidden rounded-[22px] p-2.5"
                  >
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      poster={album.videos[0].poster}
                      className="block max-h-[76vh] w-full rounded-[15px] bg-black"
                    >
                      <source src={album.videos[0].src} type="video/mp4" />
                      Trình duyệt của bạn không hỗ trợ video.
                    </video>
                    <p className="font-mono-code px-3 pt-3 pb-1 text-xs text-[var(--mut)]">
                      {album.videos[0].label}
                    </p>
                  </GlassCard>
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
                      <GlassCard
                        key={vid.src}
                        tint={theme === 'dark' ? 0.56 : 0.78}
                        blur={5}
                        className="overflow-hidden rounded-[22px] p-2.5"
                      >
                        <video
                          controls
                          preload="metadata"
                          playsInline
                          poster={vid.poster}
                          className={`block w-full rounded-[15px] bg-black object-contain ${
                            vid.tall ? 'aspect-[9/16]' : 'aspect-video'
                          }`}
                        >
                          <source src={vid.src} type="video/mp4" />
                          Trình duyệt của bạn không hỗ trợ video.
                        </video>
                        <p className="font-mono-code px-2.5 pt-3 pb-1 text-xs text-[var(--mut)]">
                          {vid.label}
                        </p>
                      </GlassCard>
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
