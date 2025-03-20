'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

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

// Mock user data
const userData = {
  name: 'Alexandra Reynolds',
  email: 'alexandra@example.com',
  organization: 'Reynolds Events & Planning',
  timezone: 'America/New_York',
  profileImage: '/profile-placeholder.jpg',
};

// Integration providers
const integrationProviders = [
  { 
    id: 'google_calendar',
    name: 'Google Calendar', 
    description: 'Sync your events with Google Calendar',
    icon: '/icons/google-calendar.svg',
    connected: true
  },
  { 
    id: 'outlook_calendar',
    name: 'Outlook Calendar', 
    description: 'Sync your events with Outlook Calendar',
    icon: '/icons/outlook.svg',
    connected: false
  },
  { 
    id: 'mailchimp',
    name: 'Mailchimp', 
    description: 'Import contact lists from Mailchimp',
    icon: '/icons/mailchimp.svg',
    connected: true
  },
  { 
    id: 'zapier',
    name: 'Zapier', 
    description: 'Connect with thousands of apps through Zapier',
    icon: '/icons/zapier.svg',
    connected: false
  },
  { 
    id: 'slack',
    name: 'Slack', 
    description: 'Get notifications in your Slack channels',
    icon: '/icons/slack.svg',
    connected: false
  },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'account' | 'notifications' | 'integrations' | 'appearance'>('account');
  
  // Account settings form state
  const [name, setName] = useState(userData.name);
  const [email, setEmail] = useState(userData.email);
  const [organization, setOrganization] = useState(userData.organization);
  const [timezone, setTimezone] = useState(userData.timezone);
  
  // Notification settings state
  const [emailNotifications, setEmailNotifications] = useState({
    newRsvp: true,
    reminderBeforeEvent: true,
    weeklyDigest: false,
    marketingUpdates: false
  });
  
  const [pushNotifications, setPushNotifications] = useState({
    newRsvp: true,
    reminderBeforeEvent: true,
    guestMessages: true
  });
  
  // Appearance settings state
  const [colorTheme, setColorTheme] = useState('platinum');
  const [fontPreference, setFontPreference] = useState('serif');
  const [compactMode, setCompactMode] = useState(false);
  
  // Handle saving account settings
  const handleSaveAccountSettings = () => {
    // In a real app, this would send updated account settings to the server
    alert('Account settings saved successfully!');
  };
  
  // Handle saving notification settings
  const handleSaveNotificationSettings = () => {
    // In a real app, this would send updated notification settings to the server
    alert('Notification settings saved successfully!');
  };
  
  // Handle saving appearance settings
  const handleSaveAppearanceSettings = () => {
    // In a real app, this would send updated appearance settings to the server
    alert('Appearance settings saved successfully!');
  };
  
  // Handle toggling integration connection
  const handleToggleIntegration = (integrationId: string) => {
    // In a real app, this would handle the OAuth flow or connection process
    console.log(`Toggling integration: ${integrationId}`);
  };
  
  // Handle file selection for profile image
  const handleFileSelect = () => {
    // In a real app, this would handle file selection and upload
    alert('Profile image upload functionality would be implemented here.');
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl md:text-4xl font-serif text-gray-800 mb-4">Settings</h1>
        <p className="text-gray-600 max-w-3xl">
          Manage your account, notification preferences, integrations, and more.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 overflow-x-auto">
        <button
          className={`px-6 py-3 font-medium text-sm border-b-2 -mb-px whitespace-nowrap ${
            activeTab === 'account' 
              ? 'border-accent text-accent' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('account')}
        >
          Account Settings
        </button>
        <button
          className={`px-6 py-3 font-medium text-sm border-b-2 -mb-px whitespace-nowrap ${
            activeTab === 'notifications' 
              ? 'border-accent text-accent' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('notifications')}
        >
          Notifications
        </button>
        <button
          className={`px-6 py-3 font-medium text-sm border-b-2 -mb-px whitespace-nowrap ${
            activeTab === 'integrations' 
              ? 'border-accent text-accent' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('integrations')}
        >
          Integrations
        </button>
        <button
          className={`px-6 py-3 font-medium text-sm border-b-2 -mb-px whitespace-nowrap ${
            activeTab === 'appearance' 
              ? 'border-accent text-accent' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('appearance')}
        >
          Appearance
        </button>
      </div>

      {/* Account Settings Tab */}
      {activeTab === 'account' && (
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-serif mb-6">Profile Information</h2>
            
            <div className="flex flex-col md:flex-row gap-6 md:gap-10">
              {/* Profile Image */}
              <div className="flex flex-col items-center space-y-3">
                <div className="relative w-32 h-32 rounded-sm overflow-hidden bg-gray-100 border border-gray-200">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  {/* Image would go here with proper src in a real implementation */}
                </div>
                <button 
                  onClick={handleFileSelect}
                  className="text-sm text-accent hover:text-accent/80 transition-colors"
                >
                  Change Photo
                </button>
              </div>
              
              {/* Form Fields */}
              <div className="flex-1 space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent/60 transition-colors"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent/60 transition-colors"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                
                <div>
                  <label htmlFor="organization" className="block text-sm font-medium text-gray-700 mb-1">
                    Organization
                  </label>
                  <input
                    type="text"
                    id="organization"
                    className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent/60 transition-colors"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                  />
                </div>
                
                <div>
                  <label htmlFor="timezone" className="block text-sm font-medium text-gray-700 mb-1">
                    Time Zone
                  </label>
                  <select
                    id="timezone"
                    className="w-full border border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-1 focus:ring-accent/30 focus:border-accent/60 transition-colors bg-white"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                  >
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                    <option value="America/Anchorage">Alaska Time (AKT)</option>
                    <option value="Pacific/Honolulu">Hawaii Time (HT)</option>
                    <option value="Europe/London">London (GMT)</option>
                    <option value="Europe/Paris">Paris (CET)</option>
                    <option value="Asia/Tokyo">Tokyo (JST)</option>
                    <option value="Australia/Sydney">Sydney (AEST)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card p-6">
            <h2 className="text-xl font-serif mb-6">Security</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-medium mb-2">Password</h3>
                <div className="flex items-center">
                  <div className="text-sm text-gray-500">Last changed: 45 days ago</div>
                  <button className="ml-6 text-sm text-accent hover:text-accent/80 transition-colors">
                    Change Password
                  </button>
                </div>
              </div>
              
              <div>
                <h3 className="text-base font-medium mb-2">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">Add an extra layer of security to your account</div>
                  <div className="flex items-center">
                    <div className="text-sm text-gray-500 mr-3">Disabled</div>
                    <button className="text-sm text-accent hover:text-accent/80 transition-colors">
                      Enable
                    </button>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-base font-medium mb-2">Active Sessions</h3>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">You're currently logged in on 2 devices</div>
                  <button className="text-sm text-accent hover:text-accent/80 transition-colors">
                    Manage Sessions
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end mt-6">
            <button
              onClick={handleSaveAccountSettings}
              className="px-6 py-2 bg-accent text-white hover:bg-accent/90 rounded-sm transition-colors"
            >
              Save Changes
            </button>
          </div>
        </motion.div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-serif mb-6">Email Notifications</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="text-base font-medium">New RSVP Notifications</h3>
                  <p className="text-sm text-gray-500">Get notified when guests respond to your invitations</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={emailNotifications.newRsvp}
                    onChange={() => setEmailNotifications({...emailNotifications, newRsvp: !emailNotifications.newRsvp})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                </label>
              </div>
              
              <div className="border-t border-gray-100"></div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="text-base font-medium">Event Reminders</h3>
                  <p className="text-sm text-gray-500">Receive reminders before your events start</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={emailNotifications.reminderBeforeEvent}
                    onChange={() => setEmailNotifications({...emailNotifications, reminderBeforeEvent: !emailNotifications.reminderBeforeEvent})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                </label>
              </div>
              
              <div className="border-t border-gray-100"></div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="text-base font-medium">Weekly Summary</h3>
                  <p className="text-sm text-gray-500">Get a weekly digest of your event activity</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={emailNotifications.weeklyDigest}
                    onChange={() => setEmailNotifications({...emailNotifications, weeklyDigest: !emailNotifications.weeklyDigest})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                </label>
              </div>
              
              <div className="border-t border-gray-100"></div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="text-base font-medium">Marketing & Updates</h3>
                  <p className="text-sm text-gray-500">Receive news about new features and platform updates</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={emailNotifications.marketingUpdates}
                    onChange={() => setEmailNotifications({...emailNotifications, marketingUpdates: !emailNotifications.marketingUpdates})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                </label>
              </div>
            </div>
          </div>
          
          <div className="card p-6">
            <h2 className="text-xl font-serif mb-6">Push Notifications</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="text-base font-medium">New RSVP Alerts</h3>
                  <p className="text-sm text-gray-500">Receive alerts when guests respond to your invitations</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={pushNotifications.newRsvp}
                    onChange={() => setPushNotifications({...pushNotifications, newRsvp: !pushNotifications.newRsvp})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                </label>
              </div>
              
              <div className="border-t border-gray-100"></div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="text-base font-medium">Event Reminders</h3>
                  <p className="text-sm text-gray-500">Get notifications before your events start</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={pushNotifications.reminderBeforeEvent}
                    onChange={() => setPushNotifications({...pushNotifications, reminderBeforeEvent: !pushNotifications.reminderBeforeEvent})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                </label>
              </div>
              
              <div className="border-t border-gray-100"></div>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="text-base font-medium">Guest Messages</h3>
                  <p className="text-sm text-gray-500">Get notified when guests send messages or special requests</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={pushNotifications.guestMessages}
                    onChange={() => setPushNotifications({...pushNotifications, guestMessages: !pushNotifications.guestMessages})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                </label>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end mt-6">
            <button
              onClick={handleSaveNotificationSettings}
              className="px-6 py-2 bg-accent text-white hover:bg-accent/90 rounded-sm transition-colors"
            >
              Save Changes
            </button>
          </div>
        </motion.div>
      )}

      {/* Integrations Tab */}
      {activeTab === 'integrations' && (
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-serif mb-6">Connected Services</h2>
            
            <div className="space-y-6">
              {integrationProviders.map((provider) => (
                <div key={provider.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-100 rounded-sm flex items-center justify-center mr-4">
                      {/* In a real app, would use actual icon images */}
                      <div className="text-accent text-xl font-bold">{provider.name.charAt(0)}</div>
                    </div>
                    <div>
                      <h3 className="text-base font-medium">{provider.name}</h3>
                      <p className="text-sm text-gray-500">{provider.description}</p>
                    </div>
                  </div>
                  <button
                    className={`px-4 py-1.5 text-sm rounded-sm transition-colors ${
                      provider.connected
                        ? 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                        : 'bg-accent text-white hover:bg-accent/90'
                    }`}
                    onClick={() => handleToggleIntegration(provider.id)}
                  >
                    {provider.connected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="card p-6">
            <h2 className="text-xl font-serif mb-6">API Access</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-medium mb-2">API Keys</h3>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    Manage your API keys for programmatic access to your data
                  </div>
                  <button className="text-sm text-accent hover:text-accent/80 transition-colors">
                    Manage API Keys
                  </button>
                </div>
              </div>
              
              <div className="border-t border-gray-100 my-4"></div>
              
              <div>
                <h3 className="text-base font-medium mb-2">Webhooks</h3>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    Set up webhooks to get real-time notifications about events
                  </div>
                  <button className="text-sm text-accent hover:text-accent/80 transition-colors">
                    Configure Webhooks
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Appearance Tab */}
      {activeTab === 'appearance' && (
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-serif mb-6">Theme Preferences</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-medium mb-3">Color Theme</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {['platinum', 'gold', 'emerald', 'sapphire', 'amethyst'].map((theme) => (
                    <button
                      key={theme}
                      className={`p-4 rounded-sm border transition-all ${
                        colorTheme === theme
                          ? 'border-accent ring-1 ring-accent/30'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setColorTheme(theme)}
                    >
                      <div className={`w-full h-16 mb-2 rounded-sm ${
                        theme === 'platinum' ? 'bg-gradient-to-br from-gray-300 to-gray-100' :
                        theme === 'gold' ? 'bg-gradient-to-br from-amber-400 to-amber-200' :
                        theme === 'emerald' ? 'bg-gradient-to-br from-emerald-500 to-emerald-300' :
                        theme === 'sapphire' ? 'bg-gradient-to-br from-blue-500 to-blue-300' :
                        'bg-gradient-to-br from-purple-500 to-purple-300'
                      }`}></div>
                      <div className="text-center text-sm capitalize">{theme}</div>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="border-t border-gray-100 my-4"></div>
              
              <div>
                <h3 className="text-base font-medium mb-3">Font Style</h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    className={`px-6 py-3 border rounded-sm transition-all ${
                      fontPreference === 'serif'
                        ? 'border-accent ring-1 ring-accent/30 bg-accent/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setFontPreference('serif')}
                  >
                    <div className="font-serif text-lg">Serif</div>
                    <div className="text-xs text-gray-500 mt-1">Elegant & Traditional</div>
                  </button>
                  
                  <button
                    className={`px-6 py-3 border rounded-sm transition-all ${
                      fontPreference === 'sans'
                        ? 'border-accent ring-1 ring-accent/30 bg-accent/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setFontPreference('sans')}
                  >
                    <div className="font-sans text-lg">Sans-Serif</div>
                    <div className="text-xs text-gray-500 mt-1">Modern & Clean</div>
                  </button>
                </div>
              </div>
              
              <div className="border-t border-gray-100 my-4"></div>
              
              <div>
                <h3 className="text-base font-medium mb-3">Display Density</h3>
                <div className="flex items-center">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={compactMode}
                      onChange={() => setCompactMode(!compactMode)}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                  </label>
                  <span className="ml-3 text-sm font-medium text-gray-700">Compact Mode</span>
                  <span className="ml-2 text-xs text-gray-500">(Show more content with less padding)</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end mt-6">
            <button
              onClick={handleSaveAppearanceSettings}
              className="px-6 py-2 bg-accent text-white hover:bg-accent/90 rounded-sm transition-colors"
            >
              Save Changes
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
} 