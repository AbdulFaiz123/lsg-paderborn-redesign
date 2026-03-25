import { Locale } from './i18n';

export function getNavigation(locale: Locale, dict: any) {
  return [
    { label: dict.nav.home, href: `/${locale}` },
    { label: dict.nav.about, href: `/${locale}/about` },
    { label: dict.nav.services, href: `/${locale}/services` },
    { label: dict.nav.training, href: `/${locale}/training` },
    { label: dict.nav.trialFlights, href: `/${locale}/trial-flights` },
    { label: dict.nav.club, href: `/${locale}/club` },
    { label: dict.nav.pilotInfo, href: `/${locale}/pilot-info` },
    { label: dict.nav.restaurant, href: `/${locale}/restaurant` },
    { label: dict.nav.contact, href: `/${locale}/contact` },
  ];
}