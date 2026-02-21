/// <reference types="vite-plugin-pwa/client" />

declare module '*.zip?url' {
  const content: string;
  export default content;
}
