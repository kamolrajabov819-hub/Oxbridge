import { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/layout/Footer';
import { InteriorHero } from './InteriorHero';
import { SidebarNav } from './SidebarNav';

interface NavItem {
  id: string;
  label: string;
}

interface ContentPageLayoutProps {
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href: string }[];
  backgroundVariant?: 'primary' | 'warm' | 'cool';
  sidebarItems?: NavItem[];
  children: ReactNode;
}

export const ContentPageLayout = ({
  title,
  subtitle,
  breadcrumb,
  backgroundVariant = 'primary',
  sidebarItems,
  children,
}: ContentPageLayoutProps) => {
  const hasSidebar = sidebarItems && sidebarItems.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <InteriorHero
        title={title}
        subtitle={subtitle}
        breadcrumb={breadcrumb}
        backgroundVariant={backgroundVariant}
      />

      <div className="container max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className={`flex gap-12 ${hasSidebar ? 'lg:gap-16' : ''}`}>
          {/* Main Content */}
          <main className={`flex-1 min-w-0 space-y-12 ${hasSidebar ? 'lg:max-w-3xl' : 'max-w-4xl mx-auto'}`}>
            {children}
          </main>

          {/* Sidebar Navigation */}
          {hasSidebar && (
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <SidebarNav items={sidebarItems} />
            </aside>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};
