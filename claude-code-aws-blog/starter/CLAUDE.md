# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a technical blog about using Claude Code for AWS development, specifically focused on AWS Bedrock integration. The blog teaches developers how to leverage Claude Code's capabilities when building on AWS infrastructure.

**Blog Topics:**
- AWS Bedrock integration patterns and best practices
- MCP (Model Context Protocol) servers for AWS services
- CI/CD workflows for Claude Code projects on AWS
- Infrastructure as code with Claude Code assistance
- Production deployment strategies
- Security and compliance considerations for AI-powered development

**Technical Stack:**
Next.js 14 blog application with AWS branding, using TypeScript, Tailwind CSS 4, and React 18. The project demonstrates modern React Server Components with CloudFront proxy integration for AWS workshop environments.

## Design Requirements

### Visual Style
- **Aesthetic**: Professional, technical look inspired by AWS documentation
- **Primary Color**: AWS Orange (`#FF9900`) - Use for primary actions, CTAs, and key highlights
- **Secondary Color**: AWS Dark (`#232F3E`) - Use for headers, primary text, and navigation
- **Supporting Colors**:
  - AWS Blue (`#146EB4`) - Secondary accents, links, informational elements
  - AWS Light Gray (`#F2F3F3`) - Light backgrounds, borders
  - AWS Dark Gray (`#545B64`) - Secondary text, muted content

### Responsive Design
- **Approach**: Mobile-first responsive design
- **Mobile**: < 768px (single column, stack elements, larger touch targets)
- **Tablet**: 768px - 1024px (two-column layouts where appropriate)
- **Desktop**: > 1024px (full multi-column layouts, wider content)

### Typography
- **Body Text**: System sans-serif fonts (ui-sans-serif, system-ui)
- **Code**: Monospace with Fira Code preference
- **Line Height**: 1.6 for body text, 1.2 for headings
- **Hierarchy**: Clear heading hierarchy with AWS Dark color

### Technical Constraints
- **Server-Side Rendering Only**: No client JavaScript required for core functionality
- **React Server Components**: Default to Server Components; avoid "use client" directive
- **Progressive Enhancement**: Site must work without JavaScript enabled
- **Static Generation**: Pre-render pages at build time where possible

## Key Files

### @package.json
Defines project dependencies and scripts. Key aspects:
- Next.js 14, React 18, TypeScript 5
- Markdown processing: `gray-matter`, `react-markdown`, `remark-gfm`
- Tailwind CSS 4 for styling
- **Important**: Requires `npm install --legacy-peer-deps` due to peer dependency conflicts

### @next.config.js
CloudFront proxy configuration for AWS workshop environments:
- Rewrites `/proxy/3000/:path*` to `/:path*` for server-side routing
- Security headers (X-Frame-Options, X-Content-Type-Options)
- `trailingSlash: false` for clean URLs

### @app/layout.tsx
Root layout component with critical inline CSS:
- Inline styles via `dangerouslySetInnerHTML` to bypass CloudFront MIME type issues
- AWS color variables defined in `<style>` tag
- Metadata configuration (title, description, OpenGraph)
- Footer with AWS branding
- Ensures base styles load regardless of CSS file delivery issues

## Architecture

### Styling Approach
The project uses a **dual-styling system** to work around CloudFront proxy MIME type issues:

1. **Inline critical styles** in `app/layout.tsx` via `dangerouslySetInnerHTML` - ensures base styles load regardless of CloudFront path issues
2. **Tailwind CSS 4** in `globals.css` - provides full utility system using `@theme inline` directive
3. **CSS variables** define AWS color palette (shared between both systems)

This redundancy ensures the site works in both local development and CloudFront proxy environments.

### Key Components
- `app/page.tsx` - Home page (currently starter template for hero and post list)
- `app/layout.tsx` - Root layout with inline critical CSS, metadata, and footer
- `app/globals.css` - Tailwind CSS 4 configuration with AWS theme
- `app/lib/readingTime.ts` - Content reading time utilities (200 wpm)
- `app/components/ReadingTimeBadge.tsx` - AWS-styled badge displaying reading time
- `content/posts/` - Markdown blog posts directory (currently empty)

## Development Commands

```bash
# Installation (required flag due to peer dependency conflicts)
npm install --legacy-peer-deps

# Development server (binds to 0.0.0.0 for network access)
npm run dev        # Starts on localhost:3000

# Production build
npm run build

# Linting and formatting
npm run lint       # ESLint with Next.js config
npm run format     # Prettier with Tailwind plugin
```

**Critical**: Always use `--legacy-peer-deps` flag with npm install. The package.json has peer dependency conflicts between Next.js 14, React 18, and ESLint 8 that require this flag.

## AWS Design System Integration

**Color Variables:**
All AWS colors are defined as CSS variables in both inline styles (layout.tsx) and Tailwind theme (globals.css):
- `--aws-orange: #FF9900`
- `--aws-dark: #232F3E`
- `--aws-blue: #146EB4`
- `--aws-light-gray: #F2F3F3`
- `--aws-dark-gray: #545B64`

**Usage in Components:**
```tsx
// Tailwind utility classes
<button className="bg-aws-orange hover:bg-aws-blue text-white px-6 py-3 rounded-lg">
  Call to Action
</button>

// Available text colors: text-aws-dark, text-aws-dark-gray, text-aws-light-gray
// Available bg colors: bg-aws-orange, bg-aws-dark, bg-aws-blue
```

**Dark Mode Support:**
The theme includes `prefers-color-scheme: dark` media queries that swap foreground/background colors automatically.

## CloudFront Proxy Architecture

**Critical architectural detail for AWS workshop environments:**

### How It Works
The application runs behind CloudFront at `https://{cloudfront-domain}/proxy/3000/` with path-stripping enabled:

1. **Request flow**: User visits `/proxy/3000/about` → CloudFront strips prefix → Next.js receives `/about`
2. **Routing**: Next.js routes are defined normally (`app/about/page.tsx`) without proxy path
3. **Navigation challenge**: Client-side `<Link>` components must generate full URLs with `/proxy/3000/` prefix

### Configuration in next.config.js
```javascript
async rewrites() {
  return [
    {
      source: '/proxy/3000/:path*',
      destination: '/:path*',  // Server-side rewrite
    },
  ];
}
```

This rewrite handles server-side routing when CloudFront *doesn't* strip paths (e.g., static asset requests).

### Implementation Pattern
**For client-side navigation** (when adding Link components):
- Create `app/lib/basePath.ts` with a `withBasePath()` helper
- Use it in all Link hrefs: `<Link href={withBasePath('/about')}>`
- The helper conditionally adds `/proxy/3000/` based on environment

**Why not use Next.js basePath config?**
CloudFront strips paths before Next.js sees them, making the built-in `basePath` incompatible. We need client-side URL generation but server-side path handling without prefix.

### Dev Server Configuration
The `npm run dev` script uses `--hostname 0.0.0.0` flag, making the server accessible from outside the local machine (required for CloudFront proxy to reach it in workshop environments).

**Local dev**: `http://localhost:3000`
**Workshop**: `https://{cloudfront-domain}/proxy/3000/` (check `$CLOUDFRONT_DOMAIN` env var)

## Blog Post Content Structure

Posts are stored as Markdown files in `content/posts/` with gray-matter frontmatter:

```markdown
---
title: "Post Title"
date: "2025-10-22"
author: "Author Name"
excerpt: "Brief excerpt for post cards"
category: "Category Name"
tags: ["tag1", "tag2"]
published: false
---

Post content in Markdown...
```

**Processing**: Use `gray-matter` to parse frontmatter, `react-markdown` with `remark-gfm` for rendering content.

## Claude Code Hooks (For Workshop Automation)

The project can use Claude Code hooks to automate workflows. Hooks receive JSON via stdin and use exit codes to control behavior.

**Hook JSON structure:**
```json
{
  "tool_name": "Read|Write|Edit",
  "tool_input": { "file_path": "/path/to/file" },
  "hook_event_name": "PreToolUse|PostToolUse"
}
```

**Configuration**: `.claude/settings.json` with matcher patterns like `"Read|Write|Edit"`
**Script location**: `.claude/hooks/` directory (must be executable: `chmod +x`)
**Exit codes**: 0 = allow, 2 = block with stderr message shown to Claude

**Available env vars**: `$CLAUDE_PROJECT_DIR`, `$CLAUDE_EDITED_FILE`, `$CLAUDE_TOOL_NAME`

## Implementation Guidelines

**Styling:**
- Maintain AWS color palette in all components (see AWS Design System section)
- Use Tailwind utility classes from globals.css
- Inline critical styles in layout.tsx for CloudFront compatibility
- Test responsive breakpoints: 768px (tablet), 1024px (desktop)

**React patterns:**
- Default to React Server Components (no "use client" unless needed)
- Add "use client" only for: event handlers, useState, useEffect, browser APIs
- Follow Next.js 14 App Router conventions
- Keep components focused and single-purpose

**Content handling:**
- Reading time calculation: 200 words per minute (see `app/lib/readingTime.ts`)
- Markdown processing: gray-matter for frontmatter, react-markdown for rendering
- Use ReadingTimeBadge component for consistent reading time display
