import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Mock data
const upcomingEvents = [
  {
    id: 1,
    title: 'Summer Gala Fundraiser',
    date: 'June 15, 2025',
    location: 'Grand Ballroom, The Ritz-Carlton',
    guests: 175,
    responseRate: 62,
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500&q=80',
    status: 'Planning',
  },
  {
    id: 2,
    title: 'Corporate Leadership Retreat',
    date: 'July 10-12, 2025',
    location: 'Four Seasons Mountain Resort',
    guests: 48,
    responseRate: 85,
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500&q=80',
    status: 'Invitations Sent',
  },
  {
    id: 3,
    title: 'Wedding Anniversary Celebration',
    date: 'August 22, 2025',
    location: 'Vineyard Estate, Napa Valley',
    guests: 120,
    responseRate: 45,
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500&q=80',
    status: 'Planning',
  },
  {
    id: 4,
    title: 'Tech Industry Conference',
    date: 'September 5-7, 2025',
    location: 'Convention Center, San Francisco',
    guests: 350,
    responseRate: 28,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500&q=80',
    status: 'Invitations Sent',
  },
  {
    id: 5,
    title: 'Charity Art Auction',
    date: 'October 18, 2025',
    location: 'Metropolitan Museum, New York',
    guests: 200,
    responseRate: 15,
    image: 'https://images.unsplash.com/photo-1605106702842-01a887a31122?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500&q=80',
    status: 'Planning',
  },
  {
    id: 6,
    title: 'Holiday Season Celebration',
    date: 'December 15, 2025',
    location: 'Alpine Lodge, Aspen',
    guests: 85,
    responseRate: 10,
    image: 'https://images.unsplash.com/photo-1545848764-0b9e34e24065?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500&q=80',
    status: 'Draft',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }
  }
};

export default function UpcomingEventsPage() {
  return (
    <div className="animate-fade-in">
      <div className="mb-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif text-gray-800 mb-4">Upcoming Events</h1>
            <p className="text-gray-600 max-w-2xl">
              View and manage your upcoming events. Click on an event to see details or make changes.
            </p>
          </div>
          <Link href="/events/create" className="btn-primary mt-4 md:mt-0 text-center md:text-left">
            Create New Event
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button className="px-4 py-2 bg-accent text-white rounded-sm shadow-sm hover:shadow-md transition-shadow">
            All Events
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-sm shadow-sm hover:shadow-md transition-shadow">
            Draft
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-sm shadow-sm hover:shadow-md transition-shadow">
            Planning
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-sm shadow-sm hover:shadow-md transition-shadow">
            Invitations Sent
          </button>
        </div>
      </div>

      {/* Events Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {upcomingEvents.map((event) => (
          <motion.div 
            key={event.id}
            variants={item}
            className="card overflow-hidden hover:translate-y-[-4px] transition-all duration-300"
          >
            <div 
              className="h-48 bg-cover bg-center relative"
              style={{ backgroundImage: `url(${event.image})` }}
            >
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 to-transparent h-24"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <h3 className="text-xl font-serif text-white">{event.title}</h3>
                <span className="text-xs font-medium text-white bg-accent/90 px-2 py-1 rounded-sm">
                  {event.status}
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3 mb-6">
                <div className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-700">{event.date}</span>
                </div>
                <div className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-gray-700">{event.location}</span>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-500">Responses</span>
                  <span className="text-sm font-medium">{event.responseRate}%</span>
                </div>
                <div className="bg-gray-200 h-1.5 rounded-full">
                  <div 
                    className="bg-accent h-full rounded-full transition-all duration-500 ease-premium" 
                    style={{ width: `${event.responseRate}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <Link 
                  href={`/events/${event.id}`} 
                  className="btn-primary text-center text-sm py-2"
                >
                  View Details
                </Link>
                <Link 
                  href={`/events/${event.id}/edit`} 
                  className="btn-secondary text-center text-sm py-2"
                >
                  Edit Event
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
} 