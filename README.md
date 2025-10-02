# gabekane.com

Personal website built with Next.js, TypeScript, Tailwind CSS, and Sanity.io

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone this repository
2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file and add your Sanity credentials:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID="your-project-id"
NEXT_PUBLIC_SANITY_DATASET="production"
NEXT_PUBLIC_SANITY_API_VERSION="2024-09-30"
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
gabekane.com/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── page.tsx      # Home page
│   │   ├── about/        # About page
│   │   ├── blog/         # Blog listing
│   │   └── contact/      # Contact page
│   └── components/       # React components
│       ├── layout/       # Layout components (Header, Footer)
│       └── ui/           # Reusable UI components (Button, Container)
├── sanity/               # Sanity CMS configuration
│   ├── schemas/          # Content schemas
│   ├── lib/              # Sanity client & utilities
│   └── env.ts            # Environment config
├── public/               # Static assets
└── EXECUTION_PLAN.md     # Detailed project roadmap
```

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **CMS**: Sanity.io
- **Deployment**: Vercel (recommended)

## Design Inspiration

The design is inspired by [lewishowes.com](https://lewishowes.com/) with:
- Clean, minimalist aesthetic
- Mobile-first responsive design
- Modern typography
- Subtle animations
- Professional color palette

## Next Steps

1. **Configure Sanity Studio**: Update `.env.local` with your actual Sanity project ID
2. **Add Content**: Create blog posts and content through Sanity Studio
3. **Customize Design**: Update colors and branding in `src/app/globals.css`
4. **Add More Components**: Refer to [EXECUTION_PLAN.md](EXECUTION_PLAN.md) for component roadmap
5. **Deploy**: Deploy to Vercel or your preferred hosting platform

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Sanity.io Documentation](https://www.sanity.io/docs)

## License

MIT
