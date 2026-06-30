export interface NavItem {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  role: string;
  description: string;
  tags: string[];
  indexStr: string; // e.g. "03"
}

export interface AboutInfo {
  title: string;
  bio: string;
  indexStr: string; // e.g. "01"
}

export interface CareerObjective {
  title: string;
  text: string;
  indexStr: string; // e.g. "02"
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string; // FontAwesome icon class name
}

export interface ContactInfo {
  title: string;
  email: string;
  phone: string;
  address: string;
  socials: SocialLink[];
  indexStr: string; // e.g. "04"
}

export interface PortfolioData {
  navItems: NavItem[];
  about: AboutInfo;
  objective: CareerObjective;
  projects: Project[];
  contact: ContactInfo;
}
