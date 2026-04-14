import { InjectionToken } from '@angular/core';

export type SidebarMenuItem = {
  name: string;
  icon: string;
  path?: string;
  new?: boolean;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

/**
 * When provided, replaces the template default main sidebar menu and hides the "Others" section.
 * Omit this token to keep the original TailAdmin navigation.
 */
export const SIDEBAR_MAIN_NAV = new InjectionToken<SidebarMenuItem[] | undefined>('SIDEBAR_MAIN_NAV');

/**
 * Optional home/logo link in the sidebar header. Defaults to `/` when not provided.
 */
export const SIDEBAR_LOGO_LINK = new InjectionToken<string | undefined>('SIDEBAR_LOGO_LINK');
