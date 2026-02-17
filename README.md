# Bookmrk

A premium, private bookmark manager built for simplicity and aesthetics.

## Features

- **Authentication**: Secure Google OAuth login via Supabase.
- **Dashboard**: Quick access to your 3 most recent bookmarks.
- **Full Collection**: Dedicated "View All" page to manage your entire library.
- **Instant Updates**: Optimistic UI for immediate feedback when adding or deleting bookmarks.
- **Premium Design**: A sophisticated Gold & Ink theme with subtle animations and glassmorphism.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database & Auth**: Supabase
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Architecture

```mermaid
graph TD
    User[User] -->|Interacts| UI["Next.js UI (App Router)"]
    UI -->|Server Actions| Logic[Server Logic]
    Logic -->|Queries| DB["Supabase PostgreSQL"]
    UI -->|Auth SDK| Auth[Supabase Auth]
```

## Screenshots

### Login
![Login Screen](https://res.cloudinary.com/divkfbddw/image/upload/v1771322249/login_tzmvux.png)

### Dashboard
![Dashboard](https://res.cloudinary.com/divkfbddw/image/upload/v1771322249/dash_irtpna.png)

### All Bookmarks
![All Bookmarks](https://res.cloudinary.com/divkfbddw/image/upload/v1771322249/all_bookmarks_hnm8za.png)
