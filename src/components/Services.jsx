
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
  const { sanityContent } = useSanityContent(getServicesContent);

  const residential = {
    serviceName:
      sanityContent?.serviceCards?.[0]?.serviceName?.trim() ||
      "Residential Cleaning",
    price: sanityContent?.serviceCards?.[0]?.price ?? null,
    description:
      sanityContent?.serviceCards?.[0]?.description?.trim() ||
      "Professional cleaning for your home.",
    features: sanityContent?.serviceCards?.[0]?.features || [],
    buttonText:
      sanityContent?.serviceCards?.[0]?.buttonText?.trim() ||
      "Request a Quote",
  }

  const commercial = {
    serviceName:
      sanityContent?.serviceCards?.[1]?.serviceName?.trim() ||
      "Commercial Cleaning",
    price: sanityContent?.serviceCards?.[1]?.price ?? null,
    description:
      sanityContent?.serviceCards?.[1]?.description?.trim() ||
      "Professional cleaning for your business.",
    features: sanityContent?.serviceCards?.[1]?.features || [],
    buttonText:
      sanityContent?.serviceCards?.[1]?.buttonText?.trim() ||
      "Request a Quote",
  }

  const deepCleaning = {
    serviceName:
      sanityContent?.serviceCards?.[2]?.serviceName?.trim() ||
      "Deep Cleaning",
    price: sanityContent?.serviceCards?.[2]?.price ?? null,
    description:
      sanityContent?.serviceCards?.[2]?.description?.trim() ||
      "Thorough cleaning with attention to detail.",
    features: sanityContent?.serviceCards?.[2]?.features || [],
    buttonText:
      sanityContent?.serviceCards?.[2]?.buttonText?.trim() ||
      "Request a Quote",
  }

  const regularCleaning = {
    serviceName:
      sanityContent?.serviceCards?.[3]?.serviceName?.trim() ||
      "Regular Cleaning",
    price: sanityContent?.serviceCards?.[3]?.price ?? null,
    description:
      sanityContent?.serviceCards?.[3]?.description?.trim() ||
      "Keep your space clean with routine cleaning services.",
    features: sanityContent?.serviceCards?.[3]?.features || [],
    buttonText:
      sanityContent?.serviceCards?.[3]?.buttonText?.trim() ||
      "Request a Quote",
  }

  return (
    <section
      id="services"
      className="w-full scroll-mt-17 bg-surface-color px-8 py-8"
    >
      <div className="mx-auto flex flex-col gap-2 text-center">
        <p className="mx-auto text-xs font-extrabold tracking-wider text-muted-gold uppercase">
          {sanityContent?.eyebrow?.trim() || "Our Services"}
        </p>

        <h2 className="text-[clamp(1.75rem,4.25vw,2.25rem)] font-extrabold text-primary-color">
          {sanityContent?.heading?.trim() ||
            "Professional Cleaning Services"}
        </h2>

        <p className="mx-auto max-w-2xl text-sm">
          {sanityContent?.subheading?.trim() ||
            "Cleaning solutions tailored to your home or business."}
        </p>
      </div>

      <div className="mx-auto mt-8 grid w-full max-w-6xl grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1 rounded-md bg-card-color p-4 shadow-card">
          <House size={40} className="rounded-md bg-surface-color p-2" />

          <p className="text-lg font-semibold">
            {residential.serviceName}
          </p>

          <p className="text-xs">
            {residential.price != null ? (
              <>
                Starting at &nbsp;
                <span className="text-lg font-extrabold">
                  ${residential.price}
                </span>
                &nbsp;/visit
              </>
            ) : (
              <span className="font-semibold">
                Contact for pricing
              </span>
            )}
          </p>

          <p className="text-sm">
            {residential.description}
          </p>

          <div className="mt-2 flex flex-col gap-1">
            {residential.features[0]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{residential.features[0]}</p>
              </div>
            )}

            {residential.features[1]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{residential.features[1]}</p>
              </div>
            )}

            {residential.features[2]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{residential.features[2]}</p>
              </div>
            )}

            {residential.features[3]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{residential.features[3]}</p>
              </div>
            )}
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

          {/* CHANGED: Handle missing price */}
          <p className="text-xs">
            {commercial.price != null ? (
              <>
                Starting at &nbsp;
                <span className="text-lg font-extrabold">
                  ${commercial.price}
                </span>
                &nbsp;/visit
              </>
            ) : (
              <span className="font-semibold">
                Contact for pricing
              </span>
            )}
          </p>

          <p className="text-sm">
            {commercial.description}
          </p>

          <div className="mt-2 flex flex-col gap-1">
            {commercial.features[0]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{commercial.features[0]}</p>
              </div>
            )}

            {commercial.features[1]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{commercial.features[1]}</p>
              </div>
            )}

            {commercial.features[2]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{commercial.features[2]}</p>
              </div>
            )}

            {commercial.features[3]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{commercial.features[3]}</p>
              </div>
            )}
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
            {deepCleaning.price != null ? (
              <>
                Starting at &nbsp;
                <span className="text-lg font-extrabold">
                  ${deepCleaning.price}
                </span>
                &nbsp;/visit
              </>
            ) : (
              <span className="font-semibold">
                Contact for pricing
              </span>
            )}
          </p>

          <p className="text-sm">
            {deepCleaning.description}
          </p>

          <div className="mt-2 flex flex-col gap-1">
            {deepCleaning.features[0]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{deepCleaning.features[0]}</p>
              </div>
            )}

            {deepCleaning.features[1]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{deepCleaning.features[1]}</p>
              </div>
            )}

            {deepCleaning.features[2]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{deepCleaning.features[2]}</p>
              </div>
            )}

            {deepCleaning.features[3]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{deepCleaning.features[3]}</p>
              </div>
            )}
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
          <CalendarDays
            size={40}
            className="rounded-md bg-surface-color p-2"
          />

          <p className="text-lg font-semibold">
            {regularCleaning.serviceName}
          </p>

          <p className="text-xs">
            {regularCleaning.price != null ? (
              <>
                Starting at &nbsp;
                <span className="text-lg font-extrabold">
                  ${regularCleaning.price}
                </span>
                &nbsp;/visit
              </>
            ) : (
              <span className="font-semibold">
                Contact for pricing
              </span>
            )}
          </p>

          <p className="text-sm">
            {regularCleaning.description}
          </p>

          <div className="mt-2 flex flex-col gap-1">
            {regularCleaning.features[0]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{regularCleaning.features[0]}</p>
              </div>
            )}

            {regularCleaning.features[1]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{regularCleaning.features[1]}</p>
              </div>
            )}

            {regularCleaning.features[2]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{regularCleaning.features[2]}</p>
              </div>
            )}

            {regularCleaning.features[3]?.trim() && (
              <div className="flex items-center gap-1">
                <CircleCheck
                  className="shrink-0 text-secondary-color"
                  size={16}
                />
                <p className="text-sm">{regularCleaning.features[3]}</p>
              </div>
            )}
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
          {sanityContent?.disclaimer?.trim() ||
            "Contact us for a personalized quote."}
        </p>
      </div>
    </section>
  )
}
