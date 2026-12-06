/// <reference types="node" />

declare module '*.scss' {}

declare namespace NodeJS {
  interface ProcessEnv {
    GD_CLIENT_ID?: string;
    GD_API_KEY?: string;
  }
}
