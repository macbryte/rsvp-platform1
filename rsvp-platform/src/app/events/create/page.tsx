'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import ProtectedRoute from '@/components/ProtectedRoute';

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

export default function CreateEventPage() {
  const router = useRouter();
  
  // Event form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    eventType: 'wedding',
    date: '',
    time: '',
    location: '',
    venue: '',
    maxGuests: '',
    rsvpDeadline: '',
    dresscode: 'formal',
    additionalInfo: ''
  });
  
  // Event template options
  const eventTemplates = [
    { id: 'wedding', name: 'Wedding', icon: '💍' },
    { id: 'corporate', name: 'Corporate Event', icon: '🏢' },
    { id: 'birthday', name: 'Birthday Party', icon: '🎂' },
    { id: 'conference', name: 'Conference', icon: '🎤' },
    { id: 'dinner', name: 'Dinner Party', icon: '🍽️' },
    { id: 'custom', name: 'Custom Event', icon: '✨' }
  ];
  
  // Dress code options
  const dressOptions = [
    { id: 'formal', name: 'Formal' },
    { id: 'semi-formal', name: 'Semi-Formal' },
    { id: 'cocktail', name: 'Cocktail Attire' },
    { id: 'business', name: 'Business Casual' },
    { id: 'casual', name: 'Casual' },
    { id: 'themed', name: 'Themed Attire' }
  ];
  
  // Handle form field changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  // Handle template selection
  const handleTemplateSelect = (templateId: string) => {
    setFormData(prev => ({ ...prev, eventType: templateId }));
  };
  
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, this would send the data to an API
    console.log('Event data:', formData);
    
    // Mock successful event creation
    setTimeout(() => {
      alert('Event created successfully!');
      router.push('/events');
    }, 1000);
  };

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={pageVariants}
          initial="initial"
          animate="animate"
          className="max-w-3xl mx-auto"
        >
          {/* Page Header */}
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-3xl font-serif text-gray-800 mb-2">Create New Event</h1>
            <p className="text-gray-600">
              Fill in the details to create your new event and start inviting guests.
            </p>
          </motion.div>
          
          {/* Event Creation Form */}
          <motion.form 
            variants={itemVariants} 
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            {/* Event Template Selection */}
            <div className="card p-6">
              <h2 className="text-xl font-serif mb-4">Event Type</h2>
              <p className="text-gray-600 mb-4">Select a template to get started with pre-configured settings.</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {eventTemplates.map(template => (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() => handleTemplateSelect(template.id)}
                    className={`p-4 border rounded-sm flex flex-col items-center text-center transition-colors ${
                      formData.eventType === template.id
                        ? 'bg-accent/10 border-accent text-accent'
                        : 'border-gray-200 hover:border-accent/30 hover:bg-accent/5'
                    }`}
                  >
                    <span className="text-2xl mb-2">{template.icon}</span>
                    <span className="text-sm font-medium">{template.name}</span>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Basic Event Details */}
            <div className="card p-6">
              <h2 className="text-xl font-serif mb-4">Event Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    Event Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g., Annual Company Gala"
                    className="w-full p-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-accent focus:border-accent"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Brief description of your event"
                    className="w-full p-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-accent focus:border-accent"
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                      Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full p-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-accent focus:border-accent"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
                      Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="time"
                      name="time"
                      type="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full p-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-accent focus:border-accent"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Location */}
            <div className="card p-6">
              <h2 className="text-xl font-serif mb-4">Location</h2>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="venue" className="block text-sm font-medium text-gray-700 mb-1">
                    Venue Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="venue"
                    name="venue"
                    type="text"
                    value={formData.venue}
                    onChange={handleChange}
                    placeholder="e.g., Grand Ballroom"
                    className="w-full p-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-accent focus:border-accent"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Full address of the venue"
                    className="w-full p-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-accent focus:border-accent"
                    required
                  />
                </div>
              </div>
            </div>
            
            {/* Additional Details */}
            <div className="card p-6">
              <h2 className="text-xl font-serif mb-4">Additional Information</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="maxGuests" className="block text-sm font-medium text-gray-700 mb-1">
                      Maximum Guests
                    </label>
                    <input
                      id="maxGuests"
                      name="maxGuests"
                      type="number"
                      min="1"
                      value={formData.maxGuests}
                      onChange={handleChange}
                      placeholder="e.g., 100"
                      className="w-full p-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-accent focus:border-accent"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="rsvpDeadline" className="block text-sm font-medium text-gray-700 mb-1">
                      RSVP Deadline
                    </label>
                    <input
                      id="rsvpDeadline"
                      name="rsvpDeadline"
                      type="date"
                      value={formData.rsvpDeadline}
                      onChange={handleChange}
                      className="w-full p-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-accent focus:border-accent"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="dresscode" className="block text-sm font-medium text-gray-700 mb-1">
                    Dress Code
                  </label>
                  <select
                    id="dresscode"
                    name="dresscode"
                    value={formData.dresscode}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-accent focus:border-accent"
                  >
                    {dressOptions.map(option => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label htmlFor="additionalInfo" className="block text-sm font-medium text-gray-700 mb-1">
                    Additional Information
                  </label>
                  <textarea
                    id="additionalInfo"
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Parking details, special instructions, etc."
                    className="w-full p-2 border border-gray-300 rounded-sm focus:ring-1 focus:ring-accent focus:border-accent"
                  />
                </div>
              </div>
            </div>
            
            {/* Form Actions */}
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => router.push('/events')}
                className="px-6 py-2 border border-gray-300 rounded-sm text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-accent text-white rounded-sm hover:bg-accent/90"
              >
                Create Event
              </button>
            </div>
          </motion.form>
        </motion.div>
      </div>
    </ProtectedRoute>
  );
} 