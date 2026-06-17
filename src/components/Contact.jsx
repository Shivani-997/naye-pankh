function Contact() {
  return (
    <section id="contact" className="py-16 px-6 text-center bg-gray-100 dark:bg-gray-800">
      
      <h2 className="text-3xl font-bold mb-8 text-green-600">
        Contact Us
      </h2>

      <form className="max-w-md mx-auto flex flex-col gap-4">
        
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded border dark:bg-gray-900 dark:text-white"
        />

        <input
          type="email"
          placeholder="Email"
          className="p-3 rounded border dark:bg-gray-900 dark:text-white"
        />

        <textarea
          placeholder="Message"
          rows="4"
          className="p-3 rounded border dark:bg-gray-900 dark:text-white"
        ></textarea>

        <button className="bg-green-600 text-white py-3 rounded hover:bg-green-700">
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;