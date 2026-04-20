# Indian Diaspora Tracker - Full Stack Application

The Indian Diaspora Tracker is a modern visualization tool designed to showcase the global distribution of Non-Resident Indians (NRIs) and Persons of Indian Origin (PIOs). This application provides insights into where the vibrancy of India extends across the world, tracking statistics across more than 50 countries.

## Key Features
- **Global Visualization**: A real-time, interactive world map (powered by Leaflet) showing diaspora clusters.
- **Detailed Statistics**: Comprehensive breakdown of Total, NRI, and PIO populations per country.
- **Search & Filter**: Fast, responsive search to find specific country diaspora details.
- **Insights (Blog)**: Integrated insights section highlighting the economic and cultural impact of Indians globally.
- **Modern UI**: Polished design using the Indian Saffron, White, and Green color palette.

## Project Structure
- **Frontend**: React.js with Redux for state management.
- **Backend**: Node.js with Express serving curated diaspora statistics.
- **Map Engine**: Leaflet (OpenStreetMap) - No API tokens required!

## Installation & Setup

### 1. Server Installation
```bash
cd server 
npm install
npm start
```
The backend server will listen on [http://localhost:9000](http://localhost:9000).

### 2. Client Installation
```bash
cd client 
npm install
# Use this flag for newer Node.js versions
export NODE_OPTIONS="--openssl-legacy-provider"
npm start
```
Open [http://localhost:3000](http://localhost:3000) to view the tracker.

## Mock Data
The application uses local mock data to ensure high reliability. You can update the data in:
`server/diaspora_data.json`

## Technology Stack
- **React.js** (Frontend)
- **Node.js / Express** (Backend)
- **Leaflet** (Interactive Maps)
- **Google Material Icons** (Assets)
- **FlagCDN** (High-quality Country Flags)

## License
This project is licensed under the [MIT License](LICENSE)

---
*Developed as a visualization of the global Indian community.*
