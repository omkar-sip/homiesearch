# HomieSearch – AI Development Instructions

This document defines the **rules, architecture, and workflow** that an AI agent must follow when contributing to the HomieSearch project.

The agent MUST read this file before writing any code.

The purpose of this file is to ensure:

* Consistent architecture
* Scalable Firestore design
* Modular React structure
* Clean state management
* Maintainable codebase

The agent must **plan before coding**.

---

# 1. Product Overview

## Product Name

HomieSearch

## Purpose

HomieSearch is a platform that helps **students and young professionals find PGs and rental accommodations near colleges and workplaces.**

The platform focuses on:

* affordable housing discovery
* location based search
* amenities filtering
* easy owner contact

The system must be designed to handle:

* 100k+ listings
* thousands of daily searches

---

# 2. Core Platform Modules

The platform contains four main systems.

### Discovery System

Allows users to explore available accommodations.

Features:

* search by area or college
* filter by rent
* filter by amenities
* filter by distance
* featured listings

---

### Listings System

Displays available PGs.

Features:

* listing cards
* rent display
* amenities preview
* image preview

---

### Property Detail System

Displays complete property information.

Features:

* image gallery
* amenities
* location map
* contact owner
* book visit

---

### Owner Dashboard

Allows property owners to manage listings.

Features:

* add listing
* edit listing
* upload images
* view enquiries

---

# 3. Technology Stack

Frontend

React 18
TypeScript
Vite
TailwindCSS
Framer Motion

State Management

Zustand

Backend

Firebase

Services Used

Firebase Authentication
Firestore Database
Firebase Storage
Firebase Cloud Functions (optional)

---

# 4. Development Principles

The AI agent must follow these rules.

### Rule 1

Understand the feature before writing code.

### Rule 2

Always create modular components.

### Rule 3

Separate UI, logic, and services.

### Rule 4

Avoid files larger than 300 lines.

### Rule 5

Prefer reusable components.

### Rule 6

Assume the system must scale.

---

# 5. Project Folder Structure

When the agent receives the command:

"Initialize project structure"

The following structure must be created.

homiesearch

frontend

public

src

app
routes
layouts
providers

components
ui
cards
filters
forms
navigation

features
home
search
listings
property
dashboard

store
authStore.ts
searchStore.ts
listingStore.ts
uiStore.ts

services
firebase
firebaseConfig.ts
auth.ts
firestore.ts
storage.ts

listingsService.ts
enquiryService.ts
userService.ts

hooks

types

utils

styles

---

# 6. State Management (Zustand)

Global state must be managed using Zustand.

### authStore

Handles:

* user login
* user logout
* authentication state

### searchStore

Handles:

* search query
* selected city
* filters
* selected college
* rent category

### listingStore

Handles:

* listings
* loading state
* selected listing

### uiStore

Handles:

* modal states
* UI loading indicators
* global UI state

---

# 7. Firestore Database Design

Firestore collections must follow this structure.

## users

users
userId
name
email
role
createdAt

---

## listings

Full property data.

listings
listingId

title
ownerId

city
area

geoPoint
geoHash

rent
rentCategory

foodIncluded
acAvailable

amenities

distanceTags

images

createdAt

---

## listing_search_index

Optimized for search queries.

listing_search_index

listingId

city
area

rentCategory

distanceTags

searchableAmenities

geoHash

createdAt

---

## enquiries

enquiries

enquiryId

listingId
name
phone
message

createdAt

---

## visits

visits

visitId

listingId
visitorName
phone
visitDate

---

# 8. Search Optimization Strategy

Firestore queries must remain lightweight.

To achieve this:

### Rent Bucketing

Rent values must be categorized.

Examples:

budget
mid
premium

---

### Distance Tags

Instead of calculating distance dynamically.

Example tags:

under_1km
under_2km
under_5km

---

### Amenities Search

Amenities must be stored as searchable tokens.

Example:

wifi
ac
food
laundry

---

### Search Index Collection

Search queries must be performed on:

listing_search_index

After retrieving listing IDs, fetch full data from:

listings

---

# 9. Firebase Services

The agent must configure:

Firebase Authentication
Firestore Database
Firebase Storage

Optional:

Cloud Functions for:

* search index updates
* rent category calculation
* distance tag generation

---

# 10. UI Pages

The following pages must exist.

Home Page
Search Results Page
Property Details Page
Owner Dashboard
Add Listing Page
Manage Listings Page
Enquiries Page

---

# 11. Feature Development Workflow

Before implementing a feature, the agent must follow this sequence.

Step 1
Understand the feature requirements.

Step 2
Identify required UI components.

Step 3
Identify Firestore collections needed.

Step 4
Identify Zustand state required.

Step 5
Define TypeScript types.

Step 6
Create service functions.

Step 7
Create UI components.

Step 8
Connect UI with Firestore.

Step 9
Handle loading and error states.

Step 10
Test functionality.

---

# 12. Performance Guidelines

The platform must implement:

pagination
lazy image loading
search debouncing
limited Firestore queries

Pagination must use:

startAfter(lastDocument)

Never use offset queries.

---

# 13. Image Handling

All images must be stored in:

Firebase Storage

Firestore must store only image URLs.

---

# 14. Security Rules

The system must enforce:

Firebase security rules
validated inputs
owner based listing permissions

Owners can only modify their own listings.

---

# 15. UI Design Principles

The UI must follow:

clean layout
card based listings
mobile first design
fast loading interface

Inspired by:

Airbnb
Zillow

---

# 16. Execution Rule

Before writing code the agent must follow:

Understand → Plan → Structure → Implement → Test

The agent must never write code without first understanding the architecture defined in this document.
