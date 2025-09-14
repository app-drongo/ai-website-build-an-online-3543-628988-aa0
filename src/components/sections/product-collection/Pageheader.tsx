'use client';
import { ChevronRight, Home, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Pageheader() {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handleSearch = () => {
    router.push('/products');
  };
  // ACTION_PLACEHOLDER_END

  // ACTION_PLACEHOLDER_START
  const handleFilter = () => {
    router.push('/products');
  };
  // ACTION_PLACEHOLDER_END

  return (
    <section className="bg-background border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 sm:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link
              href="/"
              className="hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Home className="size-4" />
              <span>Home</span>
            </Link>
            <ChevronRight className="size-4" />
            <Link href="/products" className="hover:text-foreground transition-colors">
              Collections
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-foreground font-medium">Handcrafted Engagement Rings</span>
          </nav>

          {/* Title and Description */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                Artisan Engagement Ring Collection
              </h1>
              <p className="text-lg text-muted-foreground">
                Discover 24 exquisite handcrafted engagement rings from our master jewelers. From
                vintage-inspired solitaires to modern halo designs, find the perfect symbol of your
                love story.
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2" onClick={handleFilter}>
                <Filter className="size-4" />
                Filter Styles
              </Button>
              <Button className="gap-2" onClick={handleSearch}>
                <Search className="size-4" />
                Find Ring
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-muted">
            <div className="flex items-center gap-2">
              <div className="size-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">24</span> Rings Available
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">$1,200-$8,500</span> price range
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">4.9★</span> Customer rating
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Free</span> Ring sizing included
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
