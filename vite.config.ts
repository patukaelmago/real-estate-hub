import PublicLayout from "@/components/layout/PublicLayout";
import { useState, useMemo } from "react";
import { useListProperties, ListPropertiesOperation } from "@workspace/api-client-react";
import PropertyCard from "@/components/PropertyCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function Propiedades() {
  const [search, setSearch] = useState("");
  const [operation, setOperation] = useState<"venta" | "alquiler" | "todos">("todos");
  const [type, setType] = useState<string>("todos");
  const [bedrooms, setBedrooms] = useState<string>("todos");
  const [maxPrice, setMaxPrice] = useState<number>(1000000);

  // Debounced search logic could be added, but for now we'll pass direct values
  const queryParams = useMemo(() => {
    return {
      status: "activo" as const,
      ...(search ? { search } : {}),
      ...(operation !== "todos" ? { operation: operation as ListPropertiesOperation } : {}),
      ...(type !== "todos" ? { type } : {}),
      ...(bedrooms !== "todos" ? { bedrooms: parseInt(bedrooms) } : {}),
      ...(maxPrice < 1000000 ? { maxPrice } : {}),
    };
  }, [search, operation, type, bedrooms, maxPrice]);

  const { data: properties, isLoading } = useListProperties(queryParams);

  const resetFilters = () => {
    setSearch("");
    setOperation("todos");
    setType("todos");
    setBedrooms("todos");
    setMaxPrice(1000000);
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Buscar</Label>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Barrio, calle, título..." 
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Operación</Label>
        <Select value={operation} onValueChange={(v: any) => setOperation(v)}>
          <SelectTrigger>
            <SelectValue placeholder="Cualquier operación" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Cualquier operación</SelectItem>
            <SelectItem value="venta">Venta</SelectItem>
            <SelectItem value="alquiler">Alquiler</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Tipo de Propiedad</Label>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger>
            <SelectValue placeholder="Cualquier tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Cualquier tipo</SelectItem>
            <SelectItem value="casa">Casa</SelectItem>
            <SelectItem value="departamento">Departamento</SelectItem>
            <SelectItem value="terreno">Terreno</SelectItem>
            <SelectItem value="local">Local</SelectItem>
            <SelectItem value="oficina">Oficina</SelectItem>
            <SelectItem value="galpon">Galpón</SelectItem>
            <SelectItem value="cochera">Cochera</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Dormitorios</Label>
        <Select value={bedrooms} onValueChange={setBedrooms}>
          <SelectTrigger>
            <SelectValue placeholder="Cualquier cantidad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Cualquier cantidad</SelectItem>
            <SelectItem value="1">1 o más</SelectItem>
            <SelectItem value="2">2 o más</SelectItem>
            <SelectItem value="3">3 o más</SelectItem>
            <SelectItem value="4">4 o más</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label>Precio Máximo</Label>
          <span className="text-sm font-medium">
            {maxPrice >= 1000000 ? "Sin límite" : `U$D ${maxPrice.toLocaleString('en-US')}`}
          </span>
        </div>
        <Slider 
          value={[maxPrice]} 
          min={10000} 
          max={1000000} 
          step={10000}
          onValueChange={([val]) => setMaxPrice(val)}
        />
      </div>

      <Button variant="outline" className="w-full" onClick={resetFilters}>
        <X className="mr-2 h-4 w-4" />
        Limpiar Filtros
      </Button>
    </div>
  );

  return (
    <PublicLayout>
      <div className="bg-muted/30 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">Catálogo de Propiedades</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Encuentre el espacio ideal. Utilice los filtros para refinar su búsqueda por zona, características y presupuesto.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-28 border rounded-xl p-6 bg-card">
              <h2 className="font-serif text-xl font-bold mb-6">Filtros</h2>
              <FilterPanel />
            </div>
          </aside>

          <main className="flex-1">
            {/* Mobile Filters */}
            <div className="lg:hidden mb-6 flex justify-between items-center">
              <div className="text-muted-foreground text-sm">
                {properties?.length || 0} resultados
              </div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    Filtros
                  </Button>
                </SheetTrigger>
                <SheetContent className="overflow-y-auto">
                  <SheetHeader className="mb-6">
                    <SheetTitle className="font-serif">Filtros de búsqueda</SheetTitle>
                  </SheetHeader>
                  <FilterPanel />
                </SheetContent>
              </Sheet>
            </div>

            <div className="hidden lg:block mb-6 text-muted-foreground">
              Mostrando <span className="font-medium text-foreground">{properties?.length || 0}</span> propiedades
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="h-[240px] w-full rounded-xl" />
                    <Skeleton className="h-6 w-2/3" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))
              ) : properties && properties.length > 0 ? (
                properties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                    <Search className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">No se encontraron resultados</h3>
                  <p className="text-muted-foreground">
                    Intente ajustar los filtros de búsqueda para ver más propiedades.
                  </p>
                  <Button variant="outline" className="mt-6" onClick={resetFilters}>
                    Limpiar Filtros
                  </Button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </PublicLayout>
  );
}
