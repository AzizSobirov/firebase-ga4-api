# Firebase Analytics REST API

A production-ready REST API built with Node.js and Express that fetches analytics data from Firebase Analytics (GA4) and presents it through well-documented Swagger endpoints for custom dashboard integration.

## 🚀 Features

- ✅ **Firebase Analytics (GA4) Integration** - Full access to your analytics data
- ✅ **4 Core Endpoints** - Overview, Users, Pages, and Events
- ✅ **Swagger Documentation** - Interactive API documentation with OpenAPI 3.0
- ✅ **Clean Architecture** - Organized service/controller/route structure
- ✅ **Error Handling** - Comprehensive error handling and logging
- ✅ **CORS Support** - Configurable CORS for frontend integration
- ✅ **Production Ready** - Environment-based configuration

## 📋 Prerequisites

- Node.js 16+ installed
- Firebase project with Analytics enabled
- Firebase Admin Service Account JSON file
- GA4 Property ID

## 🔧 Setup Instructions

### Step 1: Clone and Install

```bash
# Create project directory
mkdir firebase-analytics-api
cd firebase-analytics-api

# Copy all the code files provided above into their respective locations

# Install dependencies
npm install
```

### Step 2: Get Firebase Service Account Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click the gear icon ⚙️ → **Project Settings**
4. Navigate to **Service Accounts** tab
5. Click **Generate New Private Key**
6. Save the JSON file as `serviceAccountKey.json` in your project root

⚠️ **CRITICAL**: Never commit this file to Git! It's already in `.gitignore`

### Step 3: Find Your GA4 Property ID

**Method 1: Firebase Console**
1. Go to Firebase Console → **Analytics**
2. Click **Data Streams**
3. Select your Web stream
4. Find **Measurement ID** (e.g., `G-XXXXXXXXXX`)
5. The Property ID is the numeric part after converting (see Method 2)

**Method 2: Google Analytics 4**
1. Go to [Google Analytics](https://analytics.google.com/)
2. Click **Admin** (bottom left)
3. In the **Property** column, click **Property Settings**
4. Find **Property ID** (it's a number like `123456789`)

**Method 3: Using GA4 API** (if you're not sure)
```javascript
// Temporarily add this to test and get your property ID
const { BetaAnalyticsDataClient } = require('@google-analytics/data');
const client = new BetaAnalyticsDataClient({
  keyFilename: './serviceAccountKey.json'
});

async function listProperties() {
  const [properties] = await client.listProperties();
  console.log('Your properties:', properties);
}
```

### Step 4: Enable Google Analytics Data API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your Firebase project
3. Go to **APIs & Services** → **Library**
4. Search for "**Google Analytics Data API**"
5. Click on it and press **Enable**

### Step 5: Configure Environment Variables

```bash
# Copy example env file
cp .env.example .env

# Edit .env with your values
```

Edit `.env`:
```env
PORT=3000
NODE_ENV=development
FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json
GA4_PROPERTY_ID=123456789  # Your numeric Property ID
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Step 6: Grant Analytics Permissions

Make sure your service account has proper permissions:

1. Go to [Google Analytics](https://analytics.google.com/)
2. Click **Admin** → **Property Access Management**
3. Click **+** → **Add users**
4. Enter your service account email (from the JSON file: `client_email`)
5. Assign role: **Viewer** (minimum) or **Analyst**
6. Click **Add**

## 🏃 Running the API

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:3000/api-docs
- **Swagger JSON**: http://localhost:3000/api-docs.json

## 🎯 API Endpoints

### Health Check
```http
GET /api/analytics/health
```

### Overview Statistics (Last 7 Days)
```http
GET /api/analytics/overview
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 1234,
    "activeUsers": 567,
    "newUsers": 123,
    "sessions": 890,
    "screenPageViews": 2345,
    "dateRange": {
      "startDate": "2025-12-24",
      "endDate": "2025-12-31"
    }
  }
}
```

### Daily Users Statistics (Last 30 Days)
```http
GET /api/analytics/users
```

**Response:**
```json
{
  "success": true,
  "data": {
    "dateRange": {
      "startDate": "2025-12-01",
      "endDate": "2025-12-31"
    },
    "data": [
      {
        "date": "2025-12-31",
        "activeUsers": 123,
        "newUsers": 45,
        "sessions": 167
      }
    ]
  }
}
```

### Top Pages (Last 7 Days)
```http
GET /api/analytics/pages
```

**Response:**
```json
{
  "success": true,
  "data": {
    "dateRange": {
      "startDate": "2025-12-24",
      "endDate": "2025-12-31"
    },
    "totalPages": 10,
    "pages": [
      {
        "pagePath": "/",
        "pageTitle": "Home Page",
        "screenPageViews": 456,
        "activeUsers": 234
      }
    ]
  }
}
```

### Events Statistics (Last 7 Days)
```http
GET /api/analytics/events
```

**Response:**
```json
{
  "success": true,
  "data": {
    "dateRange": {
      "startDate": "2025-12-24",
      "endDate": "2025-12-31"
    },
    "totalEvents": 5,
    "events": [
      {
        "eventName": "page_view",
        "eventCount": 789,
        "totalUsers": 345
      }
    ]
  }
}
```

## 🔨 Testing with curl

```bash
# Health check
curl http://localhost:3000/api/analytics/health

# Get overview
curl http://localhost:3000/api/analytics/overview

# Get users
curl http://localhost:3000/api/analytics/users

# Get pages
curl http://localhost:3000/api/analytics/pages

# Get events
curl http://localhost:3000/api/analytics/events
```

## 🎨 Frontend Integration Example

```javascript
// React/Vue/Angular example
async function fetchAnalytics() {
  try {
    const response = await fetch('http://localhost:3000/api/analytics/overview');
    const result = await response.json();
    
    if (result.success) {
      console.log('Total Users:', result.data.totalUsers);
      console.log('Active Users:', result.data.activeUsers);
      console.log('Sessions:', result.data.sessions);
    }
  } catch (error) {
    console.error('Error fetching analytics:', error);
  }
}
```

## 📁 Project Structure

```
firebase-analytics-api/
├── src/
│   ├── app.js                    # Express app configuration
│   ├── server.js                 # Server entry point
│   ├── config/
│   │   ├── firebase.js           # Firebase Admin SDK setup
│   │   └── analytics.js          # GA4 Data API setup
│   ├── controllers/
│   │   └── analytics.controller.js  # Request handlers
│   ├── services/
│   │   └── analytics.service.js    # Business logic
│   ├── routes/
│   │   └── analytics.routes.js    # API routes
│   └── swagger/
│       └── swagger.js             # Swagger configuration
├── .env                          # Environment variables (create this)
├── .env.example                  # Environment template
├── .gitignore                    # Git ignore file
├── package.json                  # Dependencies
├── serviceAccountKey.json        # Firebase credentials (create this)
└── README.md                     # This file
```

## 🐛 Troubleshooting

### Error: "FIREBASE_SERVICE_ACCOUNT_PATH is not defined"
- Make sure you created `.env` file
- Check that `FIREBASE_SERVICE_ACCOUNT_PATH` points to your JSON file

### Error: "GA4_PROPERTY_ID is not defined"
- Add your Property ID to `.env` file
- Make sure it's the numeric ID (e.g., `123456789`), not the Measurement ID

### Error: "Permission denied" or "User does not have sufficient permissions"
- Go to Google Analytics Admin → Property Access Management
- Add your service account email with Viewer or Analyst role

### Error: "Google Analytics Data API has not been used"
- Go to Google Cloud Console
- Enable "Google Analytics Data API" for your project

### No data returned (all zeros)
- Wait 24-48 hours for GA4 to collect data
- Make sure Analytics is properly installed on your website
- Check if data appears in Firebase Analytics dashboard first

### CORS errors in browser
- Add your frontend URL to `ALLOWED_ORIGINS` in `.env`
- Example: `ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173`

## 🔒 Security Best Practices

1. **Never commit** `serviceAccountKey.json` or `.env` to version control
2. Use environment variables for all sensitive data
3. Implement rate limiting for production (e.g., express-rate-limit)
4. Add authentication/authorization for production deployments
5. Use HTTPS in production
6. Regularly rotate service account keys

## 🚀 Deployment

### Deploy to Render/Railway/Heroku

1. Add environment variables in your platform's dashboard
2. Upload service account JSON securely (don't commit it)
3. Update `ALLOWED_ORIGINS` with your frontend URL
4. Set `NODE_ENV=production`

### Environment Variables for Production
```env
PORT=3000
NODE_ENV=production
FIREBASE_SERVICE_ACCOUNT_PATH=/path/to/serviceAccountKey.json
GA4_PROPERTY_ID=your_property_id
ALLOWED_ORIGINS=https://yourdomain.com
```

## 📦 NPM Scripts

```bash
npm start       # Start production server
npm run dev     # Start development server with nodemon
```

## 📄 License

MIT

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📞 Support

If you need help:
1. Check the Swagger documentation at `/api-docs`
2. Review Firebase Analytics documentation
3. Check Google Analytics Data API documentation

---

**Built with ❤️ using Node.js, Express, Firebase, and GA4**