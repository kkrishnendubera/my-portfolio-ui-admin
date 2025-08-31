type NavSubItem = {
  title: string;
  url: string;
};

type NavItem = {
  title: string;
  url?: string; // optional, because not all items have url
  icon: React.ComponentType<any>;
  items: NavSubItem[];
};

type NavSection = {
  label: string;
  items: NavItem[];
};