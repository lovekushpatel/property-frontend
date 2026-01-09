// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '@/contexts/AuthContext';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Building2, Eye, EyeOff, Loader2 } from 'lucide-react';
// import { toast } from 'sonner';

// export default function LoginPage() {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const result = await login(email, password);
//       if (result.success) {
//         toast.success('Login successful!');
//         navigate('/dashboard');
//       } else {
//         toast.error(result.error || 'Login failed');
//       }
//     } catch (error) {
//       toast.error('An error occurred');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-background p-4">
//       {/* Background effects */}
//       <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full blur-3xl" />
//         <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full blur-3xl" />
//       </div>

//       <div className="relative w-full max-w-md">
//         {/* Logo */}
//         <div className="text-center mb-8 animate-fade-in">
//           <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-4">
//             <Building2 className="w-8 h-8 text-primary-foreground" />
//           </div>
//           <h1 className="text-3xl font-bold gradient-text">House Shobha</h1>
//           <p className="text-muted-foreground mt-2">Property Management System</p>
//         </div>

//         {/* Login Card */}
//         <div className="glass-card p-8 animate-slide-up">
//           <div className="text-center mb-6">
//             <h2 className="text-xl font-semibold text-foreground">Welcome Back</h2>
//             <p className="text-sm text-muted-foreground mt-1">Sign in to your admin account</p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div className="space-y-2">
//               <Label htmlFor="email" className="text-foreground">Email</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 placeholder="admin@aasmo.in"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="bg-secondary/50 border-border/50 focus:border-primary"
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="password" className="text-foreground">Password</Label>
//               <div className="relative">
//                 <Input
//                   id="password"
//                   type={showPassword ? 'text' : 'password'}
//                   placeholder="••••••••"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="bg-secondary/50 border-border/50 focus:border-primary pr-10"
//                   required
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                 >
//                   {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//                 </button>
//               </div>
//             </div>

//             <Button
//               type="submit"
//               className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium h-11"
//               disabled={isLoading}
//             >
//               {isLoading ? (
//                 <>
//                   <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//                   Signing in...
//                 </>
//               ) : (
//                 'Sign In'
//               )}
//             </Button>
//           </form>

//           {/* Demo credentials */}
//           <div className="mt-6 p-4 rounded-lg bg-secondary/50 border border-border/50">
//             <p className="text-xs text-muted-foreground mb-2">Demo Credentials:</p>
//             <div className="space-y-1 text-xs">
//               <p className="text-foreground">
//                 <span className="text-muted-foreground">SuperAdmin:</span> superadmin@aasmo.in / admin123
//               </p>
//               <p className="text-foreground">
//                 <span className="text-muted-foreground">SubAdmin:</span> subadmin@aasmo.in / sub123
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <p className="text-center text-xs text-muted-foreground mt-8">
//           © 2024 AASMO Digital Pvt. Ltd. All rights reserved.
//         </p>
//       </div>
//     </div>
//   );
// }


import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

// ✅ IMPORT YOUR LOGO HERE
import logo from '@/assets/logo.jpeg'; 

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        toast.success('Login successful!');
        navigate('/dashboard');
      } else {
        toast.error(result.error || 'Login failed');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-blue-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-indigo-100 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8 animate-fade-in">
          {/* ✅ Logo Image */}
          <div className="inline-flex items-center justify-center mb-4 p-2 bg-white rounded-2xl shadow-sm">
            <img src={logo} alt="AASMO Logo" className="w-24 h-24 object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">Shobha House</h1>
          <p className="text-slate-500 mt-2">Property Management System</p>
        </div>

        {/* Login Card */}
        <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-100 animate-slide-up">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-slate-800">Welcome Back</h2>
            <p className="text-sm text-slate-500 mt-1">Sign in to your admin account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@aasmo.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-50 border-slate-200 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-50 border-slate-200 focus:ring-blue-500 focus:border-blue-500 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-11 shadow-md shadow-blue-200"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-6 p-4 rounded-lg bg-slate-50 border border-slate-100 text-center">
            <p className="text-xs text-slate-500 mb-1">Demo Credentials:</p>
            <p className="text-xs font-medium text-slate-700">admin@aasmo.in / admin123</p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-8">
          © 2024 AASMO Digital Pvt. Ltd. All rights reserved.
        </p>
      </div>
    </div>
  );
}