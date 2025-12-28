import { Book, Calendar, ChevronUp, DollarSign, DollarSignIcon, Home, Inbox, PlusCircle, Search, Settings, User, User2, UserRoundPen } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { useAuth } from "@/context/AuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "All Courses",
    url: "/allCourses",
    icon: Book,
  },
  {
    title: "Add Courses",
    url: "/addCourses",
    icon: PlusCircle,
  },
  {
    title: "All students",
    url: "/allStudents",
    icon: User,
  },
  {
    title: "Add Students",
    url: "/addStudents",
    icon: User2,
  },
  {
    title: "Collect Fees",
    url: "/collectfees",
    icon: DollarSign,
  },
  {
    title: "Payment History",
    url: "/paymentHistory",
    icon:UserRoundPen,
  },
]

export function AppSidebar() {
  const [auth,setAuth] = useAuth();
 
  return (
    <Sidebar variant="sidebar" collapsible="icon" >
      <SidebarContent className={'bg-purple-100'}>
        <SidebarGroup>
          <SidebarGroupLabel className="text-lg text-bold mb-6" >Fees Management System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="mb-2">
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter  className={'bg-purple-100'}>
        <SidebarMenu>
          <SidebarMenuItem>
          <SidebarMenuButton  className="mb-2">
          <Avatar>
  <AvatarImage src={auth? auth.users.profile:""} />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>

                      <span>{auth? auth.users.name:"username"}</span>
               
                  </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        
        </SidebarFooter>

 
    </Sidebar>
  )
}
