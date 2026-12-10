import type { NavigationItem } from '../types';
import { serviceCategories as servicesData } from './yamlLoader';

interface Category {
  category: string;
  slug: string;
}

export const mainNavigation: NavigationItem[] = [
  {
    label: 'Charter',
    href: '/charter',
  },
  {
    label: 'Services',
    href: '/services',
    children: (servicesData.categories as Category[]).map(category => ({
      label: category.category,
      href: `/services/${category.slug}`,
    })),
  },
  {
    label: 'Officials',
    href: '/officials',
  },
  {
    label: 'Budget',
    href: '/budget',
  },
  {
    label: 'Projects',
    href: '/projects',
  },
  {
    label: 'Ordinances',
    href: '/ordinances',
  },
  {
    label: 'Barangays',
    href: '/barangays',
  },
  {
    label: 'Contacts',
    href: '/contacts',
  },
];

export const footerNavigation = {
  mainSections: [
    {
      title: 'Transparency',
      links: [
        { label: 'Officials & Departments', href: '/officials' },
        { label: 'Budget & Financial Records', href: '/budget' },
        { label: 'Public Projects', href: '/projects' },
        { label: 'Ordinances & Local Codes', href: '/ordinances' },
        { label: '86 Barangays Directory', href: '/barangays' },
      ],
    },
    {
      title: 'Citizen Services',
      links: [
        { label: 'Citizen’s Charter 2026 (302)', href: '/charter' },
        { label: '29 Offices & Contacts', href: '/charter?view=offices' },
        { label: 'All Service Guides', href: '/services' },
        ...(servicesData.categories as Category[])
          .slice(0, 3)
          .map(category => ({
            label: category.category,
            href: `/services/${category.slug}`,
          })),
        { label: 'Emergency Hotlines', href: '/contacts' },
      ],
    },
    {
      title: 'Official Sources',
      links: [
        { label: 'Butuan City Official Portal', href: 'https://www.butuan.gov.ph' },
        { label: 'Sangguniang Panlungsod', href: 'https://sp.butuan.gov.ph' },
        { label: 'BetterLGU Directory', href: 'https://lgu.bettergov.ph' },
        { label: 'Freedom of Information (eFOI)', href: 'https://www.foi.gov.ph' },
        { label: 'Commission on Audit (COA)', href: 'https://www.coa.gov.ph' },
      ],
    },
  ],
  socialLinks: [
    { label: 'Facebook', href: 'https://www.facebook.com/butuancitypioofficial' },
  ],
};
