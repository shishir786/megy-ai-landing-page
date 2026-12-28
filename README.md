<img width="1920" height="933" alt="image" src="https://github.com/user-attachments/assets/88ba3b50-2370-40f2-8d98-22dd62cd39bf" />

# Megi AI — Landing Page

The official landing page and membership frontend for **Megi AI**, built with Next.js, React, TypeScript, and Tailwind CSS.

The application provides an interactive AI experience, membership registration, authentication, referral management, payment integration, and founding member reservations.

## ✨ Features

- Interactive landing page with animated starfield
- AI-powered chat widget using Google Gemini
- Streaming AI responses
- User registration and login
- Email OTP verification
- Forgot password and password reset
- Membership and founding member sections
- Referral code and commission tracking
- Energy Card payment integration
- Payment success and cancellation pages
- Wishlist registration
- Contact form
- Dynamic legal documents
- Smooth scrolling and scroll reveal animations

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| Google Gemini | AI chat integration |
| Gemini 2.5 Flash | AI language model |
| Axios | Backend API communication |
| Lenis | Smooth scrolling |
| React Icons | Icon library |
| pnpm | Package management |

## 📋 Prerequisites

- Node.js 20.9 or later
- pnpm
- Megi AI backend API
- Google Gemini API key

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/shishir786/megy-ai-landing-page.git
```

### 2. Navigate to the project

```bash
cd megy-ai-landing-page
```

### 3. Install dependencies

```bash
pnpm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_API_URL=your_backend_api_url
GEMINI_API_KEY=your_gemini_api_key
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the backend API |
| `GEMINI_API_KEY` | Google Gemini API key for the server-side AI chat |

Keep the Gemini API key private and never commit environment files to Git.

### 5. Start the development server

```bash
pnpm dev
```

Open `http://localhost:3000` in your browser.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm build` | Build the production application |
| `pnpm start` | Start the production server |

## 📁 Project Structure

```text
.
├── public/
├── src/
│   ├── app/
│   │   ├── api/chat/
│   │   ├── about-us/
│   │   ├── contact/
│   │   ├── forgot-password/
│   │   ├── login/
│   │   ├── payment/
│   │   ├── privacy-policy/
│   │   ├── referal-code/
│   │   ├── signup/
│   │   ├── terms-conditions/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── auth/
│   │   ├── background/
│   │   ├── common/
│   │   ├── features/
│   │   ├── layout/
│   │   ├── modals/
│   │   └── sections/
│   ├── contexts/
│   │   ├── AuthContext.tsx
│   │   └── ClaimContext.tsx
│   ├── hooks/
│   │   └── useScrollReveal.ts
│   └── services/
│       ├── api.ts
│       ├── authService.ts
│       ├── contactService.ts
│       ├── legalService.ts
│       ├── paymentService.ts
│       ├── referralService.ts
│       └── wishlistService.ts
├── .agents/
├── .claude/
├── .codex/
├── .opencode/
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## 🌐 Application Routes

| Route | Description |
|---|---|
| `/` | Main landing page |
| `/about-us` | About Megi AI |
| `/contact` | Contact form |
| `/login` | User login |
| `/signup` | User registration |
| `/signup/verify-otp` | Registration OTP verification |
| `/forgot-password` | Password recovery |
| `/forgot-password/otp` | Password recovery verification |
| `/forgot-password/otp/reset-password` | Reset password |
| `/referal-code` | Referral code page |
| `/payment/success` | Successful payment |
| `/payment/cancelled` | Cancelled payment |
| `/privacy-policy` | Privacy policy |
| `/terms-conditions` | Terms and conditions |

## 🤖 AI Chat Integration

The application includes a server-side AI chat endpoint powered by Google Gemini.

### Endpoint

```http
POST /api/chat
```

### Features

- Gemini 2.5 Flash integration
- Streaming text responses
- Automatic language detection
- Custom Megi AI system identity
- Server-side API key management

The chat route is located at:

```text
src/app/api/chat/route.ts
```

## 🔌 Backend API Integration

Backend communication is managed through a centralized Axios client.

```text
src/services/api.ts
```

### Service Modules

| Service | Responsibility |
|---|---|
| `authService.ts` | Authentication and OTP verification |
| `contactService.ts` | Contact form submission |
| `legalService.ts` | About, privacy, and terms documents |
| `paymentService.ts` | Energy Card checkout sessions |
| `referralService.ts` | Referral statistics |
| `wishlistService.ts` | Wishlist registration |

The Axios client enables credentials for cookie-based authentication.

## 🎨 Landing Page Sections

- Hero
- Membership
- Referral
- Ecosystem
- Reservation
- Video Introduction
- App Download
- AI Chat Widget

Reusable components are organized under `src/components/`.

## 🏗️ Architecture

The project follows a modular frontend architecture:

- **App Router:** File-based routing and API endpoints.
- **Components:** Reusable UI elements and landing page sections.
- **Contexts:** Shared authentication and claim state.
- **Hooks:** Reusable React functionality.
- **Services:** Centralized backend API communication.
- **Agent Skills:** Development guidelines for AI-assisted coding tools.

## 📦 Production Build

```bash
pnpm build
pnpm start
```

The application can be deployed to any compatible Node.js hosting environment.

Configure the required environment variables before building and deploying.

## 🔒 Environment Security

Ensure the following files are excluded from version control:

```gitignore
.env
.env.local
.env.*.local
node_modules/
.next/
```

Never expose private API keys through `NEXT_PUBLIC_` environment variables.

## 👨‍💻 Author

**Shishir**

GitHub: [@shishir786](https://github.com/shishir786)

---

Built with ❤️ using Next.js, TypeScript, and Google Gemini.
