import type { NavigationItem } from '../types';

export const mainNavigation: NavigationItem[] = [
  {
    label: 'Charter',
    href: '/charter',
  },
  {
    label: 'Offices',
    href: '/offices',
    children: [
      { label: 'All 29 City Offices', href: '/offices' },
      { label: 'Business Permits & Licensing (CBPLD)', href: '/offices/cbpld' },
      { label: 'Civil Registry (CCRD)', href: '/offices/ccrd' },
      { label: 'City Health & Main Health Centers (CHD)', href: '/offices/chd' },
      { label: 'Butuan Medical Center (BMC)', href: '/offices/bmc' },
      { label: 'Social Welfare · OSCA & PDAO (CSWDD)', href: '/offices/cswdd' },
      { label: 'City Treasury (CTD)', href: '/offices/ctd' },
      { label: 'Assessment Services / Tax Dec (CASD)', href: '/offices/casd' },
      { label: 'Building Management Permits (CBMD)', href: '/offices/cbmd' },
      { label: 'Agriculture & Veterinary (CAVD)', href: '/offices/cavd' },
      { label: 'Education & City Library (CEDD)', href: '/offices/cedd' },
      { label: 'Economic & Public Markets (CEBDD)', href: '/offices/cebdd' },
      { label: 'Housing & Homesite (CHHDD)', href: '/offices/chhdd' },
      { label: 'Transport & Traffic / MTOP (CTTMD)', href: '/offices/cttmd' },
    ],
  },
  {
    label: 'Lugar lang!',
    href: '/routes',
  },
  {
    label: 'Tourism',
    href: '/tourism',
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
        { label: 'Officials & 27 Committees', href: '/officials' },
        { label: 'Budget & Financial Records', href: '/budget' },
        { label: 'Public Projects', href: '/projects' },
        { label: 'Ordinances & Local Codes', href: '/ordinances' },
        { label: '86 Barangays Directory', href: '/barangays' },
      ],
    },
    {
      title: 'Offices & Services',
      links: [
        { label: 'Citizen’s Charter 2026 (302)', href: '/charter' },
        { label: 'All 29 City Offices', href: '/offices' },
        { label: 'Lugar lang!', href: '/routes' },
        { label: 'Discover Butuan (Tourism)', href: '/tourism' },
        { label: 'Business Permits (CBPLD)', href: '/offices/cbpld' },
        { label: 'Civil Registry (CCRD)', href: '/offices/ccrd' },
        { label: 'Health & Hospital (CHD / BMC)', href: '/offices/chd' },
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
