import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
    setErrors((current) => ({
      ...current,
      [name]: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {
      name: formData.name ? "" : "Name is required.",
      email: formData.email ? "" : "Email is required.",
      message: formData.message ? "" : "Message is required.",
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Message sent successfully 🚀");
        setFormData(initialForm);
      } else {
        alert(data.error || "Failed to send message ❌");
      }
    } catch (error) {
      alert("Error sending message ❌");
    }
  };

  return (
    <section className="py-24 px-6 lg:px-20 bg-surface-container-low" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-headline font-bold">Get In Touch</h2>
              <p className="text-on-surface-variant font-body text-lg">Let&apos;s build something amazing together. Reach out for collaborations or just to say hi.</p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 glass-card rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="material-symbols-outlined text-primary">mail</span>
                </div>
                <div>
                  <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Email Me</p>
                  <p className="text-lg font-headline font-bold">muhammadibnusetiawan1718@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 glass-card rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="material-symbols-outlined text-primary">location_on</span>
                </div>
                <div>
                  <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Location</p>
                  <p className="text-lg font-headline font-bold">Jakarta Area Metropolitan</p>
                </div>
              </div>
            </div>
          </div>
          <div className="glass-card p-10 rounded-3xl border border-outline-variant/30">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="font-label text-sm font-bold ml-1" htmlFor="name">
                  Name
                </label>
                <input
                  className="w-full bg-surface-container-high border-outline-variant/30 rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary/50 focus:border-primary text-on-surface transition-all"
                  id="name"
                  name="name"
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  type="text"
                  value={formData.name}
                />
                {errors.name ? <p className="text-xs text-error font-label ml-1">{errors.name}</p> : null}
              </div>
              <div className="space-y-2">
                <label className="font-label text-sm font-bold ml-1" htmlFor="email">
                  Email
                </label>
                <input
                  className="w-full bg-surface-container-high border-outline-variant/30 rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary/50 focus:border-primary text-on-surface transition-all"
                  id="email"
                  name="email"
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  type="email"
                  value={formData.email}
                />
                {errors.email ? <p className="text-xs text-error font-label ml-1">{errors.email}</p> : null}
              </div>
              <div className="space-y-2">
                <label className="font-label text-sm font-bold ml-1" htmlFor="message">
                  Message
                </label>
                <textarea
                  className="w-full bg-surface-container-high border-outline-variant/30 rounded-xl px-6 py-4 focus:ring-2 focus:ring-primary/50 focus:border-primary text-on-surface transition-all"
                  id="message"
                  name="message"
                  onChange={handleChange}
                  placeholder="How can I help you?"
                  required
                  rows="4"
                  value={formData.message}
                />
                {errors.message ? <p className="text-xs text-error font-label ml-1">{errors.message}</p> : null}
              </div>
              <button className="w-full bg-gradient-to-r from-primary to-secondary py-5 rounded-xl font-label font-bold text-on-surface hover:scale-[1.02] active:scale-95 transition-all shadow-lg hover:shadow-primary/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
