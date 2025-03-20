import { NextResponse } from 'next/server';

// Mock events database
const mockEvents = [
  {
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
    status: 'active',
    userId: 'user1',
    createdAt: '2025-01-15T10:30:00Z',
    updatedAt: '2025-01-15T10:30:00Z'
  },
  {
    id: '2',
    title: 'Team Building Workshop',
    description: 'A collaborative workshop focused on strengthening team bonds and enhancing communication skills through interactive activities and exercises.',
    eventType: 'workshop',
    date: '2025-04-10',
    time: '09:00',
    venue: 'Conference Center',
    location: '500 Technology Plaza, San Francisco, CA 94103',
    maxGuests: 45,
    rsvpDeadline: '2025-03-25',
    dresscode: 'casual',
    additionalInfo: 'Please bring a laptop and comfortable shoes. Lunch and refreshments will be provided.',
    status: 'active',
    userId: 'user1',
    createdAt: '2025-01-20T14:15:00Z',
    updatedAt: '2025-01-20T14:15:00Z'
  },
  {
    id: '3',
    title: 'Product Launch Party',
    description: 'Be among the first to experience our revolutionary new product line. Join us for an evening of demonstrations, discussions, and celebration.',
    eventType: 'launch',
    date: '2025-06-22',
    time: '19:30',
    venue: 'Metropolitan Pavilion',
    location: '125 W 18th St, New York, NY 10011',
    maxGuests: 200,
    rsvpDeadline: '2025-06-01',
    dresscode: 'business casual',
    additionalInfo: 'Product samples and promotional materials will be distributed to all attendees. Press should register in advance.',
    status: 'active',
    userId: 'user1',
    createdAt: '2025-02-05T11:45:00Z',
    updatedAt: '2025-02-10T09:30:00Z'
  }
];

export async function GET(request: Request) {
  // Get the URL and parse query parameters
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const eventId = searchParams.get('id');
  
  // If eventId is provided, return a specific event
  if (eventId) {
    const event = mockEvents.find(e => e.id === eventId);
    
    if (!event) {
      return NextResponse.json(
        { success: false, message: 'Event not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: { event }
    });
  }
  
  // Filter by userId if provided
  let filteredEvents = [...mockEvents];
  if (userId) {
    filteredEvents = filteredEvents.filter(e => e.userId === userId);
  }
  
  // Return all events (or filtered by userId)
  return NextResponse.json({
    success: true,
    data: { events: filteredEvents }
  });
}

export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();
    
    // Validate required fields
    const { title, date, userId } = body;
    
    if (!title || !date || !userId) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // In a real application, this would save to a database
    // For now, we'll create a mock event with an ID
    const newEvent = {
      id: String(mockEvents.length + 1),
      title,
      date,
      userId,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      // Include any additional fields from the request
      ...body
    };
    
    // In a real app, we would add this to the database
    console.log('New event created:', newEvent);
    
    // Simulate a delay like we would have with a database operation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Event created successfully',
      data: { event: newEvent }
    });
  } catch (error) {
    console.error('Error creating event:', error);
    
    return NextResponse.json(
      { success: false, message: 'Failed to create event' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();
    
    // Validate required fields
    const { id, title, date, userId } = body;
    
    if (!id || !title || !date || !userId) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // In a real application, this would update an existing event in the database
    // For now, we'll just log the update
    const updatedEvent = {
      id,
      title,
      date,
      userId,
      updatedAt: new Date().toISOString(),
      // Include any additional fields from the request
      ...body
    };
    
    console.log('Event updated:', updatedEvent);
    
    // Simulate a delay like we would have with a database operation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Event updated successfully',
      data: { event: updatedEvent }
    });
  } catch (error) {
    console.error('Error updating event:', error);
    
    return NextResponse.json(
      { success: false, message: 'Failed to update event' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    // Get the URL and parse query parameters
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get('id');
    
    if (!eventId) {
      return NextResponse.json(
        { success: false, message: 'Event ID is required' },
        { status: 400 }
      );
    }
    
    // In a real application, this would delete the event from the database
    // or mark it as deleted/cancelled
    console.log('Event deleted:', eventId);
    
    // Simulate a delay like we would have with a database operation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting event:', error);
    
    return NextResponse.json(
      { success: false, message: 'Failed to delete event' },
      { status: 500 }
    );
  }
} 