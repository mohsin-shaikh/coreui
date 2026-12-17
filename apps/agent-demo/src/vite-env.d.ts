/// <reference types="vite/client" />

import type { Agent } from './agent';

declare global {
  interface Window {
    agent: Agent;
  }
}

export {};
