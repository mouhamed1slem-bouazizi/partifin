"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"

const items = [
  { href: "/", label: "Flights" },
  { href: "/airport", label: "Airport" },
  { href: "/map", label: "Map" },
  { href: "/favorites", label: "Favorites" },
  { href: "/profile", label: "Profile" },
]

export default function ResponsiveNav() {
  const pathname = usePathname()
  return (
    <>
      <nav aria-label="Primary" className="hidden md:block">
        <NavigationMenu>
          <NavigationMenuList>
            {items.map((item) => (
              <NavigationMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <NavigationMenuLink active={pathname === item.href}>{item.label}</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </nav>
      <nav aria-label="Primary mobile" className="fixed inset-x-0 bottom-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
        <ul className="flex h-14 items-center justify-around">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm ${pathname === item.href ? "font-semibold" : "font-medium"}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}