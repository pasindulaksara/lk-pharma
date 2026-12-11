
const suppliers = [
    { name: "Abbexa", logo: "Abbexa.png" },
    { name: "Abbott", logo: "Abbott.png" },
    { name: "Abcam", logo: "Abcam.png" },
    { name: "Air Science", logo: "Airscience.png" },
    { name: "Arco", logo: "Arco.png" },
    { name: "BioLogix", logo: "Biologics.png" },
    { name: "Bio-Techne", logo: "BioTechne.png" },
    // { name: "BioLegend", logo: "BLlogo.png" },
    { name: "Fisher Scientific", logo: "Fisher.png" },
    { name: "GenScript", logo: "Gen.png" },
    { name: "Gilson", logo: "Gilson.png" },
    { name: "IDT", logo: "IDT.png" },
    { name: "InBios", logo: "InBios.jpg" },
    { name: "ISOLAB", logo: "Isolab.png" },
    { name: "NEST", logo: "Nest.PNG" },
    { name: "Promega", logo: "Promega.png" },
    { name: "Proteintech", logo: "ProteinTech.png" },
    { name: "QIAGEN", logo: "Qiagen.png" },
    { name: "SD Biosensor", logo: "SDBiodensor.png" },
    { name: "Sigma-Aldrich", logo: "SigmaA.png" },
    { name: "Merck MilliporeSigma", logo: "SigmaM.jpg" },
    { name: "Thermo Fisher", logo: "Thermo.png" },
  ];
  
  export default function OurSuppliers() {
    return (
      <section className="bg-white py-16 md:py-20">
        <div className="container-site">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
              OUR GLOBAL NETWORK
            </span>
  
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-heading md:text-4xl">
              Discover Our Suppliers
            </h2>
  
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
              Explore leading global brands supporting laboratory
              research, diagnostics and scientific innovation.
            </p>
          </div>
  
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {suppliers.map((supplier) => (
              <div
                key={supplier.name}
                className="
                  group flex h-28 items-center justify-center
                  rounded-xl border border-slate-200/80
                  bg-white p-5
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:border-slate-300
                  hover:shadow-[0_10px_30px_-15px_rgba(15,23,42,0.15)]
                "
                title={supplier.name}
              >
                <img
                  src={`/images/suppliers/${supplier.logo}`}
                  alt={`${supplier.name} logo`}
                  loading="lazy"
                  decoding="async"
                  className="
                    max-h-16 max-w-full object-contain
                    transition-transform duration-300
                    group-hover:scale-105
                  "
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  