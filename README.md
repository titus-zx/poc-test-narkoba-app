# Drug Testing System Dashboard

A React.js web application that displays a comprehensive dashboard for drug testing results and statistics.

## Features

- **Interactive Dashboard**: Overview of drug testing data and trends
- **Monthly Testing Results**: Line chart showing positive, negative, and total test results over time
- **Provincial Statistics**: Bar chart displaying top 5 provinces with highest positive results
- **Age Demographics**: Area chart showing positive results by age range
- **Drug Type Distribution**: Pie chart showing percentage breakdown of different drug types detected
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with gradient designs and smooth animations

## Technology Stack

- **React.js 18.2.0**: Frontend framework
- **Recharts 2.5.0**: Chart and data visualization library
- **CSS3**: Custom styling with flexbox and grid layouts
- **React Scripts**: Development and build tools

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── Dashboard.js          # Main dashboard component
│   ├── Sidebar.js           # Navigation sidebar
│   ├── MonthlyTestingChart.js # Monthly results line chart
│   ├── ProvinceChart.js     # Provincial statistics bar chart
│   ├── AgeRangeChart.js     # Age demographics area chart
│   └── DrugTypeChart.js     # Drug distribution pie chart
├── App.js                   # Main application component
├── App.css                  # Application styles
├── index.js                 # Application entry point
└── index.css               # Global styles
```

## Data Visualization

### Monthly Testing Chart
- Line chart with three data series: positive, negative, and total tests
- Displays 12 months of data with interactive tooltips
- Highlighted stats card for current month

### Top 5 Provinces Chart
- Bar chart showing provinces with highest positive test results
- Color-coded for easy identification

### Age Range Chart
- Area chart displaying positive results across age groups:
  - Kid (0-12)
  - Teenage (13-19)
  - Adult (20-59)
  - Old (60+)

### Drug Type Distribution
- Pie chart showing percentage breakdown of drug types:
  - OPI (Opioids): 27%
  - THC (Cannabis): 40%
  - MAMP (Methamphetamine): 23%
  - COC (Cocaine): 10%

## Navigation

The sidebar includes three main sections:
- **Dashboard**: Main analytics view (current page)
- **Report**: Report generation (placeholder)
- **Configuration**: System settings (placeholder)

## Responsive Design

The application is fully responsive and adapts to different screen sizes:
- **Desktop**: Full grid layout with sidebar
- **Tablet**: Adjusted grid for medium screens
- **Mobile**: Stacked layout with collapsible navigation

## Browser Support

This application supports all modern browsers including:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Future Enhancements

- Real-time data integration
- Interactive filtering and date range selection
- Export functionality for charts and reports
- User authentication and role-based access
- Additional chart types and visualizations