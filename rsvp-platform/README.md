# Elegant RSVP - Premium Event Planning Platform

A sophisticated RSVP event planning website designed for discerning users planning premium events. This platform features an elegant user interface with refined aesthetics and intuitive functionality.

## Features

- **Premium Visual Design**: Refined color palette with metallic tones, subtle animations, and elegant typography
- **Intuitive Navigation**: Carefully structured information architecture with contextual options
- **Responsive Design**: Adapts seamlessly to different devices while maintaining sophistication
- **Dashboard Overview**: At-a-glance metrics and upcoming events visualization
- **Event Management**: Tools for creating and managing exclusive events
- **Guest List Management**: Advanced guest organization and communication
- **Analytics**: Sophisticated response tracking and insights

## Technologies Used

- Next.js for the frontend framework
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations

## Getting Started

### Prerequisites

- Node.js (v16 or newer)
- npm or yarn

### Installation

1. Clone this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
# or
yarn install
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
# or
yarn build
```

## Design Principles

This project adheres to the following design principles:

- **Sophistication**: Using refined aesthetics that convey exclusivity
- **Attention to Detail**: Precision in layout, spacing, and visual elements
- **Intuitive Functionality**: User-centered design that feels natural and effortless
- **Responsive Experience**: Maintaining premium feel across all devices
- **Performance Optimization**: Ensuring smooth animations and transitions

## Structure

- `/src/app`: Next.js pages and routes
- `/src/components`: Reusable UI components
- `/src/styles`: Global styles and Tailwind configuration

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Deployment to Netlify

### Option 1: Deploy via Netlify UI

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Log in to [Netlify](https://app.netlify.com/)
3. Click "New site from Git"
4. Choose your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

### Option 2: Deploy via Netlify CLI

1. Install Netlify CLI:
   ```bash
   npm install netlify-cli -g
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Initialize Netlify in your project:
   ```bash
   netlify init
   ```

4. Deploy your site:
   ```bash
   netlify deploy --prod
   ```

## Environment Variables

Create a `.env.local` file in the root of your project with the following variables:

```
# Example env variables (replace with your actual values)
NEXT_PUBLIC_API_URL=https://your-api-url.com
```

For Netlify deployment, add these environment variables in the Netlify dashboard under Site Settings > Build & Deploy > Environment.
