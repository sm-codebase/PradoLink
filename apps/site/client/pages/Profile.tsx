import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { User, Heart, Package, CreditCard, Settings, ArrowLeft, Edit } from "lucide-react";
import { Link } from "react-router-dom";

export default function Profile() {
  const favoriteProducts = [
    {
      id: 1,
      name: "Air Max Runner",
      price: "$129.99",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      name: "Urban High-Top",
      price: "$149.99",
      image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      name: "Sport Performance",
      price: "$199.99",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
  ];

  const recentOrders = [
    {
      id: "ORD-001",
      date: "2024-01-15",
      status: "Delivered",
      total: "$129.99",
      items: 1
    },
    {
      id: "ORD-002",
      date: "2024-01-10",
      status: "In Transit",
      total: "$299.98",
      items: 2
    },
    {
      id: "ORD-003",
      date: "2024-01-05",
      status: "Processing",
      total: "$89.99",
      items: 1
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
                  <User className="h-8 w-8 text-brand-red-600" />
                  My Profile
                </h1>
                <p className="text-gray-600 mt-2">
                  Manage your account, orders, and preferences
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Information */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Personal Information
                  </CardTitle>
                  <CardDescription>
                    Update your account details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center mb-6">
                    <div className="w-24 h-24 bg-brand-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <User className="h-12 w-12 text-brand-red-600" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Change Photo
                    </Button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <Input defaultValue="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <Input defaultValue="john.doe@example.com" type="email" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <Input defaultValue="+1 (555) 123-4567" />
                  </div>
                  <Button className="w-full bg-brand-red-600 hover:bg-brand-red-700">
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Recent Orders
                  </CardTitle>
                  <CardDescription>
                    Track your recent purchases
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">Order {order.id}</p>
                          <p className="text-sm text-gray-600">{order.date} • {order.items} item(s)</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{order.total}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                            order.status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Orders
                  </Button>
                </CardContent>
              </Card>

              {/* Favorite Products */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Favorite Products
                  </CardTitle>
                  <CardDescription>
                    Your saved items and wishlist
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {favoriteProducts.map((product) => (
                      <div key={product.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-32 object-cover"
                        />
                        <div className="p-3">
                          <h4 className="font-medium text-sm">{product.name}</h4>
                          <p className="text-brand-red-600 font-semibold">{product.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Favorites
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Account Settings
                  </CardTitle>
                  <CardDescription>
                    Manage your account preferences
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Button variant="outline" className="justify-start">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Payment Methods
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Package className="h-4 w-4 mr-2" />
                      Shipping Addresses
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Settings className="h-4 w-4 mr-2" />
                      Preferences
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Heart className="h-4 w-4 mr-2" />
                      Notifications
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Placeholder Notice */}
          <div className="mt-8 text-center p-8 bg-white rounded-lg border-2 border-dashed border-gray-300">
            <User className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Profile Customization Coming Soon
            </h3>
            <p className="text-gray-600 mb-4 max-w-md mx-auto">
              This is a placeholder profile page. Additional customization features and settings can be added based on your requirements.
            </p>
            <p className="text-sm text-gray-500">
              Continue prompting to add more profile features and user customization options.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
