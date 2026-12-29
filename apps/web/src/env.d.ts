/// <reference types="node" />
/// <reference types="vite/client" />

declare module '*.module.scss' {
  const styles: { readonly [className: string]: string };
  export default styles;
}

declare module '*.scss' {
  const css: string;
  export default css;
}

declare namespace NodeJS {
  interface ProcessEnv {
    GD_CLIENT_ID?: string;
    GD_API_KEY?: string;
  }
}
