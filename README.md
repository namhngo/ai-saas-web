# AI SaaS Web Application

A comprehensive AI-powered SaaS platform built with Next.js that provides multiple AI services including conversation, image generation, video generation, music generation, and code generation.

## 🚀 Features

- **🤖 AI Conversation** - GPT-4 powered chat interface
- **🎨 Image Generation** - Create images using AI
- **🎬 Video Generation** - Generate videos with AI
- **🎵 Music Generation** - Create music using AI
- **💻 Code Generation** - AI-powered code assistance
- **🔐 Authentication** - Secure user authentication with Clerk
- **📊 Usage Tracking** - Free tier with API usage limits
- **📱 Responsive Design** - Works on desktop and mobile
- **🎯 Modern UI** - Clean interface built with Tailwind CSS and shadcn/ui

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui, Radix UI
- **Authentication**: Clerk
- **Database**: Prisma with MySQL
- **AI Services**: OpenAI API, Replicate API
- **State Management**: Zustand
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 18 or higher)
- npm or yarn
- MySQL database

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-saas-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

   # Database
   DATABASE_URL="mysql://username:password@localhost:3306/database_name"

   # OpenAI API
   OPENAI_API_KEY=your_openai_api_key

   # Replicate API (for image, video, music generation)
   REPLICATE_API_TOKEN=your_replicate_api_token
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🔑 API Keys Setup

### Clerk Authentication
1. Sign up at [Clerk.dev](https://clerk.dev)
2. Create a new application
3. Copy the publishable key and secret key to your `.env.local`

### OpenAI API
1. Sign up at [OpenAI](https://openai.com)
2. Go to API section and create an API key
3. Add the key to your `.env.local`

### Replicate API
1. Sign up at [Replicate](https://replicate.com)
2. Go to your account settings and create an API token
3. Add the token to your `.env.local`

## 📁 Project Structure

```
├── app/
│   ├── (auth)/          # Authentication pages
│   ├── (dashboard)/     # Dashboard and AI tool pages
│   ├── (landing)/       # Landing page
│   ├── api/             # API routes for AI services
│   ├── globals.css      # Global styles
│   └── layout.tsx       # Root layout
├── components/          # Reusable UI components
├── lib/                 # Utility functions and configurations
├── hooks/               # Custom React hooks
├── prisma/              # Database schema and migrations
└── public/              # Static assets
```

## 🎯 Usage

1. **Sign Up/Sign In**: Create an account or sign in using Clerk authentication
2. **Dashboard**: Access the main dashboard with all AI tools
3. **AI Tools**: Click on any tool card to access:
   - **Conversation**: Chat with GPT-4
   - **Image Generation**: Create images from text prompts
   - **Video Generation**: Generate videos from descriptions
   - **Music Generation**: Create music from prompts
   - **Code Generation**: Get AI-powered coding assistance
4. **Free Tier**: Each user gets 10 free API calls
5. **Usage Tracking**: Monitor your API usage in the sidebar

## 🔄 API Routes

- `POST /api/conversation` - GPT-4 chat completions
- `POST /api/image` - Image generation via Replicate
- `POST /api/video` - Video generation via Replicate
- `POST /api/music` - Music generation via Replicate
- `POST /api/code` - Code generation via OpenAI

## 📊 Database Schema

The application uses Prisma with MySQL and includes:
- **UserApiLimit**: Tracks API usage per user
- **UserSubscription**: Handles subscription management (prepared for pro features)

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms
The application can be deployed to any platform that supports Next.js applications.

## 🔮 Future Enhancements

- Stripe integration for paid subscriptions
- User dashboard with detailed analytics
- File upload capabilities
- Chat history persistence
- Advanced AI model options
- Team collaboration features

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Include error messages and steps to reproduce

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Clerk](https://clerk.dev/) for authentication
- [OpenAI](https://openai.com/) for AI capabilities
- [Replicate](https://replicate.com/) for additional AI models
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components