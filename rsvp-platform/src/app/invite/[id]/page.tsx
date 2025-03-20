'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

// Animation variants
const pageVariants = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.3 }
  }
};

// Mock event data
const mockEvent = {
  id: '1',
  title: 'Annual Gala Dinner',
  description: 'Join us for an elegant evening celebrating our achievements and supporting our charitable initiatives. Enjoy fine dining, entertainment, and networking with industry leaders.',
  hostName: 'Acme Corporation',
  date: '2025-05-15',
  time: '18:00',
  venue: 'Grand Ballroom',
  location: 'Ritz Carlton, 100 Main Street, New York, NY 10001',
  dresscode: 'Formal',
  rsvpDeadline: '2025-04-30',
  image: '/event-image.jpg'
};

export default function RsvpPage() {
  const params = useParams();
  const eventId = params.id as string;
  
  const [event, setEvent] = useState(mockEvent);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    response: '',
    guests: 0,
    dietaryRestrictions: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [eventExpired, setEventExpired] = useState(false);
  
  useEffect(() => {
    // In a real app, we would fetch event data based on the ID
    console.log(`Fetching event details for invitation ID: ${eventId}`);
    
    // Check if event has expired
    const deadlineDate = new Date(mockEvent.rsvpDeadline);
    const currentDate = new Date();
    if (currentDate > deadlineDate) {
      setEventExpired(true);
    }
  }, [eventId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user types
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!formState.name.trim()) {
      errors.name = 'Name is required';
    }
    
    if (!formState.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formState.response) {
      errors.response = 'Please select your response';
    }
    
    if (formState.response === 'attending' && (formState.guests < 0 || formState.guests > 10)) {
      errors.guests = 'Please enter a valid number of guests (0-10)';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('RSVP submitted:', formState);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };
  
  // Format the date for display
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };
  
  // Format the time for display
  const formatTime = (timeStr) => {
    if (!timeStr) return '';
    const time = new Date(`2000-01-01T${timeStr}`);
    return time.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };
  
  // Calculate days remaining until RSVP deadline
  const getDaysRemaining = () => {
    const deadline = new Date(event.rsvpDeadline);
    const today = new Date();
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  
  // If the event has expired, show a message
  if (eventExpired) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <div className="max-w-md w-full bg-white shadow-sm rounded-sm p-8 border border-gray-200">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-serif text-gray-800 mb-2">RSVP Period Closed</h1>
            <p className="text-gray-600">
              We're sorry, but the RSVP deadline for this event has passed.
            </p>
          </div>
          
          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-medium mb-2">{event.title}</h2>
            <p className="text-gray-700 mb-4">
              {formatDate(event.date)} at {formatTime(event.time)}
            </p>
            
            <div className="mt-6">
              <p className="text-sm text-gray-500">
                If you need to change your RSVP status, please contact the event host directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // If the form was successfully submitted, show a thank you message
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full bg-white shadow-sm rounded-sm p-8 border border-gray-200"
        >
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
              <svg className="h-6 w-6 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-serif text-gray-800 mb-2">Thank You!</h1>
            <p className="text-gray-600">
              Your RSVP for <span className="font-medium">{event.title}</span> has been received.
            </p>
            
            <div className="mt-8 p-4 bg-gray-50 rounded-sm text-left">
              <h2 className="text-lg font-medium mb-2">Event Details</h2>
              <p className="text-gray-700 mb-1">
                <span className="font-medium">Date:</span> {formatDate(event.date)}
              </p>
              <p className="text-gray-700 mb-1">
                <span className="font-medium">Time:</span> {formatTime(event.time)}
              </p>
              <p className="text-gray-700 mb-1">
                <span className="font-medium">Location:</span> {event.venue}, {event.location}
              </p>
              {event.dresscode && (
                <p className="text-gray-700 mb-1">
                  <span className="font-medium">Dress Code:</span> {event.dresscode}
                </p>
              )}
            </div>
            
            <div className="mt-8">
              <p className="text-sm text-gray-500">
                {formState.response === 'attending' 
                  ? 'We look forward to seeing you!' 
                  : 'We understand you cannot make it. Thanks for letting us know!'}
              </p>
              
              <p className="mt-4 text-sm text-gray-500">
                Need to make changes? <Link href={`/invite/${eventId}`} className="text-accent hover:underline">Update your RSVP</Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        className="max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Event Information */}
          <motion.div variants={itemVariants} className="lg:sticky lg:top-8 lg:self-start">
            <div className="bg-white p-6 shadow-sm rounded-sm border border-gray-200">
              <div className="text-center mb-6">
                <h5 className="text-sm uppercase tracking-wide text-gray-500 mb-1">You're invited to</h5>
                <h1 className="text-3xl font-serif text-gray-800 mb-1">{event.title}</h1>
                <p className="text-gray-600">Hosted by {event.hostName}</p>
              </div>
              
              {/* Event image placeholder */}
              <div className="aspect-video bg-gray-200 mb-6 rounded-sm overflow-hidden">
                <div className="h-full w-full flex items-center justify-center">
                  <span className="text-gray-400">Event Image</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-accent mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <h3 className="font-medium">Date & Time</h3>
                    <p className="text-gray-600">{formatDate(event.date)}</p>
                    <p className="text-gray-600">{formatTime(event.time)}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-accent mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <h3 className="font-medium">Location</h3>
                    <p className="text-gray-600">{event.venue}</p>
                    <p className="text-gray-600">{event.location}</p>
                  </div>
                </div>
                
                {event.dresscode && (
                  <div className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-accent mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <h3 className="font-medium">Dress Code</h3>
                      <p className="text-gray-600">{event.dresscode}</p>
                    </div>
                  </div>
                )}
              </div>
              
              {event.description && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h3 className="font-medium mb-2">About This Event</h3>
                  <p className="text-gray-600">{event.description}</p>
                </div>
              )}
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">RSVP Deadline</h3>
                    <p className="text-gray-600">{formatDate(event.rsvpDeadline)}</p>
                  </div>
                  
                  <div className="bg-amber-50 text-amber-800 px-3 py-1 rounded-sm text-sm">
                    {getDaysRemaining()} days remaining
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* RSVP Form */}
          <motion.div variants={itemVariants}>
            <div className="bg-white p-6 shadow-sm rounded-sm border border-gray-200">
              <h2 className="text-2xl font-serif text-gray-800 mb-6">RSVP</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Name*
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border ${formErrors.name ? 'border-red-300' : 'border-gray-300'} rounded-sm focus:outline-none focus:ring-accent focus:border-accent`}
                    placeholder="Enter your full name"
                  />
                  {formErrors.name && (
                    <p className="mt-1 text-red-600 text-sm">{formErrors.name}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address*
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border ${formErrors.email ? 'border-red-300' : 'border-gray-300'} rounded-sm focus:outline-none focus:ring-accent focus:border-accent`}
                    placeholder="Enter your email"
                  />
                  {formErrors.email && (
                    <p className="mt-1 text-red-600 text-sm">{formErrors.email}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Will you attend?*
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input
                        id="attending"
                        name="response"
                        type="radio"
                        value="attending"
                        checked={formState.response === 'attending'}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-accent border-gray-300 focus:ring-accent"
                      />
                      <label htmlFor="attending" className="ml-3 block text-gray-700">
                        Yes, I'll be there
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="not-attending"
                        name="response"
                        type="radio"
                        value="declined"
                        checked={formState.response === 'declined'}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-accent border-gray-300 focus:ring-accent"
                      />
                      <label htmlFor="not-attending" className="ml-3 block text-gray-700">
                        No, I can't make it
                      </label>
                    </div>
                  </div>
                  {formErrors.response && (
                    <p className="mt-1 text-red-600 text-sm">{formErrors.response}</p>
                  )}
                </div>
                
                {formState.response === 'attending' && (
                  <div>
                    <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">
                      Number of Additional Guests
                    </label>
                    <input
                      type="number"
                      id="guests"
                      name="guests"
                      min="0"
                      max="10"
                      value={formState.guests}
                      onChange={handleInputChange}
                      className={`w-full px-3 py-2 border ${formErrors.guests ? 'border-red-300' : 'border-gray-300'} rounded-sm focus:outline-none focus:ring-accent focus:border-accent`}
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      Not including yourself. Enter 0 if you're coming alone.
                    </p>
                    {formErrors.guests && (
                      <p className="mt-1 text-red-600 text-sm">{formErrors.guests}</p>
                    )}
                  </div>
                )}
                
                {formState.response === 'attending' && (
                  <div>
                    <label htmlFor="dietaryRestrictions" className="block text-sm font-medium text-gray-700 mb-1">
                      Dietary Restrictions (Optional)
                    </label>
                    <textarea
                      id="dietaryRestrictions"
                      name="dietaryRestrictions"
                      rows={2}
                      value={formState.dietaryRestrictions}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-accent focus:border-accent"
                      placeholder="Vegetarian, gluten-free, allergies, etc."
                    />
                  </div>
                )}
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message to Host (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formState.message}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-accent focus:border-accent"
                    placeholder="Any additional information or message for the host"
                  />
                </div>
                
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary py-2 px-4 relative"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="opacity-0">Submit RSVP</span>
                        <svg className="animate-spin h-5 w-5 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      </>
                    ) : (
                      'Submit RSVP'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
} 