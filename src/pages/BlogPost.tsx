import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react';
import { blogPosts } from '@/content/blog';
import { Button } from '@/components/ui/button';
import { Linkedin, Mail, GitBranch } from 'lucide-react';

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
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/">
            <Button variant="ghost" className="text-slate-600 hover:text-primary -ml-3">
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
                className="p-2 rounded-full bg-slate-100 hover:bg-primary/10 text-slate-600 hover:text-primary transition-colors"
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
            <span key={tag} className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
              <Tag className="w-3 h-3" /> {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center gap-6 text-sm text-slate-500 mb-10 pb-10 border-b border-slate-200">
          <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {post.date}</span>
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime} read</span>
        </div>

        <div className="prose prose-slate prose-lg max-w-none">
          <p className="text-xl text-slate-600 leading-relaxed mb-8">
            {post.excerpt}
          </p>
          <div className="space-y-4 text-slate-700 leading-relaxed">
            {post.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph.replace(/^#+\s*/, '')}</p>
            ))}
          </div>
          <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200">
            <p className="text-sm text-slate-500 italic">
              This is a placeholder article. You can replace the content in <code className="text-primary bg-white px-1.5 py-0.5 rounded">src/content/blog/index.ts</code> with your real writing.
            </p>
          </div>
        </div>
      </article>

      <footer className="bg-slate-900 text-slate-400 py-8 px-6">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© {new Date().getFullYear()} Khalid Laksantini</p>
          <Link to="/" className="hover:text-white transition-colors">Back to homepage</Link>
        </div>
      </footer>
    </div>
  );
}
