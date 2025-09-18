# EMS Frontend Setup Guide

## Quick Start

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp env.example .env
   ```

4. **Start development server:**
   ```bash
   npm start
   ```

5. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Environment Variables

Create a `.env` file in the frontend directory with:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production  
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Backend Requirements

Make sure your backend API is running on `http://localhost:5000` before starting the frontend.

## Troubleshooting

### Port Issues
If port 3000 is busy, React will prompt to use a different port.

### API Connection
Ensure your backend is running and CORS is properly configured.

### Dependencies
If you encounter dependency issues, try:
```bash
rm -rf node_modules package-lock.json
npm install
```
