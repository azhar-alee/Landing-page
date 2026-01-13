'use client'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function MainNavigationMenu(props) {
  return (
    <NavigationMenu {...props} >
      <NavigationMenuList className="gap-6 space-x-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start">
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="#home" className="nav-link-btm-border   text-white  hover:bg-transparent focus:bg-transparent">
              About
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="#about" className="nav-link-btm-border  text-white  hover:bg-transparent focus:bg-transparent">
              Products
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="#services" className="nav-link-btm-border  text-white  hover:bg-transparent focus:bg-transparent">
              Services
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="#services" className="nav-link-btm-border  text-white  hover:bg-transparent focus:bg-transparent">
                Managed Services
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="#services" className="nav-link-btm-border  text-white  hover:bg-transparent focus:bg-transparent">
              Blogs
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
                <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="#services" className="nav-link-btm-border  text-white  hover:bg-transparent focus:bg-transparent">
              Careers
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export default MainNavigationMenu