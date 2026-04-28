# Task List Manager

A production-ready task management application built with React 18, featuring a modern UI with TailwindCSS and optimized performance.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.2.11-646CFF?style=flat&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.3-06B6D4?style=flat&logo=tailwind-css)

## ✨ Features

### Core Functionality
- **Create Tasks** – Add new tasks with title, description, and status
- **Read Tasks** – View all tasks in a responsive card-based layout
- **Update Tasks** – Edit existing task details inline
- **Delete Tasks** – Remove tasks with confirmation
- **Status Tracking** – Categorize tasks as Pending, In Progress, or Completed

### Enhanced Features
- 🔍 **Real-time Search** – Filter tasks by title or description
- 🎯 **Status Filtering** – View tasks by their current status
- 📱 **Responsive Design** – Optimized for desktop, tablet, and mobile
- 💾 **Local Persistence** – Tasks stored in localStorage
- ⚡ **Performance Optimized** – React.memo, useCallback, and useMemo for efficient re-renders
- ♿ **Accessibility** – ARIA labels, keyboard navigation, and screen reader support
- ✅ **Form Validation** – Client-side validation with error messages
- 🎨 **Modern UI** – Clean, intuitive interface with smooth transitions

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI Library |
| Vite | 5.2.11 | Build Tool & Dev Server |
| TailwindCSS | 3.4.3 | CSS Framework |
| Lucide React | 0.379.0 | Icon Library |
| PropTypes | 15.8.1 | Runtime Type Checking |

## 🚀 Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/task-list-crud.git
   cd task-list-crud
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
task-list-crud/
├── src/
│   ├── components/
│   │   ├── TaskCard.jsx       # Individual task display with memoization
│   │   ├── TaskFilter.jsx     # Status filter dropdown with memoization
│   │   ├── TaskForm.jsx       # Add/Edit modal with validation
│   │   └── TaskList.jsx       # Task list container with memoization
│   ├── App.jsx                # Main application with state management
│   ├── main.jsx               # React entry point
│   └── index.css              # TailwindCSS imports
├── public/                    # Static assets
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # TailwindCSS configuration
├── vite.config.js             # Vite configuration
└── README.md                  # Documentation
```

## 🎯 Usage

### Adding a Task
1. Click the "Add Task" button
2. Enter a title (3-100 characters)
3. Optionally add a description (max 500 characters)
4. Select the initial status
5. Click "Add Task"

### Editing a Task
1. Click the "Edit" button on any task card
2. Modify the desired fields
3. Click "Update Task" to save changes

### Deleting a Task
1. Click the "Delete" button on any task card
2. The task will be removed immediately

### Searching Tasks
- Use the search bar to filter tasks by title or description
- Search is case-insensitive and real-time

### Filtering by Status
- Use the filter dropdown to view tasks by status
- Options: All, Pending, In Progress, Completed

## 🔒 Data Persistence

Tasks are stored in the browser's localStorage using the key `tasks`. The data structure includes:

```typescript
{
  id: string,           // UUID v4
  title: string,        // 3-100 characters
  description: string,  // Optional, max 500 characters
  status: 'pending' | 'in-progress' | 'completed',
  createdAt: string,    // ISO 8601 timestamp
  updatedAt: string     // ISO 8601 timestamp
}
```

## 🏗️ Production-Ready Features

### Code Quality
- ✅ PropTypes for runtime type checking
- ✅ React.memo for component memoization
- ✅ useCallback for stable function references
- ✅ useMemo for expensive computations
- ✅ Error handling for localStorage operations
- ✅ Form validation with user-friendly error messages
- ✅ Semantic HTML for better SEO and accessibility

### Performance
- ✅ Optimized re-renders with React.memo
- ✅ Efficient state updates with functional setState
- ✅ Memoized filtered tasks to avoid unnecessary computations
- ✅ Vite for fast builds and hot module replacement

### Accessibility
- ✅ ARIA labels for interactive elements
- ✅ Keyboard navigation support
- ✅ Screen reader friendly
- ✅ Semantic HTML elements (article, section, button)
- ✅ Focus management in modals

### Security
- ✅ Input sanitization (character limits)
- ✅ XSS prevention through React's built-in escaping
- ✅ No sensitive data in localStorage

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project" → Import from GitHub
4. Select your repository
5. Vercel auto-detects Vite configuration
6. Click "Deploy"

### Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in
3. Click "Add new site" → Import from GitHub
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click "Deploy site"

### Other Platforms

The app can be deployed to any platform that supports static sites:
- GitHub Pages
- Cloudflare Pages
- AWS S3 + CloudFront
- Azure Static Web Apps

## 🧪 Testing

To add testing capabilities:

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Charan**

- Frontend Developer
- Built as a demonstration of React skills and best practices

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The React library
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [TailwindCSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Lucide](https://lucide.dev/) - Beautiful icons

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Built with ❤️ using React and Vite**
