import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { schemaTypes } from "./schemaTypes"

const allowedActions = new Set([
  "publish",
  "discardChanges",
  "restore",
])

export default defineConfig({
  name: "default",
  title: "Merriclean Solutions",

  projectId: "r1va8pan",
  dataset: "production",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Website Content")
          .items([
            S.listItem()
              .title("Hero Section")
              .child(
                S.document()
                  .schemaType("hero")
                  .documentId("c47c06d9-e49c-4f5c-8171-6142f5ce1f30")
              ),
            S.listItem()
              .title("Services Section")
              .child(
                S.document()
                  .schemaType("services")
                  .documentId("31d2ecf3-32c9-4c19-a17f-54f551db41d2")
              ),
            S.listItem()
              .title("Our Work Section")
              .child(
                S.document()
                  .schemaType("ourWork")
                  .documentId("6162b33f-bcfd-43e1-93f8-cae5fb409e88")
              ),
            S.listItem()
              .title("About Section")
              .child(
                S.document()
                  .schemaType("about")
                  .documentId("3340cd5c-56e8-49aa-9d2d-15ebe017e9df")
              ),
            S.listItem()
              .title("Contact Section")
              .child(
                S.document()
                  .schemaType("contact")
                  .documentId("ebba83ad-6a9d-45d0-b214-b70df1d0142f")
              ),
            S.listItem()
              .title("Footer Section")
              .child(
                S.document()
                  .schemaType("footer")
                  .documentId("1bf95763-20f5-4222-9402-8182539cc773")
              ),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
    templates: () => [],
  },

  document: {
    actions: (previousActions) =>
      previousActions.filter(({ action }) =>
        allowedActions.has(action)
      ),
    newDocumentOptions: () => [],
  },
})