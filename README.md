# Open Reaction Database (ORD) Landing Page

A modern, responsive landing page for the Open Reaction Database, built with Next.js and React.

## Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Search Interface**: Clean search input with placeholder text for chemistry queries
- **Draw Functionality**: Button for molecular drawing capabilities
- **Statistics Display**: Shows current database metrics (datasets, reactions, contributors)
- **Modern Styling**: Uses CSS modules with custom styling and Google Fonts

## Technology Stack

- **Next.js 14**: React framework with App Router
- **React 18**: Component-based UI library
- **CSS Modules**: Scoped styling approach
- **Google Fonts**: Source Sans Pro font family
- **SVG Icons**: Custom search and draw icons

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── components/
│   │   ├── LandingPage.jsx      # Main landing page component
│   │   └── LandingPage.module.css # Component styles
│   ├── globals.css              # Global styles
│   ├── layout.js               # Root layout
│   └── page.js                 # Home page
├── package.json
├── next.config.js
└── README.md
```

## Component Features

### Header Navigation

- Logo display
- Navigation menu (About, Docs, Contribute)
- Mobile-responsive hamburger menu

### Search Section

- Large search input with placeholder text
- Search button with icon
- Draw button for molecular structure input

### About Section

- Detailed description of the ORD project
- Statistics display showing:
  - 314 datasets
  - 15,926 reactions
  - 535 contributors

### Responsive Design

- **Desktop**: Full layout with side-by-side content
- **Tablet**: Stacked layout with adjusted spacing
- **Mobile**: Collapsed navigation and optimized input sizes

## Customization

The design closely follows the provided specifications with:

- Blue color scheme (#4C8EE0 primary)
- Source Sans Pro typography
- Subtle background decorative elements
- Proper spacing and responsive breakpoints

## Building for Production

```bash
npm run build
npm start
```

This will create an optimized production build and serve it locally.
