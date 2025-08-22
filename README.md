# 🔍 ReviewMate - AI Code Reviewer

<div align="center">
  <p>An intelligent code review companion powered by Google's Gemini AI</p>
  
  ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
  ![Google AI](https://img.shields.io/badge/Google%20AI-4285F4?style=for-the-badge&logo=google&logoColor=white)
</div>

## 🚀 Overview

ReviewMate is a modern, AI-powered code review application that provides comprehensive analysis of your code. Built with React and Vite, it leverages Google's advanced Gemini AI to deliver professional-grade code reviews with detailed insights on quality, security, performance, and best practices.

## ✨ Features

### 🌐 Multi-Language Support
- **C++** - Systems programming and performance-critical applications
- **Python** - Data science, web development, and automation
- **JavaScript** - Frontend and Node.js applications
- **Java** - Enterprise applications and Android development
- **TypeScript** - Type-safe JavaScript development
- **Go** - Cloud-native and backend services
- **Rust** - Memory-safe systems programming
- **Kotlin** - Modern Android and JVM development
- **Swift** - iOS and macOS applications

### 🤖 AI-Powered Analysis
- **Code Quality Assessment** - Comprehensive evaluation of code structure and maintainability
- **Bug Detection** - Identify logical errors and potential runtime issues
- **Performance Optimization** - Suggestions for improving code efficiency
- **Security Review** - Detect security vulnerabilities and best practices violations
- **Best Practices** - Industry-standard recommendations and conventions
- **Overall Rating** - Quantified assessment of code quality

### 🎨 User Experience
- **Clean Interface** - Modern, intuitive design with dark theme
- **Syntax Highlighting** - Enhanced code readability
- **Real-time Analysis** - Instant feedback as you submit code
- **Responsive Design** - Works seamlessly across different screen sizes
- **Loading States** - Smooth user experience with proper loading indicators

## 🛠️ Technology Stack

- **Frontend**: React 18 with modern hooks
- **Build Tool**: Vite for fast development and building
- **AI Engine**: Google Generative AI (Gemini 2.5 Flash)
- **Styling**: Tailwind CSS for responsive design
- **Code Display**: React Markdown for formatted responses
- **UI Components**: Custom components with React Select

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager
- Google Generative AI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ReviewMate
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   ```
   
   Edit `.env` and add your Google Generative AI API key:
   ```env
   VITE_API_KEY=your_google_genai_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to start using ReviewMate!

## 🔑 Getting a Google Generative AI API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key
5. Add it to your `.env` file

> **Important**: Keep your API key secure and never commit it to version control.

## 📁 Project Structure

```
ReviewMate/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── CodeEditor.jsx      # Code input and language selection
│   │   ├── Navbar.jsx          # Navigation component
│   │   └── ResponseViewer.jsx  # AI response display
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Global styles
│   ├── index.css               # Base styles
│   └── main.jsx                # Application entry point
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── README.md                   # This file
└── vite.config.js              # Vite configuration
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 How to Use

1. **Select Programming Language** - Choose from the dropdown menu
2. **Paste Your Code** - Enter the code you want to review in the editor
3. **Click Review** - Submit your code for AI analysis
4. **Get Insights** - Receive detailed feedback and recommendations

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🚨 Security

- Environment variables are properly configured
- API keys are stored securely in `.env` files
- No sensitive information is committed to version control
- Follow security best practices for API usage

## 📞 Support

If you encounter any issues or have questions, please open an issue in the GitHub repository.

---

<div align="center">
  <p>Made with ❤️ for developers who care about code quality</p>
</div>
