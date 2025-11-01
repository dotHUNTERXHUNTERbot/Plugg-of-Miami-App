import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { User, Mail, LogOut, Phone, MapPin, Instagram } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const { user, isLoading } = useAuth();

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-muted-foreground">Loading profile...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-muted-foreground">Not logged in</div>
        </div>
      </div>
    );
  }

  const getUserInitials = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
    }
    return user?.email?.[0].toUpperCase() || "U";
  };

  return (
    <motion.div 
      className="min-h-screen pb-24 pt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-4xl font-bold text-primary mb-2" data-testid="heading-profile">
            Profile
          </h1>
          <p className="text-muted-foreground" data-testid="text-profile-description">
            Manage your account and preferences
          </p>
        </motion.div>

        {/* Quick Action Buttons */}
        <motion.div
          className="mb-6 grid grid-cols-2 gap-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Button 
            variant="outline" 
            className="w-full gap-2 hover-elevate h-16"
            data-testid="button-profile-call"
            asChild
          >
            <a href="tel:+15618736288">
              <Phone className="w-5 h-5" />
              <div className="text-left flex-1">
                <div className="text-xs text-muted-foreground">Call Us</div>
                <div className="font-semibold">(561) 873-6288</div>
              </div>
            </a>
          </Button>
          <Button 
            variant="outline" 
            className="w-full gap-2 hover-elevate h-16"
            data-testid="button-profile-instagram"
            asChild
          >
            <a 
              href="https://www.instagram.com/pluggofmia?igsh=cGN3NnUzazU5YmU4" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Instagram className="w-5 h-5" />
              <div className="text-left flex-1">
                <div className="text-xs text-muted-foreground">Follow Us</div>
                <div className="font-semibold">@pluggofmia</div>
              </div>
            </a>
          </Button>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Account Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16 border-2 border-primary/20">
                    <AvatarImage src={user.profileImageUrl || undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                      {getUserInitials()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    {user.firstName && user.lastName && (
                      <div className="space-y-1">
                        <div className="text-sm text-muted-foreground">Full Name</div>
                        <div className="font-medium text-lg" data-testid="text-profile-name">
                          {user.firstName} {user.lastName}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email Address
                    </div>
                    <div className="font-medium" data-testid="text-profile-email">
                      {user.email}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Badge variant="secondary" data-testid="badge-member-status">
                    Member Since {new Date().getFullYear()}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <a href="tel:+15618736288" className="hover:text-primary transition-colors" data-testid="link-profile-phone">
                      (561) 873-6288
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <a href="mailto:contactpomgroup@gmail.com" className="hover:text-primary transition-colors" data-testid="link-profile-email">
                      contactpomgroup@gmail.com
                    </a>
                  </p>
                  <p className="flex items-start gap-2" data-testid="text-profile-address">
                    <MapPin className="w-4 h-4 mt-1" />
                    <span>
                      2187 SW 1st Street
                      <br />
                      Miami, Florida 33135
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Instagram className="w-4 h-4" />
                    <a 
                      href="https://www.instagram.com/pluggofmia?igsh=cGN3NnUzazU5YmU4" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors" 
                      data-testid="link-profile-instagram"
                    >
                      @pluggofmia
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Account Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={handleLogout}
                  variant="destructive"
                  className="w-full rounded-full"
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
