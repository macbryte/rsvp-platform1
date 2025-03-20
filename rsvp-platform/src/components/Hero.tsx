'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };

  return (
    <section className="relative py-20 md:py-28 lg:py-36 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
        <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-accent/10"></div>
        <div className="absolute top-[60%] -left-[5%] w-[30%] h-[30%] rounded-full bg-accent/5"></div>
        <div className="absolute -bottom-[10%] right-[30%] w-[25%] h-[25%] rounded-full bg-platinum/20"></div>
      </div>
      
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 text-gray-900"
            variants={itemVariants}
          >
            Sophisticated Event Planning & RSVP Management
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-600 mb-10 leading-relaxed"
            variants={itemVariants}
          >
            Create stunning event invitations and seamlessly manage guest responses 
            with our premium RSVP platform designed for discerning hosts.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={itemVariants}
          >
            <Link 
              href="/events/create" 
              className="btn-primary text-lg px-8 py-3"
            >
              Create Your Event
            </Link>
            <Link 
              href="/features" 
              className="btn-secondary text-lg px-8 py-3"
            >
              Explore Features
            </Link>
          </motion.div>
          
          <motion.div 
            className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8"
            variants={itemVariants}
          >
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-gray-800 mb-1">500+</div>
              <div className="text-gray-600">Premium Templates</div>
            </div>
            <div className="h-10 border-l border-gray-200 hidden sm:block"></div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-gray-800 mb-1">10K+</div>
              <div className="text-gray-600">Events Hosted</div>
            </div>
            <div className="h-10 border-l border-gray-200 hidden sm:block"></div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-gray-800 mb-1">98%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
} 