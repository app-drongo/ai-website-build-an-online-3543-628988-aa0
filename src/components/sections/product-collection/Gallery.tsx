'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Expand,
  Grid3x3,
  Heart,
  Star,
  ShoppingBag,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Gallery() {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handleShopNow = () => {
    router.push('/products');
  };
  const handleViewCollection = () => {
    router.push('/about');
  };
  // ACTION_PLACEHOLDER_END

  const collections = [
    {
      id: 1,
      title: 'Ethereal Rose Collection',
      category: 'Necklaces & Pendants',
      mainImage:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&h=600&fit=crop',
      ],
      specs: { pieces: 12, materials: 'Rose Gold, Pearls', handcrafted: true },
      priceRange: '$89 - $245',
      rating: 4.9,
      reviews: 127,
    },
    {
      id: 2,
      title: 'Moonstone Dreams',
      category: 'Rings & Bands',
      mainImage:
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop',
      ],
      specs: { pieces: 8, materials: 'Sterling Silver, Moonstone', handcrafted: true },
      priceRange: '$125 - $320',
      rating: 4.8,
      reviews: 89,
    },
    {
      id: 3,
      title: 'Vintage Bloom Earrings',
      category: 'Earrings & Studs',
      mainImage:
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=800&h=600&fit=crop',
      ],
      specs: { pieces: 15, materials: '14K Gold, Gemstones', handcrafted: true },
      priceRange: '$65 - $180',
      rating: 4.9,
      reviews: 203,
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Handcrafted Collections
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our exquisite artisan jewelry collections, each piece lovingly crafted with
            precious metals and ethically sourced gemstones
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map(collection => (
            <Card
              key={collection.id}
              className="group overflow-hidden hover:shadow-xl transition-shadow"
            >
              {/* Main Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={collection.mainImage}
                  alt={collection.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay with Gallery Count */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="absolute bottom-4 right-4 gap-2"
                    onClick={handleShopNow}
                  >
                    <Grid3x3 className="size-4" />
                    {collection.images.length} Photos
                  </Button>
                </div>

                {/* Quick View Button */}
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={handleShopNow}
                >
                  <Expand className="size-4" />
                </Button>

                {/* Price Badge */}
                <div className="absolute top-4 left-4">
                  <div className="bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="font-semibold text-sm">{collection.priceRange}</span>
                  </div>
                </div>

                {/* Wishlist Button */}
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute top-16 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={handleShopNow}
                >
                  <Heart className="size-4" />
                </Button>
              </div>

              {/* Collection Info */}
              <div className="p-4">
                <h3 className="font-semibold text-lg text-foreground mb-1">{collection.title}</h3>
                <div className="flex items-center gap-1 text-muted-foreground mb-3">
                  <ShoppingBag className="size-4" />
                  <span className="text-sm">{collection.category}</span>
                </div>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="size-4 fill-accent text-accent" />
                    <span className="text-sm font-medium">{collection.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({collection.reviews} reviews)
                  </span>
                </div>

                {/* Collection Specs */}
                <div className="space-y-1 text-sm text-muted-foreground mb-4">
                  <div className="flex justify-between">
                    <span>Pieces:</span>
                    <span className="font-medium">{collection.specs.pieces} unique designs</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Materials:</span>
                    <span className="font-medium">{collection.specs.materials}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Crafted:</span>
                    <span className="font-medium text-accent">Hand-forged</span>
                  </div>
                </div>

                {/* Thumbnail Preview */}
                <div className="mt-4 grid grid-cols-4 gap-1 mb-4">
                  {collection.images.slice(0, 4).map((img, idx) => (
                    <div
                      key={idx}
                      className="aspect-square rounded overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={handleShopNow}
                    >
                      <img
                        src={img}
                        alt={`${collection.title} ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={handleShopNow}>
                    Shop Now
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={handleViewCollection}>
                    View Details
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Button size="lg" variant="outline" onClick={handleShopNow}>
            Explore All Collections
          </Button>
        </div>
      </div>
    </section>
  );
}
