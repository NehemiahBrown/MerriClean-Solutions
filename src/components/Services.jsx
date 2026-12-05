import {
  House,
  Building,
  BroomSparkles,
  CalendarDays,
  CircleCheck,
} from "lucide-react"
import { getServicesContent } from "../lib/sanity"
import { useSanityContent } from "../hooks/useSanityContent.js"

export default function Services() {
  const { sanityContent, error, loading } =
    useSanityContent(getServicesContent)

  if (loading) {
    return <section id="services">Loading services...</section>
  }

  if (error || !sanityContent) {
    return <section id="services">Unable to load services.</section>
  }

  const residential = sanityContent.serviceCards[0]
  const commercial = sanityContent.serviceCards[1]
  const deepCleaning = sanityContent.serviceCards[2]
  const regularCleaning = sanityContent.serviceCards[3]

  return (
    <section
      id="services"
      className="w-full scroll-mt-17 bg-surface-color px-8 py-8"
    >
      <div className="mx-auto flex flex-col gap-2 text-center">
        <p className="mx-auto text-xs font-extrabold tracking-wider text-muted-gold uppercase">
          {sanityContent.eyebrow}
        </p>
        <h2 className="text-[clamp(1.75rem,4.25vw,2.25rem)] font-extrabold text-primary-color">
          {sanityContent.heading}
        </h2>
        <p className="mx-auto max-w-2xl text-sm">
          {sanityContent.subheading}
        </p>
      </div>

      <div className="mx-auto mt-8 grid w-full max-w-6xl grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1 rounded-md bg-card-color p-4 shadow-card">
          <House size={40} className="rounded-md bg-surface-color p-2" />
          <p className="text-lg font-semibold">
            {residential.serviceName}
          </p>
          <p className="text-xs">
            Starting at &nbsp;
            <span className="text-lg font-extrabold">
              ${residential.price}
            </span>
            &nbsp;/visit
          </p>
          <p className="text-sm">
            {residential.description}
          </p>
          <div className="mt-2 flex flex-col gap-1">
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{residential.features[0]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{residential.features[1]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{residential.features[2]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{residential.features[3]}</p>
            </div>
          </div>
          <div className="mt-auto w-full pt-6">
            <a
              href="#contact"
              className="mx-auto block max-w-90 cursor-pointer rounded-md bg-button-background py-2 text-center text-sm font-medium text-light-text hover:brightness-90"
            >
              {residential.buttonText}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-1 rounded-md bg-card-color p-4 shadow-card">
          <Building size={40} className="rounded-md bg-surface-color p-2" />
          <p className="text-lg font-semibold">
            {commercial.serviceName}
          </p>
          <p className="text-xs">
            Starting at &nbsp;
            <span className="text-lg font-extrabold">
              ${commercial.price}
            </span>
            &nbsp;/visit
          </p>
          <p className="text-sm">
            {commercial.description}
          </p>
          <div className="mt-2 flex flex-col gap-1">
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{commercial.features[0]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{commercial.features[1]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{commercial.features[2]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{commercial.features[3]}</p>
            </div>
          </div>
          <div className="mt-auto w-full pt-6">
            <a
              href="#contact"
              className="mx-auto block max-w-90 cursor-pointer rounded-md bg-button-background py-2 text-center text-sm font-medium text-light-text hover:brightness-90"
            >
              {commercial.buttonText}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-1 rounded-md bg-card-color p-4 shadow-card">
          <BroomSparkles
            size={40}
            className="rounded-md bg-surface-color p-2"
          />
          <p className="text-lg font-semibold">
            {deepCleaning.serviceName}
          </p>
          <p className="text-xs">
            Starting at &nbsp;
            <span className="text-lg font-extrabold">
              ${deepCleaning.price}
            </span>
            &nbsp;/visit
          </p>
          <p className="text-sm">
            {deepCleaning.description}
          </p>
          <div className="mt-2 flex flex-col gap-1">
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{deepCleaning.features[0]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{deepCleaning.features[1]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{deepCleaning.features[2]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{deepCleaning.features[3]}</p>
            </div>
          </div>
          <div className="mt-auto w-full pt-6">
            <a
              href="#contact"
              className="mx-auto block max-w-90 cursor-pointer rounded-md bg-button-background py-2 text-center text-sm font-medium text-light-text hover:brightness-90"
            >
              {deepCleaning.buttonText}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-1 rounded-md bg-card-color p-4 shadow-card">
          <CalendarDays size={40} className="rounded-md bg-surface-color p-2" />
          <p className="text-lg font-semibold">
            {regularCleaning.serviceName}
          </p>
          <p className="text-xs">
            Starting at &nbsp;
            <span className="text-lg font-extrabold">
              ${regularCleaning.price}
            </span>
            &nbsp;/visit
          </p>
          <p className="text-sm">
            {regularCleaning.description}
          </p>
          <div className="mt-2 flex flex-col gap-1">
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{regularCleaning.features[0]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{regularCleaning.features[1]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{regularCleaning.features[2]}</p>
            </div>
            <div className="flex items-center gap-1">
              <CircleCheck
                className="shrink-0 text-secondary-color"
                size={16}
              />
              <p className="text-sm">{regularCleaning.features[3]}</p>
            </div>
          </div>
          <div className="mt-auto w-full pt-6">
            <a
              href="#contact"
              className="mx-auto block max-w-90 cursor-pointer rounded-md bg-button-background py-2 text-center text-sm font-medium text-light-text hover:brightness-90"
            >
              {regularCleaning.buttonText}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 text-center">
        <p className="mx-auto max-w-2xl text-sm text-muted-text">
          {sanityContent.disclaimer}
        </p>
      </div>
    </section>
  )
}