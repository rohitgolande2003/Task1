# Intern Portal - Frontend

This is the frontend for the Intern Portal application, built with React, Material-UI, and React Router.

## Features

- User authentication (login/register)
- Responsive layout with navigation drawer
- Dashboard with task statistics
- Task management (view, create, update, delete)
- User profile management
- Role-based access control
- Modern UI with Material-UI components

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API server (see the backend README for setup)

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (not recommended)

## Project Structure

```
src/
  ├── components/           # Reusable UI components
  │   └── layout/           # Layout components (header, sidebar, etc.)
  ├── context/              # React context providers
  ├── pages/                # Page components
  ├── styles/               # Global styles and theme
  ├── utils/                # Utility functions
  ├── App.js                # Main application component
  └── index.js              # Application entry point
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Dependencies

- React 18
- React Router 6
- Material-UI 5
- Axios for API requests
- date-fns for date manipulation
- notistack for notifications

## Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
