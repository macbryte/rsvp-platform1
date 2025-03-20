import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();
    
    // Validate required fields
    const { name, email, eventId, response } = body;
    
    if (!name || !email || !eventId || !response) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email format' },
        { status: 400 }
      );
    }
    
    // In a real application, this would save to a database
    // For now, we'll just log the data and return a success response
    console.log('RSVP received:', {
      name,
      email,
      eventId,
      response,
      timestamp: new Date().toISOString(),
      // Include any additional fields from the request
      ...body
    });
    
    // Simulate a delay like we would have with a database operation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return success response
    return NextResponse.json({
      success: true,
      message: 'RSVP received successfully',
      data: {
        name,
        email,
        eventId,
        response,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error processing RSVP:', error);
    
    return NextResponse.json(
      { success: false, message: 'Failed to process RSVP' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  // Get the URL and parse query parameters
  const { searchParams } = new URL(request.url);
  const eventId = searchParams.get('eventId');
  
  if (!eventId) {
    return NextResponse.json(
      { success: false, message: 'Event ID is required' },
      { status: 400 }
    );
  }
  
  // In a real application, this would query a database for RSVPs for the given event
  // For now, we'll return mock data
  const mockRsvps = [
    {
      id: '1',
      name: 'John Smith',
      email: 'john@example.com',
      eventId,
      response: 'attending',
      guests: 2,
      timestamp: '2025-03-10T14:30:00Z'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      eventId,
      response: 'attending',
      guests: 1,
      timestamp: '2025-03-11T09:15:00Z'
    },
    {
      id: '3',
      name: 'Michael Brown',
      email: 'michael@example.com',
      eventId,
      response: 'declined',
      guests: 0,
      message: 'Sorry, I have a prior commitment.',
      timestamp: '2025-03-12T16:45:00Z'
    }
  ];
  
  return NextResponse.json({
    success: true,
    data: {
      rsvps: mockRsvps,
      stats: {
        total: mockRsvps.length,
        attending: mockRsvps.filter(rsvp => rsvp.response === 'attending').length,
        declined: mockRsvps.filter(rsvp => rsvp.response === 'declined').length,
        totalGuests: mockRsvps.reduce((sum, rsvp) => sum + (rsvp.guests || 0), 0)
      }
    }
  });
}

export async function PUT(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();
    
    // Validate required fields
    const { id, name, email, eventId, response } = body;
    
    if (!id || !name || !email || !eventId || !response) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // In a real application, this would update an existing RSVP in the database
    console.log('RSVP updated:', {
      id,
      name,
      email,
      eventId,
      response,
      timestamp: new Date().toISOString(),
      ...body
    });
    
    // Simulate a delay like we would have with a database operation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return success response
    return NextResponse.json({
      success: true,
      message: 'RSVP updated successfully',
      data: {
        id,
        name,
        email,
        eventId,
        response,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error updating RSVP:', error);
    
    return NextResponse.json(
      { success: false, message: 'Failed to update RSVP' },
      { status: 500 }
    );
  }
} 