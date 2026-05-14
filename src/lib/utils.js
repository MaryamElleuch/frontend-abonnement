import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function filterMenuByRole(menu, userRole) {
  return menu
    .filter((item) => {
      if (item.roles && !item.roles.includes(userRole)) {
        return false;
      }
      return true;
    })
    .map((item) => {
      if (item.children) {
        const filteredChildren = filterMenuByRole(item.children, userRole);
        return { ...item, children: filteredChildren };
      }
      return item;
    })
    .filter((item) => {
      if (item.children && item.children.length === 0 && !item.path) {
        return false;
      }
      return true;
    });
}