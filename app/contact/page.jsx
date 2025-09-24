export default function ContactPage() {
  return (
    <section className="container py-12 space-y-8 text-center">
      <h1 className="text-3xl font-bold">Contact Us</h1>
      <p className="max-w-2xl mx-auto text-neutral-600">
        Have questions, feedback, or need help? We’d love to hear from you.
        Reach out to us using the form below or connect via email.
      </p>

      <div className="space-y-2 text-neutral-700 dark:text-neutral-300">
        <p>
          Email:{" "}
          <a href="mailto:support@myshop.com" className="underline">
            support@myshop.com
          </a>
        </p>
        <p>
          Phone:{" "}
          <a href="tel:+1234567890" className="underline">
            +1 (234) 567-890
          </a>
        </p>
        <p>Address: 123 Market Street, New Delhi, India</p>
      </div>

      <form className="max-w-md mx-auto space-y-4 text-left">
        <div>
          <label className="block mb-1 text-sm font-medium">Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block mb-1 text-sm font-medium">Email</label>
          <input
            type="email"
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="block mb-1 text-sm font-medium">Message</label>
          <textarea
            className="w-full px-3 py-2 border rounded-lg"
            rows="4"
            placeholder="Your message"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
