import etdcoLogo from "../../assets/clients/etdco.png";
import ngurdotoLogo from "../../assets/clients/ngurdoto.png";
import lisheLogo from "../../assets/clients/lishe-na-loy.png";
import almuntazirLogo from "../../assets/clients/almuntazir.png";

function OurClients() {
  const clients = [
    {
      name: "Ngurdoto Villas, Arusha",
      logo: ngurdotoLogo,
    },
    {
      name: "ETDCO Tanzania",
      logo: etdcoLogo,
    },
    {
      name: "Lishe Na Loy Company Ltd",
      logo: lisheLogo,
    },
    {
      name: "Almuntazir International School",
      logo: almuntazirLogo,
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* Section Title */}
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#F2994A]">
            Trusted Partnerships
          </span>

          <h2 className="mt-4 text-5xl font-bold text-[#0C4059]">
            Our Clients
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            Proudly serving organizations and businesses with reliable
            electrical, energy, and security solutions.
          </p>
        </div>

        {/* Client Logos */}
        <div className="grid grid-cols-2 items-center gap-x-12 gap-y-16 md:grid-cols-4">
          {clients.map((client) => (
            <div
              key={client.name}
              className="group flex min-h-30 items-center justify-center"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-24 max-w-45 object-contain grayscale opacity-70 transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default OurClients;

