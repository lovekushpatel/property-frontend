import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, User, Lock, Save, Camera } from 'lucide-react';
import api from '@/lib/api';
import { toast } from 'sonner';

export default function ProfilePage() {
  // ✅ updateUser function yahan le aayein
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    avatar: ''
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        avatar: user.avatar || ''
      });
    }
  }, [user]);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [passData, setPassData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let avatarUrl = profileData.avatar;

      // 1. Upload Image
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);
        
        try {
            const uploadRes = await api.post('/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            avatarUrl = uploadRes.data.url;
        } catch (uploadError) {
            toast.error("Failed to upload image");
            setLoading(false);
            return;
        }
      }

      // 2. Update Profile
      const { data } = await api.put('/auth/profile', {
        name: profileData.name,
        phone: profileData.phone,
        avatar: avatarUrl
      });

      // ✅ 3. Update Context Instantly (No Reload Needed)
      updateUser(data);
      
      toast.success("Profile updated successfully!");

    } catch (error: any) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  // Password change function remains same...
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passData.newPassword !== passData.confirmPassword) { return toast.error("New passwords do not match"); }
    setLoading(true);
    try {
      await api.put('/auth/change-password', { currentPassword: passData.currentPassword, newPassword: passData.newPassword });
      toast.success("Password changed successfully");
      setPassData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Password change failed");
    } finally { setLoading(false); }
  };

  const getInitials = (name: string) => name ? name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) : 'U';

  return (
    <DashboardLayout title="My Profile" subtitle="Manage your account settings">
      <div className="grid gap-6 md:grid-cols-2">
        
        {/* Personal Details */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Personal Details</CardTitle>
            <CardDescription>Update your photo and personal information.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleProfileUpdate} className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative group cursor-pointer w-24 h-24 shrink-0">
                    <Avatar className="w-full h-full border-4 border-white shadow-lg">
                        {/* Preview URL agar naya select kiya, nahi to purana avatar */}
                        <AvatarImage src={previewUrl || profileData.avatar} className="object-cover" />
                        <AvatarFallback className="text-2xl bg-primary/10 text-primary font-bold">
                            {getInitials(profileData.name)}
                        </AvatarFallback>
                    </Avatar>
                    <label htmlFor="avatar-upload" className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white">
                        <Camera className="w-8 h-8" />
                    </label>
                    <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                </div>
                <div>
                    <p className="font-medium text-foreground text-lg">Profile Photo</p>
                    <p className="text-sm text-muted-foreground mb-2">Click image to upload.</p>
                    {previewUrl && <span className="text-xs text-green-600 font-medium">New image selected - Click Save</span>}
                </div>
              </div>

              <div className="space-y-2"><Label>Full Name</Label><Input value={profileData.name} onChange={e => setProfileData({...profileData, name: e.target.value})} className="bg-secondary/50" /></div>
              <div className="space-y-2"><Label>Email</Label><Input value={profileData.email} disabled className="bg-secondary/30 opacity-70 cursor-not-allowed" /></div>
              <div className="space-y-2"><Label>Phone</Label><Input value={profileData.phone} onChange={e => setProfileData({...profileData, phone: e.target.value})} className="bg-secondary/50" /></div>
              
              <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary/90">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Security Section (Same as before) */}
        <Card className="glass-card h-fit">
          <CardHeader><CardTitle className="flex items-center gap-2"><Lock className="w-5 h-5 text-primary" /> Security</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="space-y-2"><Label>Current Password</Label><Input type="password" value={passData.currentPassword} onChange={e => setPassData({...passData, currentPassword: e.target.value})} className="bg-secondary/50" /></div>
              <div className="space-y-2"><Label>New Password</Label><Input type="password" value={passData.newPassword} onChange={e => setPassData({...passData, newPassword: e.target.value})} className="bg-secondary/50" /></div>
              <div className="space-y-2"><Label>Confirm Password</Label><Input type="password" value={passData.confirmPassword} onChange={e => setPassData({...passData, confirmPassword: e.target.value})} className="bg-secondary/50" /></div>
              <Button type="submit" disabled={loading} variant="outline" className="w-full border-primary/20 text-primary">{loading ? <Loader2 className="animate-spin" /> : 'Change Password'}</Button>
            </form>
          </CardContent>
        </Card>

      </div>
    </DashboardLayout>
  );
}