"use client";
import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import React, { useRef, useState } from "react";

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}
interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}
interface NavItemsProps {
  items: { name: string; link: string }[];
  className?: string;
  onItemClick?: () => void;
}
interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}
interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}
interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 80);
  });

  return (
    <motion.div
      ref={ref}
      className={cn("fixed inset-x-0 top-0 z-50 w-full", className)}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ visible?: boolean }>,
              { visible }
            )
          : child
      )}
    </motion.div>
  );
};

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(16px)" : "none",
        backgroundColor: visible ? "rgba(5, 12, 26, 0.92)" : "transparent",
        borderBottom: visible
          ? "1px solid rgba(200,205,214,0.1)"
          : "1px solid transparent",
        paddingTop: visible ? "12px" : "20px",
        paddingBottom: visible ? "12px" : "20px",
      }}
      transition={{ type: "spring", stiffness: 200, damping: 40 }}
      className={cn(
        "mx-auto hidden w-full max-w-7xl flex-row items-center justify-between px-8 lg:flex",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "flex flex-row items-center gap-1 text-sm font-medium",
        className
      )}
    >
      {items.map((item, idx) => (
        <a
          key={`link-${idx}`}
          href={item.link}
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative px-4 py-2 text-[#A8B0BE] hover:text-[#F4F5F7] transition-colors duration-200"
        >
          {hovered === idx && (
            <motion.div
              layoutId="hovered-nav"
              className="absolute inset-0 rounded-full bg-white/6"
            />
          )}
          <span className="relative z-20">{item.name}</span>
        </a>
      ))}
    </div>
  );
};

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(16px)" : "none",
        backgroundColor: visible ? "rgba(5,12,26,0.92)" : "transparent",
        borderBottom: visible
          ? "1px solid rgba(200,205,214,0.1)"
          : "1px solid transparent",
      }}
      transition={{ type: "spring", stiffness: 200, damping: 40 }}
      className={cn(
        "relative z-50 mx-auto flex w-full flex-col items-center justify-between px-6 py-4 lg:hidden",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => (
  <div
    className={cn(
      "flex w-full flex-row items-center justify-between",
      className
    )}
  >
    {children}
  </div>
);

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
}: MobileNavMenuProps) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        className={cn(
          "absolute inset-x-0 top-full z-50 flex w-full flex-col gap-4 bg-[#050C1A] border-t border-[rgba(200,205,214,0.1)] px-6 py-6",
          className
        )}
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) =>
  isOpen ? (
    <IconX className="text-[#F4F5F7]" onClick={onClick} />
  ) : (
    <IconMenu2 className="text-[#F4F5F7]" onClick={onClick} />
  );

export const NavbarLogo = () => (
  <a href="#" className="flex items-center gap-3">
    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#A8B0BE] to-[#6B7585]">
      <span className="font-black text-sm text-[#050C1A] tracking-tight">
        RLW
      </span>
    </div>
    <div className="flex flex-col leading-none">
      <span className="font-bold text-[#F4F5F7] text-sm tracking-wide">
        Robert L. Wagner
      </span>
      <span className="text-[10px] text-[#6B7585] tracking-widest uppercase">
        RLW Realty Group
      </span>
    </div>
  </a>
);

export const NavbarButton = ({
  href,
  children,
  className,
  variant = "primary",
  onClick,
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}) => {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer";
  const variants = {
    primary:
      "bg-gradient-to-r from-[#C8CDD6] to-[#A8B0BE] text-[#050C1A] hover:from-[#E2E5EA] hover:to-[#C8CDD6] shadow-md hover:-translate-y-0.5",
    secondary:
      "bg-transparent text-[#A8B0BE] hover:text-[#F4F5F7] border border-[rgba(200,205,214,0.2)] hover:border-[rgba(200,205,214,0.4)]",
  };
  if (href) {
    return (
      <a href={href} className={cn(base, variants[variant], className)}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={cn(base, variants[variant], className)}>
      {children}
    </button>
  );
};
