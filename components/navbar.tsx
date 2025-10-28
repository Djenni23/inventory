import React from "react";
import Logo from "./logo";
import Link from "next/link";
import {
  LayoutDashboard,
  ShoppingCart,
  CalendarDays,
  Bell,
} from "lucide-react";
import UserProfile from "./user-profile";

export default function Navbar() {
  const links = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Products", href: "/products", icon: ShoppingCart },
    { name: "Orders", href: "/orders", icon: CalendarDays },
  ];

  return (
    <div className="flex items-center justify-between mb-4">
      <Logo />
      <ul className=" flex items-center gap-6  rounded-md">
        {links.map(({ name, href, icon: Icon }) => (
          <li
            key={name}
            className="flex bg-gray-300 px-4 py-2 rounded-full  hover:text-white hover:bg-gray-400"
          >
            <Link
              href={href}
              className="flex items-center gap-2 text-sm hover:opacity-65"
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-4">
        <button className="rounded-full bg-gray-200 p-2 hover:bg-gray-400">
          <Bell className="w-4 h-4" aria-hidden="true" />
        </button>
        <UserProfile />
      </div>
    </div>
  );
}
