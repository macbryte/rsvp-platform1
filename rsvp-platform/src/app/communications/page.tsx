'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

// Mock data
const eventsList = [
  { id: 1, title: 'Summer Gala Fundraiser' },
  { id: 2, title: 'Corporate Leadership Retreat' },
  { id: 3, title: 'Wedding Anniversary Celebration' },
  { id: 4, title: 'Tech Industry Conference' },
  { id: 5, title: 'Charity Art Auction' },
];

const messageTemplates = [
  { 
    id: 1, 
    name: 'Initial Invitation', 
    subject: 'You\'re Invited: {{event_name}}', 
    content: 'Dear {{guest_name}},\n\nWe are pleased to invite you to {{event_name}} on {{event_date}} at {{event_location}}.\n\nPlease RSVP by {{rsvp_deadline}}.\n\nWe look forward to seeing you there!\n\nBest regards,\n{{host_name}}' 
  },
  { 
    id: 2, 
    name: 'RSVP Reminder', 
    subject: 'Reminder: Please RSVP for {{event_name}}', 
    content: 'Dear {{guest_name}},\n\nThis is a friendly reminder to RSVP for {{event_name}} on {{event_date}}. We haven\'t heard from you yet, and we\'d love to know if you can make it.\n\nThe RSVP deadline is {{rsvp_deadline}}.\n\nBest regards,\n{{host_name}}' 
  },
  { 
    id: 3, 
    name: 'Thank You for RSVP', 
    subject: 'Thank You for Your RSVP to {{event_name}}', 
    content: 'Dear {{guest_name}},\n\nThank you for responding to our invitation to {{event_name}}. We\'re excited that you\'ll be joining us!\n\nEvent details:\nDate: {{event_date}}\nTime: {{event_time}}\nLocation: {{event_location}}\n\nWe look forward to seeing you there!\n\nBest regards,\n{{host_name}}' 
  },
  { 
    id: 4, 
    name: 'Event Update', 
    subject: 'Important Update: {{event_name}}', 
    content: 'Dear {{guest_name}},\n\nWe\'re writing to inform you of an important update regarding {{event_name}}.\n\n{{update_details}}\n\nIf you have any questions, please don\'t hesitate to contact us.\n\nBest regards,\n{{host_name}}' 
  },
  { 
    id: 5, 
    name: 'Event Reminder', 
    subject: 'Reminder: {{event_name}} is Coming Up!', 
    content: 'Dear {{guest_name}},\n\nThis is a friendly reminder that {{event_name}} is coming up on {{event_date}} at {{event_time}}.\n\nLocation: {{event_location}}\n\nWe look forward to seeing you there!\n\nBest regards,\n{{host_name}}' 
  },
];

const sentMessageHistory = [
  { 
    id: 1, 
    eventId: 1, 
    templateId: 1, 
    subject: 'You\'re Invited: Summer Gala Fundraiser', 
    recipients: 175, 
    sentDate: '2024-05-15 10:30 AM',
    openRate: 68
  },
  { 
    id: 2, 
    eventId: 1, 
    templateId: 2, 
    subject: 'Reminder: Please RSVP for Summer Gala Fundraiser', 
    recipients: 87, 
    sentDate: '2024-05-22 11:15 AM',
    openRate: 72
  },
  { 
    id: 3, 
    eventId: 2, 
    templateId: 1, 
    subject: 'You\'re Invited: Corporate Leadership Retreat', 
    recipients: 48, 
    sentDate: '2024-05-10 09:00 AM',
    openRate: 92
  },
  { 
    id: 4, 
    eventId: 3, 
    templateId: 3, 
    subject: 'Thank You for Your RSVP to Wedding Anniversary Celebration', 
    recipients: 65, 
    sentDate: '2024-05-05 03:45 PM',
    openRate: 85
  },
  { 
    id: 5, 
    eventId: 4, 
    templateId: 4, 
    subject: 'Important Update: Tech Industry Conference', 
    recipients: 350, 
    sentDate: '2024-04-28 02:30 PM',
    openRate: 76
  },
];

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

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }
  }
};

export default function CommunicationsPage() {
  const [activeTab, setActiveTab] = useState<'compose' | 'history'>('compose');
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);
  const [recipientFilter, setRecipientFilter] = useState<string>('all');
  const [subject, setSubject] = useState<string>('');
  const [messageContent, setMessageContent] = useState<string>('');
  const [previewMode, setPreviewMode] = useState<boolean>(false);

  // Placeholder for the selected template
  const template = messageTemplates.find(t => t.id === selectedTemplate);

  const handleTemplateSelect = (templateId: number) => {
    setSelectedTemplate(templateId);
    const template = messageTemplates.find(t => t.id === templateId);
    if (template) {
      // Replace placeholders with actual values (would use real data in production)
      let processedSubject = template.subject
        .replace('{{event_name}}', selectedEvent || '[Event Name]');
      
      let processedContent = template.content
        .replace(/{{event_name}}/g, selectedEvent || '[Event Name]')
        .replace(/{{guest_name}}/g, '[Guest Name]')
        .replace(/{{event_date}}/g, '[Event Date]')
        .replace(/{{event_time}}/g, '[Event Time]')
        .replace(/{{event_location}}/g, '[Event Location]')
        .replace(/{{rsvp_deadline}}/g, '[RSVP Deadline]')
        .replace(/{{host_name}}/g, '[Host Name]')
        .replace(/{{update_details}}/g, '[Update Details]');
      
      setSubject(processedSubject);
      setMessageContent(processedContent);
    }
  };

  const togglePreviewMode = () => {
    setPreviewMode(!previewMode);
  };

  const handleSendMessage = () => {
    // In a real app, this would send the message to the selected recipients
    alert('Message sent successfully to selected recipients!');
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl md:text-4xl font-serif text-gray-800 mb-4">Communications</h1>
        <p className="text-gray-600 max-w-3xl">
          Send personalized messages to your guests. Create and manage invitations, reminders, updates, and more.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          className={`px-6 py-3 font-medium text-sm border-b-2 -mb-px ${
            activeTab === 'compose' 
              ? 'border-accent text-accent' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('compose')}
        >
          Compose Message
        </button>
        <button
          className={`px-6 py-3 font-medium text-sm border-b-2 -mb-px ${
            activeTab === 'history' 
              ? 'border-accent text-accent' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('history')}
        >
          Message History
        </button>
      </div>

      {/* Compose Tab */}
      {activeTab === 'compose' && (
        <div className="space-y-8">
          <motion.div variants={itemVariants} className="card p-6">
            <h2 className="text-xl font-serif mb-6">Message Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="event" className="block text-sm font-medium text-gray-700 mb-2">
                  Select Event
                </label>
                <select
                  id="event"
                  className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent/60 transition-colors bg-white"
                  value={selectedEvent}
                  onChange={(e) => setSelectedEvent(e.target.value)}
                >
                  <option value="">Select an event</option>
                  {eventsList.map((event) => (
                    <option key={event.id} value={event.title}>
                      {event.title}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="recipients" className="block text-sm font-medium text-gray-700 mb-2">
                  Recipients
                </label>
                <select
                  id="recipients"
                  className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent/60 transition-colors bg-white"
                  value={recipientFilter}
                  onChange={(e) => setRecipientFilter(e.target.value)}
                >
                  <option value="all">All Guests</option>
                  <option value="attending">Attending Guests</option>
                  <option value="notAttending">Not Attending Guests</option>
                  <option value="pending">Pending Response</option>
                  <option value="custom">Custom Selection</option>
                </select>
                
                {recipientFilter === 'custom' && (
                  <button className="mt-2 text-sm text-accent hover:text-accent/80 transition-colors">
                    Select specific guests
                  </button>
                )}
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Templates */}
            <div className="lg:col-span-1">
              <div className="card p-6 h-full">
                <h2 className="text-xl font-serif mb-4">Templates</h2>
                <div className="space-y-3">
                  {messageTemplates.map((template) => (
                    <button
                      key={template.id}
                      className={`w-full text-left px-4 py-3 border rounded-sm transition-colors ${
                        selectedTemplate === template.id
                          ? 'border-accent/60 bg-accent/5'
                          : 'border-gray-200 hover:border-accent/30'
                      }`}
                      onClick={() => handleTemplateSelect(template.id)}
                    >
                      <div className="font-medium">{template.name}</div>
                      <div className="text-sm text-gray-500 truncate">
                        {template.subject}
                      </div>
                    </button>
                  ))}
                  <button className="w-full text-left px-4 py-3 border border-dashed border-gray-300 rounded-sm text-gray-500 hover:border-accent/30 hover:text-accent transition-colors">
                    <div className="flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                      </svg>
                      Create New Template
                    </div>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Message Editor */}
            <div className="lg:col-span-3">
              <div className="card p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-serif">Message</h2>
                  <div>
                    <button
                      className={`px-4 py-2 text-sm mr-2 ${
                        previewMode 
                          ? 'text-gray-500 hover:text-gray-700'
                          : 'bg-accent text-white hover:bg-accent/90'
                      } rounded-sm transition-colors`}
                      onClick={togglePreviewMode}
                    >
                      {previewMode ? 'Edit Message' : 'Preview'}
                    </button>
                    <button
                      className="px-4 py-2 text-sm bg-accent text-white hover:bg-accent/90 rounded-sm transition-colors"
                      onClick={handleSendMessage}
                    >
                      Send Message
                    </button>
                  </div>
                </div>
                
                {!previewMode ? (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subject Line
                      </label>
                      <input
                        type="text"
                        id="subject"
                        className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent/60 transition-colors"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Enter subject line"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message Content
                      </label>
                      <textarea
                        id="message"
                        className="w-full border border-gray-300 rounded-sm px-4 py-2 h-64 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent/60 transition-colors"
                        value={messageContent}
                        onChange={(e) => setMessageContent(e.target.value)}
                        placeholder="Enter your message content"
                      />
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      <p>Available placeholders:</p>
                      <ul className="flex flex-wrap gap-2 mt-1">
                        <li><span className="inline-block px-2 py-1 bg-gray-100 rounded-sm">{'{{guest_name}}'}</span></li>
                        <li><span className="inline-block px-2 py-1 bg-gray-100 rounded-sm">{'{{event_name}}'}</span></li>
                        <li><span className="inline-block px-2 py-1 bg-gray-100 rounded-sm">{'{{event_date}}'}</span></li>
                        <li><span className="inline-block px-2 py-1 bg-gray-100 rounded-sm">{'{{event_time}}'}</span></li>
                        <li><span className="inline-block px-2 py-1 bg-gray-100 rounded-sm">{'{{event_location}}'}</span></li>
                        <li><span className="inline-block px-2 py-1 bg-gray-100 rounded-sm">{'{{rsvp_deadline}}'}</span></li>
                        <li><span className="inline-block px-2 py-1 bg-gray-100 rounded-sm">{'{{host_name}}'}</span></li>
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="border rounded-sm p-6 bg-white">
                    <div className="mb-6 border-b pb-4">
                      <div className="text-sm text-gray-500 mb-1">From: Your Name &lt;your.email@example.com&gt;</div>
                      <div className="text-sm text-gray-500 mb-1">To: [Recipients]</div>
                      <div className="text-sm text-gray-500 mb-1">Subject: {subject}</div>
                    </div>
                    <div className="text-gray-800 whitespace-pre-wrap">
                      {messageContent}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <motion.div variants={itemVariants} className="card p-6">
          <h2 className="text-xl font-serif mb-6">Message History</h2>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Sent</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Recipients</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Open Rate</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sentMessageHistory.map((message) => {
                  const event = eventsList.find(e => e.id === message.eventId);
                  return (
                    <tr key={message.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm">{message.sentDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">{event?.title}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{message.subject}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">{message.recipients}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="mr-2 text-sm">{message.openRate}%</div>
                          <div className="w-16 bg-gray-200 rounded-full h-1.5">
                            <div 
                              className="bg-accent rounded-full h-1.5"
                              style={{ width: `${message.openRate}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <button className="text-gray-500 hover:text-accent transition-colors">
                            <span className="sr-only">View</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button className="text-gray-500 hover:text-accent transition-colors">
                            <span className="sr-only">Duplicate</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
} 