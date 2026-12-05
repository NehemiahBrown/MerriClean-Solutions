
import { Phone, Mail, Earth, Clock, MapPin } from "lucide-react"
import { getFooterContent } from "../lib/sanity"
import { useSanityContent } from "../hooks/useSanityContent.js"

export default function Footer() {
  const { sanityContent } = useSanityContent(getFooterContent)

  const footer = sanityContent?.footer || {}
  const contact = sanityContent?.contact || {}

  const companyName =
    footer.companyName?.trim() || "Merriclean Solutions"

  return (
    <footer className="w-full bg-primary-color">
      <div className="flex flex-col gap-4 mx-auto w-full max-w-5xl px-6 py-6">
        <div className="flex w-full flex-col justify-between gap-4 md:flex-row">
          <div className="flex max-w-62.5 flex-col gap-3">

            <p className="text-sm font-semibold text-card-color">
              {companyName}
            </p>

            <p className="text-xs text-surface-text">
              {footer.description?.trim() ||
                "Professional residential and commercial cleaning services."}
            </p>

            <div className="flex flex-col gap-1">
              {footer.highlightOne?.trim() && (
                <p className="text-xs font-extrabold text-surface-text">
                  {footer.highlightOne}
                </p>
              )}

              {footer.highlightTwo?.trim() && (
                <p className="text-xs font-extrabold text-surface-text">
                  {footer.highlightTwo}
                </p>
              )}

              {footer.highlightThree?.trim() && (
                <p className="text-xs font-extrabold text-surface-text">
                  {footer.highlightThree}
                </p>
              )}
            </div>
          </div>

          <div className="flex max-w-62.5 flex-col gap-3">
            <p className="text-sm font-semibold text-card-color">
              {footer.contactHeading?.trim() || "Contact Us"}
            </p>

            <div className="flex flex-col gap-1.5">
              {contact.phoneNumber?.trim() && (
                <div className="flex items-center gap-1 text-xs text-surface-text hover:underline underline-offset-4 transition-all">
                  <Phone size={12} />
                  <a
                    className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary-color"
                    href={`tel:${contact.phoneNumber.replace(/[^\d+]/g, "")}`}
                  >
                    {contact.phoneNumber}
                  </a>
                </div>
              )}

              {contact.email?.trim() && (
                <div className="flex items-center gap-1 text-xs text-surface-text hover:underline underline-offset-4 transition-all">
                  <Mail size={12} />
                  <a
                    className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary-color"
                    href={`mailto:${contact.email}`}
                  >
                    {contact.email}
                  </a>
                </div>
              )}

              {contact.facebookUrl?.trim() && (
                <div className="flex items-center gap-1 text-xs text-surface-text hover:underline underline-offset-4 transition-all">
                  <Earth size={12} />
                  <a
                    className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary-color"
                    href={contact.facebookUrl}
                  >
                    {contact.facebookName?.trim() || "Facebook"}
                  </a>
                </div>
              )}

              {!contact.phoneNumber?.trim() &&
                !contact.email?.trim() &&
                !contact.facebookUrl?.trim() && (
                  <a
                    href="#contact"
                    className="text-xs text-surface-text hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary-color"
                  >
                    Contact us using our quote request form.
                  </a>
                )}
            </div>
          </div>

          <div className="flex max-w-62.5 flex-col gap-3">
            <p className="text-sm font-semibold text-card-color">
              {footer.operationsHeading?.trim() || "Operations"}
            </p>

            <div className="flex flex-col gap-1">
              {contact.businessHours?.trim() && (
                <div>
                  <div className="flex items-center gap-1">
                    <Clock size={12} className="text-surface-text" />
                    <p className="text-xs font-bold text-surface-text">
                      Business Hours:
                    </p>
                  </div>

                  <div className="mt-1 flex flex-col gap-1">
                    <p className="text-xs text-surface-text">
                      {contact.businessHours?.split("•")[0]?.trim()}
                    </p>

                    {contact.businessHours?.split("•")[1]?.trim() && (
                      <p className="text-xs text-surface-text">
                        {contact.businessHours?.split("•")[1]?.trim()}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {footer.serviceRegion?.trim() && (
                <div>
                  <div className="flex items-center gap-1">
                    <MapPin size={12} className="text-surface-text" />
                    <p className="text-xs font-bold text-surface-text">
                      Service Region:
                    </p>
                  </div>

                  <p className="mt-1 text-xs text-surface-text">
                    {footer.serviceRegion}
                  </p>
                </div>
              )}

              {!contact.businessHours?.trim() &&
                !footer.serviceRegion?.trim() && (
                  <p className="text-xs text-surface-text">
                    Contact us for availability and service areas.
                  </p>
                )}
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-extrabold text-surface-text border-t border-white/10 pt-4">
            © {new Date().getFullYear()} {companyName}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
