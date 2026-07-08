import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="space-y-4">
            <span className="font-serif text-2xl font-bold tracking-tight">Inmobiliaria</span>
            <p className="text-primary-foreground/70 text-sm max-w-xs">
              Propiedades exclusivas y un servicio personalizado en Rosario, Santa Fe. Confianza y trayectoria a su disposición.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-primary-foreground/70 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="/propiedades" className="hover:text-white transition-colors">Propiedades</Link></li>
              <li><Link href="/nosotros" className="hover:text-white transition-colors">Sobre Nosotros</Link></li>
              <li><Link href="/contacto" className="hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Propiedades</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/propiedades?operation=venta" className="hover:text-white transition-colors">Venta</Link></li>
              <li><Link href="/propiedades?operation=alquiler" className="hover:text-white transition-colors">Alquiler</Link></li>
              <li><Link href="/propiedades?type=casa" className="hover:text-white transition-colors">Casas</Link></li>
              <li><Link href="/propiedades?type=departamento" className="hover:text-white transition-colors">Departamentos</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0" />
                <span>Bv. Oroño 1234<br/>S2000 Rosario, Santa Fe</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0" />
                <span>+54 9 341 300-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0" />
                <span>contacto@inmobiliariarosario.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} Inmobiliaria Rosario. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
