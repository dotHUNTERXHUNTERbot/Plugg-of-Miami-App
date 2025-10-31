import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/IMG_20251030_112532_1761926276660.jpg";

export default function LoginPage() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary via-secondary/90 to-primary/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4 text-center">
          <div className="flex justify-center">
            <img src={logoImage} alt="Plugg of Miami" className="w-32 h-32 object-contain" />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold text-primary">PLUGG OF MIAMI</CardTitle>
            <CardDescription className="text-lg mt-2">Exotic Car & Yacht Rentals</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={handleLogin}
            className="w-full rounded-full text-base min-h-[48px]"
            size="lg"
            data-testid="button-login"
          >
            Sign In
          </Button>
          
          <div className="space-y-2 text-center text-sm">
            <button
              onClick={handleLogin}
              className="text-primary hover:underline block w-full"
              data-testid="button-signup"
            >
              Create an Account
            </button>
            <button
              onClick={handleLogin}
              className="text-muted-foreground hover:text-primary hover:underline block w-full"
              data-testid="button-forgot-username"
            >
              Forgot Username?
            </button>
            <button
              onClick={handleLogin}
              className="text-muted-foreground hover:text-primary hover:underline block w-full"
              data-testid="button-forgot-password"
            >
              Forgot Password?
            </button>
          </div>

          <p className="text-xs text-center text-muted-foreground mt-6">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
