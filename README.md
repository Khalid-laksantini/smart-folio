# Smart Folio 🚀

A modern, interactive portfolio website for Khalid Laksantini - Data Engineer & AI Consultant. This portfolio features smooth scroll animations, an AI-powered chatbot assistant, and a sleek futuristic design with glassmorphism effects.

## ✨ Features

### 🎤 Voice Welcome
- Personalized voice greeting on first visit (desktop only)
- Automatic skip on mobile devices
- Session-based welcome to avoid repetition

### 🤖 AI Chat Assistant
- Interactive chatbot that answers questions about skills, experience, and projects
- Real-time conversation with context awareness
- Connected to an external AI service for intelligent responses
- Session management and user name detection

### 🎨 Beautiful UI/UX
- **Smooth GSAP Animations**: Pin-scrolling sections with choreographed entrance/exit animations
- **Glassmorphism Design**: Frosted glass panels with neon cyan accents
- **Responsive Layout**: Optimized for all screen sizes
- **Custom Glow Effects**: Neon glow effects for interactive elements
- **Grid Overlays**: Subtle background patterns for depth

### 📄 Portfolio Sections
1. **Hero Section** - Eye-catching introduction with portrait background
2. **Ask Me Anything** - Interactive AI chat interface
3. **Split View** - Chat preview alongside CV highlights
4. **Experience Timeline** - Detailed work history and skills
5. **Call-to-Action** - Invitation to connect
6. **Contact Form** - Direct communication channel
7. **Footer** - Social links and navigation

### 🛠️ Technical Highlights
- Built with **React 19** and **TypeScript**
- **GSAP & ScrollTrigger** for scroll-based animations
- **Tailwind CSS** for styling
- **Radix UI** components for accessibility
- **Lucide React** for icons
- **Vite** for fast development and build

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Yarn (v4.5.0 or higher)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Khalid-laksantini/smart-folio.git
cd smart-folio
```

2. Install dependencies:
```bash
yarn install
```

3. Start the development server:
```bash
yarn dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
yarn build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
yarn preview
```

## ⚙️ Configuration

### AI Chat Integration
To connect the chatbot to your own AI service, update the API endpoint in `src/App.tsx`:

```typescript
const response = await fetch('<your-chat-assistant-url>', {
  method: 'POST',
  // ... rest of configuration
});
```

See `CHAT_SETUP_INSTRUCTIONS.md` for detailed setup instructions.

### Personalization
To customize this portfolio for yourself:

1. **Personal Information**: Update text content in `src/App.tsx`
2. **Images**: Replace images in `public/` directory:
   - `hero_portrait_01.jpg` through `hero_portrait_05.jpg` - Background images
   - `avatar_thumbnail.jpg` - Profile picture
3. **Colors**: Modify the cyan theme in `tailwind.config.js` and `src/index.css`
4. **Contact Links**: Update social media links in the Contact Section
5. **Experience**: Modify the `experiences` array in the Experience Section

## 📁 Project Structure

```
smart-folio/
├── public/              # Static assets (images)
├── src/
│   ├── components/      # Reusable UI components (Radix UI)
│   │   └── ui/         # Button, Input, Textarea, etc.
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── App.tsx         # Main application component
│   ├── App.css         # Component styles
│   ├── index.css       # Global styles & animations
│   └── main.tsx        # Application entry point
├── CHAT_SETUP_INSTRUCTIONS.md  # AI chat setup guide
└── README.md           # This file
```

## 🎯 Key Technologies

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **GSAP** - Animation library
- **Tailwind CSS** - Utility-first CSS
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

**Note**: Voice welcome feature requires Speech Synthesis API support (desktop browsers only).

## 📝 License

This project is created by Khalid Laksantini. Feel free to use this as inspiration for your own portfolio, but please give credit where it's due.

## 👤 About

**Khalid Laksantini**
- 📧 Email: khalid.laksantini@gmail.com
- 📱 Phone: +212 660-615-295
- 💼 LinkedIn: [khalid-laksantini](https://www.linkedin.com/in/khalid-laksantini-bb278a237/)
- 🐙 GitHub: [Khalid-laksantini](https://github.com/Khalid-laksantini)

## 🤝 Contributing

This is a personal portfolio project, but suggestions and feedback are welcome! Feel free to open an issue if you find any bugs or have ideas for improvements.

---

**Made with ❤️ and lots of ☕ in Morocco**
