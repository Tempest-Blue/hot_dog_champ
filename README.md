# Hot Dog Champ - Angular Interview Challenge

A modern Angular 20 application designed for technical interviews. This hot dog eating championship tracker demonstrates various Angular patterns and features while containing intentional bugs for candidates to identify and fix.

## 🎯 Interview Objective

As a Lead Frontend Engineer candidate, your task is to:

1. **Run the application** and explore its features
2. **Identify issues** by observing the UI behavior and checking browser DevTools
3. **Debug and fix** the problems you discover
4. **Explain your reasoning** and the root cause of each bug

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start
```

The application will be available at `http://localhost:4200`

## 📋 Application Features

### Dashboard (`/`)

- Overview of users, posts, and todos
- Statistics cards with completion rates
- Recent users and posts lists

### Users (`/users`)

- User directory with search functionality
- User detail view on click
- Company and location information

### Posts (`/posts`)

- Browse all posts
- Create new posts
- View comments on each post

### Settings (`/settings`)

- Theme preferences
- Auto-refresh configuration
- Debug information panel

## 🔍 What to Look For

During your interview, pay attention to:

1. **Network Tab** - Are all API calls succeeding? Check response data.
2. **Console** - Any errors or warnings?
3. **UI Behavior** - Does everything update as expected?
4. **Performance** - Any memory leaks or unnecessary operations?
5. **Code Quality** - Are there any anti-patterns?

## 🛠 Technical Stack

- **Framework**: Angular 20
- **Styling**: SCSS with custom design system
- **State Management**: Signals and RxJS
- **API**: JSONPlaceholder (https://jsonplaceholder.typicode.com)
- **Architecture**: Standalone components with lazy loading

## 📁 Project Structure

```
src/
├── app/
│   ├── models/          # TypeScript interfaces
│   ├── services/        # API and business logic services
│   ├── pages/           # Route components
│   │   ├── dashboard/
│   │   ├── users/
│   │   ├── posts/
│   │   └── settings/
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── styles.scss          # Global styles
├── index.html
└── main.ts
```

## 📝 Interview Notes

- Take your time to understand the codebase
- Use browser DevTools extensively
- Think out loud as you debug
- Consider both the symptoms and root causes
- Propose fixes and explain trade-offs

## 🌭 Bug Categories to Consider

- API integration issues
- RxJS subscription management
- Angular change detection
- State management
- TypeScript type safety

Good luck! 🏆
