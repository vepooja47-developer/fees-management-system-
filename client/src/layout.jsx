import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"; 
import { AppSidebar } from "@/components/app-sidebar";
import { Outlet } from 'react-router-dom';
import Logout from "./components/Logout";

export default function Layout() {
  return (
    <SidebarProvider >
      <AppSidebar  />
    <div  className=" relative w-full ">
      <div className="bg-purple-100 w-full p-3 flex justify-between sticky top-0 ">
         <SidebarTrigger className={'text-purple-600 hover:text-purple-600 bg-gray-300'} />
         <Logout/>
      </div>
       
        <main className="flex flex-col w-full ">
        <Outlet/>
    </main>
    </div>
      
    </SidebarProvider>
  );
}
