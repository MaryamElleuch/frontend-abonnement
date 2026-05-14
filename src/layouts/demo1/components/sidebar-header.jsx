// import { ChevronFirst } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import { toAbsoluteUrl } from '@/lib/helpers';
// import { cn } from '@/lib/utils';
// import { useSettings } from '@/providers/settings-provider';
// import { Button } from '@/components/ui/button';

// export function SidebarHeader() {
//   const { settings, storeOption } = useSettings();

//   const handleToggleClick = () => {
//     storeOption(
//       'layouts.demo1.sidebarCollapse',
//       !settings.layouts.demo1.sidebarCollapse,
//     );
//   };

//   return (
//     <div className="sidebar-header hidden lg:flex items-center relative justify-between px-3 lg:px-6 shrink-0">
//       <Link to="/">
//         <div className="dark:hidden">
//           <img
//             src={toAbsoluteUrl('/media/app/bws.jpg')}
//             className="default-logo h-[60px] max-w-none"
//             alt="Default Logo"
//           />

//           <img
//             src={toAbsoluteUrl('/media/app/bws.jpg')}
//             className="small-logo h-[22px] max-w-none"
//             alt="Mini Logo"
//           />
//         </div>
//         <div className="hidden dark:block">
//           <img
//             src={toAbsoluteUrl('/media/app/default-logo-dark.svg')}
//             className="default-logo h-[22px] max-w-none"
//             alt="Default Dark Logo"
//           />

//           <img
//             src={toAbsoluteUrl('/media/app/bws.jpg')}
//             className="small-logo h-[22px] max-w-none"
//             alt="Mini Logo"
//           />
//         </div>
//       </Link>
//       <Button
//         onClick={handleToggleClick}
//         size="sm"
//         mode="icon"
//         variant="outline"
//         className={cn(
//           'size-7 absolute start-full top-2/4 rtl:translate-x-2/4 -translate-x-2/4 -translate-y-2/4',
//           settings.layouts.demo1.sidebarCollapse
//             ? 'ltr:rotate-180'
//             : 'rtl:rotate-180',
//         )}
//       >
//         <ChevronFirst className="size-4!" />
//       </Button>
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { ChevronFirst } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '@/lib/helpers';
import { cn } from '@/lib/utils';
import { useSettings } from '@/providers/settings-provider';
import { useAuth } from '@/auth/providers/AuthProvider';
import { getMyEntreprise } from '@/services/entrepriseService';
import { Button } from '@/components/ui/button';

export function SidebarHeader() {
  const { settings, storeOption } = useSettings();
  const { user } = useAuth();
  const [entreprise, setEntreprise] = useState(null);

  const isAdmin = user?.role === 'ADMINISTRATEUR';

  useEffect(() => {
    const fetchEntreprise = async () => {
      try {
        if (isAdmin) return;

        const data = await getMyEntreprise();
        setEntreprise(data);
      } catch (error) {
        console.error('Erreur entreprise:', error);
      }
    };

    fetchEntreprise();
  }, [isAdmin]);

  const logo =
    isAdmin
      ? '/media/app/bws.jpg'
      : entreprise?.logo ||
        entreprise?.logoUrl ||
        entreprise?.avatar ||
        entreprise?.image ||
        '/media/app/bws.jpg';

const API_URL = 'http://localhost:3000';

const logoSrc = (() => {
  if (!logo) return toAbsoluteUrl('/media/app/bws.jpg');

  if (logo.startsWith('blob:')) return logo;
  if (logo.startsWith('http')) return logo;

  if (logo.startsWith('/uploads')) {
    return `${API_URL}${logo}`; // ✅ IMPORTANT
  }

  return toAbsoluteUrl(logo);
})();
  const handleToggleClick = () => {
    storeOption(
      'layouts.demo1.sidebarCollapse',
      !settings.layouts.demo1.sidebarCollapse,
    );
  };

  return (
    <div className="sidebar-header hidden lg:flex items-center relative justify-between px-3 lg:px-6 shrink-0">
      <Link to="/">
        <div className="dark:hidden">
          <img
            src={logoSrc}
            className="default-logo h-[60px] max-w-[140px] object-contain"
            alt={entreprise?.nom || 'Logo'}
          />

          <img
            src={logoSrc}
            className="small-logo h-[28px] max-w-[40px] object-contain"
            alt={entreprise?.nom || 'Mini Logo'}
          />
        </div>

        <div className="hidden dark:block">
          <img
            src={logoSrc}
            className="default-logo h-[60px] max-w-[140px] object-contain"
            alt={entreprise?.nom || 'Logo'}
          />

          <img
            src={logoSrc}
            className="small-logo h-[28px] max-w-[40px] object-contain"
            alt={entreprise?.nom || 'Mini Logo'}
          />
        </div>
      </Link>

      <Button
        onClick={handleToggleClick}
        size="sm"
        mode="icon"
        variant="outline"
        className={cn(
          'size-7 absolute start-full top-2/4 rtl:translate-x-2/4 -translate-x-2/4 -translate-y-2/4',
          settings.layouts.demo1.sidebarCollapse
            ? 'ltr:rotate-180'
            : 'rtl:rotate-180',
        )}
      >
        <ChevronFirst className="size-4!" />
      </Button>
    </div>
  );
}