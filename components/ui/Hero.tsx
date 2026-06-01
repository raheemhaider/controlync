export default function Hero() {
  return (
    <>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 items-center">

          {/* Left Side */}
          <div className="px-8 lg:px-12 py-20">

            <h1 className="text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-[#111827]">
              Automation.
              <br />
              Software.
              <br />
              <span className="text-red-600">
                Success.
              </span>
            </h1>

            <p className="mt-8 text-xl text-zinc-600 leading-relaxed max-w-xl">
              We deliver Beckhoff automation, TwinCAT development
              and bespoke industrial software solutions that help
              manufacturers improve efficiency, visibility and control.
            </p>

            <div className="flex gap-4 mt-10">

              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-md font-medium transition">
                Our Services
              </button>

              <button className="border border-zinc-300 hover:bg-zinc-100 px-8 py-4 rounded-md font-medium transition">
                Contact Us
              </button>

            </div>

          </div>

          {/* Right Side Image */}
          <div className="h-full">

            <img
              src="/hero.png"
              alt="Industrial Automation"
              className="w-full h-full object-cover"
            />

          </div>

        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-white border-t border-b">

        <div className="max-w-7xl mx-auto px-8 py-8">

          <div className="grid lg:grid-cols-4 gap-8">

            <div>
              <h3 className="font-semibold text-lg">
                Smart Automation
              </h3>

              <p className="text-zinc-600 mt-2">
                Beckhoff and TwinCAT solutions that perform.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Bespoke Software
              </h3>

              <p className="text-zinc-600 mt-2">
                C#, WPF and SQL applications built for you.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Data Driven
              </h3>

              <p className="text-zinc-600 mt-2">
                Turn your production data into insight and action.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Reliable Support
              </h3>

              <p className="text-zinc-600 mt-2">
                Long-term support you can count on.
              </p>
            </div>

          </div>

        </div>

      </section>
    </>
  )
}