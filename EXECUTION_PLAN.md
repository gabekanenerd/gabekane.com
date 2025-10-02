# gabekane.com Execution Plan

**Project**: Personal Website
**Stack**: Next.js, TypeScript, Tailwind CSS, Sanity.io
**Design Inspiration**: [Lewis Howes](https://lewishowes.com/)
**Status**: Planning Phase
**Last Updated**: 2025-09-30

---

## Design Analysis (Lewis Howes Inspiration)

### Color Palette
- Primary: Custom brand color (TBD)
- Background: White, off-white shades
- Accent: Neutral grays, black
- CTA highlights: Vibrant accent color

### Typography
- Modern sans-serif font stack
- Bold headings with tight letter spacing
- Responsive font sizing using clamp()
- Clear hierarchy

### Key Design Principles
- Clean, minimalist aesthetic
- Professional and modern
- Mobile-first responsive design
- Emphasis on readability
- Consistent spacing and alignment
- Subtle animations and transitions

---

## Phase 1: Project Setup

### 1.1 Initialize Next.js Project ⬜
```bash
npx create-next-app@latest gabekane.com --typescript --tailwind --app
```
**Config Options**:
- ✅ TypeScript
- ✅ ESLint
- ✅ Tailwind CSS
- ✅ App Router
- ✅ `src/` directory
- ❌ Import alias (use default)

**Status**: Not Started
**Estimated Time**: 5 minutes

---

### 1.2 Configure Tailwind CSS ⬜
- Set up custom theme in `tailwind.config.ts`
- Define color palette
- Configure typography plugin
- Set up custom font families
- Configure responsive breakpoints

**Status**: Not Started
**Estimated Time**: 15 minutes

---

### 1.3 Set Up Sanity.io Project ⬜
```bash
npm install sanity @sanity/vision
npx sanity init
```

**Tasks**:
- Create Sanity project via CLI
- Configure project ID and dataset
- Set up CORS origins
- Create `sanity/` directory structure

**Status**: Not Started
**Estimated Time**: 10 minutes

---

## Phase 2: Sanity CMS Configuration

### 2.1 Create Content Schemas ⬜

**Schemas to Create**:
- `post.ts` - Blog posts
- `project.ts` - Portfolio projects
- `page.ts` - Static pages (About, Contact)
- `author.ts` - Author information
- `category.ts` - Content categories
- `siteSettings.ts` - Global site settings

**Status**: Not Started
**Estimated Time**: 45 minutes

---

### 2.2 Configure Sanity Studio ⬜
- Set up studio configuration
- Customize desk structure
- Configure document actions
- Set up media asset pipeline

**Status**: Not Started
**Estimated Time**: 20 minutes

---

### 2.3 Install Sanity Client for Next.js ⬜
```bash
npm install next-sanity @portabletext/react
```

**Tasks**:
- Create `lib/sanity.client.ts`
- Configure image URL builder
- Set up environment variables
- Create query utilities

**Status**: Not Started
**Estimated Time**: 15 minutes

---

## Phase 3: Reusable Components (Lewis Howes Inspired)

### 3.1 Layout Components ⬜
- **Header/Navigation**
  - Responsive menu
  - Mobile hamburger menu
  - Logo integration
  - Sticky/fixed positioning option

- **Footer**
  - Multi-column layout
  - Social media links
  - Newsletter signup
  - Copyright info

- **Container/Layout Wrapper**
  - Max-width constraints
  - Consistent padding
  - Responsive breakpoints

**Status**: Not Started
**Estimated Time**: 2 hours

---

### 3.2 Hero Components ⬜
- **Hero Section**
  - Full-width hero with background image
  - Centered content variant
  - Split layout (text + image) variant
  - Gradient overlay support

- **Hero CTA**
  - Primary/secondary button styles
  - Arrow-style button variations
  - Animated hover states

**Status**: Not Started
**Estimated Time**: 1.5 hours

---

### 3.3 Content Components ⬜
- **Card Component**
  - Blog post cards
  - Project cards
  - Hover effects
  - Image + title + excerpt layout

- **Content Block**
  - Rich text renderer
  - Image galleries
  - Quote blocks
  - Code blocks

- **Section Wrapper**
  - Alternating backgrounds
  - Consistent vertical spacing
  - Full-width/contained variants

**Status**: Not Started
**Estimated Time**: 2 hours

---

### 3.4 Interactive Components ⬜
- **Button Component**
  - Primary, secondary, outline variants
  - Size variations (sm, md, lg)
  - Loading states
  - Icon support

- **Form Elements**
  - Input fields
  - Textarea
  - Select dropdowns
  - Checkbox/radio
  - Form validation states

- **Accordion/Expandable Sections**
  - Smooth animations
  - Multiple or single open states
  - Icon indicators

**Status**: Not Started
**Estimated Time**: 2 hours

---

### 3.5 Media Components ⬜
- **Image Component**
  - Next.js Image optimization
  - Sanity image integration
  - Responsive sizing
  - Lazy loading

- **Video Embed**
  - YouTube/Vimeo support
  - Responsive aspect ratios

- **Image Gallery**
  - Grid layout
  - Lightbox functionality

**Status**: Not Started
**Estimated Time**: 1.5 hours

---

### 3.6 Utility Components ⬜
- **Social Media Links**
  - Icon components
  - Shareable link generator
  - Customizable styles

- **Newsletter Signup**
  - Email capture form
  - Integration placeholder (Mailchimp/ConvertKit)
  - Success/error states

- **SEO Component**
  - Meta tags
  - Open Graph
  - Twitter Cards
  - Structured data

**Status**: Not Started
**Estimated Time**: 1.5 hours

---

## Phase 4: Core Pages

### 4.1 Home Page ⬜
- Hero section
- Featured content
- About preview
- Latest blog posts
- CTA sections

**Status**: Not Started
**Estimated Time**: 2 hours

---

### 4.2 About Page ⬜
- Personal bio
- Professional background
- Skills/expertise
- Photo gallery

**Status**: Not Started
**Estimated Time**: 1 hour

---

### 4.3 Blog Section ⬜
- Blog listing page
- Individual blog post template
- Category filtering
- Pagination
- Search functionality

**Status**: Not Started
**Estimated Time**: 3 hours

---

### 4.4 Projects/Portfolio ⬜
- Project grid/listing
- Individual project pages
- Case study format
- Image galleries

**Status**: Not Started
**Estimated Time**: 2 hours

---

### 4.5 Contact Page ⬜
- Contact form
- Email integration
- Social links
- Optional calendar integration

**Status**: Not Started
**Estimated Time**: 1.5 hours

---

## Phase 5: Data Integration

### 5.1 Create TypeScript Types ⬜
- Generate types from Sanity schemas
- Create shared type definitions
- Set up type-safe queries

**Status**: Not Started
**Estimated Time**: 30 minutes

---

### 5.2 Implement Data Fetching ⬜
- Server component queries
- Static generation (SSG)
- Incremental Static Regeneration (ISR)
- Client-side fetching where needed

**Status**: Not Started
**Estimated Time**: 1.5 hours

---

### 5.3 Configure Image Pipeline ⬜
- Sanity image URL builder
- Next.js Image optimization
- Responsive images
- Image CDN configuration

**Status**: Not Started
**Estimated Time**: 30 minutes

---

## Phase 6: Styling & Polish

### 6.1 Implement Design System ⬜
- Finalize color palette
- Typography scale
- Spacing system
- Shadow/elevation system
- Border radius standards

**Status**: Not Started
**Estimated Time**: 1 hour

---

### 6.2 Add Animations ⬜
- Page transitions
- Scroll animations
- Hover effects
- Loading states
- Micro-interactions

**Status**: Not Started
**Estimated Time**: 2 hours

---

### 6.3 Responsive Design ⬜
- Test all breakpoints
- Mobile menu functionality
- Touch interactions
- Tablet layouts

**Status**: Not Started
**Estimated Time**: 2 hours

---

## Phase 7: Testing & Optimization

### 7.1 Performance Optimization ⬜
- Lighthouse audit
- Image optimization
- Code splitting
- Font loading strategy
- Bundle size analysis

**Status**: Not Started
**Estimated Time**: 1.5 hours

---

### 7.2 SEO Implementation ⬜
- Meta tags on all pages
- Sitemap generation
- robots.txt
- Structured data
- Social sharing tags

**Status**: Not Started
**Estimated Time**: 1 hour

---

### 7.3 Cross-browser Testing ⬜
- Chrome
- Firefox
- Safari
- Edge
- Mobile browsers

**Status**: Not Started
**Estimated Time**: 1 hour

---

## Phase 8: Deployment

### 8.1 Environment Setup ⬜
- Configure environment variables
- Set up production Sanity dataset
- Configure CORS for production

**Status**: Not Started
**Estimated Time**: 30 minutes

---

### 8.2 Deploy to Vercel ⬜
- Connect GitHub repository
- Configure build settings
- Set up environment variables
- Configure custom domain

**Status**: Not Started
**Estimated Time**: 30 minutes

---

### 8.3 Deploy Sanity Studio ⬜
- Deploy studio to sanity.studio
- Or configure as route in Next.js app
- Set up authentication

**Status**: Not Started
**Estimated Time**: 20 minutes

---

## Timeline Summary

| Phase | Estimated Time |
|-------|----------------|
| Phase 1: Project Setup | 30 minutes |
| Phase 2: Sanity Configuration | 1.5 hours |
| Phase 3: Reusable Components | 10.5 hours |
| Phase 4: Core Pages | 9.5 hours |
| Phase 5: Data Integration | 2.5 hours |
| Phase 6: Styling & Polish | 5 hours |
| Phase 7: Testing & Optimization | 3.5 hours |
| Phase 8: Deployment | 1.5 hours |
| **Total** | **~34 hours** |

---

## Progress Tracking

Legend:
- ⬜ Not Started
- 🔄 In Progress
- ✅ Completed
- ⚠️ Blocked
- 🔍 Needs Review

**Overall Progress**: 0/43 tasks completed (0%)

---

## Notes & Decisions

### Design Decisions
- TBD: Final color palette
- TBD: Custom font selection
- TBD: Logo/branding assets

### Technical Decisions
- Using Next.js App Router (not Pages Router)
- Using Server Components by default
- Sanity Studio embedded in Next.js app vs. separate deployment

### Content Decisions
- TBD: Initial content categories
- TBD: Blog post topics
- TBD: Portfolio projects to showcase

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Sanity.io Documentation](https://www.sanity.io/docs)
- [Design Inspiration](https://lewishowes.com/)

---

## Next Steps

1. Review and approve this execution plan
2. Begin Phase 1: Initialize Next.js project
3. Set up version control (Git repository)
4. Create project board/tracking system (optional)
