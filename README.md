# URL Shortener

A modern, fast URL shortening service built with Next.js, Prisma, and PostgreSQL.

## Features

- Shorten long URLs into compact links
- Clean, responsive UI with dark mode support
- Fast redirects
- Loading states for better user experience
- Error handling for invalid URLs

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

1. Clone the repository:
```bash
git clone https://github.com/santoshvandari/URL-Shortner.git
cd URL-Shortner
```

2. Install dependencies:
```bash
npm install
```

3. Set up your database:
   - Create a PostgreSQL database
   - Copy `example.env` to `.env` and update the `DATABASE_URL`

4. Run database migrations:
```bash
npx prisma migrate dev
```

5. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

1. Enter a valid URL in the input field
2. Click "Shorten URL"
3. Copy the generated short URL
4. Share it anywhere - it will redirect to the original URL

## API

### POST /api/shortened

Shortens a URL.

**Request Body:**
```json
{
  "originalUrl": "https://example.com/very/long/url"
}
```

**Response:**
```json
{
  "message": "URL shortened successfully",
  "shortCode": "abc123"
}
```

## Technologies Used

- **Next.js** - React framework
- **Prisma** - Database ORM
- **PostgreSQL** - Database
- **Tailwind CSS** - Styling
- **UUID** - Unique identifier generation
