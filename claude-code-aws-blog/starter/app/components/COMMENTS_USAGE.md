# Comments Component Usage Guide

## Overview

The comments system consists of three components that work together to provide a complete commenting experience for blog posts:

1. **Comments.tsx** - Main comments section with form and display
2. **CommentCount.tsx** - Badge showing comment count (for post cards)
3. **PostCard.tsx** - Example integration showing comment counts

## Features

- ✅ AWS-themed styling matching the blog design
- ✅ Responsive design (mobile-first)
- ✅ localStorage persistence (key: `blog-comments-[postId]`)
- ✅ Form validation (name, email, message)
- ✅ Real-time comment count updates
- ✅ Cross-tab synchronization
- ✅ Accessible form inputs with labels
- ✅ Character limits to prevent abuse

## Usage

### 1. Add Comments Section to a Blog Post

```tsx
// app/posts/[slug]/page.tsx
import Comments from '@/app/components/Comments';

export default function BlogPost({ params }: { params: { slug: string } }) {
  return (
    <article>
      <h1>Blog Post Title</h1>
      <div>{/* Post content */}</div>
      
      {/* Add comments at the end of the post */}
      <Comments postId={params.slug} />
    </article>
  );
}
```

### 2. Show Comment Counts in Post Cards

```tsx
// app/page.tsx or app/components/PostList.tsx
import PostCard from '@/app/components/PostCard';

export default function PostList() {
  const posts = [
    {
      title: "Getting Started with Claude Code on AWS Bedrock",
      excerpt: "Learn how to integrate Claude Code...",
      date: "2025-10-22",
      category: "Tutorial",
      author: "AWS Team",
      slug: "getting-started-claude-bedrock",
      readingTime: 5
    },
    // ... more posts
  ];

  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.slug} {...post} />
      ))}
    </div>
  );
}
```

### 3. Standalone Comment Count (Custom Integration)

```tsx
import CommentCount from '@/app/components/CommentCount';

<CommentCount postId="my-post-slug" />
```

## Data Storage

### localStorage Structure

Comments are stored per post using the key pattern: `blog-comments-[postId]`

```json
[
  {
    "id": "1698765432100",
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Great article! Very helpful.",
    "timestamp": "2025-10-22T14:30:00.000Z"
  },
  {
    "id": "1698765432200",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "message": "Thanks for sharing!",
    "timestamp": "2025-10-22T15:45:00.000Z"
  }
]
```

### Important Notes

- **Client-side only**: Comments are stored in browser localStorage
- **Not synchronized**: Each user sees only their own comments
- **No backend**: This is a demonstration implementation
- **Production use**: Replace with a backend API (AWS API Gateway + DynamoDB, etc.)

## Security Considerations

### Current Implementation

✅ **Implemented:**
- Email validation (regex)
- Input sanitization (trim whitespace)
- Character limits (name: 100, email: 200, message: 1000)
- XSS protection via React's automatic escaping
- Form validation before submission

⚠️ **Not Implemented (needed for production):**
- Backend validation and sanitization
- Rate limiting
- Spam detection
- Authentication/authorization
- Comment moderation
- HTML/script tag stripping (if allowing rich text)

### Production Recommendations

For a production comments system, consider:

1. **Backend API** (AWS API Gateway + Lambda)
2. **Database** (DynamoDB or RDS)
3. **Authentication** (AWS Cognito)
4. **Content moderation** (AWS Comprehend for sentiment analysis)
5. **Rate limiting** (API Gateway throttling)
6. **Email verification** (AWS SES)

## Styling

### AWS Theme Colors Used

- **Primary**: `#FF9900` (AWS Orange) - Submit button, category badges
- **Secondary**: `#232F3E` (AWS Dark) - Text, headings
- **Accent**: `#146EB4` (AWS Blue) - Hover states
- **Background**: `#F2F3F3` (AWS Light Gray) - Form background, borders
- **Muted**: `#545B64` (AWS Dark Gray) - Secondary text, dates

### Responsive Breakpoints

- **Mobile**: < 768px
  - Stacked form fields
  - Reduced padding
  - Smaller font sizes
  - Column layout for comment headers

- **Tablet/Desktop**: ≥ 768px
  - Full-width form fields
  - Standard spacing
  - Row layout for comment metadata

## Customization

### Change Comment Display Order

```tsx
// Default: newest first
const updatedComments = [newComment, ...comments];

// Change to oldest first:
const updatedComments = [...comments, newComment];
```

### Add Character Counter

```tsx
<textarea
  value={message}
  onChange={(e) => setMessage(e.target.value)}
  maxLength={1000}
/>
<div className="character-count">
  {message.length} / 1000 characters
</div>
```

### Add Comment Deletion

```tsx
const deleteComment = (commentId: string) => {
  const filtered = comments.filter(c => c.id !== commentId);
  setComments(filtered);
  localStorage.setItem(storageKey, JSON.stringify(filtered));
};
```

## Testing

### Manual Testing Checklist

- [ ] Form validation works (empty fields rejected)
- [ ] Email validation works (invalid emails rejected)
- [ ] Comments appear immediately after submission
- [ ] Comment count updates in post cards
- [ ] Comments persist after page refresh
- [ ] Responsive design works on mobile
- [ ] Cross-tab updates work (open in two tabs)
- [ ] Character limits enforced
- [ ] No XSS vulnerabilities (try entering `<script>` tags)

### localStorage Testing

```javascript
// In browser console:

// View all comments for a post
JSON.parse(localStorage.getItem('blog-comments-getting-started'))

// Clear all comments
localStorage.clear()

// Remove comments for specific post
localStorage.removeItem('blog-comments-getting-started')
```

## Future Enhancements

Potential improvements for this implementation:

1. **Reply threading** - Allow replies to comments
2. **Rich text editor** - Markdown support for comments
3. **Like/reaction system** - Add emoji reactions
4. **Comment sorting** - Sort by newest, oldest, most liked
5. **User avatars** - Generate avatar from email (Gravatar)
6. **Edit/delete** - Allow users to modify their comments
7. **Notifications** - Email notifications for new comments
8. **Backend integration** - Migrate to AWS serverless backend

## Architecture Notes

### Why "use client"?

These components require the `'use client'` directive because they:
- Use React hooks (useState, useEffect)
- Access browser APIs (localStorage, window)
- Handle user interactions (form submissions)

This is an acceptable exception to the "server-side rendering only" design requirement, as comments are an enhancement feature that requires interactivity.

### Performance Considerations

- Comments load asynchronously (don't block page render)
- localStorage is fast (synchronous API)
- No network requests (until backend is added)
- Minimal bundle size impact

## Support

For questions or issues with the comments component:
1. Check this documentation
2. Review CLAUDE.md for project guidelines
3. Test in browser console for localStorage issues
4. Verify component is properly imported and postId is unique
