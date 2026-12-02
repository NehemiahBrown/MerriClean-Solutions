import {
  House,
  Building,
  BroomSparkles,
  CalendarDays,
  CircleCheck,
} from "lucide-react"
import { getServicesContent } from "../lib/sanity"
import { useSanityContent } from "../hooks/useSanityContent.js"

const serviceIcons = [House, Building, BroomSparkles, CalendarDays]

export default function Services() {
  const { sanityContent, error, loading } =
    useSanityContent(getServicesContent)

  if (loading) {
    return <section id="services">Loading services...</section>
  }

  if (error || !sanityContent) {
    return (
      <section id="services">
        Unable to load services.
      </section>
    )
  }

  return (
    <section
      id="services"
      className="w-full scroll-mt-18 bg-surface-color px-8 py-8"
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
        {sanityContent.serviceCards?.map((service, index) => {
          const ServiceIcon = serviceIcons[index] ?? House

          return (
            <div
              key={service._key}
              className="flex flex-col gap-1 rounded-md bg-card-color p-4 shadow-card"
            >
              <ServiceIcon
                size={40}
                className="rounded-md bg-surface-color p-2"
              />

              <p className="text-lg font-semibold">
                {service.serviceName}
              </p>

              <p className="text-xs">
                Starting at &nbsp;
                <span className="text-lg font-extrabold">
                  ${service.price}
                </span>
                &nbsp;/visit
              </p>

              <p className="text-sm">
                {service.description}
              </p>

              <div className="mt-2 flex flex-col gap-1">
                {service.features?.map((feature, featureIndex) => (
                  <div
                    key={featureIndex}
                    className="flex items-center gap-1"
                  >
                    <CircleCheck
                      className="shrink-0 text-secondary-color"
                      size={16}
                    />
                    <p className="text-sm">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto w-full pt-6">
                <a
                  href="#contact"
                  className="mx-auto block max-w-90 cursor-pointer rounded-md bg-button-background py-2 text-center text-sm font-medium text-light-text hover:brightness-90"
                >
                  {service.buttonText}
                </a>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mx-auto mt-8 text-center">
        <p className="mx-auto max-w-2xl text-sm text-muted-text">
          {sanityContent.disclaimer}
        </p>
      </div>
    </section>
  )
}