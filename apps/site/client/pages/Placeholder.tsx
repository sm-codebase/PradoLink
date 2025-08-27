import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface PlaceholderProps {
  title?: string;
  description?: string;
}

export default function Placeholder({ title, description }: PlaceholderProps) {
  const location = useLocation();
  const pageName = title || location.pathname.replace('/', '').charAt(0).toUpperCase() + location.pathname.slice(2);
  const pageDesc = description || `The ${pageName.toLowerCase()} page is coming soon.`;

  return (
    <Layout>
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Card className="max-w-md w-full text-center">
          <CardHeader>
            <div className="mx-auto mb-4">
              <Construction className="h-16 w-16 text-gray-400" />
            </div>
            <CardTitle className="text-2xl font-display font-bold text-gray-900">
              {pageName} Page
            </CardTitle>
            <CardDescription className="text-gray-600">
              {pageDesc}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500 mb-6">
              This page is currently under development. Continue prompting to add specific content and functionality for this section.
            </p>
            <div className="space-y-3">
              <Link to="/">
                <Button className="w-full bg-brand-red-600 hover:bg-brand-red-700">
                  Go to Homepage
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" className="w-full">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Login
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
