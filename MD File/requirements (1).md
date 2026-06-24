# Interview Portal - Project Requirements

## 📋 Project Overview

Interview Portal is an AI-powered mock interview platform that helps users practice and improve their interview skills through interactive sessions with real-time feedback and performance tracking.

---

## 🎯 Functional Requirements

### 1. User Management

#### 1.1 User Registration
- **FR1.1.1**: Users must be able to create new accounts with the following information:
  - Full Name (required, min 3 characters)
  - Email Address (required, unique, valid email format)
  - Password (required, min 6 characters, hashed)
  - Target Role (required, dropdown selection)
  - Experience Level (required, dropdown selection)
  
- **FR1.1.2**: System must validate all input fields before registration
- **FR1.1.3**: System must prevent duplicate email registration
- **FR1.1.4**: Passwords must be hashed using bcryptjs (10 salt rounds)
- **FR1.1.5**: Join date must be automatically recorded

#### 1.2 User Login
- **FR1.2.1**: Users must be able to login with email and password
- **FR1.2.2**: System must validate email existence in database
- **FR1.2.3**: System must compare password securely using bcryptjs
- **FR1.2.4**: System must generate JWT token on successful login
- **FR1.2.5**: JWT token must expire after 7 days
- **FR1.2.6**: System must return user data and token on successful login

#### 1.3 User Profile
- **FR1.3.1**: Users must be able to view their profile information
- **FR1.3.2**: Profile must be protected route (requires valid JWT token)
- **FR1.3.3**: Users must see their registration details
- **FR1.3.4**: Users must be able to logout and clear session

---

### 2. Interview Management

#### 2.1 Interview Setup
- **FR2.1.1**: Users must be able to select interview type
- **FR2.1.2**: Users must choose difficulty level
- **FR2.1.3**: System must set interview duration (15 minutes default)
- **FR2.1.4**: Users must be able to start interview session

#### 2.2 Interview Session
- **FR2.2.1**: System must display interview questions one at a time
- **FR2.2.2**: System must show countdown timer
- **FR2.2.3**: Users must be able to provide text responses
- **FR2.2.4**: System must track response time for each question
- **FR2.2.5**: Users must be able to skip questions
- **FR2.2.6**: System must save interview progress

#### 2.3 Interview Completion
- **FR2.3.1**: System must calculate overall score after interview
- **FR2.3.2**: System must save interview results to database
- **FR2.3.3**: System must generate performance metrics
- **FR2.3.4**: System must provide feedback for each question

---

### 3. Performance Tracking

#### 3.1 Dashboard Statistics
- **FR3.1.1**: Display total interviews completed
- **FR3.1.2**: Display average score across all interviews
- **FR3.1.3**: Display last interview date/time
- **FR3.1.4**: Display current streak (consecutive days with interview)
- **FR3.1.5**: Display highest score achieved

#### 3.2 Interview History
- **FR3.2.1**: Users must be able to view all completed interviews
- **FR3.2.2**: History must be sortable by:
  - Most Recent
  - Highest Score
  - By Role
- **FR3.2.3**: Users must be able to view details of past interviews
- **FR3.2.4**: Users must be able to compare multiple interview results

#### 3.3 Performance Metrics
- **FR3.3.1**: Track Technical Knowledge score
- **FR3.3.2**: Track Communication score
- **FR3.3.3**: Track Problem Solving score
- **FR3.3.4**: Track Confidence level
- **FR3.3.5**: Calculate weighted overall score

---

### 4. Feedback System

#### 4.1 Question Feedback
- **FR4.1.1**: Provide feedback for each question answered
- **FR4.1.2**: Show suggested answer points
- **FR4.1.3**: Display areas of improvement

#### 4.2 Interview Feedback
- **FR4.2.1**: Generate strengths summary
- **FR4.2.2**: Generate areas for improvement
- **FR4.2.3**: Provide actionable recommendations
- **FR4.2.4**: Show performance comparison with previous interviews

---

## 🛠️ Non-Functional Requirements

### 5. Technical Requirements

#### 5.1 Backend
- **NFR5.1.1**: Backend must be built with Node.js and Express
- **NFR5.1.2**: Must use MySQL for data persistence
- **NFR5.1.3**: Must implement RESTful API design
- **NFR5.1.4**: Must use JWT for authentication
- **NFR5.1.5**: Must implement CORS for frontend communication
- **NFR5.1.6**: Must handle errors gracefully with proper status codes

#### 5.2 Frontend
- **NFR5.2.1**: Frontend must be built with HTML5, CSS3, JavaScript
- **NFR5.2.2**: Must be responsive (mobile, tablet, desktop)
- **NFR5.2.3**: Must use localStorage for token storage
- **NFR5.2.4**: Must implement client-side validation
- **NFR5.2.5**: Must provide visual feedback for all actions

#### 5.3 Database
- **NFR5.3.1**: Must use MySQL version 8.0+
- **NFR5.3.2**: Must implement proper indexing for performance
- **NFR5.3.3**: Must use foreign keys for data integrity
- **NFR5.3.4**: Must have transaction support for critical operations

### 6. Performance Requirements

- **NFR6.1**: API response time must be < 500ms
- **NFR6.2**: Dashboard must load within 2 seconds
- **NFR6.3**: Interview page must be responsive to user input (< 100ms)
- **NFR6.4**: Database queries must be optimized with indexes
- **NFR6.5**: Page load time must be < 3 seconds on 4G connection

### 7. Security Requirements

- **NFR7.1**: All passwords must be hashed with bcryptjs
- **NFR7.2**: JWT tokens must be validated on all protected routes
- **NFR7.3**: CORS must be configured to allow only authorized domains
- **NFR7.4**: SQL injection must be prevented using parameterized queries
- **NFR7.5**: XSS attacks must be prevented with input sanitization
- **NFR7.6**: HTTPS must be used in production
- **NFR7.7**: Sensitive data must not be logged
- **NFR7.8**: Sessions must timeout after 7 days

### 8. Scalability Requirements

- **NFR8.1**: System must support 1000+ concurrent users
- **NFR8.2**: Database must efficiently handle 100,000+ records
- **NFR8.3**: API must be stateless for horizontal scaling
- **NFR8.4**: Should implement caching for frequently accessed data
- **NFR8.5**: Should support database replication

### 9. Usability Requirements

- **NFR9.1**: UI must follow consistent design system
- **NFR9.2**: All forms must have clear error messages
- **NFR9.3**: Navigation must be intuitive and accessible
- **NFR9.4**: Must support keyboard navigation
- **NFR9.5**: Font sizes must be readable (min 14px)
- **NFR9.6**: Color contrast must meet WCAG AA standards

### 10. Reliability Requirements

- **NFR10.1**: System uptime must be 99.5%
- **NFR10.2**: All critical data must be backed up daily
- **NFR10.3**: Failed requests must have retry mechanism
- **NFR10.4**: System must gracefully handle database disconnections
- **NFR10.5**: Error logs must be maintained for debugging

---

## 📐 API Endpoints

### Authentication Endpoints

```
POST /register
  Description: Register new user
  Required: fullname, email, password, targetRole, experience
  Response: {success, token, user}

POST /login
  Description: Login user
  Required: email, password
  Response: {success, token, user}

GET /profile
  Description: Get user profile (Protected)
  Headers: Authorization: Bearer {token}
  Response: {success, user}
```

### Interview Endpoints

```
GET /interview-history
  Description: Get user's interview history
  Response: {success, interviews}

GET /dashboard-stats
  Description: Get dashboard statistics
  Response: {success, totalInterviews, averageScore}

POST /interview/submit
  Description: Submit interview results
  Required: score, feedback, metrics
  Response: {success, message}
```

---

## 🗄️ Data Models

### User Model
```
{
  id: number (Primary Key)
  fullname: string
  email: string (Unique)
  password: string (Hashed)
  targetRole: string
  experience: string
  joinDate: timestamp
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Interview Model
```
{
  id: number (Primary Key)
  userId: number (Foreign Key)
  role: string
  level: string
  score: number
  totalQuestions: number
  correctAnswers: number
  feedback: text
  startTime: timestamp
  endTime: timestamp
  status: string
  createdAt: timestamp
}
```

### Performance Metrics Model
```
{
  id: number (Primary Key)
  interviewId: number (Foreign Key)
  technicalKnowledge: number
  communication: number
  problemSolving: number
  confidence: number
  createdAt: timestamp
}
```

---

## 🎨 UI/UX Requirements

### Color Scheme
- Primary: #00d9a3 (Neon Cyan)
- Secondary: #0a0e27 (Dark Navy)
- Background: Linear gradient (#0a0e27 to #0f1438)
- Text: #ffffff, #888888, #e0e0e0
- Error: #ff4757 (Red)
- Success: #00d9a3 (Cyan)

### Pages Required
1. **Landing Page** - Introduction and features
2. **Registration Page** - User signup form
3. **Login Page** - User signin form
4. **Dashboard** - User profile and statistics
5. **Interview Setup** - Interview configuration
6. **Interview Page** - Interview session interface
7. **Results Page** - Interview results and feedback
8. **History Page** - Past interviews list
9. **Profile Page** - User profile management

---

## 📱 Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🚀 Deployment Requirements

### Development Environment
- Node.js 14+
- MySQL 8.0+
- npm or yarn

### Production Environment
- Linux/Ubuntu server
- Node.js 14+ with PM2
- MySQL 8.0+ with replication
- Nginx reverse proxy
- SSL/TLS certificates
- Environment variables for sensitive data

---

## 📝 Testing Requirements

### Unit Testing
- Backend API endpoints
- Authentication logic
- Data validation

### Integration Testing
- User registration flow
- Login flow
- Interview creation and submission

### End-to-End Testing
- Complete user journey from signup to results
- Error handling scenarios
- Edge cases

---

## 📅 Development Timeline

### Phase 1: Backend Setup (Week 1-2)
- Database schema design
- API endpoint implementation
- Authentication system

### Phase 2: Frontend Development (Week 3-4)
- UI component creation
- Form implementations
- State management

### Phase 3: Integration & Testing (Week 5-6)
- Frontend-Backend integration
- Testing and bug fixes
- Performance optimization

### Phase 4: Deployment & Launch (Week 7-8)
- Production setup
- Final testing
- Deployment

---

## ✅ Acceptance Criteria

- All FR requirements must be implemented
- All NFR requirements must be satisfied
- 90%+ code coverage for critical functions
- Zero critical security vulnerabilities
- All pages must load in < 3 seconds
- All forms must have validation
- All API endpoints must have error handling

---

## 📞 Contact & Support

For questions or clarifications about requirements, contact the project manager or development team.

**Version**: 1.0
**Last Updated**: June 2024
**Status**: Active
