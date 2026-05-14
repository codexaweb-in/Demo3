import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="w-full bg-gradient-to-b from-black via-gray-950 to-black py-20 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-start">

        {/* Left Content */}
        <div>
          <p className="text-yellow-400 uppercase tracking-[5px] font-semibold mb-4">
            Contact Us
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Let’s Connect <br />
            <span className="text-red-400">For Global Trade</span>
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed mt-6">
            Reach out to us for export inquiries, bulk orders,
            partnerships, or shipment details. We’re ready to
            deliver premium quality litchis worldwide 🍒
          </p>

          {/* Contact Info */}
          <div className="mt-10 space-y-6">

            <div className="flex items-center gap-5 bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-red-500/10 transition duration-300">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-red-500/15 text-red-400">
                <Phone size={26} />
              </div>

              <div>
                <h3 className="text-white text-lg font-semibold">
                  Call Us
                </h3>

                <p className="text-gray-400">
                  +91 9xxxxxxxxxx
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-red-500/10 transition duration-300">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-red-500/15 text-red-400">
                <Mail size={26} />
              </div>

              <div>
                <h3 className="text-white text-lg font-semibold">
                  Email Address
                </h3>

                <p className="text-gray-400 break-all">
                  xxxxxxxxx@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5 bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-red-500/10 transition duration-300">
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-red-500/15 text-red-400 shrink-0">
                <MapPin size={26} />
              </div>

              <div>
                <h3 className="text-white text-lg font-semibold">
                  Location
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  India
                </p>
              </div>
            </div>
          </div>


        </div>

        {/* Contact Form */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:py-18 shadow-2xl backdrop-blur-xl">

          <h2 className="text-3xl font-bold text-white mb-8">
            Send Message
          </h2>

          <form className="space-y-6">

            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-500 outline-none focus:border-red-400 transition"
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-500 outline-none focus:border-red-400 transition"
              />
            </div>

            <div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-500 outline-none focus:border-red-400 transition"
              />
            </div>

            <div>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-500 outline-none focus:border-red-400 transition resize-none"
              ></textarea>
            </div>

            <button className="w-full bg-red-500 hover:bg-red-400 text-white py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-3 shadow-xl hover:scale-[1.02] transition duration-300">
              <Send size={22} />
              Send Message
            </button>
          </form>
        </div>
      </div>
      <div className="mt-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-[500px]">
        <iframe
          title="location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15281533.209975474!2d72.10711966063!3d20.757153828147246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1778740932767!5m2!1sen!2sin"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;