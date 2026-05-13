import PostCard from './components/PostCard';

export default function Home() {
  const posts = [
    {
      title: "Getting Started with Claude Code on AWS Bedrock",
      excerpt: "Learn how to set up and use Claude Code with AWS Bedrock for AI-powered development. This comprehensive guide covers installation, configuration, and best practices.",
      date: "2025-10-22",
      category: "Getting Started",
      author: "AWS Workshop Team",
      slug: "getting-started-claude-bedrock",
      readingTime: 8,
    },
    {
      title: "Building MCP Servers for AWS Services",
      excerpt: "Discover how to create Model Context Protocol servers that integrate Claude Code with AWS services like S3, DynamoDB, and Lambda.",
      date: "2025-10-20",
      category: "MCP",
      author: "AWS Workshop Team",
      slug: "building-mcp-servers-aws",
      readingTime: 12,
    },
    {
      title: "CI/CD Workflows with Claude Code",
      excerpt: "Implement automated testing and deployment pipelines for your Claude Code projects using AWS CodePipeline and GitHub Actions.",
      date: "2025-10-18",
      category: "CI/CD",
      author: "AWS Workshop Team",
      slug: "cicd-workflows-claude-code",
      readingTime: 10,
    },
    {
      title: "Infrastructure as Code with Claude Code Assistance",
      excerpt: "Use Claude Code to help write and review Terraform and CloudFormation templates for your AWS infrastructure deployments.",
      date: "2025-10-15",
      category: "Infrastructure",
      author: "AWS Workshop Team",
      slug: "iac-claude-code-assistance",
      readingTime: 15,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <section className="mb-16">
        <div className="text-center py-12">
          <h1 className="text-4xl font-bold mb-4">
            Claude Code on AWS Bedrock
          </h1>
          <p className="text-lg text-aws-dark-gray mb-6">
            Learn how to build AI-powered applications with Claude Code and AWS Bedrock
          </p>
        </div>
      </section>

      {/* Post List */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Recent Posts</h2>
        <div className="post-grid">
          <style jsx>{`
            .post-grid {
              display: grid;
              gap: 2rem;
              grid-template-columns: 1fr;
            }

            @media (min-width: 768px) {
              .post-grid {
                grid-template-columns: repeat(2, 1fr);
              }
            }

            @media (min-width: 1024px) {
              .post-grid {
                grid-template-columns: repeat(2, 1fr);
              }
            }
          `}</style>
          {posts.map((post) => (
            <PostCard key={post.slug} {...post} />
          ))}
        </div>
      </section>
    </div>
  );
}
