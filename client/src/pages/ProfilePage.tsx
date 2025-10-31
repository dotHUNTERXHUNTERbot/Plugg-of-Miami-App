import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { User, Mail, LogOut, Phone, MapPin } from "lucide-react";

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

  return (
    <div className="min-h-screen pb-24 pt-20">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2" data-testid="heading-profile">
            Profile
          </h1>
          <p className="text-muted-foreground" data-testid="text-profile-description">
            Manage your account and preferences
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {user.firstName && user.lastName && (
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Full Name</div>
                    <div className="font-medium" data-testid="text-profile-name">
                      {user.firstName} {user.lastName}
                    </div>
                  </div>
                </div>
              )}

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
              </div>
            </CardContent>
          </Card>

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
        </div>
      </div>
    </div>
  );
}
