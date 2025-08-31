import * as Icons from "../icons";

export const NAV_DATA: NavSection[] = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "Dashboard",
         url: "/dashboard",
        icon: Icons.HomeIcon,
        items: [], // no url here → will generate automatically
      },
      {
        title: "CMS",
        url: "/cms",
        icon: Icons.FourCircle,
        items: [
          {
            title: "Home",
            url: "/cms/home",
          },
          {
            title: "Gallery Content",
            url: "/cms/gallery-content",
          },
           {
            title: "Gallery",
            url: "/cms/gallery",
          },
        ],
      },
       {
        title: "Setting",
        url: "/setting",
        icon: Icons.SettingsIcon,
        items: [],
      },
    ],
  },
];
