'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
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

// Mock data for a single event
const mockEvent = {
  id: '1',
  title: 'Annual Gala Dinner',
  description: 'Join us for an elegant evening celebrating our achievements and supporting our charitable initiatives. Enjoy fine dining, entertainment, and networking with industry leaders.',
  eventType: 'gala',
  date: '2025-05-15',
  time: '18:00',
  venue: 'Grand Ballroom',
  location: 'Ritz Carlton, 100 Main Street, New York, NY 10001',
  maxGuests: 120,
  rsvpDeadline: '2025-04-30',
  dresscode: 'formal',
  additionalInfo: 'Valet parking available. Silent auction will be held during cocktail hour.',
  status: 'active'
};

// Mock guest data
const mockGuests = [
  { id: '1', name: 'John Smith', email: 'john@example.com', rsvpStatus: 'confirmed', guests: 2 },
  { id: '2', name: 'Sarah Johnson', email: 'sarah@example.com', rsvpStatus: 'confirmed', guests: 1 },
  { id: '3', name: 'Michael Brown', email: 'michael@example.com', rsvpStatus: 'declined', guests: 0 },
  { id: '4', name: 'Emily Davis', email: 'emily@example.com', rsvpStatus: 'pending', guests: 2 },
  { id: '5', name: 'Robert Wilson', email: 'robert@example.com', rsvpStatus: 'confirmed', guests: 1 },
];

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const eventId = params.id as string;
  
  const [activeTab, setActiveTab] = useState('details');
  const [event, setEvent] = useState(mockEvent);
  const [guests, setGuests] = useState(mockGuests);
  
  // Calculate RSVP stats
  const guestStats = {
    total: guests.length,
    confirmed: guests.filter(g => g.rsvpStatus === 'confirmed').length,
    declined: guests.filter(g => g.rsvpStatus === 'declined').length,
    pending: guests.filter(g => g.rsvpStatus === 'pending').length,
    totalAttendees: guests.reduce((sum, guest) => 
      guest.rsvpStatus === 'confirmed' ? sum + guest.guests : sum, 0
    )
  };
  
  // In a real app, we would fetch event data based on the ID
  useEffect(() => {
    // Simulating an API call to fetch event details
    console.log(`Fetching event details for ID: ${eventId}`);
    
    // We'd typically make an API call here:
    // const fetchEventDetails = async () => {
    //   const response = await fetch(`/api/events/${eventId}`);
    //   const data = await response.json();
    //   setEvent(data.event);
    //   setGuests(data.guests);
    // };
    // fetchEventDetails();
  }, [eventId]);
  
  // Handle cancellation of event
  const handleCancelEvent = () => {
    if (window.confirm('Are you sure you want to cancel this event? This cannot be undone.')) {
      // In a real app, this would call an API to update the event status
      setEvent(prev => ({ ...prev, status: 'cancelled' }));
      alert('Event has been cancelled');
    }
  };
  
  // Handle deletion of event
  const handleDeleteEvent = () => {
    if (window.confirm('Are you sure you want to permanently delete this event? This cannot be undone.')) {
      // In a real app, this would call an API to delete the event
      alert('Event has been deleted');
      router.push('/events');
    }
  };

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={pageVariants}
          initial="initial"
          animate="animate"
          className="max-w-5xl mx-auto"
        >
          {/* Header with back button and actions */}
          <motion.div variants={itemVariants} className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center mb-4 sm:mb-0">
              <button 
                onClick={() => router.push('/events')} 
                className="mr-4 text-gray-500 hover:text-gray-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-3xl font-serif text-gray-800">{event.title}</h1>
            </div>
            
            <div className="flex space-x-3">
              <Link 
                href={`/events/${eventId}/edit`} 
                className="btn-secondary px-4 py-2 text-sm"
              >
                Edit Event
              </Link>
              <button 
                className="btn-primary px-4 py-2 text-sm"
                onClick={() => router.push(`/events/${eventId}/invite`)}
              >
                Invite Guests
              </button>
            </div>
          </motion.div>
          
          {/* Status Banner */}
          {event.status === 'cancelled' && (
            <motion.div 
              variants={itemVariants}
              className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-sm mb-6 flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              This event has been cancelled.
            </motion.div>
          )}
          
          {/* Event Tabs */}
          <motion.div variants={itemVariants} className="mb-6 border-b border-gray-200">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('details')}
                className={`py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'details'
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Event Details
              </button>
              <button
                onClick={() => setActiveTab('guests')}
                className={`py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'guests'
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Guest List
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'settings'
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Settings
              </button>
            </nav>
          </motion.div>
          
          {/* Details Tab Content */}
          {activeTab === 'details' && (
            <motion.div
              variants={itemVariants}
              className="space-y-8"
            >
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="card p-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Date & Time</h3>
                  <div className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="font-medium">
                        {new Date(event.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          month: 'long', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </p>
                      <p className="text-gray-600">
                        {event.time ? new Date(`2000-01-01T${event.time}`).toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit',
                          hour12: true
                        }) : 'Time not specified'}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="card p-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Location</h3>
                  <div className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="font-medium">{event.venue}</p>
                      <p className="text-gray-600">{event.location}</p>
                    </div>
                  </div>
                </div>
                
                <div className="card p-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">RSVP Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Invited:</span>
                      <span className="font-medium">{guestStats.total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Confirmed:</span>
                      <span className="font-medium text-green-600">{guestStats.confirmed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Declined:</span>
                      <span className="font-medium text-red-600">{guestStats.declined}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pending:</span>
                      <span className="font-medium text-amber-600">{guestStats.pending}</span>
                    </div>
                    <div className="pt-2 mt-2 border-t border-gray-100 flex justify-between">
                      <span className="text-gray-600">Total Attendees:</span>
                      <span className="font-medium">{guestStats.totalAttendees}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Event Description */}
              <div className="card p-6">
                <h2 className="text-xl font-serif mb-4">About This Event</h2>
                <p className="text-gray-700 whitespace-pre-wrap">{event.description}</p>
              </div>
              
              {/* Additional Details */}
              <div className="card p-6">
                <h2 className="text-xl font-serif mb-4">Additional Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Event Type</h3>
                    <p className="text-gray-700 capitalize">{event.eventType}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Dress Code</h3>
                    <p className="text-gray-700 capitalize">{event.dresscode}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Maximum Guests</h3>
                    <p className="text-gray-700">{event.maxGuests}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">RSVP Deadline</h3>
                    <p className="text-gray-700">
                      {event.rsvpDeadline ? new Date(event.rsvpDeadline).toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric', 
                        year: 'numeric' 
                      }) : 'No deadline specified'}
                    </p>
                  </div>
                  
                  {event.additionalInfo && (
                    <div className="col-span-1 md:col-span-2">
                      <h3 className="text-sm font-medium text-gray-500">Additional Information</h3>
                      <p className="text-gray-700 whitespace-pre-wrap">{event.additionalInfo}</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
          
          {/* Guests Tab Content */}
          {activeTab === 'guests' && (
            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-serif">Guest List</h2>
                <div className="flex space-x-3">
                  <button className="btn-secondary px-4 py-2 text-sm">
                    Import Guests
                  </button>
                  <button className="btn-primary px-4 py-2 text-sm">
                    Add Guest
                  </button>
                </div>
              </div>
              
              {/* Guest Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        RSVP Status
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Party Size
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {guests.map((guest) => (
                      <tr key={guest.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {guest.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {guest.email}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span className={`px-2 py-1 text-xs font-medium rounded-sm ${
                            guest.rsvpStatus === 'confirmed' ? 'bg-green-100 text-green-800' :
                            guest.rsvpStatus === 'declined' ? 'bg-red-100 text-red-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {guest.rsvpStatus.charAt(0).toUpperCase() + guest.rsvpStatus.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {guest.guests}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                          <button className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</button>
                          <button className="text-red-600 hover:text-red-900">Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Empty State */}
              {guests.length === 0 && (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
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
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                  <h3 className="mt-2 text-lg font-medium text-gray-900">No guests yet</h3>
                  <p className="mt-1 text-gray-500">
                    Start by adding guests to your event or importing from a contacts list.
                  </p>
                  <div className="mt-6 flex justify-center space-x-4">
                    <button className="btn-secondary px-4 py-2">
                      Import Guests
                    </button>
                    <button className="btn-primary px-4 py-2">
                      Add Guest
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
          
          {/* Settings Tab Content */}
          {activeTab === 'settings' && (
            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >
              <div className="card p-6">
                <h2 className="text-xl font-serif mb-6">Event Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-base font-medium mb-2">Privacy Settings</h3>
                    <div className="flex items-center">
                      <input
                        id="privateEvent"
                        type="checkbox"
                        className="h-4 w-4 text-accent rounded border-gray-300 focus:ring-accent"
                        defaultChecked
                      />
                      <label htmlFor="privateEvent" className="ml-2 block text-sm text-gray-700">
                        Make this a private event (invitation only)
                      </label>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Private events require an invitation and cannot be found in search results.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-base font-medium mb-2">Guest List Options</h3>
                    <div className="flex items-center">
                      <input
                        id="allowGuests"
                        type="checkbox"
                        className="h-4 w-4 text-accent rounded border-gray-300 focus:ring-accent"
                        defaultChecked
                      />
                      <label htmlFor="allowGuests" className="ml-2 block text-sm text-gray-700">
                        Allow guests to bring additional guests
                      </label>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Guests will be able to specify how many people they are bringing.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-base font-medium mb-2">RSVP Form Settings</h3>
                    <div className="flex items-center">
                      <input
                        id="collectDietary"
                        type="checkbox"
                        className="h-4 w-4 text-accent rounded border-gray-300 focus:ring-accent"
                        defaultChecked
                      />
                      <label htmlFor="collectDietary" className="ml-2 block text-sm text-gray-700">
                        Collect dietary restrictions
                      </label>
                    </div>
                    <div className="flex items-center mt-3">
                      <input
                        id="customQuestions"
                        type="checkbox"
                        className="h-4 w-4 text-accent rounded border-gray-300 focus:ring-accent"
                      />
                      <label htmlFor="customQuestions" className="ml-2 block text-sm text-gray-700">
                        Enable custom questions (e.g., song requests, meal preferences)
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Danger Zone */}
              <div className="card p-6 border border-red-100">
                <h2 className="text-xl font-serif text-red-700 mb-4">Danger Zone</h2>
                <p className="text-gray-600 mb-6">
                  Actions in this section cannot be undone. Please proceed with caution.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-t border-gray-200">
                    <div>
                      <h3 className="text-base font-medium">Cancel Event</h3>
                      <p className="text-sm text-gray-500">
                        The event will be marked as cancelled and all guests will be notified.
                      </p>
                    </div>
                    <button
                      onClick={handleCancelEvent}
                      className="px-4 py-2 bg-red-100 text-red-700 rounded-sm hover:bg-red-200"
                      disabled={event.status === 'cancelled'}
                    >
                      {event.status === 'cancelled' ? 'Cancelled' : 'Cancel Event'}
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-t border-gray-200">
                    <div>
                      <h3 className="text-base font-medium">Delete Event</h3>
                      <p className="text-sm text-gray-500">
                        This will permanently remove this event and all related data.
                      </p>
                    </div>
                    <button
                      onClick={handleDeleteEvent}
                      className="px-4 py-2 bg-red-600 text-white rounded-sm hover:bg-red-700"
                    >
                      Delete Event
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </ProtectedRoute>
  );
} 