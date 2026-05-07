# User Management System

A comprehensive full-stack user management application built with the MERN stack, featuring a responsive React frontend and a robust Node.js/Express backend with MongoDB. This project demonstrates modern web development practices including component-based architecture, form validation, API design, and responsive design.

## 🚀 Features

### Frontend Features
- **Responsive Design**: Fully responsive UI that works seamlessly on desktop, tablet, and mobile devices
- **Component Architecture**: Modular, reusable React components following best practices
- **Form Validation**: Client-side validation using React Hook Form with Zod schema validation
- **User Interface**: Clean, modern UI built with Chakra UI component library
- **Routing**: Multiple page routing with React Router (List, Add/Edit, View Details)
- **Notifications**: Toast notifications for success/error feedback
- **Search Functionality**: Real-time user search with debounced input
- **Pagination**: Efficient pagination for large datasets

### Backend Features
- **RESTful API**: Well-structured REST API following REST conventions
- **CRUD Operations**: Complete Create, Read, Update, Delete operations for users
- **Pagination**: Server-side pagination for performance optimization
- **Search API**: Full-text search across multiple user fields
- **CSV Export**: Export user data to CSV format
- **Data Validation**: Server-side validation using Mongoose schemas
- **Error Handling**: Comprehensive error handling with proper HTTP status codes
- **CORS Support**: Cross-origin resource sharing enabled for frontend integration

### User Management Features
- **User Profiles**: Complete user information management (name, email, phone, gender, status, role, address, bio)
- **Status Management**: Active/Inactive user status tracking
- **Role Assignment**: User role management system
- **Avatar Display**: User avatar generation from initials
- **Data Export**: CSV export functionality for data analysis

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Chakra UI** - Component library for consistent UI
- **React Hook Form** - Performant forms with easy validation
- **Zod** - TypeScript-first schema validation
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Toast notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger
- **Dotenv** - Environment variable management

### Development Tools
- **Nodemon** - Auto-restart for development
- **ESLint** - Code linting (if configured)
- **Prettier** - Code formatting (if configured)

## 📁 Project Structure

```
user-management-system/
├── client/                          # React frontend
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/              # Reusable components
│   │   │   ├── Layout.jsx          # Main layout component
│   │   │   └── Pagination.jsx      # Pagination component
│   │   ├── pages/                  # Page components
│   │   │   ├── UserListPage.jsx    # User listing page
│   │   │   ├── UserFormPage.jsx    # Add/Edit user form
│   │   │   └── UserDetailsPage.jsx # User details view
│   │   ├── api/                    # API service functions
│   │   │   └── userApi.js          # User API calls
│   │   ├── App.jsx                 # Main app component
│   │   ├── main.jsx                # App entry point
│   │   └── styles.css              # Global styles
│   ├── package.json
│   └── index.html
├── server/                          # Node.js backend
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js               # Database configuration
│   │   ├── controllers/
│   │   │   └── userController.js   # User business logic
│   │   ├── models/
│   │   │   └── User.js             # User data model
│   │   ├── routes/
│   │   │   └── userRoutes.js       # API routes
│   │   ├── utils/
│   │   │   └── asyncHandler.js     # Error handling utility
│   │   ├── app.js                  # Express app setup
│   │   └── server.js               # Server entry point
│   ├── package.json
│   └── .env.example                # Environment variables template
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp .env.example .env
   ```

   Update `.env` file with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/user_management
   PORT=5000
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```

   Server will start on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration** (if needed)
   ```bash
   cp .env.example .env
   ```

   Update API base URL if different:
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   Frontend will start on `http://localhost:5173`

## 📖 Usage

### User Management Operations

1. **View Users**: Browse paginated list of users with search functionality
2. **Add User**: Click "Add User" button to create new user profiles
3. **Edit User**: Use the action menu (⋯) on any user row to edit details
4. **View Details**: Click "View" from action menu to see full user profile
5. **Delete User**: Remove users with confirmation dialog
6. **Export Data**: Download user data as CSV file

### API Usage

The backend provides a complete REST API for user management:

```javascript
// Get paginated users
GET /api/users?page=1&limit=10

// Search users
GET /api/users/search?q=john&page=1&limit=10

// Get user details
GET /api/users/:id

// Create user
POST /api/users
Content-Type: application/json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "gender": "Male",
  "status": "Active",
  "role": "Developer",
  "address": "123 Main St",
  "bio": "Software developer"
}

// Update user
PUT /api/users/:id

// Delete user
DELETE /api/users/:id

// Export to CSV
GET /api/users/export/csv
```

## 🔍 API Documentation

### User Model Schema
```javascript
{
  firstName: String (required, 2-50 chars),
  lastName: String (required, 2-50 chars),
  email: String (required, unique, valid email),
  phone: String (required, 10 digits),
  gender: Enum ['Male', 'Female', 'Other'],
  status: Enum ['Active', 'InActive'],
  role: String (required, 2-50 chars),
  address: String (optional, max 250 chars),
  bio: String (optional, max 500 chars),
  createdAt: Date,
  updatedAt: Date
}
```

### Response Format
```javascript
{
  "success": true,
  "message": "Operation successful",
  "data": { /* user object or array */ },
  "pagination": { /* pagination info for list endpoints */ }
}
```

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB database (local or cloud)
2. Configure environment variables
3. Build and deploy to platforms like Heroku, Railway, or Vercel

### Frontend Deployment
1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Deploy `dist` folder to static hosting services like:
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3 + CloudFront

## 🧪 Testing

### Manual Testing Checklist
- [ ] User CRUD operations work correctly
- [ ] Form validation prevents invalid data
- [ ] Search functionality returns correct results
- [ ] Pagination works across multiple pages
- [ ] CSV export downloads correctly
- [ ] Responsive design works on mobile/tablet
- [ ] Error handling shows appropriate messages
- [ ] Loading states display during API calls

### API Testing
Use tools like Postman or Insomnia to test API endpoints:
1. Import the API collection
2. Test all CRUD operations
3. Verify pagination and search
4. Test error scenarios

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code structure and naming conventions
- Write clear, concise commit messages
- Test your changes thoroughly
- Update documentation as needed
- Ensure responsive design works across devices

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- Portfolio: [Your Portfolio URL]
- LinkedIn: [Your LinkedIn Profile]
- Email: [your.email@example.com]

## 🙏 Acknowledgments

- MERN stack community for excellent documentation
- Chakra UI for the beautiful component library
- React ecosystem for powerful development tools
- Open source community for inspiration and learning

---

Built with ❤️ using MERN Stack
