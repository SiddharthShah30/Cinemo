# Cinemo - Cross-Platform Streaming Webapp

A modern, minimalist streaming platform for movies and TV shows that works seamlessly on **iOS**, **Android**, **Windows**, and **Linux**.

## ✨ Features

🎬 **Content Discovery**
- Search 50K+ movies and 25K+ TV shows
- Browse trending and recommended content
- Advanced filtering by genre, rating, etc.

📱 **Cross-Platform**
- Web app (React)
- iOS & Android (React Native)
- Windows & Linux (Electron)
- Responsive Bauhaus-inspired design

👤 **User Features**
- User accounts with profiles
- Watchlist management
- Watch progress tracking (resume from where you left)
- Content ratings
- Personal recommendations

🎨 **Design**
- Minimalist Bauhaus design system
- Dark/Light theme toggle
- Custom accent colors
- Strict grid alignment (4px/8px)
- Fast, optimized performance

🎥 **Video Streaming**
- Integrated Vidking Player
- Multiple quality options (480p - 4K)
- Smooth playback with progress tracking
- Support for both movies and TV series

## 🚀 Quick Start

### With Docker (Recommended)
```bash
git clone https://github.com/yourusername/cinemo.git
cd cinemo
docker-compose up -d
```

Then open http://localhost:3000

### Manual Setup
```bash
git clone https://github.com/yourusername/cinemo.git
cd cinemo

# Install dependencies
npm run setup

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Start services
npm run dev
```

See [SETUP.md](./SETUP.md) for detailed instructions.

## 📋 Project Structure

```
cinemo/
├── backend/       Node.js/Express REST API
├── frontend/      React web application
├── mobile/        React Native app (iOS/Android)
├── desktop/       Electron desktop app
└── docs/          Documentation
```

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| Backend | Node.js, Express.js, PostgreSQL, JWT |
| Web | React 18, TypeScript, Tailwind CSS |
| Mobile | React Native, Expo |
| Desktop | Electron, React |
| Video | Vidking Player, ShowBox API |
| Database | PostgreSQL |
| DevOps | Docker, Docker Compose |

## 📚 Documentation

- [Setup Guide](./SETUP.md) - Installation and configuration
- [Backend API](./backend/README.md) - API endpoints and database schema
- [Frontend Dev](./frontend/README.md) - React components and styling
- [Mobile Dev](./mobile/README.md) - React Native development
- [Desktop Dev](./desktop/README.md) - Electron development
- [Contributing](./CONTRIBUTING.md) - How to contribute

## 🎨 Design System

Built on **Bauhaus principles**:
- Minimalist, geometric design
- Strict grid system (4px/8px)
- Simple sans-serif typography
- Primary accent + grayscale palette
- Dark/Light theme support

## 🔐 Security

- JWT-based authentication
- Password hashing with bcryptjs
- Secure database queries
- Environment variable management
- CORS protection

## 📦 Deployment

### Frontend
```bash
npm run frontend:build
# Deploy to Vercel, Netlify, or AWS S3
```

### Backend
```bash
npm run backend:prod
# or use Docker: docker build -t cinemo-backend:latest ./backend
```

### Mobile
```bash
eas build --platform all
# Publish to App Store and Google Play
```

### Desktop
```bash
npm run desktop:build
# Creates installers for Windows and Linux
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md)

## 📄 License

MIT License - see [LICENSE](./LICENSE) file

## 🔗 Resources

- **Content APIs**
  - [ShowBox API](https://github.com/zainulnazir/showbox-febbox-api)
  - [Vidking Player](https://www.vidking.net/#documentation)

- **Frameworks**
  - [React](https://react.dev)
  - [React Native](https://reactnative.dev)
  - [Expo](https://expo.dev)
  - [Electron](https://www.electronjs.org)

## 💬 Support

- 📌 [GitHub Issues](https://github.com/yourusername/cinemo/issues)
- 💭 [GitHub Discussions](https://github.com/yourusername/cinemo/discussions)
- 📧 Email: support@cinemo.app (coming soon)

## 🎯 Roadmap

- [ ] Live chat and community features
- [ ] Social sharing (watchlist, ratings)
- [ ] ML-based recommendations
- [ ] Offline download support
- [ ] Parental controls
- [ ] Multi-profile support
- [ ] Chromecast/AirPlay support
- [ ] Auto-update system
- [ ] Analytics and stats
- [ ] API rate limiting

## 📈 Status

- ✅ Core platform complete
- ✅ Backend API ready
- ✅ Frontend web app ready
- ✅ Mobile app structure ready
- ✅ Desktop app structure ready
- ⏳ API integration testing
- ⏳ Beta testing
- ⏳ Production deployment

## 🙏 Acknowledgments

- ShowBox API team for content discovery
- Vidking Player for video streaming
- Expo community for React Native tooling
- Electron community for desktop framework

---

**Made with ❤️ for streaming enthusiasts**

*Version 1.0.0 - 2024*
