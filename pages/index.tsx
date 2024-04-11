import { useRouter } from 'next/router';
import LanguageSpecificPage from './[lang]';

export default function HomePage() {
  const { defaultLocale } = useRouter();
  
  // Render the English version by default or detect the browser's language
  // If you have language detection enabled in Next.js config, you might not need to pass the locale
  return <LanguageSpecificPage />;
}