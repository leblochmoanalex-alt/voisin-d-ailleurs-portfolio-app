# Voisin D’ailleurs — No-Code Build & Branding Guide

Welcome to the official guide for building and launching **Voisin D’ailleurs**. This document breaks down the MVP build using FlutterFlow and Firebase, defines the brand identity, and proposes unique product differentiators.

---

## 🧱 PART 1 — NO-CODE BUILD GUIDE

### Phase 1: Project Setup
1.  **FlutterFlow Setup**:
    *   Create a new project in [FlutterFlow](https://flutterflow.io).
    *   Enable **Firebase** in the project settings.
    *   Set up your **Package Name** (e.g., `com.voisindailleurs.app`).
2.  **Firebase Connection**:
    *   Create a project in the [Firebase Console](https://console.firebase.google.com).
    *   Add the FlutterFlow Firebase Service Account as an Editor.
    *   Enable **Firestore** and **Authentication** (Email/Password + Google).
3.  **Authentication**:
    *   In FlutterFlow, use the **Auth Wizard** to set up the Login/Sign-up flow.
    *   Create a `users` collection in Firebase.

### Phase 2: Database Structure (Firestore)
*   **`users`**: `uid`, `email`, `display_name`, `photo_url`, `role` (String), `bio` (String), `languages` (List), `interests` (List).
*   **`experiences`**: `id`, `host_ref` (Doc Reference), `title`, `description`, `location` (Lat/Lng), `price` (Double), `category` (String), `images` (List).
*   **`bookings`**: `id`, `traveler_ref`, `experience_ref`, `start_date`, `end_date`, `status` (String), `total_price`.
*   **`chats`**: `id`, `users` (List of Refs), `last_message`, `last_message_time`.
*   **`messages`**: `id`, `chat_ref`, `sender_ref`, `text`, `timestamp`.

### Phase 3: Core Features Implementation
1.  **Onboarding**: Create a screen where users choose "I want to travel" or "I want to host".
2.  **Host Listing**: Use a **ListView** or **GridView** with a backend query to `experiences`.
3.  **Booking Flow**: Use a **DateRangePicker** and a "Book Now" action that creates a document in the `bookings` collection.
4.  **Messaging**: Use FlutterFlow's built-in **Chat** components or build a custom one using a sub-collection of messages.
5.  **Payments**: Integrate the **Stripe** action in FlutterFlow for the booking confirmation step.

---

## 🎨 PART 2 — BRANDING & ART DIRECTION

### 1. Visual Identity
*   **Primary Color**: Olive Green (`#5A5A40`) — Represents nature, peace, and stability.
*   **Secondary Color**: Terracotta (`#C06C5D`) — Represents earth, warmth, and human connection.
*   **Background**: Warm Cream (`#F5F5F0`) — Softer than pure white, feels organic and welcoming.
*   **Typography**:
    *   **Headings**: *Cormorant Garamond* (Serif) — Elegant, human, and timeless.
    *   **Body**: *Inter* (Sans-serif) — Modern, highly legible, and clean.

### 2. Logo Direction
*   **Concept**: A stylized "Globe" that looks like a "Handshake" or two "V"s interlocking.
*   **Style**: Minimalist line art. Avoid corporate gradients. Use the Primary Olive color.

### 3. Tone of Voice
*   **Friendly & Personal**: Use "We" and "You". Speak like a friend recommending a hidden gem.
*   **Story-driven**: Focus on the *people* and the *moments*, not just the logistics.
*   **Tagline Ideas**:
    1.  *Where strangers become locals.* (Winner)
    2.  *Live the world, don't just see it.*
    3.  *Your home away from home, everywhere.*
    4.  *Human connection, one stay at a time.*
    5.  *Belong anywhere.*

---

## 🔥 PART 3 — PRODUCT DIFFERENTIATION

### 1. “Live My Life” Immersive Booking
Instead of just booking a room, users book a "Day in the Life". The host provides a schedule of their actual daily routine (e.g., "Tuesday: Market at 8am, Pottery at 2pm, Family dinner at 7pm").
*   **Why**: It removes the "tourist" filter and provides true immersion.

### 2. Cultural Compatibility Score
An AI-driven matching system (using Gemini) that analyzes traveler interests and host lifestyles to suggest the best "Human Match" rather than just the best "Room Match".
*   **Why**: Reduces friction and ensures both parties have a great experience.

### 3. Volunteering + Stay Hybrid
A category for hosts who need help (gardening, language practice, social work) in exchange for a discounted or free stay.
*   **Why**: Appeals to the budget-conscious student target and reinforces the "Community" value.

---

## 📦 FINAL MVP UI STRUCTURE
1.  **Home**: Search bar + Featured Experiences + Category Filters.
2.  **Experience Detail**: Immersive photos + Host Bio + "Live My Life" schedule + Booking Button.
3.  **Inbox**: Real-time chat with hosts.
4.  **Profile**: User badges (e.g., "Cultural Explorer", "Master Host"), interests, and reviews.
