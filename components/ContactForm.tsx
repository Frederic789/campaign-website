"use client";
import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Submitting...");

    const res = await fetch("/api/submit-form", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setStatus("Thank you for joining the campaign!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } else {
      setStatus("Something went wrong.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <input
        name="name"
        placeholder="Full Name"
        className="border p-3 rounded-lg"
        onChange={handleChange}
        value={formData.name}
      />

      <input
        name="email"
        placeholder="Email Address"
        type="email"
        className="border p-3 rounded-lg"
        onChange={handleChange}
        value={formData.email}
      />

      <input
        name="phone"
        placeholder="Phone Number"
        type="tel"
        className="border p-3 rounded-lg"
        onChange={handleChange}
        value={formData.phone}
      />

      <textarea
        name="message"
        placeholder="How would you like to help?"
        className="border p-3 rounded-lg"
        rows={4}
        onChange={handleChange}
        value={formData.message}
      ></textarea>

      <button
        type="submit"
        className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
      >
        Volunteer Now
      </button>

      {status && <p>{status}</p>}
    </form>
  );
}