'use client';

import { useState, useEffect } from 'react';

interface Comment {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

interface CommentsProps {
  postId: string;
}

export default function Comments({ postId }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const storageKey = `blog-comments-${postId}`;

  // Load comments from localStorage on mount
  useEffect(() => {
    const storedComments = localStorage.getItem(storageKey);
    if (storedComments) {
      try {
        setComments(JSON.parse(storedComments));
      } catch (error) {
        console.error('Failed to parse comments:', error);
        setComments([]);
      }
    }
  }, [storageKey]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate inputs
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert('Please fill in all fields');
      setIsSubmitting(false);
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      setIsSubmitting(false);
      return;
    }

    // Create new comment
    const newComment: Comment = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      timestamp: new Date().toISOString(),
    };

    // Update state and localStorage
    const updatedComments = [newComment, ...comments];
    setComments(updatedComments);
    localStorage.setItem(storageKey, JSON.stringify(updatedComments));

    // Reset form
    setName('');
    setEmail('');
    setMessage('');
    setIsSubmitting(false);
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="comments-section">
      <style jsx>{`
        .comments-section {
          margin-top: 3rem;
          padding-top: 3rem;
          border-top: 2px solid #F2F3F3;
        }

        .comments-header {
          font-size: 1.875rem;
          font-weight: 700;
          color: #232F3E;
          margin-bottom: 2rem;
        }

        .comment-form {
          background: #F2F3F3;
          padding: 2rem;
          border-radius: 0.5rem;
          margin-bottom: 3rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          font-weight: 600;
          color: #232F3E;
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid #e5e7eb;
          border-radius: 0.375rem;
          font-size: 1rem;
          font-family: ui-sans-serif, system-ui, sans-serif;
          transition: border-color 0.2s ease;
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          border-color: #FF9900;
        }

        .form-textarea {
          min-height: 120px;
          resize: vertical;
        }

        .submit-button {
          background: #FF9900;
          color: white;
          font-weight: 600;
          padding: 0.75rem 2rem;
          border: none;
          border-radius: 0.375rem;
          cursor: pointer;
          transition: background-color 0.2s ease;
          font-size: 1rem;
        }

        .submit-button:hover:not(:disabled) {
          background: #146EB4;
        }

        .submit-button:disabled {
          background: #545B64;
          cursor: not-allowed;
        }

        .comments-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .comment-card {
          background: white;
          border: 2px solid #F2F3F3;
          border-radius: 0.5rem;
          padding: 1.5rem;
        }

        .comment-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .comment-author {
          font-weight: 600;
          color: #232F3E;
          font-size: 1rem;
        }

        .comment-date {
          color: #545B64;
          font-size: 0.875rem;
        }

        .comment-message {
          color: #232F3E;
          line-height: 1.6;
          white-space: pre-wrap;
          word-break: break-word;
        }

        .no-comments {
          text-align: center;
          color: #545B64;
          padding: 3rem 1rem;
          font-size: 1rem;
        }

        @media (max-width: 768px) {
          .comments-section {
            margin-top: 2rem;
            padding-top: 2rem;
          }

          .comment-form {
            padding: 1.5rem;
          }

          .comments-header {
            font-size: 1.5rem;
          }

          .comment-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <h2 className="comments-header">
        Comments ({comments.length})
      </h2>

      {/* Comment Form */}
      <form className="comment-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Name *
          </label>
          <input
            type="text"
            id="name"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email *
          </label>
          <input
            type="email"
            id="email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            required
            maxLength={200}
          />
        </div>

        <div className="form-group">
          <label htmlFor="message" className="form-label">
            Message *
          </label>
          <textarea
            id="message"
            className="form-textarea"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your thoughts..."
            required
            maxLength={1000}
          />
        </div>

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Posting...' : 'Post Comment'}
        </button>
      </form>

      {/* Comments List */}
      <div className="comments-list">
        {comments.length === 0 ? (
          <div className="no-comments">
            No comments yet. Be the first to share your thoughts!
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-card">
              <div className="comment-header">
                <span className="comment-author">{comment.name}</span>
                <span className="comment-date">
                  {formatDate(comment.timestamp)}
                </span>
              </div>
              <p className="comment-message">{comment.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/**
 * Utility function to get comment count for a post (for use in post cards)
 * Call this on the client side only
 */
export function getCommentCount(postId: string): number {
  if (typeof window === 'undefined') return 0;

  const storageKey = `blog-comments-${postId}`;
  const storedComments = localStorage.getItem(storageKey);

  if (!storedComments) return 0;

  try {
    const comments = JSON.parse(storedComments);
    return Array.isArray(comments) ? comments.length : 0;
  } catch {
    return 0;
  }
}
