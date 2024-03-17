"use client";
import { useMenuStore } from "@/lib/store/navigation";
import { Menu } from "lucide-react";
import React from "react";

const MenuToggle = () => {
  const toggle = useMenuStore((state) => state.toggleMenu);
  const isMenuOpen = useMenuStore((state) => state.isOpen);

  return (
    <>
      <button
        className="place-items-center md:hidden grid py-1"
        aria-haspopup={"true"}
        onClick={toggle}
        title="Navigation"
      >
        <Menu />
      </button>
    </>
  );
};

export default MenuToggle;
