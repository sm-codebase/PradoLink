import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Users, Package, BarChart3, Settings, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const dashboardCards = [
    {
      title: "Users",
      description: "Manage user accounts and permissions",
      icon: Users,
      count: "1,234",
      color: "text-blue-600"
    },
    {
      title: "Products",
      description: "Inventory and product management",
      icon: Package,
      count: "456",
      color: "text-green-600"
    },
    {
      title: "Analytics",
      description: "Sales reports and insights",
      icon: BarChart3,
      count: "89%",
      color: "text-purple-600"
    },
    {
      title: "Settings",
      description: "System configuration",
      icon: Settings,
      count: "12",
      color: "text-orange-600"
    }
  ];

  return (
    <Layout>
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-display font-bold text-gray-900 flex items-center gap-3">
                  <Shield className="h-8 w-8 text-brand-brown-600" />
                  Admin Dashboard
                </h1>
                <p className="text-gray-600 mt-2">
                  Welcome to the STRIDE admin panel. Manage your store from here.
                </p>
              </div>
              <Link to="/login">
                <Button variant="outline" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Login
                </Button>
              </Link>
            </div>
          </div>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {dashboardCards.map((card, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {card.title}
                  </CardTitle>
                  <card.icon className={`h-4 w-4 ${card.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{card.count}</div>
                  <p className="text-xs text-muted-foreground">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Placeholder Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest updates and system events
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">New user registration</p>
                      <p className="text-sm text-gray-600">john.doe@example.com</p>
                    </div>
                    <span className="text-sm text-gray-500">2 min ago</span>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Product updated</p>
                      <p className="text-sm text-gray-600">Air Max Runner - Price changed</p>
                    </div>
                    <span className="text-sm text-gray-500">1 hour ago</span>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Order completed</p>
                      <p className="text-sm text-gray-600">Order #12345 - $299.99</p>
                    </div>
                    <span className="text-sm text-gray-500">3 hours ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Frequently used administrative tasks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Add New User
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Package className="h-4 w-4 mr-2" />
                    Add New Product
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Sales Report
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Settings className="h-4 w-4 mr-2" />
                    System Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Placeholder Notice */}
          <div className="mt-8 text-center p-8 bg-white rounded-lg border-2 border-dashed border-gray-300">
            <Shield className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Dashboard Under Construction
            </h3>
            <p className="text-gray-600 mb-4 max-w-md mx-auto">
              This is a placeholder admin dashboard. The full functionality can be implemented based on your specific requirements.
            </p>
            <p className="text-sm text-gray-500">
              Continue prompting to add more features and functionality to this admin panel.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
