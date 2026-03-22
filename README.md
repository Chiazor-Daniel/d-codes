# vidSolve Full Stack Application

## 🖥 Frontend (Next.js)
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
---
# vidSolve Backend

A FastAPI-based backend application for the vidSolve platform, featuring user authentication, prompt processing, email notifications, and PostgreSQL database management.

## 🎯 Overview

vidSolve is a modern web application backend built with FastAPI that handles:
- User authentication and authorization
- Prompt submission and processing
- Email notifications
- Database management with PostgreSQL
- Redis caching and session management
- JWT-based access control with role-based permissions

## 📋 Technology Stack

### Core Framework
- **FastAPI** 0.123.10 - Modern Python web framework
- **Uvicorn** - ASGI server
- **SQLModel** - SQL database ORM with Pydantic validation
- **Alembic** - Database migrations

### Database & Cache
- **PostgreSQL** - Primary relational database
- **Redis** - Caching and token blocklist management
- **asyncpg** - Async PostgreSQL driver

### Authentication & Security
- **PyJWT** - JSON Web Token implementation
- **passlib** - Password hashing
- **python-dotenv** - Environment variable management
- **cryptography** - Cryptographic recipes

### Email & Communication
- **fastapi-mail** - Email handling
- **aiosmtplib** - Async SMTP client
- **email-validator** - Email validation

### Utilities
- **pydantic** 2.12.5 - Data validation
- **python-multipart** - Form data parsing
- **httpx** - HTTP client for async requests
- **rich** - Terminal formatting

## 📁 Project Structure

```
vidSolveBackend/
├── backend/
│   ├── alembic.ini                 # Database migration configuration
│   ├── Requirements.txt             # Python dependencies
│   ├── migrations/                  # Database migrations
│   │   ├── env.py                  # Alembic environment configuration
│   │   └── versions/                # Migration files
│   └── src/
│       ├── __init__.py
│       ├── config.py                # Application settings & environment variables
│       ├── mail.py                  # Email service
│       ├── middleware.py            # FastAPI middleware
│       ├── db/
│       │   ├── main.py              # Database initialization & session management
│       │   ├── models.py            # SQLModel database models
│       │   ├── redis.py             # Redis client & utilities
│       │   └── __init__.py
│       ├── users/
│       │   ├── routes.py            # User authentication & management endpoints
│       │   ├── schemas.py           # Request/response Pydantic models
│       │   ├── service.py           # User business logic
│       │   ├── dependencies.py      # Dependency injection (authentication)
│       │   ├── utils.py             # Utility functions
│       │   └── __init__.py
│       ├── prompts/
│       │   ├── routes.py            # Prompt submission endpoints
│       │   ├── schemas.py           # Prompt Pydantic models
│       │   ├── service.py           # Prompt processing logic
│       │   ├── README.md            # Prompts module documentation
│       │   └── __init__.py
│       └── templates/               # Email templates & static files
├── frontend/                        # Frontend application
└── .env                             # Environment variables (not in repo)
```

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- PostgreSQL
- Redis
- pip or poetry for dependency management

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd vidSolveBackend
   ```

2. **Create and activate virtual environment:**
   ```bash
   python -m venv venv
   # On Windows
   venv\Scripts\activate
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   cd backend
   pip install -r Requirements.txt
   ```

4. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration:
   ```
   DATABASE_URL=postgresql+asyncpg://user:password@localhost/vidsolve
   JWT_ALGORITHM=HS256
   JWT_SECRET=your-secret-key-here
   REDIS_HOST=localhost
   REDIS_PORT=6379
   REDIS_URL=redis://localhost:6379/0
   
   MAIL_USERNAME=your-email@gmail.com
   MAIL_PASSWORD=your-app-password
   MAIL_FROM=noreply@vidsolve.com
   MAIL_PORT=587
   MAIL_SERVER=smtp.gmail.com
   MAIL_FROM_NAME=vidSolve
   
   DOMAIN=http://localhost:8000
   ```

5. **Initialize database:**
   ```bash
   # Run pending migrations
   alembic upgrade head
   ```

6. **Start the development server:**
   ```bash
   uvicorn src.main:app --reload
   
   #for now use: fastapi dev src/
   ```
   
   The API will be available at `http://localhost:8000`
   - API docs: `http://localhost:8000/docs` (Swagger UI)
   - Alternative docs: `http://localhost:8000/redoc` (ReDoc)

## 📚 API Modules

### Users Module (`src/users/`)
Handles user authentication, registration, and account management.

**Key Endpoints:**
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - User logout
- `POST /send_mail` - Send email notifications
- `POST /auth/password-reset-request` - Request password reset
- `POST /auth/password-reset-confirm` - Confirm password reset

**Key Features:**
- JWT-based authentication
- Password hashing with passlib
- Role-based access control
- Email verification
- Token refresh mechanism

### Prompts Module (`src/prompts/`)
Handles prompt submission and processing.

**Key Endpoints:**
- `POST /prompts/` - Submit a new prompt

**Key Features:**
- Prompt validation
- Extensible prompt parsing
- Query formation

See [prompts/README.md](backend/src/prompts/README.md) for detailed documentation.

## 🔐 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Passwords hashed using passlib with secure algorithms
- **Token Blocklist** - Redis-backed token invalidation for logout
- **Role-Based Access Control** - Fine-grained permission management
- **Environment Variables** - Sensitive data stored in `.env` (not in repo)
- **CORS Middleware** - Configurable cross-origin requests
- **HTTPS Support** - SSL/TLS configuration ready

## 🗄️ Database

### Models
Located in `src/db/models.py`:
- **User** - User accounts with authentication metadata

### Migrations
Managed by Alembic in `migrations/versions/`:
- All schema changes tracked in migration files
- Rollback capability for version control

**Run migrations:**
```bash
# Create new migration
alembic revision --autogenerate -m "Description"

# Apply migrations
alembic upgrade head

# Rollback
alembic downgrade -1
```

## 💾 Redis

Redis is used for:
- **Token Blocklist** - JWT token invalidation on logout
- **Session Caching** - User session data
- **Rate Limiting** - Request throttling (future)

**Configuration** (in `config.py`):
```python
REDIS_HOST = "localhost"
REDIS_PORT = 6379
REDIS_URL = "redis://localhost:6379/0"
```

## 📧 Email Configuration

The application supports email sending for:
- User verification
- Password reset
- Notifications

Configured via environment variables:
```
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_FROM=noreply@vidsolve.com
```

**Gmail Setup:**
1. Enable 2-factor authentication
2. Generate app-specific password
3. Use app password in `MAIL_PASSWORD`

## 🧪 Testing

```bash
# Run tests (when implemented)
pytest

# With coverage
pytest --cov=src
```

## 📖 Configuration

### `config.py`
Central configuration using Pydantic Settings:
- Database connection
- JWT settings
- Redis configuration
- Email service settings
- Application domain

Load from `.env`:
```python
from src.config import Config
```

### Environment Variables
All configuration via `.env` file:
```bash
DATABASE_URL=postgresql+asyncpg://...
JWT_ALGORITHM=HS256
JWT_SECRET=your-secret
REDIS_URL=redis://localhost:6379/0
MAIL_USERNAME=...
MAIL_PASSWORD=...
```

## 🔄 Development Workflow

1. **Create feature branch:**
   ```bash
   git checkout -b feature/your-feature
   ```

2. **Make changes and test locally**

3. **Create database migration if needed:**
   ```bash
   alembic revision --autogenerate -m "Add new table"
   alembic upgrade head
   ```

4. **Commit and push:**
   ```bash
   git add .
   git commit -m "Add your feature"
   git push origin feature/your-feature
   ```

5. **Create pull request**

## 📝 Logging & Monitoring

### Sentry Integration
Error tracking configured via Sentry SDK:
```python
import sentry_sdk
sentry_sdk.init(dsn="your-sentry-dsn")
```

### Application Logging
Use Python's built-in logging:
```python
import logging
logger = logging.getLogger(__name__)
logger.info("Your log message")
```

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check `DATABASE_URL` in `.env`
- Verify database credentials
- Run `alembic upgrade head`

### Redis Connection Issues
- Ensure Redis service is running
- Check `REDIS_URL` configuration
- Test with: `redis-cli ping`

### Email Not Sending
- Verify SMTP credentials
- Check firewall/port 587
- Enable "Less secure app access" for Gmail
- View logs for SMTP errors

### JWT Token Issues
- Verify `JWT_SECRET` is set
- Check token expiration
- Ensure token is in Authorization header

## 📞 Support & Contact

For issues or questions:
- Check existing documentation
- Review code comments
- Check git history for context

## 📄 License

[Add your license here]

## 🎓 Learning Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [SQLModel Documentation](https://sqlmodel.tiangolo.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Redis Documentation](https://redis.io/documentation)
- [Alembic Documentation](https://alembic.sqlalchemy.org/)

---

**Last Updated:** February 2026
**Status:** Active Development
