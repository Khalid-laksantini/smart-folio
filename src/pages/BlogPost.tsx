import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Tag, Linkedin, Mail, GitBranch } from 'lucide-react';
import { blogPosts } from '@/content/blog';
import { Button } from '@/components/ui/button';

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/khalid-laksantini-bb278a237/', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/Khalid-laksantini', icon: GitBranch },
  { label: 'Email', href: 'mailto:khalid.laksantini@gmail.com', icon: Mail },
];

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <nav className="sticky top-0 z-50 bg-black/70 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/">
            <Button variant="ghost" className="text-white/60 hover:text-primary -ml-3">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back home
            </Button>
          </Link>
          <div className="flex gap-2">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-white/50 hover:text-primary transition-colors"
                aria-label={link.label}
              >
                <link.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </nav>

      <article className="max-w-3xl mx-auto px-6 py-16">
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1 text-xs px-3 py-1 bg-primary/10 text-primary font-mono border border-primary/20">
              <Tag className="w-3 h-3" /> {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl md:text-5xl text-white mb-6 leading-[1.1] font-medium tracking-tight">
          {post.title}
        </h1>
        <div className="flex items-center gap-6 text-sm text-white/40 mb-10 pb-10 border-b border-white/10 font-mono">
          <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime} read</span>
        </div>

        <div className="max-w-none">
          <p className="text-xl text-white/60 leading-relaxed mb-8 font-serif italic">
            {post.excerpt}
          </p>
          <div className="space-y-4 text-white/70 leading-relaxed">
            {post.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph.replace(/^#+\s*/, '')}</p>
            ))}
          </div>
          <div className="mt-12 p-6 bg-white/[0.03] border border-white/10">
            <p className="text-sm text-white/40 italic font-serif">
              This is a placeholder article. You can replace the content in <code className="text-primary bg-white/5 px-1.5 py-0.5 font-mono not-italic">src/content/blog/index.ts</code> with your real writing.
            </p>
          </div>
        </div>
      </article>

      <footer className="bg-black text-white/40 py-8 px-6 border-t border-white/10">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-mono">
          <p>© {new Date().getFullYear()} Khalid Laksantini</p>
          <Link to="/" className="hover:text-primary transition-colors">Back to homepage</Link>
        </div>
      </footer>
    </div>
  );
}
