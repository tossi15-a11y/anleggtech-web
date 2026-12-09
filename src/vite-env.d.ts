/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_META_PIXEL_ID?: string
}

declare module '*.module.css' {
  const classes: { readonly [key: string]: string }
  export default classes
}
