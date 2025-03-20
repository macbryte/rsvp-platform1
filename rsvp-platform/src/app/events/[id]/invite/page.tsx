'use client';

import React, { useState } from 'react';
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

// Mock data for an event
const mockEvent = {
  id: '1',
  title: 'Annual Gala Dinner',
};

export default function InviteGuestsPage() {
  const params = useParams();
  const router = useRouter();
  const eventId = params.id as string;
  
  const [activeTab, setActiveTab] = useState('email');
  const [emails, setEmails] = useState('');
  const [customMessage, setCustomMessage] = useState(
    `You're invited to my event!\n\nI'd love for you to join us. Please RSVP by clicking the link below.`
  );
  const [selectedTemplate, setSelectedTemplate] = useState('standard');
  const [isSending, setIsSending] = useState(false);
  const [invitationsSent, setInvitationsSent] = useState(false);
  
  // Mock templates
  const templates = [
    { id: 'standard', name: 'Standard', description: 'A clean, simple invitation' },
    { id: 'elegant', name: 'Elegant', description: 'Sophisticated design with serif typography' },
    { id: 'festive', name: 'Festive', description: 'Colorful and celebratory' },
    { id: 'minimal', name: 'Minimal', description: 'Just the essential information' },
  ];
  
  // Mock contacts for the import tab
  const mockContacts = [
    { id: '1', name: 'John Smith', email: 'john@example.com', selected: false },
    { id: '2', name: 'Sarah Johnson', email: 'sarah@example.com', selected: false },
    { id: '3', name: 'Michael Brown', email: 'michael@example.com', selected: false },
    { id: '4', name: 'Emily Davis', email: 'emily@example.com', selected: false },
    { id: '5', name: 'Robert Wilson', email: 'robert@example.com', selected: false },
    { id: '6', name: 'Jennifer Lee', email: 'jennifer@example.com', selected: false },
    { id: '7', name: 'David Martinez', email: 'david@example.com', selected: false },
    { id: '8', name: 'Amanda Taylor', email: 'amanda@example.com', selected: false },
  ];
  
  const [contacts, setContacts] = useState(mockContacts);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter contacts based on search term
  const filteredContacts = contacts.filter(contact => 
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    contact.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Toggle selection of a contact
  const toggleContact = (id) => {
    setContacts(contacts.map(contact => 
      contact.id === id ? { ...contact, selected: !contact.selected } : contact
    ));
  };
  
  // Count selected contacts
  const selectedCount = contacts.filter(c => c.selected).length;
  
  // Handle form submission for email invites
  const handleEmailInvite = (e) => {
    e.preventDefault();
    
    if (!emails.trim()) {
      alert('Please enter at least one email address');
      return;
    }
    
    setIsSending(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSending(false);
      setInvitationsSent(true);
      
      // Reset form after a delay
      setTimeout(() => {
        setInvitationsSent(false);
        setEmails('');
      }, 5000);
    }, 1500);
  };
  
  // Handle form submission for contact invites
  const handleContactInvite = () => {
    const selectedEmails = contacts.filter(c => c.selected).map(c => c.email);
    
    if (selectedEmails.length === 0) {
      alert('Please select at least one contact');
      return;
    }
    
    setIsSending(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSending(false);
      setInvitationsSent(true);
      
      // Reset selections after a delay
      setTimeout(() => {
        setInvitationsSent(false);
        setContacts(contacts.map(c => ({ ...c, selected: false })));
      }, 5000);
    }, 1500);
  };
  
  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          variants={pageVariants}
          initial="initial"
          animate="animate"
          className="max-w-4xl mx-auto"
        >
          {/* Header with back button */}
          <motion.div variants={itemVariants} className="mb-6 flex items-center">
            <button 
              onClick={() => router.push(`/events/${eventId}`)} 
              className="mr-4 text-gray-500 hover:text-gray-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-3xl font-serif text-gray-800">Invite Guests</h1>
          </motion.div>
          
          <motion.p variants={itemVariants} className="mb-6 text-gray-600">
            Send invitations for <span className="font-medium">{mockEvent.title}</span>
          </motion.p>
          
          {/* Success Message */}
          {invitationsSent && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-sm flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Invitations sent successfully!
            </motion.div>
          )}
          
          {/* Invitation Method Tabs */}
          <motion.div variants={itemVariants} className="mb-6 border-b border-gray-200">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('email')}
                className={`py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'email'
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Email Addresses
              </button>
              <button
                onClick={() => setActiveTab('contacts')}
                className={`py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'contacts'
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Import Contacts
              </button>
              <button
                onClick={() => setActiveTab('link')}
                className={`py-4 text-sm font-medium border-b-2 ${
                  activeTab === 'link'
                    ? 'border-accent text-accent'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Invitation Link
              </button>
            </nav>
          </motion.div>
          
          {/* Email Addresses Tab */}
          {activeTab === 'email' && (
            <motion.form 
              variants={itemVariants}
              onSubmit={handleEmailInvite}
              className="space-y-6"
            >
              <div>
                <label htmlFor="emails" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Addresses
                </label>
                <textarea
                  id="emails"
                  value={emails}
                  onChange={(e) => setEmails(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-accent focus:border-accent"
                  placeholder="Enter email addresses separated by commas or new lines"
                />
                <p className="mt-1 text-xs text-gray-500">
                  You can enter multiple email addresses separated by commas or new lines.
                </p>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Custom Message (Optional)
                </label>
                <textarea
                  id="message"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-accent focus:border-accent"
                  placeholder="Add a personal message to your invitation"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Invitation Template
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {templates.map(template => (
                    <div 
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`border rounded-sm p-4 cursor-pointer ${
                        selectedTemplate === template.id 
                          ? 'border-accent ring-1 ring-accent' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center">
                        <input
                          type="radio"
                          checked={selectedTemplate === template.id}
                          onChange={() => setSelectedTemplate(template.id)}
                          className="h-4 w-4 text-accent border-gray-300 focus:ring-accent"
                        />
                        <span className="ml-3 font-medium">{template.name}</span>
                      </div>
                      <p className="mt-1 text-sm text-gray-500 ml-7">{template.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSending || !emails.trim()}
                  className="btn-primary px-4 py-2 relative"
                >
                  {isSending ? (
                    <>
                      <span className="opacity-0">Send Invitations</span>
                      <svg className="animate-spin h-5 w-5 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    </>
                  ) : (
                    'Send Invitations'
                  )}
                </button>
              </div>
            </motion.form>
          )}
          
          {/* Import Contacts Tab */}
          {activeTab === 'contacts' && (
            <motion.div variants={itemVariants} className="space-y-6">
              <div>
                <div className="mb-4">
                  <label htmlFor="search" className="sr-only">Search contacts</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <input
                      id="search"
                      type="search"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-accent focus:border-accent"
                      placeholder="Search contacts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="border border-gray-200 rounded-sm overflow-hidden">
                  <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        id="select-all"
                        type="checkbox"
                        className="h-4 w-4 text-accent border-gray-300 rounded focus:ring-accent"
                        checked={contacts.length > 0 && contacts.every(c => c.selected)}
                        onChange={() => {
                          const allSelected = contacts.every(c => c.selected);
                          setContacts(contacts.map(c => ({ ...c, selected: !allSelected })));
                        }}
                      />
                      <label htmlFor="select-all" className="ml-2 text-sm font-medium text-gray-700">
                        Select All
                      </label>
                    </div>
                    <span className="text-sm text-gray-500">
                      {selectedCount} selected
                    </span>
                  </div>
                  
                  <div className="max-h-80 overflow-y-auto">
                    {filteredContacts.length > 0 ? (
                      <ul className="divide-y divide-gray-200">
                        {filteredContacts.map(contact => (
                          <li 
                            key={contact.id} 
                            className="px-4 py-3 hover:bg-gray-50 flex items-center cursor-pointer"
                            onClick={() => toggleContact(contact.id)}
                          >
                            <input
                              type="checkbox"
                              className="h-4 w-4 text-accent border-gray-300 rounded focus:ring-accent"
                              checked={contact.selected}
                              onChange={() => toggleContact(contact.id)}
                              onClick={(e) => e.stopPropagation()}
                            />
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">{contact.name}</p>
                              <p className="text-sm text-gray-500">{contact.email}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="px-4 py-6 text-center">
                        <p className="text-gray-500">No contacts found</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1">
                  Custom Message (Optional)
                </label>
                <textarea
                  id="contact-message"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-accent focus:border-accent"
                  placeholder="Add a personal message to your invitation"
                />
              </div>
              
              <div className="flex justify-end">
                <button
                  onClick={handleContactInvite}
                  disabled={isSending || selectedCount === 0}
                  className="btn-primary px-4 py-2 relative"
                >
                  {isSending ? (
                    <>
                      <span className="opacity-0">Send Invitations</span>
                      <svg className="animate-spin h-5 w-5 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    </>
                  ) : (
                    'Send Invitations'
                  )}
                </button>
              </div>
            </motion.div>
          )}
          
          {/* Invitation Link Tab */}
          {activeTab === 'link' && (
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-sm border border-gray-200">
                <h2 className="text-lg font-medium mb-2">Share Invitation Link</h2>
                <p className="text-gray-600 mb-4">
                  Share this link with your guests to allow them to RSVP directly.
                </p>
                
                <div className="relative">
                  <input
                    type="text"
                    className="block w-full pr-20 px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-accent focus:border-accent bg-white"
                    value={`https://rsvp-platform.com/invite/${eventId}`}
                    readOnly
                  />
                  <button
                    className="absolute right-1 top-1 bottom-1 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-sm text-sm"
                    onClick={() => {
                      navigator.clipboard.writeText(`https://rsvp-platform.com/invite/${eventId}`);
                      alert('Link copied to clipboard!');
                    }}
                  >
                    Copy
                  </button>
                </div>
                
                <div className="mt-6">
                  <h3 className="text-sm font-medium mb-3">Share on Social Media</h3>
                  <div className="flex space-x-4">
                    <button className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                      </svg>
                    </button>
                    <button className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.126 10.126 0 01-3.127 1.195 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                    </button>
                    <button className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </button>
                    <button className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.141 15.39c-.242.041-.483.083-.729.083-1.223 0-2.317-.599-2.317-1.693 0-2.583 6.262-2.063 6.262-5.693 0-2.52-2.173-3.637-4.995-3.637-2.825 0-5.954 1.381-5.954 3.968 0 .97.587 1.64 1.769 1.64 2.265 0 1.211-3.223 4.311-3.223 1.375 0 2.262.65 2.262 1.64 0 2.379-6.262 2.01-6.262 5.569 0 2.552 2.069 3.531 4.089 3.531.484 0 1.109-.043 1.564-.129V15.39z" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="text-sm font-medium mb-2">QR Code</h3>
                  <p className="text-gray-600 mb-3 text-sm">
                    Guests can scan this code with their phone to access the RSVP page.
                  </p>
                  <div className="bg-white p-4 inline-block border border-gray-200">
                    {/* Placeholder for QR code */}
                    <div className="h-32 w-32 bg-gray-200 flex items-center justify-center">
                      <span className="text-xs text-gray-500">QR Code</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <button className="text-sm text-accent hover:text-accent-dark">
                      Download QR Code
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