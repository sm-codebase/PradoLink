import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, EyeOff, Shield, User } from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [userCredentials, setUserCredentials] = useState({ email: "", password: "" });
  const [adminCredentials, setAdminCredentials] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleUserLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle user login logic here
    console.log("User login:", userCredentials);
    // Navigate to user profile/customization page
    navigate("/profile");
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle admin login logic here
    console.log("Admin login:", adminCredentials);
    // Navigate to admin dashboard
    navigate("/dashboard");
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-display font-bold text-gray-900">
              Welcome to STRIDE
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Sign in to your account or access admin panel
            </p>
          </div>

          <Card className="shadow-xl border-0">
            <CardHeader className="pb-4">
              <CardTitle className="text-center text-xl font-semibold">Sign In</CardTitle>
              <CardDescription className="text-center">
                Choose your account type to continue
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="user" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="user" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    User
                  </TabsTrigger>
                  <TabsTrigger value="admin" className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Admin
                  </TabsTrigger>
                </TabsList>

                {/* User Login */}
                <TabsContent value="user" className="space-y-4 mt-6">
                  <form onSubmit={handleUserLogin} className="space-y-4">
                    <div>
                      <label htmlFor="user-email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                      </label>
                      <Input
                        id="user-email"
                        type="email"
                        placeholder="Enter your email"
                        value={userCredentials.email}
                        onChange={(e) => setUserCredentials({ ...userCredentials, email: e.target.value })}
                        required
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor="user-password" className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                      </label>
                      <div className="relative">
                        <Input
                          id="user-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={userCredentials.password}
                          onChange={(e) => setUserCredentials({ ...userCredentials, password: e.target.value })}
                          required
                          className="w-full pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-400" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input
                          id="user-remember"
                          type="checkbox"
                          className="h-4 w-4 text-brand-red-600 focus:ring-brand-red-500 border-gray-300 rounded"
                        />
                        <label htmlFor="user-remember" className="ml-2 block text-sm text-gray-700">
                          Remember me
                        </label>
                      </div>
                      <Link
                        to="/forgot-password"
                        className="text-sm text-brand-red-600 hover:text-brand-red-700"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-brand-red-600 hover:bg-brand-red-700 text-white font-semibold py-2.5"
                    >
                      Sign In as User
                    </Button>
                  </form>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">
                      Don't have an account?{" "}
                      <Link to="/register" className="text-brand-red-600 hover:text-brand-red-700 font-medium">
                        Sign up
                      </Link>
                    </p>
                  </div>
                </TabsContent>

                {/* Admin Login */}
                <TabsContent value="admin" className="space-y-4 mt-6">
                  <form onSubmit={handleAdminLogin} className="space-y-4">
                    <div>
                      <label htmlFor="admin-email" className="block text-sm font-medium text-gray-700 mb-1">
                        Admin Email
                      </label>
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="Enter admin email"
                        value={adminCredentials.email}
                        onChange={(e) => setAdminCredentials({ ...adminCredentials, email: e.target.value })}
                        required
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor="admin-password" className="block text-sm font-medium text-gray-700 mb-1">
                        Admin Password
                      </label>
                      <div className="relative">
                        <Input
                          id="admin-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter admin password"
                          value={adminCredentials.password}
                          onChange={(e) => setAdminCredentials({ ...adminCredentials, password: e.target.value })}
                          required
                          className="w-full pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-400" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
                      <p className="text-sm text-yellow-800">
                        <Shield className="h-4 w-4 inline mr-1" />
                        Admin access requires special permissions
                      </p>
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-brand-brown-600 hover:bg-brand-brown-700 text-white font-semibold py-2.5"
                    >
                      Sign In as Admin
                    </Button>
                  </form>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">
                      Need admin access?{" "}
                      <Link to="/contact" className="text-brand-brown-600 hover:text-brand-brown-700 font-medium">
                        Contact support
                      </Link>
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <div className="text-center">
            <Link
              to="/"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              ← Back to homepage
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
