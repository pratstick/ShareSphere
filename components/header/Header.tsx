"use client";

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "../ui/button";
import ShareSphereLogo from "@/images/ShareSphere Full.png";
import ShareSphereLogoOnly from "@/images/ShareSphere Logo Only.png";
import { ChevronLeftIcon, MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSidebar } from "../ui/sidebar";
import CreatePost from "../post/CreatePost";

function Header() {
  const { toggleSidebar, open, isMobile } = useSidebar();

  return (
    <header className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-background/95 backdrop-blur-sm">
      {/* Left Side */}
      <div className="h-9 flex items-center gap-2">
        <button
          type="button"
          aria-label={open ? "Close sidebar" : "Open sidebar"}
          onClick={toggleSidebar}
          className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          {open && !isMobile ? (
            <ChevronLeftIcon className="w-5 h-5" />
          ) : (
            <MenuIcon className="w-5 h-5" />
          )}
        </button>

        {(!open || isMobile) && (
          <Link href="/" className="flex items-center">
            <Image
              src={ShareSphereLogo}
              alt="ShareSphere"
              width={140}
              height={36}
              className="hidden md:block h-8 w-auto object-contain"
              priority
            />
            <Image
              src={ShareSphereLogoOnly}
              alt="ShareSphere"
              width={32}
              height={32}
              className="block md:hidden h-7 w-auto object-contain"
              priority
            />
          </Link>
        )}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-2">
        <CreatePost />

        <SignedIn>
          <UserButton />
        </SignedIn>

        <SignedOut>
          <Button asChild variant="outline" size="sm">
            <SignInButton mode="modal" />
          </Button>
        </SignedOut>
      </div>
    </header>
  );
}

export default Header;
