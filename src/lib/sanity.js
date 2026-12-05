import { createClient } from "@sanity/client"
import { createImageUrlBuilder } from "@sanity/image-url"

export const client = createClient({
  projectId: "r1va8pan",
  dataset: "production",
  apiVersion: "2026-11-22",
  useCdn: false,
})
const builder = createImageUrlBuilder(client)

const heroQuery = `*[_type == "hero"][0]{
    headingTextOne,
    headingTextTwo,
    subheading,
    buttonText,
    heroImage,
  }`

  const servicesQuery = `*[_type == "services"][0]{
    eyebrow,
    heading,
    subheading,
    serviceCards[]{
      _key,
      serviceName,
      price,
      description,
      features,
      buttonText
    },
    disclaimer
  }`

  const ourWorkQuery = `*[_type == "ourWork"][0]{
  eyebrow,
  heading,
  subheading,
  projectOne,
  projectTwo,
  projectThree,
  yearsOfExperience,
  commitmentToQuality,
  propertiesCleaned
}`

  const aboutQuery = `*[_type == "about"][0]{
    founderImage,
    founderName,
    founderRole,
    founderLocation,
    eyebrowText,
    heading,
    description,
    veteranOwned,
    attentionToDetail,
    locallyOwned,
    ecoFriendly
  }`

  const contactQuery = `*[_type == "contact"][0]{
  eyebrow,
  heading,
  subheading,
  buttonText,
  privacyMessage,
  directChannelsLabel,
  directChannelsHeading,
  phoneNumber,
  email,
  facebookName,
  facebookUrl,
  responseTime,
  businessHours
}`

const footerQuery = `{
  "footer": *[_type == "footer"][0]{
    companyName,
    description,
    highlightOne,
    highlightTwo,
    highlightThree,
    contactHeading,
    operationsHeading,
    serviceRegion
  },
  "contact": *[_type == "contact"][0]{
    phoneNumber,
    email,
    facebookName,
    facebookUrl,
    businessHours
  }
}`

export function urlFor(source) {
  return builder.image(source)
}

export async function getHeroContent() {
  const data = await client.fetch(heroQuery)
  return data
}

export async function getServicesContent() {
  return client.fetch(servicesQuery)
}

export async function getOurWorkContent() {
  return client.fetch(ourWorkQuery)
}

export async function getAboutContent() {
  return client.fetch(aboutQuery)
}

export async function getContactContent() {
  return client.fetch(contactQuery)
}

export async function getFooterContent() {
  return client.fetch(footerQuery)
}