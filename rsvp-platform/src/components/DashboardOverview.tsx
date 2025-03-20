'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Sample data for metrics
const metricsData = [
  { label: 'Upcoming Events', value: '4', icon: 'calendar', color: 'accent' },
  { label: 'Pending RSVPs', value: '26', icon: 'clock', color: 'amber' },
  { label: 'Confirmed Guests', value: '78', icon: 'check', color: 'emerald' },
  { label: 'Response Rate', value: '74%', icon: 'chart', color: 'blue' },
];

// Sample data for upcoming events
const upcomingEvents = [
  {
    id: 1,
    title: 'Corporate Anniversary Gala',
    date: 'May 15, 2023',
    time: '7:00 PM',
    location: 'Grand Ballroom, Ritz-Carlton',
    confirmed: 42,
    pending: 18,
    declined: 5,
    image: '/images/event-1.jpg',
  },
  {
    id: 2,
    title: 'Charity Fundraiser Dinner',
    date: 'June 2, 2023',
    time: '6:30 PM',
    location: 'Metropolitan Museum Garden',
    confirmed: 36,
    pending: 8,
    declined: 2,
    image: '/images/event-2.jpg',
  },
  {
    id: 3,
    title: 'Product Launch Event',
    date: 'June 18, 2023',
    time: '2:00 PM',
    location: 'Tech Convention Center',
    confirmed: 0,
    pending: 0,
    declined: 0,
    image: '/images/event-3.jpg',
    status: 'Draft',
  },
];

// Animation variants
const itemVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }
  }
};

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Metrics */}
      <div>
        <h2 className="text-xl font-serif mb-4">Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metricsData.map((metric, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card p-6 flex items-center space-x-4"
            >
              <div className={`w-12 h-12 rounded-sm flex items-center justify-center ${
                metric.color === 'accent' ? 'bg-accent/10 text-accent' :
                metric.color === 'emerald' ? 'bg-emerald-100 text-emerald-600' :
                metric.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                'bg-amber-100 text-amber-600'
              }`}>
                {metric.icon === 'calendar' && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                )}
                {metric.icon === 'clock' && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {metric.icon === 'check' && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {metric.icon === 'chart' && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                )}
              </div>
              <div>
                <p className="text-sm text-gray-500">{metric.label}</p>
                <p className="text-2xl font-medium">{metric.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Upcoming Events */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-serif">Upcoming Events</h2>
          <Link 
            href="/events/upcoming" 
            className="text-accent hover:underline text-sm flex items-center"
          >
            View all
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              variants={itemVariants}
              className="card relative overflow-hidden"
            >
              {/* Event image placeholder with gradient overlay */}
              <div className="h-48 bg-gradient-to-b from-gray-700/50 to-gray-900/80 relative">
                {event.status === 'Draft' && (
                  <div className="absolute top-4 left-4 bg-amber-500 text-white px-2 py-1 text-xs rounded">
                    Draft
                  </div>
                )}
                {/* Event date badge */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                  <div className="text-sm font-medium">{event.date}</div>
                  <div className="text-sm text-gray-600">{event.time}</div>
                </div>
              </div>
              
              {/* Event details */}
              <div className="p-5">
                <h3 className="text-lg font-medium mb-1">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-4 truncate">{event.location}</p>
                
                {/* RSVP progress */}
                {event.status !== 'Draft' ? (
                  <>
                    <div className="flex justify-between text-sm mb-2">
                      <span>RSVP Status</span>
                      <span>{Math.round((event.confirmed / (event.confirmed + event.pending + event.declined)) * 100)}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mb-3">
                      <div className="flex h-full">
                        <div 
                          className="bg-emerald-500" 
                          style={{ width: `${(event.confirmed / (event.confirmed + event.pending + event.declined)) * 100}%` }}
                        />
                        <div 
                          className="bg-amber-400" 
                          style={{ width: `${(event.pending / (event.confirmed + event.pending + event.declined)) * 100}%` }}
                        />
                        <div 
                          className="bg-gray-400" 
                          style={{ width: `${(event.declined / (event.confirmed + event.pending + event.declined)) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex text-xs text-gray-500 justify-between">
                      <span>{event.confirmed} Confirmed</span>
                      <span>{event.pending} Pending</span>
                      <span>{event.declined} Declined</span>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center space-y-2 py-2">
                    <p className="text-gray-500 text-sm">Ready to send invitations</p>
                  </div>
                )}
                
                {/* Action buttons */}
                <div className="flex mt-6 space-x-2">
                  <Link 
                    href={`/events/${event.id}`} 
                    className="btn-text flex-1 text-center"
                  >
                    View
                  </Link>
                  <Link 
                    href={`/events/${event.id}/edit`} 
                    className="btn-primary flex-1 text-center"
                  >
                    {event.status === 'Draft' ? 'Continue' : 'Manage'}
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
} 