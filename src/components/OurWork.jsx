import { CircleCheck, Plus } from "lucide-react"
import { getOurWorkContent, urlFor } from "../lib/sanity"
import { useSanityContent } from "../hooks/useSanityContent.js"

export default function OurWork() {
  const { sanityContent, error, loading } =
    useSanityContent(getOurWorkContent)

  if (loading) {
    return <section id="our-work">Loading our work...</section>
  }

  if (
    error ||
    !sanityContent?.projectOne?.beforeImage?.asset ||
    !sanityContent?.projectOne?.afterImage?.asset ||
    !sanityContent?.projectTwo?.beforeImage?.asset ||
    !sanityContent?.projectTwo?.afterImage?.asset ||
    !sanityContent?.projectThree?.beforeImage?.asset ||
    !sanityContent?.projectThree?.afterImage?.asset ||
    !sanityContent?.yearsOfExperience ||
    !sanityContent?.commitmentToQuality ||
    !sanityContent?.propertiesCleaned
  ) {
    return <section id="our-work">Unable to load our work.</section>
  }

  const projectOne = sanityContent.projectOne
  const projectTwo = sanityContent.projectTwo
  const projectThree = sanityContent.projectThree

  return (
    <section
      id="our-work"
      className="w-full scroll-mt-17 bg-secondary-background px-8 py-8"
    >
      <div className="flex flex-col items-center justify-center gap-2 text-center">
        <p className="rounded-md bg-tertiary-background px-2 text-xs font-extrabold tracking-wider text-tertiary-color uppercase">
          {sanityContent.eyebrow}
        </p>
        <h2 className="text-[clamp(1.75rem,4.25vw,2.25rem)] font-bold text-card-color">
          {sanityContent.heading}
        </h2>
        <p className="mx-auto max-w-2xl text-sm text-surface-text">
          {sanityContent.subheading}
        </p>
      </div>

      <div className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
        <div className="flex h-full w-full flex-col overflow-hidden rounded-lg">
          <div className="flex gap-2 bg-tertiary-background/60 p-2">
            <div className="relative aspect-square min-w-0 flex-1 overflow-hidden lg:aspect-3/4">
              <img
                className="h-full w-full rounded-lg object-cover"
                loading="lazy"
                src={urlFor(projectOne.beforeImage)
                  .width(600)
                  .auto("format")
                  .url()}
                alt={projectOne.beforeImageAlt}
              />
              <p className="absolute top-2 left-2 rounded-lg bg-secondary-color px-2 py-1 text-xs font-bold tracking-wide text-card-color uppercase">
                Before
              </p>
            </div>
            <div className="relative aspect-square min-w-0 flex-1 overflow-hidden lg:aspect-3/4">
              <img
                className="h-full w-full rounded-lg object-cover"
                loading="lazy"
                src={urlFor(projectOne.afterImage)
                  .width(600)
                  .auto("format")
                  .url()}
                alt={projectOne.afterImageAlt}
              />
              <p className="absolute top-2 left-2 rounded-lg bg-tertiary-color px-2 py-1 text-xs font-bold tracking-wide uppercase">
                After
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-2 bg-tertiary-background px-4 py-6">
            <h3 className="text-xs font-semibold tracking-wider text-tertiary-color uppercase">
              {projectOne.category}
            </h3>
            <h4 className="text-xl font-bold text-card-color">
              {projectOne.heading}
            </h4>
            <p className="text-surface-text">
              {projectOne.description}
            </p>
            <div className="mt-auto flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <CircleCheck
                  size={20}
                  className="shrink-0 text-tertiary-color"
                />
                <p className="text-card-color">
                  {projectOne.featureOne}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck
                  size={20}
                  className="shrink-0 text-tertiary-color"
                />
                <p className="text-card-color">
                  {projectOne.featureTwo}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex h-full w-full flex-col overflow-hidden rounded-lg">
          <div className="flex gap-2 bg-tertiary-background/60 p-2">
            <div className="relative aspect-square min-w-0 flex-1 overflow-hidden lg:aspect-3/4">
              <img
                className="h-full w-full rounded-lg object-cover"
                loading="lazy"
                src={urlFor(projectTwo.beforeImage)
                  .width(600)
                  .auto("format")
                  .url()}
                alt={projectTwo.beforeImageAlt}
              />
              <p className="absolute top-2 left-2 rounded-lg bg-secondary-color px-2 py-1 text-xs font-bold tracking-wide text-card-color uppercase">
                Before
              </p>
            </div>
            <div className="relative aspect-square min-w-0 flex-1 overflow-hidden lg:aspect-3/4">
              <img
                className="h-full w-full rounded-lg object-cover"
                loading="lazy"
                src={urlFor(projectTwo.afterImage)
                  .width(600)
                  .auto("format")
                  .url()}
                alt={projectTwo.afterImageAlt}
              />
              <p className="absolute top-2 left-2 rounded-lg bg-tertiary-color px-2 py-1 text-xs font-bold tracking-wide uppercase">
                After
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-2 bg-tertiary-background px-4 py-6">
            <h3 className="text-xs font-semibold tracking-wider text-tertiary-color uppercase">
              {projectTwo.category}
            </h3>
            <h4 className="text-xl font-bold text-card-color">
              {projectTwo.heading}
            </h4>
            <p className="text-surface-text">
              {projectTwo.description}
            </p>
            <div className="mt-auto flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <CircleCheck
                  size={20}
                  className="shrink-0 text-tertiary-color"
                />
                <p className="text-card-color">
                  {projectTwo.featureOne}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck
                  size={20}
                  className="shrink-0 text-tertiary-color"
                />
                <p className="text-card-color">
                  {projectTwo.featureTwo}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex h-full w-full flex-col overflow-hidden rounded-lg">
          <div className="flex gap-2 bg-tertiary-background/60 p-2">
            <div className="relative aspect-square min-w-0 flex-1 overflow-hidden lg:aspect-3/4">
              <img
                className="h-full w-full rounded-lg object-cover"
                loading="lazy"
                src={urlFor(projectThree.beforeImage)
                  .width(600)
                  .auto("format")
                  .url()}
                alt={projectThree.beforeImageAlt}
              />
              <p className="absolute top-2 left-2 rounded-lg bg-secondary-color px-2 py-1 text-xs font-bold tracking-wide text-card-color uppercase">
                Before
              </p>
            </div>
            <div className="relative aspect-square min-w-0 flex-1 overflow-hidden lg:aspect-3/4">
              <img
                className="h-full w-full rounded-lg object-cover"
                loading="lazy"
                src={urlFor(projectThree.afterImage)
                  .width(600)
                  .auto("format")
                  .url()}
                alt={projectThree.afterImageAlt}
              />
              <p className="absolute top-2 left-2 rounded-lg bg-tertiary-color px-2 py-1 text-xs font-bold tracking-wide uppercase">
                After
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-2 bg-tertiary-background px-4 py-6">
            <h3 className="text-xs font-semibold tracking-wider text-tertiary-color uppercase">
              {projectThree.category}
            </h3>
            <h4 className="text-xl font-bold text-card-color">
              {projectThree.heading}
            </h4>
            <p className="text-surface-text">
              {projectThree.description}
            </p>
            <div className="mt-auto flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <CircleCheck
                  size={20}
                  className="shrink-0 text-tertiary-color"
                />
                <p className="text-card-color">
                  {projectThree.featureOne}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CircleCheck
                  size={20}
                  className="shrink-0 text-tertiary-color"
                />
                <p className="text-card-color">
                  {projectThree.featureTwo}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl rounded-lg bg-tertiary-background py-6">
        <div className="flex flex-col items-center justify-around gap-4 px-2 sm:flex-row sm:gap-0">
          <div className="flex flex-col items-center">
            <p className="flex items-center text-5xl font-bold text-tertiary-color">
              {sanityContent.yearsOfExperience.value}
              <Plus size={28} />
            </p>
            <p className="text-center text-sm font-bold text-card-color">
              {sanityContent.yearsOfExperience.title}
            </p>
            <p className="px-2 text-center text-sm text-surface-text">
              {sanityContent.yearsOfExperience.description}
            </p>
          </div>

          <div className="w-px self-stretch bg-card-color/60"></div>

          <div className="flex flex-col items-center">
            <p className="flex items-center text-5xl font-bold text-card-color">
              {sanityContent.commitmentToQuality.value}%
            </p>
            <p className="text-center text-sm font-bold text-card-color">
              {sanityContent.commitmentToQuality.title}
            </p>
            <p className="px-2 text-center text-sm text-surface-text">
              {sanityContent.commitmentToQuality.description}
            </p>
          </div>

          <div className="w-px self-stretch bg-card-color/60"></div>

          <div className="flex flex-col items-center">
            <p className="flex items-center text-5xl font-bold text-tertiary-color">
              {sanityContent.propertiesCleaned.value}
              <Plus size={28} />
            </p>
            <p className="text-center text-sm font-bold text-card-color">
              {sanityContent.propertiesCleaned.title}
            </p>
            <p className="px-2 text-center text-sm text-surface-text">
              {sanityContent.propertiesCleaned.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}