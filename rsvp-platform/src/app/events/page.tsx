'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ProtectedRoute from '@/components/ProtectedRoute';

// Mock event data
const eventsData = [
  {
    id: '1',
    title: 'Annual Gala Dinner',
    date: '2025-05-15',
    time: '18:00',
    location: 'Grand Ballroom, Ritz Carlton',
    totalInvited: 120,
    confirmed: 78,
    declined: 15,
    pending: 27,
    status: 'active'
  },
  {
    id: '2',
    title: 'Product Launch Conference',
    date: '2025-06-22',
    time: '09:00',
    location: 'Innovation Center',
    totalInvited: 85,
    confirmed: 64,
    declined: 8,
    pending: 13,
    status: 'active'
  },
  {
    id: '3',
    title: 'Team Building Retreat',
    date: '2025-08-10',
    time: '08:30',
    location: 'Mountain View Resort',
    totalInvited: 32,
    confirmed: 30,
    declined: 2,
    pending: 0,
    status: 'active'
  },
  {
    id: '4',
    title: 'Client Appreciation Dinner',
    date: '2024-12-15',
    time: '19:00',
    location: 'Harbor Restaurant',
    totalInvited: 45,
    confirmed: 42,
    declined: 3,
    pending: 0,
    status: 'completed'
  }
];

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

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState('upcoming');
  
  // Filter events based on active tab
  const filteredEvents = eventsData.filter(event => {
    if (activeTab === 'upcoming') {
      return event.status === 'active';
    } else {
      return event.status === 'completed';
    }
  });

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={pageVariants}
          initial="initial"
          animate="animate"
          className="space-y-6"
        >
          {/* Page Header */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
            <div>
              <h1 className="text-3xl font-serif text-gray-800 mb-2">Events</h1>
              <p className="text-gray-600">Manage and track all your events</p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Link href="/events/create" className="btn-primary py-2 px-4">
                Create New Event
              </Link>
            </div>
          </motion.div>

          {/* Event Tabs */}
          <motion.div variants={itemVariants} className="border-b border-gray-200">
            <div className="flex space-x-8">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'upcoming'
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Upcoming Events
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'past'
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Past Events
              </button>
            </div>
          </motion.div>

          {/* Events List */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <Link key={event.id} href={`/events/${event.id}`} className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-medium text-gray-800">{event.title}</h3>
                  <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-sm">
                    {event.status === 'active' ? 'Active' : 'Completed'}
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {new Date(event.date).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {event.time}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {event.location}
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <div className="text-xs text-gray-600">
                    <span className="font-medium text-gray-900">{event.totalInvited}</span> Invited
                  </div>
                  <div className="flex space-x-2">
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-sm">
                      {event.confirmed} Confirmed
                    </span>
                    {event.pending > 0 && (
                      <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-sm">
                        {event.pending} Pending
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>

          {/* Empty State */}
          {filteredEvents.length === 0 && (
            <motion.div 
              variants={itemVariants}
              className="text-center py-12 bg-gray-50 rounded-lg"
            >
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-900">No events found</h3>
              <p className="mt-1 text-gray-500">
                {activeTab === 'upcoming'
                  ? "You don't have any upcoming events."
                  : "You don't have any past events."}
              </p>
              <div className="mt-6">
                <Link
                  href="/events/create"
                  className="btn-primary px-4 py-2"
                >
                  Create New Event
                </Link>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </ProtectedRoute>
  );
} 