/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public site URL used for canonical and social links. */
  readonly VITE_SITE_URL?: string;
  /** Optional form endpoint (for example Formspree) that receives contact requests as JSON. */
  readonly VITE_LEAD_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
