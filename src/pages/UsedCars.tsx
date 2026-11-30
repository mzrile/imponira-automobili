import golfGti_1 from "@/assets/cars/vw-golf-8-gti-2020/1.jpg";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CarCard from "@/components/CarCard";
import SEO from "@/components/SEO";

// Car first images from their folders
import m440i_21 from "@/assets/cars/bmw-m440i/21.jpg";
import tiguan9 from "@/assets/cars/vw-tiguan/9.jpg";


// BMW M5 Competition image

// New cars images
import e300e_1 from "@/assets/cars/mercedes-e300e-amg/1.jpg";
import glb220d_1 from "@/assets/cars/mercedes-glb-220d/1.jpg";
import bmw840i_1 from "@/assets/cars/bmw-840i-xdrive-individual/1.jpg";
import bmw520d_1 from "@/assets/cars/bmw-520d-m-sport-pro-2024/1.jpg";

import octaviaFirst132_1 from "@/assets/cars/skoda-octavia-first-edition-132k/1.jpg";
import clioTce_1 from "@/assets/cars/renault-clio-tce/1.jpg";
import octaviaRsPlus_1 from "@/assets/cars/skoda-octavia-combi-rs-plus-2022/1.jpg";

import golf8Style_1 from "@/assets/cars/vw-golf-8-style-2025/1.jpg";
import troc4m_1 from "@/assets/cars/vw-t-roc-4motion-rline/1.jpg";
import trocRl_1 from "@/assets/cars/vw-t-roc-rline-114k/1.jpg";
import bmwX5_30d_1 from "@/assets/cars/bmw-x5-30d-xdrive-2016/1.jpg";
import audiA5_40_1 from "@/assets/cars/audi-a5-sportback-40tdi-sline/1.jpg";
import peugeot3008_1 from "@/assets/cars/peugeot-3008-gt-line-2023/1.jpg";
import peugeot2008_1 from "@/assets/cars/peugeot-2008-gt-line-2024/1.jpg";
import audiS3_1 from "@/assets/cars/audi-s3-sportback-2021/1.jpg";

// Brand logos
import bmwLogo from "@/assets/brands/bmw-new.png";
import mercedesLogo from "@/assets/brands/mercedes-new.png";
import volkswagenLogo from "@/assets/brands/volkswagen-new.png";
import skodaLogo from "@/assets/brands/skoda-new.png";
import audiLogo from "@/assets/brands/audi-new.png";
import peugeotLogo from "@/assets/brands/peugeot-new.png";
import renaultLogo from "@/assets/brands/renault-new.png";

const allCars = [
  { id: 17, slug: "mercedes-e300e-amg", image: e300e_1, brand: "Mercedes", model: "E300e AMG", year: 2025, mileage: 9000, fuelType: "Plug-in hibrid", price: 69900, brandLogo: mercedesLogo },
  { id: 30, slug: "bmw-840i-xdrive-individual", image: bmw840i_1, brand: "BMW", model: "840i xDrive Individual M-Sport", year: 2022, mileage: 108900, fuelType: "Benzin", price: 65990, brandLogo: bmwLogo },
  { id: 47, slug: "bmw-520d-m-sport-pro-2024", image: bmw520d_1, brand: "BMW", model: "520d M-Sport Pro", year: 2024, mileage: 13200, fuelType: "Dizel", price: 59990, priceDate: "15.11.2026.", brandLogo: bmwLogo },
  { id: 2, slug: "bmw-m440i-xdrive", image: m440i_21, brand: "BMW", model: "M440i xDrive", year: 2020, mileage: 92000, fuelType: "Benzin", price: 49990, brandLogo: bmwLogo },
  { id: 3, slug: "vw-tiguan-r-line", image: tiguan9, brand: "VW", model: "Tiguan 2.0 TDI DSG R-Line", year: 2024, mileage: 26900, fuelType: "Dizel", price: 42900, brandLogo: volkswagenLogo },
  { id: 19, slug: "mercedes-glb-220d-4matic", image: glb220d_1, brand: "Mercedes", model: "GLB 220d 4Matic", year: 2022, mileage: 85800, fuelType: "Dizel", price: 36900, brandLogo: mercedesLogo },
  { id: 48, slug: "audi-s3-sportback-2-0-tfsi-quattro", image: audiS3_1, brand: "Audi", model: "S3 Sportback 2.0 TFSI quattro", year: 2021, mileage: 105900, fuelType: "Benzin", price: 35490, priceDate: "15.11.2026.", brandLogo: audiLogo },
  { id: 42, slug: "vw-golf-8-2-0tdi-dsg-style", image: golf8Style_1, brand: "VW", model: "Golf 8 2.0 TDI DSG Style Redizajn", year: 2025, mileage: 25400, fuelType: "Dizel", price: 29290, priceDate: "02.10.2026.", brandLogo: volkswagenLogo },
  { id: 43, slug: "vw-t-roc-2-0tdi-4motion-dsg-r-line", image: troc4m_1, brand: "VW", model: "T-Roc 2.0 TDI 4Motion DSG R-Line", year: 2022, mileage: 104350, fuelType: "Dizel", price: 25490, priceDate: "02.10.2026.", brandLogo: volkswagenLogo },
  { id: 49, slug: "skoda-octavia-combi-rs-plus-2-0td-dsg", image: octaviaRsPlus_1, brand: "Škoda", model: "Octavia Combi RS Plus 2.0TDI DSG", year: 2022, mileage: 138000, fuelType: "Dizel", price: 25390, priceDate: "20.11.2026.", brandLogo: skodaLogo },
  { id: 44, slug: "vw-t-roc-2-0tdi-dsg-r-line", image: trocRl_1, brand: "VW", model: "T-Roc 2.0 TDI DSG R-Line", year: 2022, mileage: 114000, fuelType: "Dizel", price: 24990, priceDate: "02.10.2026.", brandLogo: volkswagenLogo },
  { id: 50, slug: "vw-golf-8-gti-dsg-2020", image: golfGti_1, brand: "VW", model: "Golf 8 GTI DSG", year: 2020, mileage: 90000, fuelType: "Benzin", price: 24990, priceDate: "26.11.2026.", brandLogo: volkswagenLogo },
  { id: 46, slug: "bmw-x5-30d-xdrive-2016", image: bmwX5_30d_1, brand: "BMW", model: "X5 30d xDrive", year: 2016, mileage: 202000, fuelType: "Dizel", price: 23490, priceDate: "08.10.2026.", brandLogo: bmwLogo },
  { id: 52, slug: "peugeot-3008-1-5-bluehdi-eat8-gt-line", image: peugeot3008_1, brand: "Peugeot", model: "3008 1.5 BlueHDi EAT8 GT Line Panorama", year: 2023, mileage: 39000, fuelType: "Dizel", price: 22990, priceDate: "30.11.2026.", brandLogo: peugeotLogo },
  { id: 51, slug: "peugeot-2008-1-2-gt-line-automatik", image: peugeot2008_1, brand: "Peugeot", model: "2008 1.2 GT Line Automatik", year: 2024, mileage: 29850, fuelType: "Benzin", price: 19990, priceDate: "30.11.2026.", brandLogo: peugeotLogo },
  { id: 36, slug: "skoda-octavia-combi-first-edition-2020", image: octaviaFirst132_1, brand: "Škoda", model: "Octavia Combi 2.0TDI First Edition", year: 2020, mileage: 132200, fuelType: "Dizel", price: 19790, brandLogo: skodaLogo },
  { id: 45, slug: "audi-a5-sportback-40tdi-s-line", image: audiA5_40_1, brand: "Audi", model: "A5 Sportback 40TDI S-Line", year: 2019, mileage: 232000, fuelType: "Dizel", price: 19290, priceDate: "02.10.2026.", brandLogo: audiLogo },
  { id: 38, slug: "renault-clio-edition-one-tce", image: clioTce_1, brand: "Renault", model: "Clio Edition One TCe Automatik", year: 2020, mileage: 121000, fuelType: "Benzin", price: 14290, brandLogo: renaultLogo },
];


const carsListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Ponuda polovnih vozila - ImpoNira Automobili",
  "description": "Kompletna ponuda kvalitetnih polovnih vozila",
  "itemListElement": allCars.map((car, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "item": {
      "@type": "Car",
      "name": `${car.brand} ${car.model}`,
      "vehicleModelDate": car.year.toString(),
      "mileageFromOdometer": {
        "@type": "QuantitativeValue",
        "value": car.mileage,
        "unitCode": "KMT"
      },
      "fuelType": car.fuelType,
      "offers": {
        "@type": "Offer",
        "price": car.price,
        "priceCurrency": "EUR"
      }
    }
  }))
};

const UsedCars = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Ponuda vozila - Kvalitetna polovna vozila"
        description="Pregledajte našu kompletnu ponudu kvalitetnih polovnih vozila. BMW, Mercedes, VW, Škoda - svi automobili s detaljnom dokumentacijom i garancijom kvalitete."
        keywords="polovna vozila, rabljeni automobili, BMW, Mercedes, Volkswagen, Škoda, uvoz automobila Hrvatska"
        url="https://imponira.eu/ponuda-vozila"
        jsonLd={carsListJsonLd}
      />
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold text-center mb-12 text-foreground">Ponuda vozila</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allCars.map((car) => (
            <CarCard key={car.id} {...car} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UsedCars;
