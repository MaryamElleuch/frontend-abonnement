// 'use client';

// import { useCallback } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { MENU_SIDEBAR } from '@/config/menu.config';
// import { cn, filterMenuByRole } from '@/lib/utils';
// import { useAuth } from '@/auth/providers/AuthProvider';
// import {
//   AccordionMenu,
//   AccordionMenuGroup,
//   AccordionMenuItem,
//   AccordionMenuLabel,
//   AccordionMenuSub,
//   AccordionMenuSubContent,
//   AccordionMenuSubTrigger,
// } from '@/components/ui/accordion-menu';
// import { Badge } from '@/components/ui/badge';

// export function SidebarMenu() {
//   const { pathname } = useLocation();
//   const { role } = useAuth();
//   const entrepriseNom =
//   localStorage.getItem('entrepriseNom') ||
//   localStorage.getItem('currentEntrepriseNom') ||
//   'Mon Business';
//   const normalizedRole = role ? role.replace('ROLE_', '') : '';
// // const menuWithName = MENU_SIDEBAR.map((item) => ({
// //   ...item,
// //   children: item.children?.map((child) => ({
// //     ...child,
// //     title:
// //       child.title === 'Mon Business' ? entrepriseNom : child.title,
// //   })),
// // }));
// const replaceEntrepriseName = (items) => {
//   return items.map((item) => ({
//     ...item,
//     title:
//       item.title === 'Mon Business' || item.title === 'Mon Entreprise'
//         ? entrepriseNom
//         : item.title,
//     children: item.children ? replaceEntrepriseName(item.children) : undefined,
//   }));
// };

// const menuWithName = replaceEntrepriseName(MENU_SIDEBAR);
// const filteredMenu = filterMenuByRole(menuWithName, normalizedRole);
//   const shouldShowItem = (item) => !item.hiddenInMenu;

//   const matchPath = useCallback(
//     (path) => {
//       if (!path || path === '#') return false;

//       if (pathname.endsWith('/shop')) {
//         return path === pathname;
//       }

//       return path === pathname || (path.length > 1 && pathname.startsWith(path));
//     },
//     [pathname],
//   );

//   // const classNames = {
//   //   root: 'w-full space-y-1',
//   //   group: 'gap-1',
//   //   label:
//   //     'px-3 pt-5 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400',
//   //   separator: '',
//   //   item:
//   //     'min-h-9 rounded-xl text-slate-600 hover:bg-cyan-50 hover:text-cyan-600 data-[selected=true]:bg-cyan-50 data-[selected=true]:text-cyan-600 data-[selected=true]:font-semibold',
//   //   sub: '',
//   //   subTrigger:
//   //     'min-h-9 rounded-xl px-3 text-sm font-medium text-slate-600 hover:bg-cyan-50 hover:text-cyan-600 data-[selected=true]:bg-cyan-50 data-[selected=true]:text-cyan-600 data-[selected=true]:font-semibold',
//   //   subContent: 'ms-4 mt-1 border-s border-slate-100 ps-3 space-y-1',
//   //   indicator: 'text-slate-400',
//   // };
//   const classNames = {
//   root: 'w-full space-y-2',
//   group: 'gap-1',
//   label:
//     'px-3 pt-6 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400',
//   separator: '',
//  item:
//   'min-h-10 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 data-[selected=true]:bg-slate-200 data-[selected=true]:text-slate-900 data-[selected=true]:font-semibold',
  
//     sub: '',
//   subTrigger:
//     'min-h-10 rounded-2xl px-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 data-[selected=true]:bg-gradient-to-r data-[selected=true]:from-indigo-500 data-[selected=true]:to-cyan-500 data-[selected=true]:text-white data-[selected=true]:shadow-md',
//   subContent: 'ms-4 mt-2 border-s border-slate-200 ps-3 space-y-1',
//   indicator: 'text-slate-400',
// };

//   const getLinkPath = (item) => {
//     const enterpriseMatch = pathname.match(
//       /^\/account\/billing\/enterprise\/([^/]+)/,
//     );

//     const enterpriseBasePath = enterpriseMatch
//       ? `/account/billing/enterprise/${enterpriseMatch[1]}`
//       : null;

//     if (item.title === 'Information-Entreprise') {
//       return enterpriseBasePath || '#';
//     }

//     if (item.title === 'Boutique-Entreprise') {
//       return enterpriseBasePath ? `${enterpriseBasePath}/shop` : '#';
//     }

//     return item.path || '#';
//   };

//   const renderIcon = (item) =>
//     item.icon ? (
//       <item.icon className="size-4 shrink-0 text-slate-400" />
//     ) : null;

//   const buildMenu = (items) => {
//     return items.filter(shouldShowItem).map((item, index) => {
//       if (item.section) {
//   return (
//     <div key={index} className="space-y-1">
//       <AccordionMenuLabel>
//         {item.section}
//       </AccordionMenuLabel>

//       <AccordionMenuGroup>
//         {buildChildren(item.children || [], 1)}
//       </AccordionMenuGroup>
//     </div>
//   );
// }
//       if (item.heading) {
//         return (
//           <AccordionMenuLabel key={index}>
//             {item.heading}
//           </AccordionMenuLabel>
//         );
//       }

//       if (item.disabled) {
//         return (
//           <AccordionMenuItem
//             key={index}
//             value={`disabled-${index}`}
//             className="text-sm font-medium"
//           >
//             {renderIcon(item)}
//             <span>{item.title}</span>
//             <Badge variant="secondary" size="sm" className="ms-auto">
//               Soon
//             </Badge>
//           </AccordionMenuItem>
//         );
//       }

//       if (item.children) {
//         return (
//           <AccordionMenuSub key={index} value={item.path || `root-${index}`}>
//             <AccordionMenuSubTrigger className="text-sm font-medium">
//               {renderIcon(item)}
//               <span>{item.title}</span>
//             </AccordionMenuSubTrigger>

//             <AccordionMenuSubContent
//               type="single"
//               collapsible
//               parentValue={item.path || `root-${index}`}
//               className="ms-4 mt-1 border-s border-slate-100 ps-3 space-y-1"
//             >
//               <AccordionMenuGroup>
//                 {buildChildren(item.children, 1)}
//               </AccordionMenuGroup>
//             </AccordionMenuSubContent>
//           </AccordionMenuSub>
//         );
//       }

//       const linkPath = getLinkPath(item);
//       const isDisabled = linkPath === '#';

//       return (
//         <AccordionMenuItem
//           key={index}
//           value={linkPath}
//           className="text-sm font-medium"
//         >
//           {isDisabled ? (
//             <span className="flex grow cursor-not-allowed items-center gap-2 rounded-xl px-3 py-2 text-slate-400">
//               {renderIcon(item)}
//               <span>{item.title}</span>
//             </span>
//           ) : (
//             <Link
//               to={linkPath}
//               className="flex grow items-center gap-2 rounded-xl px-3 py-2 transition-all duration-200 hover:bg-cyan-50 hover:text-cyan-600"
//             >
//               {renderIcon(item)}
//               <span>{item.title}</span>
//             </Link>
//           )}
//         </AccordionMenuItem>
//       );
//     });
//   };

//   const buildChildren = (items, level = 0) => {
//     return items.filter(shouldShowItem).map((item, index) => {
//       if (item.disabled) {
//         return (
//           <AccordionMenuItem
//             key={index}
//             value={`disabled-child-${level}-${index}`}
//             className="text-[13px]"
//           >
//             <span className="text-slate-400">{item.title}</span>
//             <Badge variant="secondary" size="sm" className="ms-auto">
//               Soon
//             </Badge>
//           </AccordionMenuItem>
//         );
//       }

//       if (item.children) {
//         return (
//           <AccordionMenuSub
//             key={index}
//             value={item.path || `child-${level}-${index}`}
//           >
//             <AccordionMenuSubTrigger className="text-[13px] font-medium text-slate-500">
//               {item.title}
//             </AccordionMenuSubTrigger>

//             <AccordionMenuSubContent
//               type="single"
//               collapsible
//               parentValue={item.path || `child-${level}-${index}`}
//               className={cn('ms-3 mt-1 border-s border-slate-100 ps-3 space-y-1')}
//             >
//               <AccordionMenuGroup>
//                 {buildChildren(item.children, level + 1)}
//               </AccordionMenuGroup>
//             </AccordionMenuSubContent>
//           </AccordionMenuSub>
//         );
//       }

//       const linkPath = getLinkPath(item);
//       const isDisabled = linkPath === '#';

//       return (
//         <AccordionMenuItem
//           key={index}
//           value={linkPath}
//           className="text-[13px]"
//         >
//           {isDisabled ? (
//             <span className="flex cursor-not-allowed items-center gap-2 rounded-xl px-3 py-2 font-medium text-slate-400">
//               {renderIcon(item)}
//               <span>{item.title}</span>
//             </span>
//           ) : (
//             <Link
//               to={linkPath}
//               className="flex items-center gap-2 rounded-xl px-3 py-2 font-medium text-slate-500 transition-all duration-200 hover:bg-cyan-50 hover:text-cyan-600"
//             >
//               {renderIcon(item)}
//               <span>{item.title}</span>
//             </Link>
//           )}
//         </AccordionMenuItem>
//       );
//     });
//   };

//   return (
// <div className="kt-scrollable-y-hover flex grow shrink-0 px-4 py-5 lg:max-h-[calc(100vh-5.5rem)] bg-white rounded-3xl shadow-sm">
//     <AccordionMenu
//         selectedValue={pathname}
//         matchPath={matchPath}
//         type="single"
//         collapsible
//         classNames={classNames}
//       >
//         {buildMenu(filteredMenu)}
//       </AccordionMenu>
//     </div>
//   );
// }
'use client';

import { useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MENU_SIDEBAR } from '@/config/menu.config';
import { cn, filterMenuByRole } from '@/lib/utils';
import { useAuth } from '@/auth/providers/AuthProvider';
import {
  AccordionMenu,
  AccordionMenuGroup,
  AccordionMenuItem,
  AccordionMenuLabel,
  AccordionMenuSub,
  AccordionMenuSubContent,
  AccordionMenuSubTrigger,
} from '@/components/ui/accordion-menu';
import { Badge } from '@/components/ui/badge';

export function SidebarMenu() {
  const { pathname } = useLocation();
  const { role } = useAuth();

const entrepriseNom =
  localStorage.getItem('entrepriseNom') ||
  localStorage.getItem('currentEntrepriseNom') ||
  'Mon Entreprise';

    console.log('entrepriseNom =', entrepriseNom);
  const normalizedRole = role ? role.replace('ROLE_', '') : '';

  const replaceEntrepriseName = (items) => {
    return items.map((item) => {
      const itemTitle = item.title?.trim();

      return {
        ...item,
        title:
          itemTitle === 'Mon Business' ||
          itemTitle === 'Mon Entreprise' ||
          itemTitle === 'Entreprise'
            ? entrepriseNom
            : item.title,
        heading:
          item.heading?.trim() === 'Entreprise'
            ? entrepriseNom
            : item.heading,
        children: item.children
          ? replaceEntrepriseName(item.children)
          : undefined,
      };
    });
  };

  const menuWithName = replaceEntrepriseName(MENU_SIDEBAR);
  const filteredMenu = filterMenuByRole(menuWithName, normalizedRole);

  const shouldShowItem = (item) => !item.hiddenInMenu;

  const matchPath = useCallback(
    (path) => {
      if (!path || path === '#') return false;

      if (pathname.endsWith('/shop')) {
        return path === pathname;
      }

      return path === pathname || (path.length > 1 && pathname.startsWith(path));
    },
    [pathname],
  );

  const classNames = {
    root: 'w-full space-y-2',
    group: 'gap-1',
    label:
      'px-3 pt-6 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400',
    separator: '',
    item:
      'min-h-10 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 data-[selected=true]:bg-slate-200 data-[selected=true]:text-slate-900 data-[selected=true]:font-semibold',
    sub: '',
    subTrigger:
      'min-h-10 rounded-2xl px-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 data-[selected=true]:bg-gradient-to-r data-[selected=true]:from-indigo-500 data-[selected=true]:to-cyan-500 data-[selected=true]:text-white data-[selected=true]:shadow-md',
    subContent: 'ms-4 mt-2 border-s border-slate-200 ps-3 space-y-1',
    indicator: 'text-slate-400',
  };

  const getLinkPath = (item) => {
    const enterpriseMatch = pathname.match(
      /^\/account\/billing\/enterprise\/([^/]+)/,
    );

    const enterpriseBasePath = enterpriseMatch
      ? `/account/billing/enterprise/${enterpriseMatch[1]}`
      : null;

    if (item.title === 'Information-Entreprise') {
      return enterpriseBasePath || '#';
    }

    if (item.title === 'Boutique-Entreprise') {
      return enterpriseBasePath ? `${enterpriseBasePath}/shop` : '#';
    }

    return item.path || '#';
  };

  const renderIcon = (item) =>
    item.icon ? (
      <item.icon className="size-4 shrink-0 text-slate-400" />
    ) : null;

  const buildChildren = (items, level = 0) => {
    return items.filter(shouldShowItem).map((item, index) => {
      if (item.disabled) {
        return (
          <AccordionMenuItem
            key={index}
            value={`disabled-child-${level}-${index}`}
            className="text-[13px]"
          >
            <span className="text-slate-400">{item.title}</span>
            <Badge variant="secondary" size="sm" className="ms-auto">
              Soon
            </Badge>
          </AccordionMenuItem>
        );
      }

      if (item.children) {
        return (
          <AccordionMenuSub
            key={index}
            value={item.path || `child-${level}-${index}`}
          >
            <AccordionMenuSubTrigger className="text-[13px] font-medium text-slate-500">
              {item.title}
            </AccordionMenuSubTrigger>

            <AccordionMenuSubContent
              type="single"
              collapsible
              parentValue={item.path || `child-${level}-${index}`}
              className={cn('ms-3 mt-1 border-s border-slate-100 ps-3 space-y-1')}
            >
              <AccordionMenuGroup>
                {buildChildren(item.children, level + 1)}
              </AccordionMenuGroup>
            </AccordionMenuSubContent>
          </AccordionMenuSub>
        );
      }

      const linkPath = getLinkPath(item);
      const isDisabled = linkPath === '#';

      return (
        <AccordionMenuItem
          key={index}
          value={linkPath}
          className="text-[13px]"
        >
          {isDisabled ? (
            <span className="flex cursor-not-allowed items-center gap-2 rounded-xl px-3 py-2 font-medium text-slate-400">
              {renderIcon(item)}
              <span>{item.title}</span>
            </span>
          ) : (
            <Link
              to={linkPath}
              className="flex items-center gap-2 rounded-xl px-3 py-2 font-medium text-slate-500 transition-all duration-200 hover:bg-cyan-50 hover:text-cyan-600"
            >
              {renderIcon(item)}
              <span>{item.title}</span>
            </Link>
          )}
        </AccordionMenuItem>
      );
    });
  };

  const buildMenu = (items) => {
    return items.filter(shouldShowItem).map((item, index) => {
      if (item.heading) {
        return (
          <AccordionMenuLabel key={index}>
            {item.heading}
          </AccordionMenuLabel>
        );
      }

      if (item.disabled) {
        return (
          <AccordionMenuItem
            key={index}
            value={`disabled-${index}`}
            className="text-sm font-medium"
          >
            {renderIcon(item)}
            <span>{item.title}</span>
            <Badge variant="secondary" size="sm" className="ms-auto">
              Soon
            </Badge>
          </AccordionMenuItem>
        );
      }

      if (item.children) {
        return (
          <AccordionMenuSub key={index} value={item.path || `root-${index}`}>
            <AccordionMenuSubTrigger className="text-sm font-medium">
              {renderIcon(item)}
              <span>{item.title}</span>
            </AccordionMenuSubTrigger>

            <AccordionMenuSubContent
              type="single"
              collapsible
              parentValue={item.path || `root-${index}`}
              className="ms-4 mt-1 border-s border-slate-100 ps-3 space-y-1"
            >
              <AccordionMenuGroup>
                {buildChildren(item.children, 1)}
              </AccordionMenuGroup>
            </AccordionMenuSubContent>
          </AccordionMenuSub>
        );
      }

      const linkPath = getLinkPath(item);
      const isDisabled = linkPath === '#';

      return (
        <AccordionMenuItem
          key={index}
          value={linkPath}
          className="text-sm font-medium"
        >
          {isDisabled ? (
            <span className="flex grow cursor-not-allowed items-center gap-2 rounded-xl px-3 py-2 text-slate-400">
              {renderIcon(item)}
              <span>{item.title}</span>
            </span>
          ) : (
            <Link
              to={linkPath}
              className="flex grow items-center gap-2 rounded-xl px-3 py-2 transition-all duration-200 hover:bg-cyan-50 hover:text-cyan-600"
            >
              {renderIcon(item)}
              <span>{item.title}</span>
            </Link>
          )}
        </AccordionMenuItem>
      );
    });
  };

  return (
    <div className="kt-scrollable-y-hover flex grow shrink-0 px-4 py-5 lg:max-h-[calc(100vh-5.5rem)] bg-white rounded-3xl shadow-sm">
      <AccordionMenu
        selectedValue={pathname}
        matchPath={matchPath}
        type="single"
        collapsible
        classNames={classNames}
      >
        {buildMenu(filteredMenu)}
      </AccordionMenu>
    </div>
  );
}