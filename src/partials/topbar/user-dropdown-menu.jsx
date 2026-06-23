// // import { I18N_LANGUAGES } from '@/i18n/config';
// // import {
// //   BetweenHorizontalStart,
// //   Coffee,
// //   CreditCard,
// //   FileText,
// //   Globe,
// //   IdCard,
// //   Moon,
// //   Settings,
// //   Shield,
// //   SquareCode,
// //   UserCircle,
// //   Users,
// // } from 'lucide-react';
// // import { useTheme } from 'next-themes';
// // import { Link } from 'react-router';
// // import { toAbsoluteUrl } from '@/lib/helpers';
// // import { useLanguage } from '@/providers/i18n-provider';
// // import { Badge } from '@/components/ui/badge';
// // import { Button } from '@/components/ui/button';
// // import {
// //   DropdownMenu,
// //   DropdownMenuContent,
// //   DropdownMenuItem,
// //   DropdownMenuRadioGroup,
// //   DropdownMenuRadioItem,
// //   DropdownMenuSeparator,
// //   DropdownMenuSub,
// //   DropdownMenuSubContent,
// //   DropdownMenuSubTrigger,
// //   DropdownMenuTrigger,
// // } from '@/components/ui/dropdown-menu';
// // import { Switch } from '@/components/ui/switch';

// // export function UserDropdownMenu({ trigger }) {
// //   const { logout, user } = useAuth();
// //   const { currenLanguage, changeLanguage } = useLanguage();
// //   const { theme, setTheme } = useTheme();

// //   // Use display data from currentUser
// //   const displayName =
// //     user?.fullname ||
// //     (user?.first_name && user?.last_name
// //       ? `${user.first_name} ${user.last_name}`
// //       : user?.username || 'User');

// //   const displayEmail = user?.email || '';
// //   // const displayAvatar = user?.pic || toAbsoluteUrl('/media/avatars/300-2.png');
// //   const displayAvatar = toAbsoluteUrl('/media/avatars/300-2.png');

// //   const handleLanguage = (lang) => {
// //     changeLanguage(lang);
// //   };

// //   const handleThemeToggle = (checked) => {
// //     setTheme(checked ? 'dark' : 'light');
// //   };
// //   const handleLogout = () => {
// //     console.log('Logout clicked in UserDropdownMenu');
// //     logout();
// //     // Force la redirection vers la page de login
// //     navigate('/auth/signin', { replace: true });
// //   };
// //   return (
// //     <DropdownMenu>
// //       <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
// //       <DropdownMenuContent className="w-64" side="bottom" align="end">
// //         {/* Header */}
// //         <div className="flex items-center justify-between p-3">
// //           <div className="flex items-center gap-2">
// //             <img
// //               className="size-9 rounded-full border-2 border-green-500"
// //               src={displayAvatar}
// //               alt="User avatar"
// //             />

// //             <div className="flex flex-col">
// //               <Link
// //                 to="/account/home/get-started"
// //                 className="text-sm text-mono hover:text-primary font-semibold"
// //               >
// //                 {displayName}
// //               </Link>
// //               <a
// //                 href={`mailto:${displayEmail}`}
// //                 className="text-xs text-muted-foreground hover:text-primary"
// //               >
// //                 {displayEmail}
// //               </a>
// //             </div>
// //           </div>
// //           <Badge variant="primary" appearance="light" size="sm">
// //             Pro
// //           </Badge>
// //         </div>

// //         <DropdownMenuSeparator />

// //         {/* Menu Items */}
// //         <DropdownMenuItem asChild>
// //           <Link
// //             to="/public-profile/profiles/default"
// //             className="flex items-center gap-2"
// //           >
// //             <IdCard />
// //             Public Profile
// //           </Link>
// //         </DropdownMenuItem>
// //         <DropdownMenuItem asChild>
// //           <Link
// //             to="/account/home/user-profile"
// //             className="flex items-center gap-2"
// //           >
// //             <UserCircle />
// //             My Profile
// //           </Link>
// //         </DropdownMenuItem>

// //         {/* My Account Submenu */}
// //         <DropdownMenuSub>
// //           <DropdownMenuSubTrigger className="flex items-center gap-2">
// //             <Settings />
// //             My Account
// //           </DropdownMenuSubTrigger>
// //           <DropdownMenuSubContent className="w-48">
// //             <DropdownMenuItem asChild>
// //               <Link
// //                 to="/account/home/get-started"
// //                 className="flex items-center gap-2"
// //               >
// //                 <Coffee />
// //                 Get Started
// //               </Link>
// //             </DropdownMenuItem>
// //             <DropdownMenuItem asChild>
// //               <Link
// //                 to="/account/home/user-profile"
// //                 className="flex items-center gap-2"
// //               >
// //                 <FileText />
// //                 My Profile
// //               </Link>
// //             </DropdownMenuItem>
// //             <DropdownMenuItem asChild>
// //               <Link
// //                 to="/account/billing/basic"
// //                 className="flex items-center gap-2"
// //               >
// //                 <CreditCard />
// //                 Billing
// //               </Link>
// //             </DropdownMenuItem>
// //             <DropdownMenuItem asChild>
// //               <Link
// //                 to="/account/security/overview"
// //                 className="flex items-center gap-2"
// //               >
// //                 <Shield />
// //                 Security
// //               </Link>
// //             </DropdownMenuItem>
// //             <DropdownMenuItem asChild>
// //               <Link
// //                 to="/account/members/teams"
// //                 className="flex items-center gap-2"
// //               >
// //                 <Users />
// //                 Members & Roles
// //               </Link>
// //             </DropdownMenuItem>
// //             <DropdownMenuItem asChild>
// //               <Link
// //                 to="/account/integrations"
// //                 className="flex items-center gap-2"
// //               >
// //                 <BetweenHorizontalStart />
// //                 Integrations
// //               </Link>
// //             </DropdownMenuItem>
// //           </DropdownMenuSubContent>
// //         </DropdownMenuSub>

// //         <DropdownMenuItem asChild>
// //           <Link
// //             to="https://devs.keenthemes.com"
// //             className="flex items-center gap-2"
// //           >
// //             <SquareCode />
// //             Dev Forum
// //           </Link>
// //         </DropdownMenuItem>

// //         {/* Language Submenu with Radio Group */}
// //         <DropdownMenuSub>
// //           <DropdownMenuSubTrigger className="flex items-center gap-2 [&_[data-slot=dropdown-menu-sub-trigger-indicator]]:hidden hover:[&_[data-slot=badge]]:border-input data-[state=open]:[&_[data-slot=badge]]:border-input">
// //             <Globe />
// //             <span className="flex items-center justify-between gap-2 grow relative">
// //               Language
// //               <Badge
// //                 variant="outline"
// //                 className="absolute end-0 top-1/2 -translate-y-1/2"
// //               >
// //                 {currenLanguage.label}
// //                 <img
// //                   src={currenLanguage.flag}
// //                   className="w-3.5 h-3.5 rounded-full"
// //                   alt={currenLanguage.label}
// //                 />
// //               </Badge>
// //             </span>
// //           </DropdownMenuSubTrigger>
// //           <DropdownMenuSubContent className="w-48">
// //             <DropdownMenuRadioGroup
// //               value={currenLanguage.code}
// //               onValueChange={(value) => {
// //                 const selectedLang = I18N_LANGUAGES.find(
// //                   (lang) => lang.code === value,
// //                 );
// //                 if (selectedLang) handleLanguage(selectedLang);
// //               }}
// //             >
// //               {I18N_LANGUAGES.map((item) => (
// //                 <DropdownMenuRadioItem
// //                   key={item.code}
// //                   value={item.code}
// //                   className="flex items-center gap-2"
// //                 >
// //                   <img
// //                     src={item.flag}
// //                     className="w-4 h-4 rounded-full"
// //                     alt={item.label}
// //                   />

// //                   <span>{item.label}</span>
// //                 </DropdownMenuRadioItem>
// //               ))}
// //             </DropdownMenuRadioGroup>
// //           </DropdownMenuSubContent>
// //         </DropdownMenuSub>

// //         <DropdownMenuSeparator />

// //         {/* Footer */}
// //         <DropdownMenuItem
// //           className="flex items-center gap-2"
// //           onSelect={(event) => event.preventDefault()}
// //         >
// //           <Moon />
// //           <div className="flex items-center gap-2 justify-between grow">
// //             Dark Mode
// //             <Switch
// //               size="sm"
// //               checked={theme === 'dark'}
// //               onCheckedChange={handleThemeToggle}
// //             />
// //           </div>
// //         </DropdownMenuItem>
// //         <div className="p-2 mt-1">
// //           <Button
// //             variant="outline"
// //             size="sm"
// //             className="w-full"
// //             onClick={handleLogout}
// //           >
// //             Logout
// //           </Button>
// //         </div>
// //       </DropdownMenuContent>
// //     </DropdownMenu>
// //   );
// // }
// import { useAuth } from '@/auth/providers/AuthProvider';
// import { UserCircle } from 'lucide-react';
// import { Link, useNavigate } from 'react-router-dom';
// import { toAbsoluteUrl } from '@/lib/helpers';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';

// export function UserDropdownMenu({ trigger }) {
//   const { logout, user } = useAuth();
//   const navigate = useNavigate();

//   const displayName =
//     user?.fullname ||
//     (user?.first_name && user?.last_name
//       ? `${user.first_name} ${user.last_name}`
//       : user?.username || 'User');

//   const displayEmail = user?.email || '';
//   const displayAvatar = toAbsoluteUrl('/media/avatars/300-2.png');

//   const handleLogout = () => {
//     logout();
//     navigate('/auth/signin', { replace: true });
//   };

//   return (
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>

//       <DropdownMenuContent className="w-64" side="bottom" align="end">
//         {/* HEADER */}
//         <div className="flex items-center justify-between p-3">
//           <div className="flex items-center gap-2">
//             <img
//               className="size-9 rounded-full border-2 border-green-500"
//               src={displayAvatar}
//               alt="User avatar"
//             />

//             <div className="flex flex-col">
//               <span className="text-sm font-semibold">{displayName}</span>
//               <span className="text-xs text-muted-foreground">
//                 {displayEmail}
//               </span>
//             </div>
//           </div>

//           <Badge variant="primary" appearance="light" size="sm">
//             Pro
//           </Badge>
//         </div>

//         <DropdownMenuSeparator />

//         {/* MY PROFILE */}
//         <DropdownMenuItem asChild>
//           <Link
//             to="/account/home/user-profile"
//             className="flex items-center gap-2"
//           >
//             <UserCircle />
//             Profile 
//           </Link>
//         </DropdownMenuItem>

//         <DropdownMenuSeparator />

//         {/* LOGOUT */}
//         <div className="p-2">
//           <Button
//             variant="outline"
//             size="sm"
//             className="w-full"
//             onClick={handleLogout}
//           >
//             Déconnexion
//           </Button>
//         </div>
//       </DropdownMenuContent>
//     </DropdownMenu>
//   );
// }
import { useAuth } from '@/auth/providers/AuthProvider';
import { UserCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toAbsoluteUrl } from '@/lib/helpers';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useEffect, useState } from 'react';
import { getMyEntreprise } from '@/services/entrepriseService';
export function UserDropdownMenu({ trigger }) {
  const API_URL = 'http://localhost:3000';

const getAvatarSrc = (src) => {
  if (!src) return '/media/app/bws.jpg';

  if (src.startsWith('blob:')) return src;
  if (src.startsWith('http')) return src;

  if (src.startsWith('/uploads')) {
    return `${API_URL}${src}`; // ✅ IMPORTANT
  }

  return toAbsoluteUrl(src);
};
  const { logout , user} = useAuth();
  const navigate = useNavigate();

  const [entreprise, setEntreprise] = useState(null);

  // 🔥 récupérer entreprise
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

  // // ✅ NOM SOCIÉTÉ
  // const displayName = entreprise?.nom || 'Entreprise';

  // // ✅ EMAIL (optionnel)
  // const displayEmail = entreprise?.email || '';

  // // ✅ LOGO
  // const displayAvatar =
  //   entreprise?.logo ||
  //   entreprise?.logoUrl ||
  //   entreprise?.avatar ||
  //   '/media/avatars/300-2.png';
  const isAdmin = user?.role === 'ADMINISTRATEUR';

// ✅ NOM
const displayName = isAdmin
  ? 'BWS'
  : entreprise?.nom || 'Entreprise';

// ✅ EMAIL
const displayEmail = isAdmin
  ? user?.email || ''
  : entreprise?.email || '';

// ✅ LOGO
const displayAvatar = isAdmin
  ? '/media/app/bws.jpg' // 👉 mets ton logo ici
  : entreprise?.logo ||
    entreprise?.logoUrl ||
    entreprise?.avatar ||
    '/media/app/bws.jpg';

  // const handleLogout = () => {
  //   logout();
  //   navigate('/auth/signin', { replace: true });
  // };
const handleLogout = () => {
  const role = user?.role;

  const entrepriseSlug =
    localStorage.getItem('entrepriseSlug') ||
    localStorage.getItem('lastEntrepriseSlug') ||
    user?.entrepriseSlug ||
    user?.entreprise?.slug;

  logout();

  if (role === 'CLIENT' && entrepriseSlug) {
    window.location.href = `/${entrepriseSlug}/auth/signin`;
    return;
  }

  window.location.href = '/auth/signin';
};
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>

      <DropdownMenuContent className="w-64" side="bottom" align="end">
        {/* HEADER */}
        {/* <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-2">
            <img
              className="size-10 rounded-full border-2 border-green-500 bg-white p-1 object-contain"
              src={
                displayAvatar?.startsWith('http')
                  ? displayAvatar
                  : toAbsoluteUrl(displayAvatar)
              }
              alt="Entreprise logo"
            />

            <div className="flex flex-col">
              <span className="text-sm font-semibold">
                {displayName}
              </span>

              {displayEmail && (
                <span className="text-xs text-muted-foreground">
                  {displayEmail}
                </span>
              )}
            </div>
          </div>

          <Badge variant="primary" appearance="light" size="sm">
            Pro
          </Badge>
        </div> */}
       <div className="flex items-center justify-center size-10 rounded-full border-2 border-green-500 bg-white p-1">
  <img
   src={getAvatarSrc(displayAvatar)}
    className="max-h-full max-w-full object-contain"
    alt="Entreprise logo"
    onError={(e) => {
      e.currentTarget.src = '/media/avatars/300-2.png';
    }}
  />
</div>
        <DropdownMenuSeparator />

        {/* PROFILE */}
        {/* <DropdownMenuItem asChild>
          <Link
            to="/account/home/user-profile"
            className="flex items-center gap-2"
          >
            <UserCircle />
            Profile
          </Link>
        </DropdownMenuItem> */}

        <DropdownMenuSeparator />

        {/* LOGOUT */}
        <div className="p-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={handleLogout}
          >
            Déconnexion
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}