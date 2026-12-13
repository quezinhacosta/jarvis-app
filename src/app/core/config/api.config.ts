import { InjectionToken } from '@angular/core';

export interface JarvisApiConfig {
  readonly baseUrl: string;
  readonly endpoints: {
    readonly generateFromTopic: string;
    readonly uploadPdfAndGenerate: string;
    readonly evaluateAnswer: string;
  };
  readonly requestTimeoutMs: number;
}

export const DEFAULT_JARVIS_API_CONFIG: JarvisApiConfig = {
  baseUrl: 'http://localhost:8000',
  endpoints: {
    generateFromTopic: '/api/v1/study/generate',
    uploadPdfAndGenerate: '/api/v1/study/upload-pdf',
    evaluateAnswer: '/api/v1/study/evaluate',
  },
  requestTimeoutMs: 4500,
};

export const JARVIS_API_CONFIG = new InjectionToken<JarvisApiConfig>('JARVIS_API_CONFIG', {
  providedIn: 'root',
  factory: () => DEFAULT_JARVIS_API_CONFIG,
});
