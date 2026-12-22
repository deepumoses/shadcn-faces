"use client";

import {
  Blocks,
  ChevronDown,
  Component,
  Home,
  Menu,
  Search,
  ToyBrick,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { RegistryLogo } from "@/components/registry/registry-logo";
import { ModeToggle } from "@/components/registry/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  getBlocks,
  getComponents,
  getHooksAndLibs,
  getUIPrimitives,
} from "@/lib/registry";

const uiItems = getUIPrimitives();
const componentItems = getComponents();
const blockItems = getBlocks();
const helperItems = getHooksAndLibs();

export const gettingStartedItems = [
  { title: "Home", path: "/" },
  { title: "Design Tokens", path: "/tokens" },
];

export function MobileSidebarTrigger() {
  const { setOpenMobile } = useSidebar();

  return (
    <div className="fixed top-4 right-4 z-40 md:hidden">
      <Button
        aria-label="Open menu"
        size="icon"
        variant="outline"
        onClick={() => setOpenMobile(true)}
      >
        <Menu className="size-5" />
      </Button>
    </div>
  );
}

export function RegistrySidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBlocks, setFilteredBlocks] = useState(blockItems);
  const [filteredComponents, setFilteredComponents] = useState(componentItems);
  const [filteredUiItems, setFilteredUiItems] = useState(uiItems);
  const [filteredHelpers, setFilteredHelpers] = useState(helperItems);

  useEffect(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) {
      setFilteredBlocks(blockItems);
      setFilteredComponents(componentItems);
      setFilteredUiItems(uiItems);
      setFilteredHelpers(helperItems);
      return;
    }
    const matches = (item: { title: string; name: string }) =>
      item.title.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q);
    setFilteredBlocks(blockItems.filter(matches));
    setFilteredComponents(componentItems.filter(matches));
    setFilteredUiItems(uiItems.filter(matches));
    setFilteredHelpers(helperItems.filter(matches));
  }, [searchTerm]);

  const sections = [
    { label: "Blocks", icon: Blocks, items: filteredBlocks },
    { label: "Components", icon: Component, items: filteredComponents },
    { label: "UI Primitives", icon: ToyBrick, items: filteredUiItems },
    { label: "Hooks & Lib", icon: Wrench, items: filteredHelpers },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b">
        <div className="flex items-center justify-between px-2 py-2">
          <Link href="/" className="flex min-w-0 items-center gap-2">
            <RegistryLogo />
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setOpenMobile(false)}
          >
            <X className="size-4" />
          </Button>
        </div>
        <div className="px-2 py-2 opacity-100 transition-all duration-200">
          <div className="relative">
            <Search className="absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <ScrollArea className="h-full w-full pr-2">
          <Collapsible defaultOpen className="group/collapsible">
            <SidebarGroup>
              <CollapsibleTrigger className="w-full">
                <SidebarGroupLabel className="flex cursor-pointer items-center justify-between">
                  <div className="flex min-w-0 items-center">
                    <Home className="size-4 flex-shrink-0" />
                    <span className="ml-2">Getting Started</span>
                  </div>
                  <ChevronDown className="size-4 flex-shrink-0 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                </SidebarGroupLabel>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {gettingStartedItems.map((item) => (
                      <SidebarMenuItem key={item.path}>
                        <SidebarMenuButton
                          asChild
                          isActive={pathname === item.path}
                        >
                          <Link
                            onClick={() => setOpenMobile(false)}
                            href={item.path}
                          >
                            {item.title}
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>

          {sections.map(({ label, icon: Icon, items }) => (
            <Collapsible key={label} defaultOpen className="group/collapsible">
              <SidebarGroup>
                <CollapsibleTrigger className="w-full">
                  <SidebarGroupLabel className="flex cursor-pointer items-center justify-between">
                    <div className="flex min-w-0 items-center">
                      <Icon className="size-4 flex-shrink-0" />
                      <span className="ml-2">{label}</span>
                    </div>
                    <ChevronDown className="size-4 flex-shrink-0 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />
                  </SidebarGroupLabel>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {items.map((item) => (
                        <SidebarMenuItem key={item.name}>
                          <SidebarMenuButton
                            asChild
                            isActive={pathname === `/registry/${item.name}`}
                          >
                            <Link
                              onClick={() => setOpenMobile(false)}
                              href={`/registry/${item.name}`}
                            >
                              {item.title}
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          ))}
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex justify-end">
          <ModeToggle />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
