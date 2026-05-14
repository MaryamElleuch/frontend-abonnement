// import { StoreClientTopbar } from '@/pages/store-client/components/common/topbar';
// import { DropdownMenu2 } from '@/partials/dropdown-menu/dropdown-menu-2';
// import { ChatSheet } from '@/partials/topbar/chat-sheet';
// import { NotificationsSheet } from '@/partials/topbar/notifications-sheet';
// import { UserDropdownMenu } from '@/partials/topbar/user-dropdown-menu';
// import { ChevronDown, MessageCircleMore, MessageSquareDot } from 'lucide-react';
// import { useLocation } from 'react-router-dom';
// import { toAbsoluteUrl } from '@/lib/helpers';
// import { Button } from '@/components/ui/button';
// import { Label } from '@/components/ui/label';
// import { Switch } from '@/components/ui/switch';

// export function HeaderTopbar() {
//   const { pathname } = useLocation();

//   return (
//     <div className="flex items-center gap-2 lg:gap-3.5 lg:w-[400px] justify-end">
//       {pathname.startsWith('/store-client') ? (
//         <StoreClientTopbar />
//       ) : (
//         <>
//           <div className="flex items-center gap-2 me-0.5">
//             <ChatSheet
//               trigger={
//                 <Button
//                   variant="ghost"
//                   mode="icon"
//                   shape="circle"
//                   className="hover:bg-transparent hover:[&_svg]:text-primary"
//                 >
//                   <MessageCircleMore className="size-4.5!" />
//                 </Button>
//               }
//             />

//             <NotificationsSheet
//               trigger={
//                 <Button
//                   variant="ghost"
//                   mode="icon"
//                   shape="circle"
//                   className="hover:bg-transparent hover:[&_svg]:text-primary"
//                 >
//                   <MessageSquareDot className="size-4.5!" />
//                 </Button>
//               }
//             />

//             <UserDropdownMenu
//               trigger={
//                 <img
//                   className="ms-2.5 size-9 rounded-full border-2 border-success shrink-0 cursor-pointer"
//                   src={toAbsoluteUrl('/media/avatars/300-2.png')}
//                   alt="User Avatar"
//                 />
//               }
//             />
//           </div>

//           <div className="border-e border-border h-5"></div>

//           <div className="flex items-center space-x-2">
//             <Switch id="auto-update" size="sm" defaultChecked />
//             <Label htmlFor="auto-update">Pro</Label>
//           </div>

//           <div className="border-e border-border h-5"></div>

//           <DropdownMenu2
//             trigger={
//               <Button variant="mono">
//                 Create
//                 <ChevronDown />
//               </Button>
//             }
//           />
//         </>
//       )}
//     </div>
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

export function Header() {
  const [isSidebarSheetOpen, setIsSidebarSheetOpen] = useState(false);
  const [isMegaMenuSheetOpen, setIsMegaMenuSheetOpen] = useState(false);
  const [entreprise, setEntreprise] = useState(null);

  const { pathname } = useLocation();
  const mobileMode = useIsMobile();

  const scrollPosition = useScrollPosition();
  const headerSticky = scrollPosition > 0;

  useEffect(() => {
    const fetchEntreprise = async () => {
      try {
        const data = await getMyEntreprise();
        setEntreprise(data);
      } catch (error) {
        console.error('Erreur entreprise:', error);
      }
    };

    fetchEntreprise();
  }, []);

  useEffect(() => {
    setIsSidebarSheetOpen(false);
    setIsMegaMenuSheetOpen(false);
  }, [pathname]);

  const logoEntreprise =
    entreprise?.logo ||
    entreprise?.logoUrl ||
    entreprise?.avatar ||
    entreprise?.image ||
    '/media/avatars/300-2.png';

  const logoSrc = logoEntreprise?.startsWith('http')
    ? logoEntreprise
    : toAbsoluteUrl(logoEntreprise);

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
              <Sheet
                open={isSidebarSheetOpen}
                onOpenChange={setIsSidebarSheetOpen}
              >
                <SheetTrigger asChild>
                  <Button variant="ghost" mode="icon">
                    <Menu className="text-muted-foreground/70" />
                  </Button>
                </SheetTrigger>

                <SheetContent
                  className="p-0 gap-0 w-[275px]"
                  side="left"
                  close={false}
                >
                  <SheetHeader className="p-0 space-y-0" />
                  <SheetBody className="p-0 overflow-y-auto">
                    <SidebarMenu />
                  </SheetBody>
                </SheetContent>
              </Sheet>
            )}

            {mobileMode && (
              <Sheet
                open={isMegaMenuSheetOpen}
                onOpenChange={setIsMegaMenuSheetOpen}
              >
                <SheetTrigger asChild>
                  <Button variant="ghost" mode="icon">
                    <SquareChevronRight className="text-muted-foreground/70" />
                  </Button>
                </SheetTrigger>

                <SheetContent
                  className="p-0 gap-0 w-[275px]"
                  side="left"
                  close={false}
                >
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
                <img
                  className="size-9 rounded-full border-2 border-green-500 shrink-0 cursor-pointer object-cover"
                  src={logoSrc}
                  alt={entreprise?.nom || 'Entreprise'}
                />
              }
            />
          )}
        </div>
      </Container>
    </header>
  );
}
