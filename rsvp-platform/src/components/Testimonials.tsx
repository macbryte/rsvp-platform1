'use client';

import React from 'react';
import { motion } from 'framer-motion';

type Testimonial = {
  id: number;
  quote: string;
  author: string;
  role: string;
  event: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Elegant RSVP transformed our charity gala planning process. The sophisticated design impressed our donors, and the response tracking saved us countless hours of work.",
    author: "Katherine Reynolds",
    role: "Event Director",
    event: "Annual Charity Gala"
  },
  {
    id: 2,
    quote: "I can't imagine planning our corporate events without this platform now. The analytics provided valuable insights that helped us improve engagement at every subsequent event.",
    author: "Marcus Chen",
    role: "Corporate Events Manager",
    event: "Tech Leadership Summit"
  },
  {
    id: 3,
    quote: "The attention to detail in this platform is remarkable. Our wedding planning was seamless, and our guests commented on how beautiful and easy-to-use the invitations were.",
    author: "Elena & Thomas Wright",
    role: "Newlyweds",
    event: "Wedding Celebration"
  }
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-gray-800 mb-4">What Our Clients Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover how Elegant RSVP has helped event planners and hosts create memorable experiences 
            with our premium invitation and guest management platform.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className="card p-8 flex flex-col h-full"
              variants={itemVariants}
            >
              <div className="mb-6">
                <svg width="45" height="36" className="text-accent/20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.415.43c-2.523 0-4.75 1.173-6.682 3.518C4.8 6.294 3.863 9.54 3.863 13.69c0 6.126 1.955 11.276 5.866 15.45 3.91 4.175 8.453 6.262 13.63 6.262 5.086 0 9.446-2.225 13.084-6.673 3.638-4.45 5.458-10.149 5.458-17.098 0-4.515-.932-8.17-2.793-10.97C37.147 1.175 34.857 0 32.14 0H13.416v.43zm17.369 25.013c-2.294 2.548-5.132 3.822-8.513 3.822-3.038 0-5.632-1.183-7.78-3.55-2.147-2.367-3.22-5.45-3.22-9.248 0-2.867.553-5.132 1.66-6.796 1.107-1.664 2.767-2.496 4.98-2.496h14.097c1.8 0 3.266.843 4.401 2.53 1.135 1.685 1.702 4.04 1.702 7.063 0 3.995-1.156 7.178-3.465 9.544l-3.862.13z" />
                </svg>
              </div>
              <p className="text-gray-700 mb-6 flex-grow font-light italic">
                "{testimonial.quote}"
              </p>
              <div className="mt-auto">
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-medium text-gray-800">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                  <p className="text-sm text-accent">{testimonial.event}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
} 