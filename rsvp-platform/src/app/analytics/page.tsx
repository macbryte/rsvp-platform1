'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Mock data for visualizations
const eventsData = [
  { id: 1, title: 'Summer Gala Fundraiser', attending: 108, notAttending: 42, pending: 25, totalInvited: 175 },
  { id: 2, title: 'Corporate Leadership Retreat', attending: 41, notAttending: 5, pending: 2, totalInvited: 48 },
  { id: 3, title: 'Wedding Anniversary Celebration', attending: 55, notAttending: 25, pending: 40, totalInvited: 120 },
  { id: 4, title: 'Tech Industry Conference', attending: 98, notAttending: 76, pending: 176, totalInvited: 350 },
  { id: 5, title: 'Charity Art Auction', attending: 30, notAttending: 40, pending: 130, totalInvited: 200 },
];

const timelineData = [
  { date: 'Mar 1', responses: 12 },
  { date: 'Mar 5', responses: 25 },
  { date: 'Mar 10', responses: 40 },
  { date: 'Mar 15', responses: 38 },
  { date: 'Mar 20', responses: 56 },
  { date: 'Mar 25', responses: 70 },
  { date: 'Mar 30', responses: 85 },
];

const channelData = [
  { channel: 'Email', count: 245, percentage: 45 },
  { channel: 'SMS', count: 130, percentage: 24 },
  { channel: 'Website', count: 95, percentage: 17 },
  { channel: 'App', count: 75, percentage: 14 },
];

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

// Component for the donut chart
const DonutChart = ({ attending, notAttending, pending, totalInvited }: { 
  attending: number; 
  notAttending: number; 
  pending: number;
  totalInvited: number;
}) => {
  const calculatePercentage = (value: number) => Math.round((value / totalInvited) * 100);
  
  const attendingPercentage = calculatePercentage(attending);
  const notAttendingPercentage = calculatePercentage(notAttending);
  const pendingPercentage = calculatePercentage(pending);
  
  const circumference = 2 * Math.PI * 40; // radius is 40
  
  const attendingOffset = circumference * (1 - attendingPercentage / 100);
  const notAttendingOffset = circumference * (1 - notAttendingPercentage / 100);
  const pendingOffset = circumference * (1 - pendingPercentage / 100);
  
  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        <svg width="180" height="180" viewBox="0 0 100 100" className="transform -rotate-90">
          {/* Background circle */}
          <circle 
            cx="50" 
            cy="50" 
            r="40" 
            fill="none" 
            stroke="#f3f4f6" 
            strokeWidth="12" 
          />
          
          {/* Attending segment */}
          <circle 
            cx="50" 
            cy="50" 
            r="40" 
            fill="none" 
            stroke="#4ade80" 
            strokeWidth="12" 
            strokeDasharray={circumference} 
            strokeDashoffset={attendingOffset} 
            strokeLinecap="round"
            className="transition-all duration-1000 ease-premium"
          />
          
          {/* Not Attending segment - positioned at attendingPercentage */}
          <circle 
            cx="50" 
            cy="50" 
            r="40" 
            fill="none" 
            stroke="#f87171" 
            strokeWidth="12" 
            strokeDasharray={`${circumference * notAttendingPercentage / 100} ${circumference * (1 - notAttendingPercentage / 100)}`}
            strokeDashoffset={0} 
            strokeLinecap="round"
            transform={`rotate(${attendingPercentage * 3.6} 50 50)`}
            className="transition-all duration-1000 ease-premium"
          />
          
          {/* Pending segment - positioned after attending + not attending */}
          <circle 
            cx="50" 
            cy="50" 
            r="40" 
            fill="none" 
            stroke="#fbbf24" 
            strokeWidth="12" 
            strokeDasharray={`${circumference * pendingPercentage / 100} ${circumference * (1 - pendingPercentage / 100)}`}
            strokeDashoffset={0} 
            strokeLinecap="round"
            transform={`rotate(${(attendingPercentage + notAttendingPercentage) * 3.6} 50 50)`}
            className="transition-all duration-1000 ease-premium"
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="font-serif text-3xl font-medium">{attendingPercentage}%</div>
          <div className="text-sm text-gray-500">Response Rate</div>
        </div>
      </div>
      
      <div className="ml-8 space-y-3">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-400 rounded-sm mr-2"></div>
          <div className="text-sm">{attending} Attending ({attendingPercentage}%)</div>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-400 rounded-sm mr-2"></div>
          <div className="text-sm">{notAttending} Not Attending ({notAttendingPercentage}%)</div>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-yellow-400 rounded-sm mr-2"></div>
          <div className="text-sm">{pending} Pending ({pendingPercentage}%)</div>
        </div>
      </div>
    </div>
  );
};

// Component for the bar chart
const BarChart = ({ data }: { data: { date: string; responses: number }[] }) => {
  const maxValue = Math.max(...data.map(item => item.responses));
  
  return (
    <div className="w-full h-64 flex flex-col">
      <div className="flex-1 flex items-end relative">
        {data.map((item, index) => {
          const height = (item.responses / maxValue) * 100;
          
          return (
            <div 
              key={index} 
              className="flex-1 flex flex-col items-center justify-end px-1"
            >
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="w-full max-w-[30px] bg-accent rounded-t-sm relative group"
              >
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                  {item.responses} responses
                </div>
              </motion.div>
              <div className="text-xs text-gray-500 mt-2">{item.date}</div>
            </div>
          );
        })}
        
        {/* Y-axis labels */}
        <div className="absolute left-0 inset-y-0 flex flex-col justify-between pointer-events-none -ml-6">
          <div className="text-xs text-gray-500">{maxValue}</div>
          <div className="text-xs text-gray-500">{Math.round(maxValue / 2)}</div>
          <div className="text-xs text-gray-500">0</div>
        </div>
        
        {/* Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          <div className="border-t border-gray-100 w-full h-0"></div>
          <div className="border-t border-gray-100 w-full h-0"></div>
          <div className="border-t border-gray-100 w-full h-0"></div>
        </div>
      </div>
    </div>
  );
};

export default function AnalyticsPage() {
  const [selectedEvent, setSelectedEvent] = useState<number>(1);
  
  const selectedEventData = eventsData.find(event => event.id === selectedEvent) || eventsData[0];
  
  const totalResponses = selectedEventData.attending + selectedEventData.notAttending;
  const responseRate = Math.round((totalResponses / selectedEventData.totalInvited) * 100);
  
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl md:text-4xl font-serif text-gray-800 mb-4">Responses & Analytics</h1>
        <p className="text-gray-600 max-w-3xl">
          Track response rates, patterns, and gain valuable insights into your events.
        </p>
      </div>
      
      {/* Event Selector */}
      <div className="card p-6">
        <label htmlFor="event-selector" className="block text-sm font-medium text-gray-700 mb-2">
          Select Event
        </label>
        <select
          id="event-selector"
          className="w-full md:max-w-md border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent/60 transition-colors bg-white"
          value={selectedEvent}
          onChange={(e) => setSelectedEvent(Number(e.target.value))}
        >
          {eventsData.map((event) => (
            <option key={event.id} value={event.id}>
              {event.title}
            </option>
          ))}
        </select>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div variants={cardVariants} className="card p-6">
          <div className="text-sm text-gray-500 mb-2">Total Invited</div>
          <div className="text-2xl font-serif">{selectedEventData.totalInvited}</div>
          <div className="text-sm text-gray-500 mt-2">guests</div>
        </motion.div>
        
        <motion.div variants={cardVariants} className="card p-6">
          <div className="text-sm text-gray-500 mb-2">Response Rate</div>
          <div className="text-2xl font-serif">{responseRate}%</div>
          <div className="text-sm text-gray-500 mt-2">{totalResponses} responses</div>
        </motion.div>
        
        <motion.div variants={cardVariants} className="card p-6">
          <div className="text-sm text-gray-500 mb-2">Attending</div>
          <div className="text-2xl font-serif text-green-600">{selectedEventData.attending}</div>
          <div className="text-sm text-gray-500 mt-2">
            {Math.round((selectedEventData.attending / selectedEventData.totalInvited) * 100)}% of invited
          </div>
        </motion.div>
        
        <motion.div variants={cardVariants} className="card p-6">
          <div className="text-sm text-gray-500 mb-2">Not Attending</div>
          <div className="text-2xl font-serif text-red-500">{selectedEventData.notAttending}</div>
          <div className="text-sm text-gray-500 mt-2">
            {Math.round((selectedEventData.notAttending / selectedEventData.totalInvited) * 100)}% of invited
          </div>
        </motion.div>
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={cardVariants} className="card p-6">
          <h2 className="text-xl font-serif mb-6">Response Breakdown</h2>
          <DonutChart 
            attending={selectedEventData.attending}
            notAttending={selectedEventData.notAttending}
            pending={selectedEventData.pending}
            totalInvited={selectedEventData.totalInvited}
          />
        </motion.div>
        
        <motion.div variants={cardVariants} className="card p-6">
          <h2 className="text-xl font-serif mb-6">Response Timeline</h2>
          <BarChart data={timelineData} />
        </motion.div>
      </div>
      
      {/* Response Channels */}
      <motion.div variants={cardVariants} className="card p-6">
        <h2 className="text-xl font-serif mb-6">Response Channels</h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Channel</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Responses</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Percentage</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Distribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {channelData.map((channel, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-br from-accent/80 to-accent rounded-sm flex items-center justify-center text-white">
                        {channel.channel === 'Email' && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        )}
                        {channel.channel === 'SMS' && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                          </svg>
                        )}
                        {channel.channel === 'Website' && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                          </svg>
                        )}
                        {channel.channel === 'App' && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{channel.channel}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{channel.count}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{channel.percentage}%</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${channel.percentage}%` }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-accent rounded-full h-2"
                      ></motion.div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
      
      {/* Insights */}
      <motion.div variants={cardVariants} className="card p-6 bg-gradient-to-br from-platinum/30 to-champagne/30">
        <h2 className="text-xl font-serif mb-4">Event Insights</h2>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="bg-accent/10 p-2 rounded-sm mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-1">High Response Rate</h3>
              <p className="text-gray-600 text-sm">Your response rate of {responseRate}% is higher than the average of 48% for similar events.</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-accent/10 p-2 rounded-sm mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-1">Response Time</h3>
              <p className="text-gray-600 text-sm">Most guests responded within 5 days of receiving their invitation.</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-accent/10 p-2 rounded-sm mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-1">Cost Efficiency</h3>
              <p className="text-gray-600 text-sm">Based on confirmed attendees, your cost per guest is approximately $82.50.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
} 