import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Types
type QuickAction = {
  id: string;
  title: string;
  description: string;
  icon: JSX.Element;
  href: string;
};

type EventSummary = {
  id: string;
  title: string;
  date: string;
  totalInvited: number;
  confirmed: number;
  pending: number;
};

type ActivityItem = {
  id: string;
  actionType: 'rsvp' | 'message' | 'event-update';
  eventId: string;
  eventTitle: string;
  person?: string;
  message?: string;
  timestamp: string;
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 }
  }
};

type DashboardProps = {
  userName: string;
};

const Dashboard: React.FC<DashboardProps> = ({ userName }) => {
  // Mock data for quick actions
  const quickActions: QuickAction[] = [
    {
      id: '1',
      title: 'Create Event',
      description: 'Set up a new event and invite guests',
      icon: (
        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
        </svg>
      ),
      href: '/events/create'
    },
    {
      id: '2',
      title: 'Manage Guests',
      description: 'View and edit your guest lists',
      icon: (
        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      href: '/guests'
    },
    {
      id: '3',
      title: 'Message Center',
      description: 'Send updates and communicate with guests',
      icon: (
        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      href: '/messages'
    },
    {
      id: '4',
      title: 'Analytics',
      description: 'Track responses and event performance',
      icon: (
        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      href: '/analytics'
    }
  ];

  // Mock data for upcoming events
  const upcomingEvents: EventSummary[] = [
    {
      id: '1',
      title: 'Annual Gala Dinner',
      date: '2025-05-15',
      totalInvited: 120,
      confirmed: 78,
      pending: 30
    },
    {
      id: '2',
      title: 'Team Building Workshop',
      date: '2025-04-10',
      totalInvited: 45,
      confirmed: 40,
      pending: 5
    },
    {
      id: '3',
      title: 'Product Launch Party',
      date: '2025-06-22',
      totalInvited: 200,
      confirmed: 85,
      pending: 95
    }
  ];

  // Mock data for recent activity
  const recentActivity: ActivityItem[] = [
    {
      id: '1',
      actionType: 'rsvp',
      eventId: '1',
      eventTitle: 'Annual Gala Dinner',
      person: 'John Smith',
      timestamp: '2 hours ago'
    },
    {
      id: '2',
      actionType: 'message',
      eventId: '2',
      eventTitle: 'Team Building Workshop',
      person: 'Sarah Johnson',
      message: 'Do we need to bring anything specific to the workshop?',
      timestamp: '5 hours ago'
    },
    {
      id: '3',
      actionType: 'rsvp',
      eventId: '1',
      eventTitle: 'Annual Gala Dinner',
      person: 'Michael Brown',
      timestamp: '1 day ago'
    },
    {
      id: '4',
      actionType: 'event-update',
      eventId: '3',
      eventTitle: 'Product Launch Party',
      message: 'Venue changed to Grand Hotel Ballroom',
      timestamp: '2 days ago'
    }
  ];

  // Format a date for display
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  // Calculate response rate percentage
  const calculateResponseRate = (confirmed: number, total: number) => {
    return Math.round((confirmed / total) * 100);
  };

  // Get icon for activity type
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'rsvp':
        return (
          <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
            <svg className="h-4 w-4 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        );
      case 'message':
        return (
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
            <svg className="h-4 w-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
        );
      case 'event-update':
        return (
          <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
            <svg className="h-4 w-4 text-amber-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
        );
      default:
        return null;
    }
  };

  // Get text for activity item
  const getActivityText = (activity: ActivityItem) => {
    switch (activity.actionType) {
      case 'rsvp':
        return (
          <p className="text-gray-600">
            <span className="font-medium text-gray-900">{activity.person}</span> responded to your invitation for <Link href={`/events/${activity.eventId}`} className="text-accent hover:underline">{activity.eventTitle}</Link>
          </p>
        );
      case 'message':
        return (
          <>
            <p className="text-gray-600">
              <span className="font-medium text-gray-900">{activity.person}</span> sent a message about <Link href={`/events/${activity.eventId}`} className="text-accent hover:underline">{activity.eventTitle}</Link>
            </p>
            {activity.message && (
              <p className="mt-1 text-sm text-gray-500 italic">"{activity.message}"</p>
            )}
          </>
        );
      case 'event-update':
        return (
          <p className="text-gray-600">
            <span className="font-medium text-gray-900">Update</span> for <Link href={`/events/${activity.eventId}`} className="text-accent hover:underline">{activity.eventTitle}</Link>: {activity.message}
          </p>
        );
      default:
        return null;
    }
  };

  return (
    <div className="py-8">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Greeting */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h1 className="text-3xl font-serif text-gray-800 mb-2">
            Welcome back, {userName}
          </h1>
          <p className="text-gray-600">
            Here's what's happening with your events
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-serif text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map(action => (
              <Link
                key={action.id}
                href={action.href}
                className="block p-6 bg-white border border-gray-200 rounded-sm shadow-sm hover:border-accent hover:shadow-md transition-all"
              >
                <div className="flex items-center mb-3">
                  <div className="h-10 w-10 rounded-full bg-accent-50 flex items-center justify-center text-accent">
                    {action.icon}
                  </div>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">{action.title}</h3>
                <p className="text-sm text-gray-500">{action.description}</p>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 border border-gray-200 rounded-sm shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Total Events</h3>
            <div className="flex items-end space-x-2">
              <div className="text-3xl font-bold text-gray-900">{upcomingEvents.length}</div>
              <div className="text-sm text-green-600 pb-1">Active</div>
            </div>
          </div>

          <div className="bg-white p-6 border border-gray-200 rounded-sm shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Total Guests</h3>
            <div className="flex items-end space-x-2">
              <div className="text-3xl font-bold text-gray-900">
                {upcomingEvents.reduce((sum, event) => sum + event.totalInvited, 0)}
              </div>
              <div className="text-sm text-green-600 pb-1">Invited</div>
            </div>
          </div>

          <div className="bg-white p-6 border border-gray-200 rounded-sm shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">Average Response Rate</h3>
            <div className="flex items-end space-x-2">
              <div className="text-3xl font-bold text-gray-900">
                {Math.round(
                  upcomingEvents.reduce((sum, event) => sum + calculateResponseRate(event.confirmed, event.totalInvited), 0) / 
                  upcomingEvents.length
                )}%
              </div>
              <div className="text-sm text-gray-500 pb-1">Confirmed</div>
            </div>
          </div>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Events */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-serif text-gray-800">Upcoming Events</h2>
              <Link href="/events" className="text-accent hover:underline text-sm">
                View all events
              </Link>
            </div>

            <div className="space-y-4">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map(event => (
                  <Link
                    href={`/events/${event.id}`}
                    key={event.id}
                    className="block bg-white p-4 border border-gray-200 rounded-sm shadow-sm hover:border-accent transition-all"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                      <div className="mb-2 md:mb-0">
                        <h3 className="text-lg font-medium text-gray-900">{event.title}</h3>
                        <p className="text-sm text-gray-500">{formatDate(event.date)}</p>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="text-xl font-semibold text-gray-900">{event.totalInvited}</div>
                          <div className="text-xs text-gray-500">Invited</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-semibold text-green-600">{event.confirmed}</div>
                          <div className="text-xs text-gray-500">Confirmed</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-semibold text-amber-600">{event.pending}</div>
                          <div className="text-xs text-gray-500">Pending</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-semibold text-red-600">{event.totalInvited - event.confirmed - event.pending}</div>
                          <div className="text-xs text-gray-500">Declined</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-accent to-accent-light"
                        style={{ width: `${calculateResponseRate(event.confirmed, event.totalInvited)}%` }}
                      ></div>
                    </div>
                    <div className="mt-1 flex justify-between text-xs text-gray-500">
                      <span>{calculateResponseRate(event.confirmed, event.totalInvited)}% response rate</span>
                      <span>{event.pending} awaiting response</span>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="bg-white p-6 border border-gray-200 rounded-sm text-center">
                  <p className="text-gray-500">No upcoming events</p>
                  <Link href="/events/create" className="mt-2 inline-block text-accent hover:underline">
                    Create your first event
                  </Link>
                </div>
              )}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-serif text-gray-800">Recent Activity</h2>
              <Link href="/activity" className="text-accent hover:underline text-sm">
                View all
              </Link>
            </div>

            <div className="bg-white border border-gray-200 rounded-sm shadow-sm">
              {recentActivity.length > 0 ? (
                <ul className="divide-y divide-gray-200">
                  {recentActivity.map(activity => (
                    <li key={activity.id} className="p-4">
                      <div className="flex space-x-3">
                        <div className="flex-shrink-0">
                          {getActivityIcon(activity.actionType)}
                        </div>
                        <div className="min-w-0 flex-1">
                          {getActivityText(activity)}
                          <div className="mt-1 text-xs text-gray-400">
                            {activity.timestamp}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-6 text-center">
                  <p className="text-gray-500">No recent activity</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard; 