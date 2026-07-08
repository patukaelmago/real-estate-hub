import { Link } from "wouter";
import { formatPrice, formatArea } from "@/lib/utils";
import { Property } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Maximize, MapPin, Car } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function PropertyCard({ property }: { property: Property }) {
  const primaryImage = property.images.find(img => img.isPrimary) || property.images[0];
  const imageUrl = primaryImage ? primaryImage.url : "https://placehold.co/600x400/e2e8f0/64748b?text=Sin+Imagen";

  return (
    <Card className="group overflow-hidden rounded-xl border-border/50 bg-card transition-all hover:shadow-lg hover:border-primary/20">
      <Link href={`/propiedades/${property.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden cursor-pointer">
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm shadow-sm uppercase tracking-wide text-[10px]">
              {property.operation}
            </Badge>
            <Badge variant="secondary" className="bg-background/90 text-foreground backdrop-blur-sm shadow-sm uppercase tracking-wide text-[10px]">
              {property.type}
            </Badge>
          </div>
          <img
            src={imageUrl}
            alt={property.title}
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>

      <CardContent className="p-5">
        <div className="mb-2">
          <p className="text-2xl font-serif font-bold text-primary">
            {formatPrice(property.price, property.currency)}
          </p>
        </div>
        
        <Link href={`/propiedades/${property.id}`} className="block mb-2">
          <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
            {property.title}
          </h3>
        </Link>

        <div className="flex items-center text-muted-foreground text-sm mb-4">
          <MapPin className="mr-1 h-4 w-4 shrink-0" />
          <span className="truncate">{property.neighborhood}, {property.city}</span>
        </div>

        <div className="grid grid-cols-4 gap-2 pt-4 border-t border-border/50 text-muted-foreground">
          {property.bedrooms != null && (
            <div className="flex items-center gap-1.5" title="Dormitorios">
              <Bed className="h-4 w-4" />
              <span className="text-sm font-medium">{property.bedrooms}</span>
            </div>
          )}
          {property.bathrooms != null && (
            <div className="flex items-center gap-1.5" title="Baños">
              <Bath className="h-4 w-4" />
              <span className="text-sm font-medium">{property.bathrooms}</span>
            </div>
          )}
          {property.garages != null && property.garages > 0 && (
            <div className="flex items-center gap-1.5" title="Cocheras">
              <Car className="h-4 w-4" />
              <span className="text-sm font-medium">{property.garages}</span>
            </div>
          )}
          {(property.coveredArea != null || property.totalArea != null) && (
            <div className="flex items-center gap-1.5" title="Superficie">
              <Maximize className="h-4 w-4" />
              <span className="text-sm font-medium">{property.totalArea || property.coveredArea}m²</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
