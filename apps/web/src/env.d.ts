/// <reference types="node" />

declare module '*.module.scss' {
  const styles: { readonly [className: string]: string };
  export default styles;
}

declare namespace NodeJS {
  interface ProcessEnv {
    GD_CLIENT_ID?: string;
    GD_API_KEY?: string;
  }
}
