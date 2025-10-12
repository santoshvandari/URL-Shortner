# URL Shortener

A simple and fast URL shortening service built with **Next.js**, **Prisma**, and **PostgreSQL**.

---

## Features

* Shorten long URLs into compact, shareable links
* Clean, responsive UI with dark mode support
*  Instant redirects for fast navigation
* Smooth loading states for better UX
* Graceful error handling for invalid or missing URLs

---

## Tech Stack

* **Next.js** – React framework for frontend & API routes
* **Prisma** – Type-safe ORM for database interaction
* **PostgreSQL** – Relational database
* **Tailwind CSS** – Utility-first styling
* **UUID** – For generating unique short codes

---

## Getting Started

### Prerequisites

* Node.js **v18+**
* A running **PostgreSQL** database

---

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/santoshvandari/URL-Shortner.git
   cd URL-Shortner
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up your database**
   * Copy `.env.example` to `.env` and update the `DATABASE_URL`.

4. **Run database migrations**

   ```bash
   npx prisma migrate dev
   ```

5. **Start the development server**

   ```bash
   npm run dev
   ```

Then open [http://localhost:3000](http://localhost:3000) to view it in your browser.

---

## Usage

1. Enter a valid URL in the input field
2. Click **“Shorten URL”**
3. Copy the generated short link
4. Share it — visiting the short URL will redirect to the original one

---

## Notes

* You can modify the database connection and Prisma schema in `/src/generated/prisma/schema.prisma`.
* For production, make sure to run:

  ```bash
  npx prisma migrate deploy
  ```
