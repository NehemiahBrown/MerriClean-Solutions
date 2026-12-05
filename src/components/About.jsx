import { Medal, SearchCheck, MapPin, Leaf } from "lucide-react"
import { getAboutContent, urlFor } from "../lib/sanity"
import { useSanityContent } from "../hooks/useSanityContent.js"

export default function About() {
  const { sanityContent, error, loading } =
    useSanityContent(getAboutContent)

  if (error) {
    return <div>Error loading about content</div>
  }

  if (loading || !sanityContent) {
    return <div>Loading...</div>
  }

  return (
    <section
      className="w-full scroll-mt-17 bg-surface-color px-8 py-8"
      id="about"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col-reverse items-center justify-center gap-12 md:flex-row md:px-6">
        <div className="w-full max-w-100 md:w-[42%] md:shrink-0 shadow-card">
          <img
            className="rounded-t-lg aspect-square object-cover w-full"
            loading="lazy"
            src={urlFor(sanityContent.founderImage)
              .width(800)
              .height(800)
              .fit("crop")
              .auto("format")
              .url()}
            alt={sanityContent.founderName}
          />
          <div className="rounded-b-lg bg-card-color p-4">
            <p className="font-bold">
              {sanityContent.founderName}
            </p>
            <p className="text-xs">
              {sanityContent.founderRole} &bull;{" "}
              {sanityContent.founderLocation}
            </p>
          </div>
        </div>
        <div className="flex w-full min-w-0 flex-col gap-2 md:flex-1">
          <p className="text-xs font-semibold tracking-wider text-muted-gold uppercase">
            {sanityContent.eyebrowText}
          </p>
          <h2 className="text-[clamp(1.75rem,4.25vw,2.25rem)] font-extrabold text-primary-color">
            {sanityContent.heading}
          </h2>
          <p className="text-sm">
            {sanityContent.description}
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <div className="flex items-start gap-2">
              <Medal
                size={26}
                className="shrink-0 rounded-full bg-black/5 p-1 text-secondary-color"
              />
              <div className="flex flex-col gap-2">
                <p className="leading-tight font-bold">
                  {sanityContent.veteranOwned?.title}
                </p>
                <p className="text-sm">
                  {sanityContent.veteranOwned?.description}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <SearchCheck
                size={26}
                className="shrink-0 rounded-full bg-black/5 p-1 text-secondary-color"
              />
              <div className="flex flex-col gap-2">
                <p className="leading-tight font-bold">
                  {sanityContent.attentionToDetail?.title}
                </p>
                <p className="text-sm">
                  {sanityContent.attentionToDetail?.description}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin
                size={26}
                className="shrink-0 rounded-full bg-black/5 p-1 text-secondary-color"
              />
              <div className="flex flex-col gap-2">
                <p className="leading-tight font-bold">
                  {sanityContent.locallyOwned?.title}
                </p>
                <p className="text-sm">
                  {sanityContent.locallyOwned?.description}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Leaf
                size={26}
                className="shrink-0 rounded-full bg-black/5 p-1 text-secondary-color"
              />
              <div className="flex flex-col gap-2">
                <p className="leading-tight font-bold">
                  {sanityContent.ecoFriendly?.title}
                </p>
                <p className="text-sm">
                  {sanityContent.ecoFriendly?.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}