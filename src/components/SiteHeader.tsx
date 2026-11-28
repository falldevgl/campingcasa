import { Link, NavLink } from "react-router-dom";
import {
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  House,
  Images,
  Phone,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { navigation } from "../data/site";
import { useSiteContent } from "../data/SiteContentContext";

const mainNavigation = navigation.filter((item) => item.href !== "/contact");
const contactNavigation = navigation.find((item) => item.href === "/contact");
const mobileNavigationIcons: Record<string, LucideIcon> = {
  "/": House,
  "/hebergement": BedDouble,
  "/restaurant": UtensilsCrossed,
  "/galerie": Images,
  "/evenements": CalendarDays,
  "/contact": Phone,
};

export default function SiteHeader() {
  const { content } = useSiteContent();
  const { site } = content;

  return (
    <header className="site-header">
      <nav
        className="primary-navigation primary-navigation-desktop"
        aria-label="Navigation principale"
      >
        {mainNavigation.map((item) => (
          <NavLink
            key={item.href}
            className={({ isActive }) =>
              `nav-link${isActive ? " is-active" : ""}`
            }
            to={item.href}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <Link
        className="brand"
        to="/"
        aria-label={`${site.name}, accueil`}
      >
        <span className="brand-name">{site.name}</span>
        <span className="brand-subtitle">{site.subtitle}</span>
      </Link>

      <div className="site-header-actions">
        {contactNavigation && (
          <NavLink
            className={({ isActive }) =>
              `nav-link nav-contact-link${isActive ? " is-active" : ""}`
            }
            to={contactNavigation.href}
          >
            {contactNavigation.label}
            <ArrowUpRight size={15} aria-hidden="true" />
          </NavLink>
        )}
      </div>

      <nav
        className="primary-navigation primary-navigation-mobile"
        aria-label="Navigation mobile"
      >
        {navigation.map((item) => {
          const Icon = mobileNavigationIcons[item.href];
          return (
            <NavLink
              key={item.href}
              className={({ isActive }) =>
                `nav-link${isActive ? " is-active" : ""}${
                  item.href === "/contact" ? " nav-contact-link" : ""
                }`
              }
              to={item.href}
              aria-label={item.label}
              title={item.label}
            >
              <Icon size={18} aria-hidden="true" />
            </NavLink>
          );
        })}
      </nav>
    </header>
  );
}
