import ArticleContent from "@components/article-page"
import { notFound } from "next/navigation"
import { use } from "react";

const articlesData: Record<string, any> = {
  "1": {
    id: "1",
    title: "Getting Started with Next.js 16",
    content: `# Getting Started with Next.js 16

Learn about the latest features in Next.js 16, including improved caching APIs, React 19 support, and Turbopack stability.

## Key Features

Next.js 16 brings several exciting improvements to the framework that make building modern web applications even more powerful and efficient.

### Improved Caching APIs

The new caching system provides better control over data freshness and revalidation strategies. Developers can now fine-tune cache behavior at a granular level.

### React 19 Support

Full support for React 19 features including improved server components, better error handling, and enhanced performance optimizations.

### Turbopack Stability

Turbopack is now stable and ready for production use, offering significantly faster build times and improved developer experience.

## Getting Started

To start using Next.js 16, simply update your package.json and run the installation command. The migration is straightforward with minimal breaking changes.`,
    originalUrl: "https://nextjs.org/blog/next-16",
  },
  "2": {
    id: "2",
    title: "Building AI-Powered Applications",
    content: `# Building AI-Powered Applications

Discover how to integrate AI capabilities into your web applications using the Vercel AI SDK and modern LLM providers.

## Introduction

AI is transforming how we build web applications. With the Vercel AI SDK, integrating powerful language models into your applications has never been easier.

## Key Concepts

### Stream-First Architecture

The SDK is built around streaming responses, providing real-time feedback to users as AI generates content.

### Provider Agnostic

Work with multiple LLM providers including OpenAI, Anthropic, Cohere, and more using a unified interface.

### Edge Runtime Support

Deploy AI features to the edge for lower latency and better global performance.

## Implementation

Start by installing the SDK and configuring your preferred AI provider. The SDK handles the complexity of streaming, error handling, and response parsing.`,
    originalUrl: "https://sdk.vercel.ai/docs",
  },
  "3": {
    id: "3",
    title: "Server Components Deep Dive",
    content: `# Server Components Deep Dive

Understanding React Server Components and how they revolutionize data fetching and server-side rendering patterns.

## What Are Server Components?

React Server Components represent a new paradigm in React architecture, allowing components to render on the server and stream to the client.

## Benefits

### Zero Bundle Size

Server Components don't ship JavaScript to the client, reducing bundle sizes and improving performance.

### Direct Backend Access

Access databases, file systems, and other backend resources directly without creating API endpoints.

### Improved Performance

Faster initial page loads and reduced client-side JavaScript execution.

## Best Practices

Use Server Components for data fetching and heavy computation, while reserving Client Components for interactivity.`,
    originalUrl: "https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-server-components",
  },
  "4": {
    id: "4",
    title: "Optimizing Web Performance",
    content: `# Optimizing Web Performance

Best practices for improving Core Web Vitals, reducing bundle sizes, and creating lightning-fast user experiences.

## Core Web Vitals

### Largest Contentful Paint (LCP)

Optimize images, use CDNs, and implement proper caching strategies to improve LCP scores.

### First Input Delay (FID)

Minimize JavaScript execution and break up long tasks to ensure quick response to user interactions.

### Cumulative Layout Shift (CLS)

Reserve space for dynamic content and avoid layout shifts during page load.

## Bundle Optimization

Use code splitting, tree shaking, and dynamic imports to reduce initial bundle sizes. Analyze your bundle with tools like webpack-bundle-analyzer.

## Image Optimization

Use modern formats like WebP and AVIF, implement lazy loading, and serve appropriately sized images based on device characteristics.`,
    originalUrl: "https://web.dev/vitals/",
  },
  "5": {
    id: "5",
    title: "Database Integration Patterns",
    content: `# Database Integration Patterns

Explore different approaches to connecting databases with your Next.js application, from ORMs to raw SQL.

## Popular Approaches

### ORMs (Prisma, Drizzle)

ORMs provide type-safe database access with excellent developer experience. They handle migrations, schema management, and query building.

### Query Builders (Kysely)

Query builders offer more control than ORMs while still providing type safety and a fluent API.

### Raw SQL

For maximum performance and control, raw SQL queries can be executed using database drivers directly.

## Best Practices

### Connection Pooling

Use connection pooling to efficiently manage database connections, especially in serverless environments.

### Edge Compatibility

Consider edge-compatible databases like Turso, Neon, or Planetscale for global low-latency access.

### Data Caching

Implement caching strategies to reduce database load and improve response times.`,
    originalUrl: "https://www.prisma.io/docs/getting-started",
  },
  "6": {
    id: "6",
    title: "Authentication Best Practices",
    content: `# Authentication Best Practices

Implementing secure authentication flows with modern standards like OAuth, JWT, and session management.

## Authentication Strategies

### Session-Based Authentication

Traditional approach using server-side sessions stored in databases or Redis. Provides good security and easy revocation.

### Token-Based (JWT)

Stateless authentication using JSON Web Tokens. Ideal for APIs and distributed systems.

### OAuth 2.0

Delegate authentication to trusted providers like Google, GitHub, or Microsoft. Reduces security burden and improves user experience.

## Security Considerations

### HTTPS Only

Always use HTTPS in production to protect credentials during transmission.

### Password Hashing

Use bcrypt or Argon2 for password hashing with appropriate cost factors.

### CSRF Protection

Implement CSRF tokens for state-changing operations.

### Rate Limiting

Protect against brute force attacks with rate limiting on authentication endpoints.

## Implementation

Libraries like NextAuth.js, Clerk, and Auth0 provide battle-tested authentication solutions that handle the complexity for you.`,
    originalUrl: "https://next-auth.js.org/",
  },
}

export default function ArticlePage({ params }: {params:{id:string}}) {
  const { id } = use(params as any) as any;
  const article = articlesData[id];

  if (!article) {
    notFound()
  }

  return <ArticleContent article={article} />
}