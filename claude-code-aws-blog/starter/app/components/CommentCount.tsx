'use client';

import { useState, useEffect } from 'react';

interface CommentCountProps {
  postId: string;
}

export default function CommentCount({ postId }: CommentCountProps) {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    const storageKey = `blog-comments-${postId}`;

    const updateCount = () => {
      const storedComments = localStorage.getItem(storageKey);
      if (storedComments) {
        try {
          const comments = JSON.parse(storedComments);
          setCount(Array.isArray(comments) ? comments.length : 0);
        } catch {
          setCount(0);
        }
      } else {
        setCount(0);
      }
    };

    // Initial count
    updateCount();

    // Listen for storage events (when comments are added in other tabs)
    window.addEventListener('storage', updateCount);

    return () => {
      window.removeEventListener('storage', updateCount);
    };
  }, [postId]);

  if (count === 0) return null;

  return (
    <span className="comment-count-badge">
      <style jsx>{`
        .comment-count-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.375rem;
          padding: 0.375rem 0.875rem;
          background: #FF9900;
          color: white;
          border-radius: 9999px;
          font-size: 0.8125rem;
          font-weight: 600;
          transition: background-color 0.2s ease;
        }

        .comment-count-badge:hover {
          background: #146EB4;
        }

        .comment-icon {
          width: 0.875rem;
          height: 0.875rem;
        }
      `}</style>
      <svg
        className="comment-icon"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
      {count}
    </span>
  );
}
