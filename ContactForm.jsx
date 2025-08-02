import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return <div className="p-6 text-emerald-600 font-bold">Thank you, {formData.name}! We’ll get back to you soon.</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto bg-emerald-950 p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-white">Contact Us</h2>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full bg-white border p-2 mb-4 rounded"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        className="w-full bg-white border p-2 mb-4 rounded"
        required
      />
      <textarea
        name="message"
        placeholder="Your Message"
        value={formData.message}
        onChange={handleChange}
        className="w-full bg-white border p-2 mb-4 rounded"
        required
      ></textarea>
      <button type="submit" className="bg-white text-emerald-950 px-4 py-2 rounded hover:bg-emerald-600">
        Send
      </button>
    </form>
  );
}
// This ContactForm component allows users to submit their contact information and message, displaying a thank you message upon submission.
//use of useState to manage form data and submission state, with a simple form layout and styling.