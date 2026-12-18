import { FullConfig } from '@playwright/test';

export default async function globalSetup(_config: FullConfig) {
  // No-op: we use navigator.webdriver detection in components
  // This file exists to allow future global setup if needed
}
