import CommentCount from './CommentCount';

interface PostCardProps {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  author: string;
  slug: string;
  readingTime?: number;
}

export default function PostCard({
  title,
  excerpt,
  date,
  category,
  author,
  slug,
  readingTime,
}: PostCardProps) {
  return (
    <article className="post-card">
      <style jsx>{`
        .post-card {
          background: white;
          border: 2px solid #F2F3F3;
          border-radius: 0.5rem;
          padding: 1.5rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .post-card:hover {
          border-color: #FF9900;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .post-category {
          display: inline-block;
          background: #FF9900;
          color: white;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .post-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #232F3E;
          margin-bottom: 0.75rem;
          line-height: 1.2;
        }

        .post-title:hover {
          color: #146EB4;
        }

        .post-excerpt {
          color: #545B64;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .post-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid #F2F3F3;
          font-size: 0.875rem;
          color: #545B64;
        }

        .post-author {
          font-weight: 500;
        }

        .post-date {
          color: #545B64;
        }

        .post-reading-time {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          margin-left: auto;
        }

        @media (max-width: 768px) {
          .post-card {
            padding: 1.25rem;
          }

          .post-title {
            font-size: 1.25rem;
          }

          .post-meta {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }

          .post-reading-time {
            margin-left: 0;
          }
        }
      `}</style>

      <div className="post-category">{category}</div>
      <h3 className="post-title">{title}</h3>
      <p className="post-excerpt">{excerpt}</p>

      <div className="post-meta">
        <span className="post-author">By {author}</span>
        <span className="post-date">{date}</span>
        {readingTime && (
          <span className="post-reading-time">
            📖 {readingTime} min read
          </span>
        )}
        <CommentCount postId={slug} />
      </div>
    </article>
  );
}
