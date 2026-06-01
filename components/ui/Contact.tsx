export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-zinc-100 py-24"
    >
      <div className="max-w-4xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center text-zinc-900">
          Let's Discuss Your Project
        </h2>

        <p className="text-center text-zinc-600 mt-6 max-w-2xl mx-auto">
          Need support with Beckhoff PLC programming,
          TwinCAT development, machine integration,
          robotics or bespoke industrial software?
        </p>

        <form className="mt-12 space-y-6">

          <input
            type="text"
            placeholder="Name"
            className="w-full bg-white border border-zinc-300 p-4 rounded-lg"
          />

          <input
            type="text"
            placeholder="Company"
            className="w-full bg-white border border-zinc-300 p-4 rounded-lg"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full bg-white border border-zinc-300 p-4 rounded-lg"
          />

          <input
            type="text"
            placeholder="Phone"
            className="w-full bg-white border border-zinc-300 p-4 rounded-lg"
          />

          <textarea
            rows={6}
            placeholder="Tell us about your project..."
            className="w-full bg-white border border-zinc-300 p-4 rounded-lg"
          />

          <button
            type="submit"
            className="bg-[#04142C] hover:bg-[#0A2248] text-white px-8 py-4 rounded-lg font-semibold transition"
          >
            Send Enquiry
          </button>

        </form>

      </div>
    </section>
  )
}