import { Locale } from '@/lib/i18n';

type MetadataInput = {
  locale: Locale;
  pathname?: string;
  title: string;
  description: string;
};

export function createPageMetadata({
  locale,
  pathname = '',
  title,
  description,
}: MetadataInput) {
  const baseUrl = 'https://lsg-paderborn-redesign.vercel.app';
  const cleanPath = pathname ? `/${pathname}` : '';
  const url = `${baseUrl}/${locale}${cleanPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        de: `${baseUrl}/de${cleanPath}`,
        en: `${baseUrl}/en${cleanPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'LSG Paderborn Redesign',
      locale: locale === 'de' ? 'de_DE' : 'en_US',
      type: 'website',
    },
  };
}