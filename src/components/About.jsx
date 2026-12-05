
import { Medal, SearchCheck, MapPin, Leaf } from "lucide-react"
import { getAboutContent, urlFor } from "../lib/sanity"
import { useSanityContent } from "../hooks/useSanityContent.js"

import FounderImage from "../images/founderImage.jpg"

export default function About() {
  const { sanityContent } = useSanityContent(getAboutContent)

  const fallbackImage = FounderImage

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
            src={
              sanityContent?.founderImage?.asset
                ? urlFor(sanityContent.founderImage)
                    .width(800)
                    .height(800)
                    .fit("crop")
                    .auto("format")
                    .url()
                : fallbackImage
            }
            alt={
              sanityContent?.founderImage?.asset
                ? sanityContent?.founderName || "Merriclean founder"
                : "Tevin Merriweather"
            }
            onError={(event) => {
              if (
                event.currentTarget.getAttribute("src") !== fallbackImage
              ) {
                event.currentTarget.src = fallbackImage
                event.currentTarget.alt = "Tevin Merriweather"
              }
            }}
          />

          <div className="rounded-b-lg bg-card-color p-4">
            <p className="font-bold">
              {sanityContent?.founderName?.trim() ||
                "Tevin Merriweather"}
            </p>

            <p className="text-xs">
              {sanityContent?.founderRole?.trim() || "Founder"}
              {sanityContent?.founderLocation?.trim() && (
                <>
                  {" "}&bull;{" "}
                  {sanityContent.founderLocation}
                </>
              )}
            </p>
          </div>
        </div>

        <div className="flex w-full min-w-0 flex-col gap-2 md:flex-1">
          <p className="text-xs font-semibold tracking-wider text-muted-gold uppercase">
            {sanityContent?.eyebrowText?.trim() || "About Us"}
          </p>

          <h2 className="text-[clamp(1.75rem,4.25vw,2.25rem)] font-extrabold text-primary-color">
            {sanityContent?.heading?.trim() ||
              "About Merriclean Solutions"}
          </h2>

          <p className="text-sm">
            {sanityContent?.description?.trim() ||
              "Merriclean Solutions is a veteran-owned cleaning business dedicated to providing quality cleaning services for homes and businesses."}
          </p>

          <div className="mt-4 flex flex-col gap-2">
            <div className="flex items-start gap-2">
              <Medal
                size={26}
                className="shrink-0 rounded-full bg-black/5 p-1 text-secondary-color"
              />

              <div className="flex flex-col gap-2">
                <p className="leading-tight font-bold">
                  {sanityContent?.veteranOwned?.title?.trim() ||
                    "Veteran-Owned"}
                </p>

                <p className="text-sm">
                  {sanityContent?.veteranOwned?.description?.trim() ||
                    "Committed to professionalism, integrity and dependable service."}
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
                  {sanityContent?.attentionToDetail?.title?.trim() ||
                    "Attention to Detail"}
                </p>

                <p className="text-sm">
                  {sanityContent?.attentionToDetail?.description?.trim() ||
                    "Focused on delivering thorough, quality cleaning."}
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
                  {sanityContent?.locallyOwned?.title?.trim() ||
                    "Locally Owned"}
                </p>

                <p className="text-sm">
                  {sanityContent?.locallyOwned?.description?.trim() ||
                    "Dedicated to serving our local community."}
                </p>
              </div>
            </div>

            {sanityContent?.ecoFriendly?.title?.trim() && (
              <div className="flex items-start gap-2">
                <Leaf
                  size={26}
                  className="shrink-0 rounded-full bg-black/5 p-1 text-secondary-color"
                />

                <div className="flex flex-col gap-2">
                  <p className="leading-tight font-bold">
                    {sanityContent.ecoFriendly.title}
                  </p>

                  <p className="text-sm">
                    {sanityContent.ecoFriendly.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
