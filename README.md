# User Management App

A full-stack Next.js application with SQLite database for managing users with complete CRUD operations.

## Features

- ✅ **Create** new users with name and email
- ✅ **Read** and display all users in a table
- ✅ **Update** existing user information
- ✅ **Delete** users with confirmation
- ✅ Real-time data refresh
- ✅ Form validation and error handling
- ✅ Responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 15 with TypeScript and React
- **Database**: SQLite with better-sqlite3
- **Styling**: Tailwind CSS
- **API**: Next.js App Router API routes

## Project Structure

```
src/
├── app/
│   ├── api/users/
│   │   ├── route.ts          # GET /api/users, POST /api/users
│   │   └── [id]/route.ts     # GET, PUT, DELETE /api/users/[id]
│   └── page.tsx              # Main user management interface
├── components/
│   ├── UserForm.tsx          # Form component for create/edit
│   └── UserList.tsx          # Table component for displaying users
└── lib/
    ├── db.ts                 # Database connection and setup
    └── userModel.ts          # User model with CRUD operations
```

## Database Schema

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| POST | `/api/users` | Create a new user |
| GET | `/api/users/[id]` | Get user by ID |
| PUT | `/api/users/[id]` | Update user by ID |
| DELETE | `/api/users/[id]` | Delete user by ID |

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

The SQLite database will be automatically created in the project root as `database.sqlite` when you first run the application.

## Usage

### Adding a User
1. Fill in the "Name" and "Email" fields in the left panel
2. Click "Create User"
3. The user will appear in the table on the right

### Editing a User
1. Click the "Edit" button next to any user in the table
2. The form will populate with the user's current information
3. Modify the fields as needed
4. Click "Update User" to save changes or "Cancel" to abort

### Deleting a User
1. Click the "Delete" button next to any user in the table
2. Confirm the deletion in the popup dialog
3. The user will be removed from the database and table

## Error Handling

The application includes comprehensive error handling for:
- Invalid input data
- Duplicate email addresses
- Network errors
- Database errors
- User not found scenarios

All errors are displayed to the user with clear, actionable messages.

## Contributing

This is a demo application showcasing Next.js with SQLite. Feel free to extend it with additional features like:
- User search and filtering
- Pagination for large datasets
- User profile pictures
- Authentication and authorization
- Data export capabilities
