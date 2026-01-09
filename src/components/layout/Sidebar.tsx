// import { Link, useLocation } from 'react-router-dom';
// import { cn } from '@/lib/utils';
// import { useAuth } from '@/contexts/AuthContext';
// // ✅ IMPORT YOUR LOGO HERE
// import logo from '@/assets/logo.jpeg'; 

// import {
//   LayoutDashboard,
//   Building2,
//   Users,
//   UserCog,
//   ClipboardList,
//   Calendar,
//   CreditCard,
//   Settings,
//   LogOut,
//   ChevronLeft,
//   Menu,
//   MessageSquare,
//   Activity
// } from 'lucide-react';
// import { useState } from 'react';
// import { Button } from '@/components/ui/button';

// interface NavItem {
//   label: string;
//   href: string;
//   icon: React.ElementType;
//   permission?: string;
// }

// // Super Admin Navigation Links
// const superAdminNav: NavItem[] = [
//   { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
//   { label: 'Properties', href: '/properties', icon: Building2 },
//   { label: 'Leads', href: '/leads', icon: ClipboardList },
//   { label: 'Users', href: '/users', icon: Users },
//   { label: 'Sub Admins', href: '/subadmins', icon: UserCog },
//   { label: 'Bookings', href: '/bookings', icon: Calendar },
//   { label: 'Payments', href: '/payments', icon: CreditCard },
//   { label: 'Enquiries', href: '/enquiries', icon: MessageSquare },
//   { label: 'Settings', href: '/settings', icon: Settings },
//   { label: 'Simulator', href: '/simulator', icon: Activity },
// ];

// // Sub Admin Navigation Links
// const subAdminNav: NavItem[] = [
//   { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
//   { label: 'My Leads', href: '/leads', icon: ClipboardList, permission: 'leads' },
//   { label: 'Properties', href: '/properties', icon: Building2, permission: 'properties' },
//   { label: 'Bookings', href: '/bookings', icon: Calendar, permission: 'bookings' },
// ];

// export function Sidebar() {
//   const location = useLocation();
//   const { user, logout, hasPermission } = useAuth();
//   const [collapsed, setCollapsed] = useState(false);

//   const navItems = user?.role === 'superadmin' ? superAdminNav : subAdminNav;
//   const filteredNav = navItems.filter(item => !item.permission || hasPermission(item.permission));

//   return (
//     <aside
//       className={cn(
//         'fixed left-0 top-0 z-40 h-screen bg-white border-r border-slate-200 shadow-sm transition-all duration-300 flex flex-col',
//         collapsed ? 'w-20' : 'w-64'
//       )}
//     >
//       {/* --- HEADER (Logo) --- */}
//       <div className="flex items-center justify-between h-16 px-5 border-b border-slate-100">
//         {!collapsed && (
//           <div className="flex items-center gap-3">
//             {/* ✅ YOUR LOGO IMAGE */}
//             <img 
//                 src={logo} 
//                 alt="AASMO Logo" 
//                 className="w-10 h-10 object-contain" 
//             />
//             <span className="text-lg font-extrabold text-slate-800 tracking-tight">Shobha House</span>
//           </div>
//         )}
//         <Button
//           variant="ghost"
//           size="icon"
//           onClick={() => setCollapsed(!collapsed)}
//           className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 ml-auto"
//         >
//           {collapsed ? <Menu className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
//         </Button>
//       </div>

//       {/* --- NAVIGATION LINKS --- */}
//       <nav className="flex-1 overflow-y-auto py-6 space-y-1.5 scrollbar-thin px-3">
//         {filteredNav.map((item) => {
//           const isActive = location.pathname.startsWith(item.href);
//           const Icon = item.icon;
          
//           return (
//             <Link
//               key={item.href}
//               to={item.href}
//               className={cn(
//                 'nav-item group flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-200',
//                 isActive 
//                   ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600'
//                   : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
//               )}
//               title={collapsed ? item.label : undefined}
//             >
//               <Icon 
//                 className={cn(
//                   "w-5 h-5 transition-colors", 
//                   isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"
//                 )} 
//               />
//               {!collapsed && <span>{item.label}</span>}
//             </Link>
//           );
//         })}
//       </nav>

//       {/* --- FOOTER (User Info & Logout) --- */}
//       <div className="p-4 border-t border-slate-100 bg-slate-50/50">
//         {!collapsed && (
//           <div className="mb-3 px-2">
//             <p className="text-sm font-semibold text-slate-900 truncate">{user?.name}</p>
//             <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
//           </div>
//         )}
//         {/* <Button
//           variant="ghost"
//           className={cn(
//             'w-full justify-start text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors',
//             collapsed && 'justify-center px-2'
//           )}
//           onClick={logout}
//           title="Logout"
//         >
//           <LogOut className="w-5 h-5" />
//           {!collapsed && <span className="ml-3 font-medium">Logout</span>}
//         </Button> */}
//       </div>
//     </aside>
//   );
// }


import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import logo from '@/assets/logo.jpeg'; 
import {
  LayoutDashboard,  
  Building2,
  Users,
  UserCog,
  ClipboardList,
  Calendar,
  CreditCard,
  Settings,
  ChevronLeft,
  Menu,
  MessageSquare,
  Activity
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  permission?: string;
}

// Super Admin Navigation Links
const superAdminNav: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Properties', href: '/properties', icon: Building2 },
  { label: 'Leads', href: '/leads', icon: ClipboardList },
  { label: 'Users', href: '/users', icon: Users },
  { label: 'Sub Admins', href: '/subadmins', icon: UserCog },
   { label: 'Sellers', href: '/sellers', icon: UserCog },
  
  { label: 'Bookings', href: '/bookings', icon: Calendar },
  // { label: 'Payments', href: '/payments', icon: CreditCard },
  { label: 'Enquiries', href: '/enquiries', icon: MessageSquare },
  { label: 'Settings', href: '/settings', icon: Settings },
  // { label: 'Simulator', href: '/simulator', icon: Activity },
];

// Sub Admin Navigation Links
const subAdminNav: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Leads', href: '/leads', icon: ClipboardList, permission: 'leads' },
  { label: 'Properties', href: '/properties', icon: Building2, permission: 'properties' },
  // { label: 'Bookings', href: '/bookings', icon: Calendar, permission: 'bookings' },
];

export function Sidebar() {
  const location = useLocation();
  const { user, hasPermission } = useAuth(); // Logout removed from here
  const [collapsed, setCollapsed] = useState(false);

  const navItems = user?.role === 'superadmin' ? superAdminNav : subAdminNav;
  const filteredNav = navItems.filter(item => !item.permission || hasPermission(item.permission));

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-white border-r border-slate-200 shadow-sm transition-all duration-300 flex flex-col',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* --- HEADER (Logo) --- */}
      <div className="flex items-center justify-between h-16 px-5 border-b border-slate-100">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <img 
                src={logo} 
                alt="Shobha House" 
                className="w-20 h-29 object-contain" 
            />
            <span className="text-lg font-extrabold text-slate-800 tracking-tight">ShobhaHouse</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 ml-auto"
        >
          {collapsed ? <Menu className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </Button>
      </div>

      {/* --- NAVIGATION LINKS --- */}
      <nav className="flex-1 overflow-y-auto py-6 space-y-1.5 scrollbar-thin px-3">
        {filteredNav.map((item) => {
          const isActive = location.pathname.startsWith(item.href);
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'nav-item group flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-200',
                isActive 
                  ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon 
                className={cn(
                  "w-5 h-5 transition-colors", 
                  isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"
                )} 
              />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* FOOTER REMOVED (No Logout button here anymore) */}
    </aside>
  );
}