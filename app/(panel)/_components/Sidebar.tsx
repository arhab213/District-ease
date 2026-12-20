"use client";
import {
  Sidebar as SidebarPrimitive,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarSeparator,
  SidebarFooter,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import {
  Settings,
  Activity,
  Home,
  Zap,
  Warehouse,
  Search
} from "lucide-react";

interface SidebarProps {
  children: React.ReactNode;
}

export default function Sidebar({ children }: SidebarProps) {
  return (
    <SidebarProvider>
      <SidebarPrimitive>
        {/* Header */}
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem >
              <h3 className="flex item-center gap-2 text-blue-500">
              <Activity />
              <span>District ease</span>
              </h3>  
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        

        {/* Main content */}
        <SidebarContent>
        <SidebarSeparator/>

          <SidebarSeparator />

          {/* Nested menu example */}
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>

                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton>
                        <Home/>
                        Accueil
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>

                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton>
                        <Zap/>
                        Poste électrique
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>

                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton>
                        <Search/>
                        Consultation Cellule 
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>

                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton>
                        <Warehouse/>
                        Stock
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                  
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        {/* Footer */}
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Settings />
                <span>Account settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>

        <SidebarRail />
      </SidebarPrimitive>

      {/* Main content */}
      <main className="flex-1">
        <header className="flex h-12 items-center border-b px-4">
          <SidebarTrigger />
          <span className="ml-2">Welcome back ...</span>
        </header>

        {children}
      </main>
    </SidebarProvider>
  );
}