"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle } from "lucide-react";

export function Reservation() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const input =
    "w-full bg-[#1a1209] border border-[#3a2c19] px-4 py-4 text-[#f5ede0] outline-none transition focus:border-[#c9973a]";

  return (
    <section
      id="reservation"
      className="
        relative
        overflow-hidden
        bg-[#0a0805]
        py-16
        lg:py-24
      "
    >
      {/* Background */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.08]
        "
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1687648431656-da99da578d50?w=1800)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div
          className="
            grid
            gap-12
            lg:grid-cols-2
          "
        >
          {/* LEFT */}

          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
          >
            <div className="mb-5 flex gap-3">
              <div className="w-10 h-px bg-[#c9973a]" />

              <span
                className="
                  text-[10px]
                  tracking-[0.3em]
                  text-[#c9973a]
                "
              >
                CONTACT US
              </span>
            </div>

            <h2
              className="
                mb-6
                font-serif
                text-5xl
                text-[#f5ede0]
              "
            >
              Get In <em className="text-[#c9973a]">Touch</em>
            </h2>

            <p
              className="
                mb-10
                leading-8
                text-[#9a836a]
              "
            >
              Questions, private events, group bookings, or simply want to say
              hello — our team would love to hear from you.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Phone,
                  title: "PHONE",
                  value: "+1 (212) 555-0192",
                },

                {
                  icon: Mail,
                  title: "EMAIL",
                  value: "hello@primestone.com",
                },

                {
                  icon: MapPin,
                  title: "LOCATION",
                  value: "245 Fifth Avenue, Manhattan",
                },
              ].map(({ icon: Icon, title, value }) => (
                <div
                  key={title}
                  className="
                      flex
                      gap-4
                      border
                      border-[#3a2c19]
                      bg-[#141008]
                      p-5
                    "
                >
                  <div
                    className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        border
                        border-[#c9973a]
                      "
                  >
                    <Icon
                      size={18}
                      className="
                          text-[#c9973a]
                        "
                    />
                  </div>

                  <div>
                    <p
                      className="
                          mb-1
                          text-[10px]
                          tracking-[0.18em]
                          text-[#c9973a]
                        "
                    >
                      {title}
                    </p>

                    <p
                      className="
                          text-[#9a836a]
                        "
                    >
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
          >
            <div
              className="
                border
                border-[#3a2c19]
                bg-[#141008]
                p-8
              "
            >
              {submitted ? (
                <div
                  className="
                    flex
                    flex-col
                    items-center
                    py-14
                    text-center
                  "
                >
                  <CheckCircle
                    size={60}
                    className="
                      mb-5
                      text-[#c9973a]
                    "
                  />

                  <h3
                    className="
                      mb-3
                      text-3xl
                      font-serif
                      text-[#f5ede0]
                    "
                  >
                    Message Sent
                  </h3>

                  <p
                    className="
                      text-[#9a836a]
                    "
                  >
                    Thank you for contacting us.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="
                    space-y-5
                  "
                >
                  <input
                    required
                    placeholder="Full Name"
                    className={input}
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                  />

                  <input
                    type="email"
                    required
                    placeholder="Email"
                    className={input}
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                  />

                  <input
                    placeholder="Phone"
                    className={input}
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value,
                      })
                    }
                  />

                  <textarea
                    rows={5}
                    placeholder="Write your message..."
                    className={`${input} resize-none`}
                    value={form.message}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        message: e.target.value,
                      })
                    }
                  />

                  <button
                    className="
                      w-full
                      bg-[#c9973a]
                      py-4
                      font-semibold
                      tracking-[0.18em]
                      text-black
                      transition
                      hover:bg-[#e8c06a]
                    "
                  >
                    SEND MESSAGE
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
