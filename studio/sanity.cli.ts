import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'a1sxdgwr',
    dataset: 'production'
  },
  typegen: {
    enabled: true,
    schema: 'schema.json',
    path: '../web/src/**/*.{ts,tsx}',
    generates: '../web/sanity.types.ts',
    overloadClientMethods: true,
  },
  deployment: {
    appId: 'df0gq8qwypq6a5o8eco6w0ji',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
