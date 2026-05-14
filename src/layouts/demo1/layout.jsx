import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Outlet, useLocation } from 'react-router-dom';
import { MENU_SIDEBAR } from '@/config/menu.config';
import { useMenu } from '@/hooks/use-menu';
import { useIsMobile } from '@/hooks/use-mobile';
import { useSettings } from '@/providers/settings-provider';
import { Footer } from './components/footer';
import { Header } from './components/header';
import { Sidebar } from './components/sidebar';

export function Demo1Layout() {
  const isMobile = useIsMobile();
  const { pathname } = useLocation();
  const { getCurrentItem } = useMenu(pathname);
  const item = getCurrentItem(MENU_SIDEBAR);
  const { settings, setOption } = useSettings();

  useEffect(() => {
    const bodyClass = document.body.classList;

    if (settings.layouts.demo1.sidebarCollapse) {
      bodyClass.add('sidebar-collapse');
    } else {
      bodyClass.remove('sidebar-collapse');
    }
  }, [settings]);

  useEffect(() => {
    setOption('layout', 'demo1');
  }, [setOption]);

  useEffect(() => {
    const bodyClass = document.body.classList;

    bodyClass.add('demo1');
    bodyClass.add('sidebar-fixed');
    bodyClass.add('header-fixed');

    const timer = setTimeout(() => {
      bodyClass.add('layout-initialized');
    }, 1000);

    return () => {
      bodyClass.remove('demo1');
      bodyClass.remove('sidebar-fixed');
      bodyClass.remove('sidebar-collapse');
      bodyClass.remove('header-fixed');
      bodyClass.remove('layout-initialized');
      clearTimeout(timer);
    };
  }, []);

//   return (
//     <>
//       <Helmet>
//         <title>{item?.title}</title>
//       </Helmet>

//       {!isMobile && <Sidebar />}

// <div className="wrapper flex min-w-0 flex-1 flex-col">
//           <Header />

//         <main className="min-w-0 flex-1 bg-muted/20" role="content">
//           <Outlet />
//         </main>

//         <Footer />
//       </div>
//     </>
//   );
return (
  <>
    <Helmet>
      <title>{item?.title}</title>
    </Helmet>

    <div className="flex min-h-screen w-full bg-muted/20">
      {!isMobile && <Sidebar />}

      <div className="wrapper flex min-w-0 flex-1 flex-col">
        <Header />

        <main
          className="min-w-0 flex-1 w-full bg-muted/20 px-6 py-6 lg:px-8"
          role="content"
        >
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  </>
);

}