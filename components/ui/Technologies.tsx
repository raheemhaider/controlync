export default function Technologies() {
  const technologies = [
  { name: "Beckhoff", image: "/tech/beckhoff.png" },
  { name: "TwinCAT 3", image: "/tech/twincat3.png" },
  { name: "EtherCAT", image: "/tech/ethercat.png" },
  { name: "TwinSAFE", image: "/tech/twinsafe.png" },
  { name: "C#", image: "/tech/csharp.png" },
  { name: "WPF", image: "/tech/wpf.png" },
  { name: "SQL Server", image: "/tech/sql.png" },
  { name: "OPC UA", image: "/tech/opc.png" },
  { name: "Modbus TCP/IP", image: "/tech/modbus.png" },
  { name: "REST APIs", image: "/tech/restapi.png" },
  { name: "Rockwell", image: "/tech/rockwell.png" },
  { name: "Universal Robots", image: "/tech/ur.png" },
  { name: "ABB Robots", image: "/tech/abb-logo.png" },
]
  

  return (
    <section className="bg-gradient-to-b from-[#04142C] to-[#071E3D] py-12">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-center text-red-500 font-semibold tracking-[0.2em] uppercase mb-10">
          Technologies We Work With
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-0 border border-white/10">

          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="border border-white/10 flex flex-col items-center justify-center py-8 px-4 hover:bg-white/5 transition"
            >
              <img
                src={tech.image}
                alt={tech.name}
                className="h-12 w-auto object-contain"
              />

              <span className="text-white text-sm mt-4">
                {tech.name}
              </span>
            </div>
          ))}

        </div>

      </div>
    </section>
  )
}