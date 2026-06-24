# Interview Portal - Database Documentation

## 📊 Database Overview

**Database Name**: `ai_mock_interview_portal`
**DBMS**: MySQL 8.0+
**Purpose**: Store user accounts, interview sessions, and performance metrics

---

## 🗄️ Database Tables

### 1. `users` Table

Stores user account information and credentials.

#### Schema
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullname VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    targetRole VARCHAR(255) NOT NULL,
    experience VARCHAR(255) NOT NULL,
    joinDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### Column Details

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique user identifier |
| `fullname` | VARCHAR(255) | NOT NULL | User's full name |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | User's email (unique) |
| `password` | VARCHAR(255) | NOT NULL | Hashed password (bcryptjs) |
| `targetRole` | VARCHAR(255) | NOT NULL | Target interview role |
| `experience` | VARCHAR(255) | NOT NULL | Experience level |
| `joinDate` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Account creation date |
| `createdAt` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation timestamp |
| `updatedAt` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record update timestamp |

#### Example Data
```json
{
  "id": 1,
  "fullname": "John Doe",
  "email": "john@example.com",
  "password": "$2a$10$...", // hashed
  "targetRole": "Frontend Engineer",
  "experience": "Mid-level (3-5 years)",
  "joinDate": "2024-06-23 10:30:00",
  "createdAt": "2024-06-23 10:30:00",
  "updatedAt": "2024-06-23 10:30:00"
}
```

#### Indexes
```sql
CREATE INDEX idx_user_email ON users(email);
```

---

### 2. `interviews` Table

Stores interview session data and results.

#### Schema
```sql
CREATE TABLE interviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    job_role VARCHAR(255),
    level VARCHAR(100),
    duration VARCHAR(100),
    score INT,
    totalQuestions INT,
    correctAnswers INT,
    feedback TEXT,
    startTime TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    endTime TIMESTAMP NULL,
    status VARCHAR(50) DEFAULT 'in_progress',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

#### Column Details

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique interview identifier |
| `user_id` | INT | NOT NULL, FOREIGN KEY | Reference to users table |
| `job_role` | VARCHAR(255) | - | Interview role (e.g., "Frontend Engineer") |
| `level` | VARCHAR(100) | - | Difficulty level (e.g., "Intermediate") |
| `duration` | VARCHAR(100) | - | Interview duration (e.g., "15 min") |
| `score` | INT | - | Overall interview score (0-100) |
| `totalQuestions` | INT | - | Total questions in interview |
| `correctAnswers` | INT | - | Number of correct answers |
| `feedback` | TEXT | - | General feedback text |
| `startTime` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Interview start time |
| `endTime` | TIMESTAMP | - | Interview end time |
| `status` | VARCHAR(50) | DEFAULT 'in_progress' | Status: in_progress/completed/abandoned |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record update timestamp |

#### Example Data
```json
{
  "id": 1,
  "user_id": 1,
  "job_role": "Frontend Engineer",
  "level": "Intermediate",
  "duration": "15 min",
  "score": 85,
  "totalQuestions": 5,
  "correctAnswers": 4,
  "feedback": "Good performance overall",
  "startTime": "2024-06-23 14:00:00",
  "endTime": "2024-06-23 14:15:00",
  "status": "completed",
  "created_at": "2024-06-23 14:00:00",
  "updated_at": "2024-06-23 14:15:00"
}
```

#### Indexes
```sql
CREATE INDEX idx_interview_userId ON interviews(user_id);
CREATE INDEX idx_interview_status ON interviews(status);
CREATE INDEX idx_interview_startTime ON interviews(startTime);
```

---

### 3. `interview_questions` Table

Stores individual questions and answers from each interview.

#### Schema
```sql
CREATE TABLE interview_questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    interview_id INT NOT NULL,
    questionNumber INT NOT NULL,
    questionText TEXT NOT NULL,
    userAnswer TEXT,
    score INT,
    feedback TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (interview_id) REFERENCES interviews(id) ON DELETE CASCADE
);
```

#### Column Details

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique question identifier |
| `interview_id` | INT | NOT NULL, FOREIGN KEY | Reference to interviews table |
| `questionNumber` | INT | NOT NULL | Question order (1, 2, 3...) |
| `questionText` | TEXT | NOT NULL | The question asked |
| `userAnswer` | TEXT | - | User's answer |
| `score` | INT | - | Score for this question (0-100) |
| `feedback` | TEXT | - | Feedback for this question |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation timestamp |

#### Example Data
```json
{
  "id": 1,
  "interview_id": 1,
  "questionNumber": 1,
  "questionText": "Explain the difference between useState and useReducer",
  "userAnswer": "useState is simpler and useReducer is more complex...",
  "score": 88,
  "feedback": "Clear explanation with practical examples",
  "created_at": "2024-06-23 14:00:30"
}
```

#### Indexes
```sql
CREATE INDEX idx_questions_interviewId ON interview_questions(interview_id);
```

---

### 4. `performance_metrics` Table

Stores detailed performance metrics for each interview.

#### Schema
```sql
CREATE TABLE performance_metrics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    interview_id INT NOT NULL,
    technicalKnowledge INT,
    communication INT,
    problemSolving INT,
    confidence INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (interview_id) REFERENCES interviews(id) ON DELETE CASCADE
);
```

#### Column Details

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique metric identifier |
| `user_id` | INT | NOT NULL, FOREIGN KEY | Reference to users table |
| `interview_id` | INT | NOT NULL, FOREIGN KEY | Reference to interviews table |
| `technicalKnowledge` | INT | - | Technical knowledge score (0-100) |
| `communication` | INT | - | Communication score (0-100) |
| `problemSolving` | INT | - | Problem solving score (0-100) |
| `confidence` | INT | - | Confidence score (0-100) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation timestamp |

#### Example Data
```json
{
  "id": 1,
  "user_id": 1,
  "interview_id": 1,
  "technicalKnowledge": 88,
  "communication": 82,
  "problemSolving": 85,
  "confidence": 79,
  "created_at": "2024-06-23 14:15:00"
}
```

---

## 📋 Database Schema Diagram

```
users (1)
  ├── id (PK)
  ├── fullname
  ├── email (UNIQUE)
  ├── password
  ├── targetRole
  ├── experience
  └── joinDate
       │
       ├─── (1:M) ──→ interviews
       │              ├── id (PK)
       │              ├── user_id (FK)
       │              ├── job_role
       │              ├── level
       │              ├── score
       │              ├── status
       │              ├── startTime
       │              └── endTime
       │                   │
       │                   ├─── (1:M) ──→ interview_questions
       │                   │              ├── id (PK)
       │                   │              ├── interview_id (FK)
       │                   │              ├── questionText
       │                   │              ├── userAnswer
       │                   │              └── score
       │                   │
       │                   └─── (1:1) ──→ performance_metrics
       │                                  ├── id (PK)
       │                                  ├── interview_id (FK)
       │                                  ├── technicalKnowledge
       │                                  ├── communication
       │                                  └── confidence
       │
       └─── (1:M) ──→ performance_metrics
                      ├── id (PK)
                      ├── user_id (FK)
                      └── ...
```

---

## 🔑 Relationships

### 1. Users ↔ Interviews (1:Many)
- One user can have many interviews
- Foreign key: `interviews.user_id` → `users.id`
- Cascade delete: When user is deleted, all interviews are deleted

### 2. Interviews ↔ Interview Questions (1:Many)
- One interview can have many questions
- Foreign key: `interview_questions.interview_id` → `interviews.id`
- Cascade delete: When interview is deleted, all questions are deleted

### 3. Users ↔ Performance Metrics (1:Many)
- One user can have many performance metrics
- Foreign key: `performance_metrics.user_id` → `users.id`
- Cascade delete: When user is deleted, all metrics are deleted

### 4. Interviews ↔ Performance Metrics (1:1)
- One interview has one performance metric
- Foreign key: `performance_metrics.interview_id` → `interviews.id`
- Cascade delete: When interview is deleted, metric is deleted

---

## 📊 Sample Queries

### Get User Profile
```sql
SELECT * FROM users WHERE id = 1;
```

### Get User's Interview History
```sql
SELECT * FROM interviews 
WHERE user_id = 1 
ORDER BY startTime DESC;
```

### Calculate Dashboard Statistics
```sql
SELECT 
    COUNT(*) as totalInterviews,
    ROUND(AVG(score)) as averageScore,
    MAX(startTime) as lastInterview,
    MAX(score) as highestScore
FROM interviews 
WHERE user_id = 1 AND status = 'completed';
```

### Get Interview Details with Questions
```sql
SELECT 
    i.*,
    iq.questionText,
    iq.userAnswer,
    iq.score as questionScore
FROM interviews i
LEFT JOIN interview_questions iq ON i.id = iq.interview_id
WHERE i.id = 1;
```

### Get Performance Metrics
```sql
SELECT * FROM performance_metrics 
WHERE interview_id = 1;
```

### Calculate Current Streak
```sql
SELECT 
    DATE(startTime) as interviewDate,
    COUNT(*) as interviewCount
FROM interviews
WHERE user_id = 1 AND status = 'completed'
GROUP BY DATE(startTime)
ORDER BY DATE(startTime) DESC
LIMIT 30;
```

---

## 🔒 Security Considerations

### 1. Password Storage
- All passwords are hashed using **bcryptjs** (10 salt rounds)
- Never store plain text passwords
- Example: `$2a$10$abcd...xyz` (60 characters)

### 2. Data Isolation
- Users can only see their own data
- JWT tokens validate user identity
- Implement row-level security in backend

### 3. Foreign Key Constraints
- Cascade deletes protect data integrity
- Cannot delete user without handling interviews
- Referential integrity enforced at database level

### 4. Input Validation
- Parameterized queries prevent SQL injection
- Email validation ensures format correctness
- Password complexity requirements enforced

---

## 📈 Performance Optimization

### 1. Indexing Strategy
```sql
-- Primary indexes (auto-created)
ALTER TABLE users ADD INDEX idx_user_email (email);
ALTER TABLE interviews ADD INDEX idx_interview_userId (user_id);
ALTER TABLE interviews ADD INDEX idx_interview_status (status);
ALTER TABLE interviews ADD INDEX idx_interview_startTime (startTime);
ALTER TABLE interview_questions ADD INDEX idx_questions_interviewId (interview_id);
```

### 2. Query Optimization
- Use EXPLAIN to analyze queries
- Avoid N+1 query problems
- Use JOIN instead of multiple queries
- Implement caching for frequently accessed data

### 3. Database Maintenance
- Regular VACUUM/OPTIMIZE operations
- Monitor slow query logs
- Archive old data (interviews > 1 year)
- Regular backups (daily)

---

## 🔄 Backup & Recovery

### Backup Strategy
```bash
# Daily full backup
mysqldump -u root -p ai_mock_interview_portal > backup.sql

# Incremental backups
# Enable binary logging
# Use binlog files for point-in-time recovery
```

### Recovery Procedure
```bash
# Full recovery
mysql -u root -p ai_mock_interview_portal < backup.sql

# Point-in-time recovery
mysqlbinlog binary-log-file | mysql -u root -p
```

---

## 📝 Data Retention Policy

| Table | Retention | Notes |
|-------|-----------|-------|
| users | Permanent | Unless explicitly deleted |
| interviews | 2 years | Archive after 2 years |
| interview_questions | 2 years | Same as interviews |
| performance_metrics | 2 years | Same as interviews |
| logs | 90 days | For debugging/audit |

---

## 🚀 Scalability Considerations

### Current Capacity
- **Estimated users**: 10,000
- **Estimated interviews**: 100,000+
- **Storage**: ~500MB to 1GB

### Scaling Options
1. **Vertical Scaling**: Increase server resources
2. **Horizontal Scaling**: Database replication (master-slave)
3. **Sharding**: Partition data by user_id
4. **Archiving**: Move old data to separate storage

---

## 📞 Database Administration

### Connection Details
```
Host: localhost
Port: 3306
Username: root
Password: root123
Database: ai_mock_interview_portal
```

### Useful Commands
```bash
# Connect to database
mysql -u root -p

# Use database
USE ai_mock_interview_portal;

# Show tables
SHOW TABLES;

# Show table structure
DESCRIBE interviews;

# Check table size
SELECT 
    table_name,
    ROUND((data_length + index_length) / 1024 / 1024) AS 'Size in MB'
FROM information_schema.tables
WHERE table_schema = 'ai_mock_interview_portal';

# Monitor connections
SHOW PROCESSLIST;

# Check slow queries
SET GLOBAL slow_query_log = 'ON';
```

---

## 📋 Version Control

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2024-06-23 | Initial schema design |
| 1.1 | 2024-06-24 | Added performance_metrics table |
| 1.2 | 2024-06-25 | Added indexes for optimization |

---

**Last Updated**: June 2024
**Status**: Active
**Owner**: Development Team
