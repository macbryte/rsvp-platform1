'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';

// Animation variants
const pageVariants = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: { 
      staggerChildren: 0.1,
    }
  },
};

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }
  }
};

// Types
type RsvpStatus = 'attending' | 'declined' | 'pending';

type Guest = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  rsvpStatus: RsvpStatus;
  plusOnes: number;
  dietaryRestrictions?: string;
  lastUpdated: string;
  eventId: string;
  tableAssignment?: string;
  notes?: string;
};

type Event = {
  id: string;
  title: string;
  date: string;
};

// Mock data
const mockEvents: Event[] = [
  { id: '1', title: 'Annual Gala Dinner', date: '2024-06-15' },
  { id: '2', title: 'Tech Conference 2024', date: '2024-07-22' },
  { id: '3', title: 'Wedding Anniversary', date: '2024-08-10' },
];

const mockGuests: Guest[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@example.com',
    phone: '+1 555-123-4567',
    rsvpStatus: 'attending',
    plusOnes: 1,
    dietaryRestrictions: 'Vegetarian',
    lastUpdated: '2024-03-15',
    eventId: '1',
    tableAssignment: 'Table 3',
    notes: 'Close friend of host',
  },
  {
    id: '2',
    name: 'Emma Johnson',
    email: 'emma.j@example.com',
    phone: '+1 555-987-6543',
    rsvpStatus: 'attending',
    plusOnes: 0,
    dietaryRestrictions: 'Gluten-free',
    lastUpdated: '2024-03-14',
    eventId: '1',
    tableAssignment: 'Table 5',
  },
  {
    id: '3',
    name: 'Michael Brown',
    email: 'michael.b@example.com',
    rsvpStatus: 'declined',
    plusOnes: 0,
    lastUpdated: '2024-03-10',
    eventId: '1',
  },
  {
    id: '4',
    name: 'Sarah Davis',
    email: 'sarah.d@example.com',
    rsvpStatus: 'pending',
    plusOnes: 2,
    lastUpdated: '2024-03-05',
    eventId: '1',
  },
  {
    id: '5',
    name: 'Robert Wilson',
    email: 'robert.w@example.com',
    phone: '+1 555-555-5555',
    rsvpStatus: 'attending',
    plusOnes: 1,
    dietaryRestrictions: 'No seafood',
    lastUpdated: '2024-03-18',
    eventId: '2',
    tableAssignment: 'Table 1',
  },
  {
    id: '6',
    name: 'Jennifer Lee',
    email: 'jennifer.l@example.com',
    rsvpStatus: 'pending',
    plusOnes: 0,
    lastUpdated: '2024-03-07',
    eventId: '2',
  },
  {
    id: '7',
    name: 'David Miller',
    email: 'david.m@example.com',
    phone: '+1 555-222-3333',
    rsvpStatus: 'declined',
    plusOnes: 0,
    lastUpdated: '2024-03-12',
    eventId: '2',
    notes: 'Business trip conflict',
  },
  {
    id: '8',
    name: 'Jessica Garcia',
    email: 'jessica.g@example.com',
    rsvpStatus: 'attending',
    plusOnes: 0,
    dietaryRestrictions: 'Vegan',
    lastUpdated: '2024-03-16',
    eventId: '3',
    tableAssignment: 'Table 2',
  },
  {
    id: '9',
    name: 'Thomas Wright',
    email: 'thomas.w@example.com',
    phone: '+1 555-444-7777',
    rsvpStatus: 'attending',
    plusOnes: 1,
    lastUpdated: '2024-03-19',
    eventId: '3',
    tableAssignment: 'Table 2',
  },
  {
    id: '10',
    name: 'Amanda Chen',
    email: 'amanda.c@example.com',
    rsvpStatus: 'pending',
    plusOnes: 0,
    lastUpdated: '2024-03-08',
    eventId: '3',
  },
];

export default function GuestManagementPage() {
  const [selectedEventId, setSelectedEventId] = useState<string>('1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<RsvpStatus | 'all'>('all');
  const [selectedGuests, setSelectedGuests] = useState<string[]>([]);
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [showBulkActions, setShowBulkActions] = useState<boolean>(false);
  
  // Load guests for the selected event
  useEffect(() => {
    const filteredGuests = mockGuests.filter(guest => guest.eventId === selectedEventId);
    setGuests(filteredGuests);
    setSelectedGuests([]);
    setIsAllSelected(false);
  }, [selectedEventId]);
  
  // Get filtered guests based on search and status filter
  const filteredGuests = guests.filter(guest => {
    const matchesSearch = guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guest.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || guest.rsvpStatus === statusFilter;
    
    return matchesSearch && matchesStatus;
  });
  
  // Handle select all guests
  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedGuests([]);
    } else {
      setSelectedGuests(filteredGuests.map(guest => guest.id));
    }
    setIsAllSelected(!isAllSelected);
  };
  
  // Handle individual guest selection
  const handleSelectGuest = (guestId: string) => {
    if (selectedGuests.includes(guestId)) {
      setSelectedGuests(selectedGuests.filter(id => id !== guestId));
    } else {
      setSelectedGuests([...selectedGuests, guestId]);
    }
  };
  
  // Bulk actions
  const handleBulkAssignTable = () => {
    // In a real app, this would be a form dialog and API call
    const tableNumber = prompt('Enter table number for selected guests:');
    if (tableNumber) {
      const updatedGuests = guests.map(guest => {
        if (selectedGuests.includes(guest.id)) {
          return { ...guest, tableAssignment: `Table ${tableNumber}` };
        }
        return guest;
      });
      setGuests(updatedGuests);
      alert(`${selectedGuests.length} guests assigned to Table ${tableNumber}`);
    }
  };
  
  const handleBulkSendReminder = () => {
    // In a real app, this would call an API to send reminders
    alert(`Reminders sent to ${selectedGuests.length} guests`);
  };
  
  const handleBulkRemove = () => {
    if (confirm(`Are you sure you want to remove ${selectedGuests.length} guests?`)) {
      const updatedGuests = guests.filter(guest => !selectedGuests.includes(guest.id));
      setGuests(updatedGuests);
      setSelectedGuests([]);
      alert(`${selectedGuests.length} guests removed`);
    }
  };
  
  // Stats
  const totalGuests = guests.length;
  const attendingGuests = guests.filter(g => g.rsvpStatus === 'attending').length;
  const pendingGuests = guests.filter(g => g.rsvpStatus === 'pending').length;
  const declinedGuests = guests.filter(g => g.rsvpStatus === 'declined').length;
  
  // Calculate total guests including plus ones
  const totalPlusOnes = guests.reduce((sum, guest) => {
    return guest.rsvpStatus === 'attending' ? sum + guest.plusOnes : sum;
  }, 0);
  
  return (
    <ProtectedRoute>
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        className="container mx-auto px-4 py-8"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif text-gray-800 mb-2">Guest Management</h1>
            <p className="text-gray-600">Manage your guest list, track RSVPs, and organize seating</p>
          </div>
          
          <div className="mt-4 md:mt-0">
            <Link 
              href={`/events/${selectedEventId}/invite`}
              className="btn-primary"
            >
              Invite More Guests
            </Link>
          </div>
        </div>
        
        {/* Event Selector & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
          <div className="lg:col-span-2 card p-4">
            <label htmlFor="event-selector" className="block text-sm font-medium text-gray-700 mb-2">
              Select Event
            </label>
            <select
              id="event-selector"
              className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent transition-colors"
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
            >
              {mockEvents.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.title} ({new Date(event.date).toLocaleDateString()})
                </option>
              ))}
            </select>
          </div>
          
          <motion.div variants={cardVariants} className="card p-4 flex flex-col justify-between">
            <span className="text-sm text-gray-500">Total Guests</span>
            <div className="mt-2">
              <span className="text-2xl font-serif">{totalGuests}</span>
              <span className="text-sm text-gray-500 ml-2">invited</span>
            </div>
          </motion.div>
          
          <motion.div variants={cardVariants} className="card p-4 flex flex-col justify-between">
            <span className="text-sm text-gray-500">Attending</span>
            <div className="mt-2">
              <span className="text-2xl font-serif text-green-600">{attendingGuests}</span>
              <span className="text-sm text-gray-500 ml-2">
                ({totalPlusOnes > 0 ? `+${totalPlusOnes} guests` : 'no +1s'})
              </span>
            </div>
          </motion.div>
          
          <motion.div variants={cardVariants} className="card p-4 flex flex-col justify-between">
            <span className="text-sm text-gray-500">Response Rate</span>
            <div className="mt-2">
              <span className="text-2xl font-serif">
                {totalGuests > 0 ? Math.round(((attendingGuests + declinedGuests) / totalGuests) * 100) : 0}%
              </span>
              <span className="text-sm text-gray-500 ml-2">
                ({pendingGuests} pending)
              </span>
            </div>
          </motion.div>
        </div>
        
        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="md:flex-1">
            <div className="relative">
              <input 
                type="text"
                className="w-full border border-gray-300 rounded-sm pl-10 pr-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent transition-colors"
                placeholder="Search guests by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
          
          <div>
            <select
              className="w-full md:w-48 border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent transition-colors"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as RsvpStatus | 'all')}
            >
              <option value="all">All Statuses</option>
              <option value="attending">Attending</option>
              <option value="pending">Pending</option>
              <option value="declined">Declined</option>
            </select>
          </div>
        </div>
        
        {/* Bulk Actions */}
        {selectedGuests.length > 0 && (
          <div className="bg-gray-50 border border-gray-200 rounded-sm p-4 mb-6 flex flex-wrap items-center gap-4">
            <span className="text-sm font-medium">
              {selectedGuests.length} {selectedGuests.length === 1 ? 'guest' : 'guests'} selected
            </span>
            
            <div className="flex-grow"></div>
            
            <button
              onClick={handleBulkAssignTable}
              className="btn-secondary-sm"
            >
              Assign Table
            </button>
            
            <button
              onClick={handleBulkSendReminder}
              className="btn-secondary-sm"
            >
              Send Reminder
            </button>
            
            <button
              onClick={handleBulkRemove}
              className="btn-danger-sm"
            >
              Remove
            </button>
          </div>
        )}
        
        {/* Guest Table */}
        <div className="overflow-x-auto">
          <table className="w-full rounded-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="p-4">
                  <input 
                    type="checkbox" 
                    checked={isAllSelected}
                    onChange={handleSelectAll}
                    className="rounded-sm focus:ring-accent text-accent"
                  />
                </th>
                <th className="p-4 font-medium text-sm text-gray-600">Name</th>
                <th className="p-4 font-medium text-sm text-gray-600">Email</th>
                <th className="p-4 font-medium text-sm text-gray-600">Status</th>
                <th className="p-4 font-medium text-sm text-gray-600">Plus Ones</th>
                <th className="p-4 font-medium text-sm text-gray-600">Table</th>
                <th className="p-4 font-medium text-sm text-gray-600">Notes</th>
                <th className="p-4 font-medium text-sm text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredGuests.length > 0 ? (
                filteredGuests.map((guest) => (
                  <tr key={guest.id} className="hover:bg-gray-50">
                    <td className="p-4">
                      <input 
                        type="checkbox" 
                        checked={selectedGuests.includes(guest.id)}
                        onChange={() => handleSelectGuest(guest.id)}
                        className="rounded-sm focus:ring-accent text-accent"
                      />
                    </td>
                    <td className="p-4 font-medium">{guest.name}</td>
                    <td className="p-4 text-gray-700">{guest.email}</td>
                    <td className="p-4">
                      <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                        guest.rsvpStatus === 'attending' ? 'bg-green-100 text-green-800' : 
                        guest.rsvpStatus === 'declined' ? 'bg-red-100 text-red-800' : 
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {guest.rsvpStatus.charAt(0).toUpperCase() + guest.rsvpStatus.slice(1)}
                      </span>
                    </td>
                    <td className="p-4 text-center">{guest.plusOnes}</td>
                    <td className="p-4">{guest.tableAssignment || '—'}</td>
                    <td className="p-4 max-w-xs truncate">{guest.notes || '—'}</td>
                    <td className="p-4">
                      <div className="flex space-x-2">
                        <button className="text-accent hover:text-accent-dark">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                        <button className="text-gray-500 hover:text-red-500">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-500">
                    {searchQuery || statusFilter !== 'all' ? (
                      <div>
                        <p>No guests match your current filters.</p>
                        <button 
                          onClick={() => {
                            setSearchQuery('');
                            setStatusFilter('all');
                          }}
                          className="text-accent hover:underline mt-2"
                        >
                          Clear filters
                        </button>
                      </div>
                    ) : (
                      <div>
                        <p>No guests for this event yet.</p>
                        <Link 
                          href={`/events/${selectedEventId}/invite`}
                          className="text-accent hover:underline mt-2 inline-block"
                        >
                          Invite guests
                        </Link>
                      </div>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </ProtectedRoute>
  );
} 