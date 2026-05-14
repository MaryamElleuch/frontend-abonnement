// import { useEffect, useState } from 'react';
// import { StoreClientTopbar } from '@/pages/store-client/components/common/topbar';
// import { SearchDialog } from '@/partials/dialogs/search/search-dialog';
// import { AppsDropdownMenu } from '@/partials/topbar/apps-dropdown-menu';
// import { ChatSheet } from '@/partials/topbar/chat-sheet';
// import { NotificationsSheet } from '@/partials/topbar/notifications-sheet';
// import { UserDropdownMenu } from '@/partials/topbar/user-dropdown-menu';
// import {
//   Bell,
//   LayoutGrid,
//   Menu,
//   MessageCircleMore,
//   Search,
//   SquareChevronRight,
// } from 'lucide-react';
// import { useLocation } from 'react-router';
// import { Link } from 'react-router-dom';
// import { toAbsoluteUrl } from '@/lib/helpers';
// import { cn } from '@/lib/utils';
// import { useIsMobile } from '@/hooks/use-mobile';
// import { useScrollPosition } from '@/hooks/use-scroll-position';
// import { Button } from '@/components/ui/button';
// import {
//   Sheet,
//   SheetBody,
//   SheetContent,
//   SheetHeader,
//   SheetTrigger,
// } from '@/components/ui/sheet';
// import { Container } from '@/components/common/container';
// import { Breadcrumb } from './breadcrumb';
// import { MegaMenu } from './mega-menu';
// import { MegaMenuMobile } from './mega-menu-mobile';
// import { SidebarMenu } from './sidebar-menu';

// export function Header() {
//   const [isSidebarSheetOpen, setIsSidebarSheetOpen] = useState(false);
//   const [isMegaMenuSheetOpen, setIsMegaMenuSheetOpen] = useState(false);

//   const { pathname } = useLocation();
//   const mobileMode = useIsMobile();

//   const scrollPosition = useScrollPosition();
//   const headerSticky = scrollPosition > 0;

//   // Close sheet when route changes
//   useEffect(() => {
//     setIsSidebarSheetOpen(false);
//     setIsMegaMenuSheetOpen(false);
//   }, [pathname]);

//   return (
//     <header
//       className={cn(
//         'header fixed top-0 z-10 start-0 flex items-stretch shrink-0 border-b border-transparent bg-background end-0 pe-[var(--removed-body-scroll-bar-size,0px)]',
//         headerSticky && 'border-b border-border',
//       )}
//     >
//       <Container className="flex justify-between items-center p-4">
//         {/* HeaderLogo */}
//         <div className="flex gap-1 lg:hidden items-center gap-2.5">
//           <Link to="/" className="shrink-0">
//             <img
//               src={toAbsoluteUrl('/media/app/bws.jpg')}
//               className="h-[25px] w-full"
//               alt="mini-logo"
//             />
//           </Link>
//           <div className="flex items-center">
//             {mobileMode && (
//               <Sheet
//                 open={isSidebarSheetOpen}
//                 onOpenChange={setIsSidebarSheetOpen}
//               >
//                 <SheetTrigger asChild>
//                   <Button variant="ghost" mode="icon">
//                     <Menu className="text-muted-foreground/70" />
//                   </Button>
//                 </SheetTrigger>
//                 <SheetContent
//                   className="p-0 gap-0 w-[275px]"
//                   side="left"
//                   close={false}
//                 >
//                   <SheetHeader className="p-0 space-y-0" />
//                   <SheetBody className="p-0 overflow-y-auto">
//                     <SidebarMenu />
//                   </SheetBody>
//                 </SheetContent>
//               </Sheet>
//             )}
//             {mobileMode && (
//               <Sheet
//                 open={isMegaMenuSheetOpen}
//                 onOpenChange={setIsMegaMenuSheetOpen}
//               >
//                 <SheetTrigger asChild>
//                   <Button variant="ghost" mode="icon">
//                     <SquareChevronRight className="text-muted-foreground/70" />
//                   </Button>
//                 </SheetTrigger>
//                 <SheetContent
//                   className="p-0 gap-0 w-[275px]"
//                   side="left"
//                   close={false}
//                 >
//                   <SheetHeader className="p-0 space-y-0" />
//                   <SheetBody className="p-0 overflow-y-auto">
//                     <MegaMenuMobile />
//                   </SheetBody>
//                 </SheetContent>
//               </Sheet>
//             )}
//           </div>
//         </div>

//         {/* Main Content (MegaMenu or Breadcrumbs) */}
//         {pathname.startsWith('/account') ? <Breadcrumb /> : null}

//         {/* HeaderTopbar */}
//         <div className="flex items-center gap-3 ml-auto">
//           {pathname.startsWith('/store-client') ? (
//             <StoreClientTopbar />
//           ) : (
//             <>
//               {!mobileMode && (
//                 <SearchDialog
//                   trigger={
//                     <Button
//                       variant="ghost"
//                       mode="icon"
//                       shape="circle"
//                       className="size-9 hover:bg-primary/10 hover:[&_svg]:text-primary"
//                     >
//                       <Search className="size-4.5!" />
//                     </Button>
//                   }
//                 />
//               )}
//               <NotificationsSheet
//                 trigger={
//                   <Button
//                     variant="ghost"
//                     mode="icon"
//                     shape="circle"
//                     className="size-9 hover:bg-primary/10 hover:[&_svg]:text-primary"
//                   >
//                     <Bell className="size-4.5!" />
//                   </Button>
//                 }
//               />

//               <ChatSheet
//                 trigger={
//                   <Button
//                     variant="ghost"
//                     mode="icon"
//                     shape="circle"
//                     className="size-9 hover:bg-primary/10 hover:[&_svg]:text-primary"
//                   >
//                     <MessageCircleMore className="size-4.5!" />
//                   </Button>
//                 }
//               />

//               <AppsDropdownMenu
//                 trigger={
//                   <Button
//                     variant="ghost"
//                     mode="icon"
//                     shape="circle"
//                     className="size-9 hover:bg-primary/10 hover:[&_svg]:text-primary"
//                   >
//                     <LayoutGrid className="size-4.5!" />
//                   </Button>
//                 }
//               />

//               <UserDropdownMenu
//                 trigger={
//                   <img
//                     className="size-9 rounded-full border-2 border-green-500 shrink-0 cursor-pointer"
//                     src={toAbsoluteUrl('/media/avatars/300-2.png')}
//                     alt="User Avatar"
//                   />
//                 }
//               />
//             </>
//           )}
//         </div>
//       </Container>
//     </header>
//   );
// }
// import { useEffect, useState } from 'react';
// import { StoreClientTopbar } from '@/pages/store-client/components/common/topbar';
// import { UserDropdownMenu } from '@/partials/topbar/user-dropdown-menu';
// import { Menu, SquareChevronRight } from 'lucide-react';
// import { useLocation } from 'react-router';
// import { Link } from 'react-router-dom';
// import { toAbsoluteUrl } from '@/lib/helpers';
// import { cn } from '@/lib/utils';
// import { useIsMobile } from '@/hooks/use-mobile';
// import { useScrollPosition } from '@/hooks/use-scroll-position';
// import { Button } from '@/components/ui/button';
// import {
//   Sheet,
//   SheetBody,
//   SheetContent,
//   SheetHeader,
//   SheetTrigger,
// } from '@/components/ui/sheet';
// import { Container } from '@/components/common/container';
// import { getMyEntreprise } from '@/services/entrepriseService';
// import { Breadcrumb } from './breadcrumb';
// import { MegaMenuMobile } from './mega-menu-mobile';
// import { SidebarMenu } from './sidebar-menu';

// export function Header() {
//   const [isSidebarSheetOpen, setIsSidebarSheetOpen] = useState(false);
//   const [isMegaMenuSheetOpen, setIsMegaMenuSheetOpen] = useState(false);

//   const { pathname } = useLocation();
//   const mobileMode = useIsMobile();

//   const scrollPosition = useScrollPosition();
//   const headerSticky = scrollPosition > 0;
//   const [entreprise, setEntreprise] = useState(null);

// useEffect(() => {
//   const fetchEntreprise = async () => {
//     try {
//       const data = await getMyEntreprise();
//       setEntreprise(data);
//     } catch (error) {
//       console.error('Erreur entreprise:', error);
//     }
//   };

//   fetchEntreprise();
// }, []);
//   useEffect(() => {
//     setIsSidebarSheetOpen(false);
//     setIsMegaMenuSheetOpen(false);
//   }, [pathname]);

//   return (
//     <header
//       className={cn(
//         'header fixed top-0 z-10 start-0 flex items-stretch shrink-0 border-b border-transparent bg-background end-0 pe-[var(--removed-body-scroll-bar-size,0px)]',
//         headerSticky && 'border-b border-border',
//       )}
//     >
//       <Container className="flex justify-between items-center p-4">
//         {/* HeaderLogo mobile */}
//         <div className="flex gap-1 lg:hidden items-center gap-2.5">
//           <Link to="/" className="shrink-0">
//             <img
//               src={toAbsoluteUrl('/media/app/bws.jpg')}
//               className="h-[25px] w-full"
//               alt="mini-logo"
//             />
//           </Link>

//           <div className="flex items-center">
//             {mobileMode && (
//               <Sheet
//                 open={isSidebarSheetOpen}
//                 onOpenChange={setIsSidebarSheetOpen}
//               >
//                 <SheetTrigger asChild>
//                   <Button variant="ghost" mode="icon">
//                     <Menu className="text-muted-foreground/70" />
//                   </Button>
//                 </SheetTrigger>
//                 <SheetContent
//                   className="p-0 gap-0 w-[275px]"
//                   side="left"
//                   close={false}
//                 >
//                   <SheetHeader className="p-0 space-y-0" />
//                   <SheetBody className="p-0 overflow-y-auto">
//                     <SidebarMenu />
//                   </SheetBody>
//                 </SheetContent>
//               </Sheet>
//             )}

//             {mobileMode && (
//               <Sheet
//                 open={isMegaMenuSheetOpen}
//                 onOpenChange={setIsMegaMenuSheetOpen}
//               >
//                 <SheetTrigger asChild>
//                   <Button variant="ghost" mode="icon">
//                     <SquareChevronRight className="text-muted-foreground/70" />
//                   </Button>
//                 </SheetTrigger>
//                 <SheetContent
//                   className="p-0 gap-0 w-[275px]"
//                   side="left"
//                   close={false}
//                 >
//                   <SheetHeader className="p-0 space-y-0" />
//                   <SheetBody className="p-0 overflow-y-auto">
//                     <MegaMenuMobile />
//                   </SheetBody>
//                 </SheetContent>
//               </Sheet>
//             )}
//           </div>
//         </div>

//         {/* Breadcrumb seulement pour account */}
//         {pathname.startsWith('/account') ? <Breadcrumb /> : null}

//         {/* Topbar droite */}
//         <div className="flex items-center gap-3 ml-auto">
//           {pathname.startsWith('/store-client') ? (
//             <StoreClientTopbar />
//           ) : (
//           <UserDropdownMenu
//   entreprise={entreprise}
//   trigger={
//     <img
//       className="size-9 rounded-full border-2 border-green-500 shrink-0 cursor-pointer object-cover"
//       src={
//         entreprise?.logo?.startsWith('http')
//           ? entreprise.logo
//           : toAbsoluteUrl(
//               entreprise?.logo || '/media/avatars/300-2.png'
//             )
//       }
//       alt={entreprise?.nom || 'Entreprise'}
//     />
//   }
// />
//           )}
//         </div>
//       </Container>
//     </header>
//   );
// }
import { useEffect, useState } from 'react';
import { StoreClientTopbar } from '@/pages/store-client/components/common/topbar';
import { UserDropdownMenu } from '@/partials/topbar/user-dropdown-menu';
import { Menu, SquareChevronRight } from 'lucide-react';
import { useLocation } from 'react-router';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '@/lib/helpers';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { useScrollPosition } from '@/hooks/use-scroll-position';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/auth/providers/AuthProvider';
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Container } from '@/components/common/container';
import { getMyEntreprise } from '@/services/entrepriseService';
import { Breadcrumb } from './breadcrumb';
import { MegaMenuMobile } from './mega-menu-mobile';
import { SidebarMenu } from './sidebar-menu';

// const getEntrepriseLogo = (entreprise) => {
//   return (
//     entreprise?.logo ||
//     entreprise?.logoUrl ||
//     entreprise?.avatar ||
//     entreprise?.image ||
//     entreprise?.photo ||
//     entreprise?.photoUrl ||
//     entreprise?.logoEntreprise ||
//     entreprise?.entreprise?.logo ||
//     entreprise?.entreprise?.logoUrl ||
//     '/media/app/bws.jpg'
//   );
// };
const getEntrepriseLogo = (entreprise, isAdmin) => {
  if (isAdmin) return '/media/app/bws.jpg';

  return (
    entreprise?.logo ||
    entreprise?.logoUrl ||
    entreprise?.avatar ||
    entreprise?.image ||
    entreprise?.photo ||
    entreprise?.photoUrl ||
    entreprise?.logoEntreprise ||
    entreprise?.entreprise?.logo ||
    entreprise?.entreprise?.logoUrl ||
    null // ❗ IMPORTANT
  );
};

// const getImageSrc = (src) => {
//   if (!src) return toAbsoluteUrl('/media/app/bws.jpg');
//   return src.startsWith('http') ? src : toAbsoluteUrl(src);
// };
const API_URL = 'http://localhost:3000';

const getImageSrc = (src) => {
  if (!src) return toAbsoluteUrl('/media/app/bws.jpg');

  if (src.startsWith('blob:')) return src;
  if (src.startsWith('http')) return src;

  if (src.startsWith('/uploads')) {
    return `${API_URL}${src}`; // ✅ FIX IMPORTANT
  }

  return toAbsoluteUrl(src);
};

export function Header() {
  const [isSidebarSheetOpen, setIsSidebarSheetOpen] = useState(false);
  const [isMegaMenuSheetOpen, setIsMegaMenuSheetOpen] = useState(false);
  const [entreprise, setEntreprise] = useState(null);

  const { pathname } = useLocation();
  const mobileMode = useIsMobile();
  const { user } = useAuth();
  const scrollPosition = useScrollPosition();
  const headerSticky = scrollPosition > 0;

  // useEffect(() => {
  //   const fetchEntreprise = async () => {
  //     try {
  //       const data = await getMyEntreprise();
  //       setEntreprise(data);
  //     } catch (error) {
  //       console.error('Erreur entreprise:', error);
  //     }
  //   };

  //   fetchEntreprise();
  // }, []);
  useEffect(() => {
  const fetchEntreprise = async () => {
    try {
      if (user?.role === 'ADMINISTRATEUR') return;

      const data = await getMyEntreprise();
      setEntreprise(data);
    } catch (error) {
      console.error('Erreur entreprise:', error);
    }
  };

  fetchEntreprise();
}, [user]);

  useEffect(() => {
    setIsSidebarSheetOpen(false);
    setIsMegaMenuSheetOpen(false);
  }, [pathname]);

const isAdmin = user?.role === 'ADMINISTRATEUR';

const rawLogo = getEntrepriseLogo(entreprise, isAdmin);

const logoSrc = rawLogo
  ? getImageSrc(rawLogo)
  : toAbsoluteUrl('/media/app/bws.jpg');
  return (
    <header
      className={cn(
        'header fixed top-0 z-10 start-0 flex items-stretch shrink-0 border-b border-transparent bg-background end-0 pe-[var(--removed-body-scroll-bar-size,0px)]',
        headerSticky && 'border-b border-border',
      )}
    >
      <Container className="flex justify-between items-center p-4">
        <div className="flex gap-1 lg:hidden items-center gap-2.5">
          <Link to="/" className="shrink-0">
            <img
              src={toAbsoluteUrl('/media/app/bws.jpg')}
              className="h-[25px] w-full"
              alt="mini-logo"
            />
          </Link>

          <div className="flex items-center">
            {mobileMode && (
              <Sheet open={isSidebarSheetOpen} onOpenChange={setIsSidebarSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" mode="icon">
                    <Menu className="text-muted-foreground/70" />
                  </Button>
                </SheetTrigger>

                <SheetContent className="p-0 gap-0 w-[275px]" side="left" close={false}>
                  <SheetHeader className="p-0 space-y-0" />
                  <SheetBody className="p-0 overflow-y-auto">
                    <SidebarMenu />
                  </SheetBody>
                </SheetContent>
              </Sheet>
            )}

            {mobileMode && (
              <Sheet open={isMegaMenuSheetOpen} onOpenChange={setIsMegaMenuSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" mode="icon">
                    <SquareChevronRight className="text-muted-foreground/70" />
                  </Button>
                </SheetTrigger>

                <SheetContent className="p-0 gap-0 w-[275px]" side="left" close={false}>
                  <SheetHeader className="p-0 space-y-0" />
                  <SheetBody className="p-0 overflow-y-auto">
                    <MegaMenuMobile />
                  </SheetBody>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>

        {pathname.startsWith('/account') ? <Breadcrumb /> : null}

        <div className="flex items-center gap-3 ml-auto">
          {pathname.startsWith('/store-client') ? (
            <StoreClientTopbar />
          ) : (
            <UserDropdownMenu
              entreprise={entreprise}
              trigger={
                <div className="flex items-center justify-center size-10 rounded-full border-2 border-green-500 bg-white p-1 cursor-pointer">
  <img
    src={logoSrc}
    alt={entreprise?.nom || 'Entreprise'}
    className="max-h-full max-w-full object-contain"
    onError={(e) => {
      e.currentTarget.src = '/media/app/bws.jpg';
    }}
  />
</div>
              }
            />
          )}
        </div>
      </Container>
    </header>
  );
}