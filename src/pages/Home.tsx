import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroCarousel from "@/components/HeroCarousel";
import CarCard from "@/components/CarCard";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

// Car first images
import bmw840i_1 from "@/assets/cars/bmw-840i-xdrive-individual/1.jpg";
import bmw520d_1 from "@/assets/cars/bmw-520d-m-sport-pro-2024/1.jpg";
import audiS3_1 from "@/assets/cars/audi-s3-sportback-2021/1.jpg";
import golf8Style_1 from "@/assets/cars/vw-golf-8-style-2025/1.jpg";
import troc4m_1 from "@/assets/cars/vw-t-roc-4motion-rline/1.jpg";
import trocRl_1 from "@/assets/cars/vw-t-roc-rline-114k/1.jpg";
import peugeot3008_1 from "@/assets/cars/peugeot-3008-gt-line-2023/1.jpg";
import peugeot3008Black_1 from "@/assets/cars/peugeot-3008-gt-line-black-2024/1.jpg";
import peugeot3008Perla_1 from "@/assets/cars/peugeot-3008-gt-line-perla-bijela-2023/1.jpg";
import peugeot2008_1 from "@/assets/cars/peugeot-2008-gt-line-2024/1.jpg";

// Brand logos
import porscheLogo from "@/assets/brands/porsche-new.png";
import bmwLogo from "@/assets/brands/bmw-new.png";
import mercedesLogo from "@/assets/brands/mercedes-new.png";
import volkswagenLogo from "@/assets/brands/volkswagen-new.png";
import ferrariLogo from "@/assets/brands/ferrari-new.png";
import lamborghiniLogo from "@/assets/brands/lamborghini-new.png";
import skodaLogo from "@/assets/brands/skoda-new.png";
import audiLogo from "@/assets/brands/audi-new.png";
import peugeotLogo from "@/assets/brands/peugeot-new.png";
import renaultLogo from "@/assets/brands/renault-new.png";

const featuredCars = [
  { id: 30, slug: "bmw-840i-xdrive-individual", image: bmw840i_1, brand: "BMW", model: "840i xDrive Individual M-Sport", year: 2022, mileage: 108900, fuelType: "Benzin", price: 65990, brandLogo: bmwLogo },
  { id: 47, slug: "bmw-520d-m-sport-pro-2024", image: bmw520d_1, brand: "BMW", model: "520d M-Sport Pro", year: 2024, mileage: 13200, fuelType: "Dizel", price: 59990, priceDate: "15.11.2026.", brandLogo: bmwLogo },
  { id: 48, slug: "audi-s3-sportback-2-0-tfsi-quattro", image: audiS3_1, brand: "Audi", model: "S3 Sportback 2.0 TFSI quattro", year: 2021, mileage: 105900, fuelType: "Benzin", price: 34490, priceDate: "15.11.2026.", brandLogo: audiLogo },
  { id: 42, slug: "vw-golf-8-2-0tdi-dsg-style", image: golf8Style_1, brand: "VW", model: "Golf 8 2.0 TDI DSG Style Redizajn", year: 2025, mileage: 25400, fuelType: "Dizel", price: 29290, priceDate: "02.10.2026.", brandLogo: volkswagenLogo },
  { id: 43, slug: "vw-t-roc-2-0tdi-4motion-dsg-r-line", image: troc4m_1, brand: "VW", model: "T-Roc 2.0 TDI 4Motion DSG R-Line", year: 2022, mileage: 104350, fuelType: "Dizel", price: 25290, priceDate: "02.10.2026.", brandLogo: volkswagenLogo },
  { id: 44, slug: "vw-t-roc-2-0tdi-dsg-r-line", image: trocRl_1, brand: "VW", model: "T-Roc 2.0 TDI DSG R-Line", year: 2022, mileage: 114000, fuelType: "Dizel", price: 24290, priceDate: "02.10.2026.", brandLogo: volkswagenLogo },
  { id: 52, slug: "peugeot-3008-1-5-bluehdi-eat8-gt-line", image: peugeot3008_1, brand: "Peugeot", model: "3008 1.5 BlueHDi EAT8 GT Line Panorama", year: 2023, mileage: 39000, fuelType: "Dizel", price: 22990, priceDate: "30.11.2026.", brandLogo: peugeotLogo },
  { id: 53, slug: "peugeot-3008-1-5-bluehdi-eat8-gt-line-black-paket-2024", image: peugeot3008Black_1, brand: "Peugeot", model: "3008 1.5 BlueHDi EAT8 GT Line Black Paket", year: 2024, mileage: 39350, fuelType: "Dizel", price: 22990, priceDate: "06.12.2026.", brandLogo: peugeotLogo },
  { id: 54, slug: "peugeot-3008-1-5-bluehdi-eat8-gt-line-perla-bijela-2023", image: peugeot3008Perla_1, brand: "Peugeot", model: "3008 1.5 BlueHDi EAT8 GT Line Perla bijela", year: 2023, mileage: 32100, fuelType: "Dizel", price: 22990, priceDate: "06.12.2026.", brandLogo: peugeotLogo },
  { id: 51, slug: "peugeot-2008-1-2-gt-line-automatik", image: peugeot2008_1, brand: "Peugeot", model: "2008 1.2 GT Line Automatik", year: 2024, mileage: 29850, fuelType: "Benzin", price: 19990, priceDate: "30.11.2026.", brandLogo: peugeotLogo },
];


const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  "name": "ImpoNira Automobili",
  "description": "Vaš pouzdani partner za kupovinu kvalitetnih polovnih vozila",
  "url": "https://imponira.eu",
  "logo": "https://imponira.eu/logo.png",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Ivana Šimunovića 11/1",
    "addressLocality": "Sesvete",
    "postalCode": "10360",
    "addressCountry": "HR"
  },
  "telephone": "+385912666668",
  "email": "info@imponira.eu",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "16:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "08:00",
      "closes": "13:00"
    }
  ],
  "priceRange": "€€",
  "areaServed": {
    "@type": "Country",
    "name": "Croatia"
  }
};

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="ImpoNira Automobili - Uvoz i prodaja kvalitetnih polovnih vozila"
        description="ImpoNira Automobili - Vaš pouzdani partner za kupovinu kvalitetnih polovnih vozila u Hrvatskoj. Širok izbor BMW, Mercedes, Audi, VW vozila s garancijom kvalitete."
        url="https://imponira.eu"
        jsonLd={organizationJsonLd}
      />
      <Header />
      
      <HeroCarousel />

      <main className="container mx-auto px-4 py-16">
        <section className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Novo u ponudi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <CarCard key={car.id} {...car} />
            ))}
          </div>
        </section>

        <section className="mb-20">
          <div className="bg-card border border-border p-12 rounded-lg max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center text-foreground">O nama</h2>
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed text-lg">
                Dobro došli na web stranicu Imponira Automobili - Vašeg pouzdanog partnera za kupovinu kvalitetnih rabljenih vozila.
                S dugogodišnjim iskustvom u automobilskoj industriji, ponosimo se što možemo pružiti vrhunsku uslugu i najkvalitetnija vozila na tržištu.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Naša misija je da vam pomognemo da pronađete savršeno vozilo koje odgovara vašim potrebama i budžetu. 
                Svako vozilo u našoj ponudi je pažljivo odabrano i provjereno kako bismo osigurali najviše standarde.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Zašto odabrati nas? Transparentnost, kvaliteta i profesionalnost su temelji našeg poslovanja.
                Nudimo detaljnu dokumentaciju o svakom vozilu i profesionalne savjete koji će vam pomoći da donesete najbolju odluku.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Bilo da tražite sportski automobil, luksuzni sedan ili praktični obiteljski automobil, naš tim stručnjaka je tu da vam pomogne u svakom koraku procesa kupnje.
                Vjerujemo u izgradnju dugoročnih odnosa s našim klijentima temeljenih na povjerenju i zadovoljstvu.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Posjetite nas i uvjerite se sami u kvalitetu naše ponude. Radujemo se što ćemo vam pomoći pronaći automobil vaših snova!
              </p>
            </div>
          </div>
        </section>

        <section className="text-center mb-20">
          <Link to="/ponuda-vozila">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg">
              Ponuda vozila
            </Button>
          </Link>
        </section>

        <section className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
            {[
              { name: "Mercedes-Benz", logo: mercedesLogo },
              { name: "BMW", logo: bmwLogo },
              { name: "Audi", logo: audiLogo },
              { name: "Volkswagen", logo: volkswagenLogo },
              { name: "Porsche", logo: porscheLogo },
              { name: "Ferrari", logo: ferrariLogo },
              { name: "Lamborghini", logo: lamborghiniLogo },
              { name: "Škoda", logo: skodaLogo },
            ].map((brand) => (
              <div 
                key={brand.name} 
                className="flex items-center justify-center p-6 hover:scale-110 transition-transform duration-300"
              >
                <img 
                  src={brand.logo} 
                  alt={`${brand.name} logo`} 
                  className="h-16 md:h-20 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </section>

      </main>

      <section className="mb-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Lokacija</h2>
        <div className="text-center mb-6">
          <p className="text-lg text-foreground font-medium">Ivana Šimunovića 11/1</p>
          <p className="text-muted-foreground">10360 Sesvete, Hrvatska</p>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2780.8!2d16.1166!3d45.8286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4766a76f89e3e16b%3A0x1234567890abcdef!2sIvana%20%C5%A0imunovi%C4%87a%2011%2C%2010360%20Sesvete!5e0!3m2!1shr!2shr!4v1704200000000!5m2!1shr!2shr"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lokacija - Imponira Automobili"
        />
      </section>

      <Footer />
    </div>
  );
};

export default Home;
