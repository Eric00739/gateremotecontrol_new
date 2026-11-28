import type { ReactNode } from 'react';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LeadModalProvider from '@/components/LeadModalProvider';
import { I18nProvider } from '@/i18n';
import { getDictSync } from '@/i18n/dictionaries';

export default function LegacyEnglishShell({ children }: { children: ReactNode }) {
  const dict = getDictSync('en');
  return (
    <I18nProvider locale="en" dict={{ header: dict.header, leadModal: dict.leadModal }}>
      <LeadModalProvider>
        <AnnouncementBar dict={dict} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer locale="en" dict={dict} />
      </LeadModalProvider>
    </I18nProvider>
  );
}
