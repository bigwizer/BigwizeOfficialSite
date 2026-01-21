import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  title: string;
  icon: LucideIcon;
  description?: string;
  details: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  address?: string;
  linkedin?: string;
  youtube?: string;
}

export enum PageRoute {
  HOME = 'home',
  ABOUT = 'about',
  SERVICES = 'services',
  CONTACT = 'contact',
  PROJECTS = 'projects',
  POLICY = 'policy',
}
