import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllPosts, getPostBySlug } from '@/lib/posts'
import InlineText from '@/components/InlineText'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.summary,
      url: `/writing/${post.slug}`,
    },
  }
}

function Block({ block }) {
  switch (block.type) {
    case 'heading': {
      const Tag = block.level === 3 ? 'h3' : 'h2'
      const size =
        block.level === 3 ? 'text-xl sm:text-[21px]' : 'text-[23px] sm:text-[26px] tracking-[-0.7px]'
      return (
        <Tag className={`mb-3 mt-10 font-serif font-normal leading-tight ${size}`}>
          <InlineText text={block.text} />
        </Tag>
      )
    }
    case 'image':
      return (
        <figure className="my-8">
          <img
            src={block.src}
            alt={block.alt || ''}
            className="mx-auto block max-w-full rounded-[9px] border border-line bg-card"
          />
          {block.caption ? (
            <figcaption className="mt-2.5 text-center font-sans text-xs italic text-muted">
              <InlineText text={block.caption} />
            </figcaption>
          ) : null}
        </figure>
      )
    case 'olist':
      return (
        <ol className="my-[18px] list-decimal space-y-4 pl-6 font-serif text-[17px] leading-[1.7] marker:text-accent sm:text-[19px]">
          {block.items.map((item, i) => (
            <li key={i}>
              <div>
                <InlineText text={item.text} />
              </div>
              {item.body?.length ? (
                <p className="mt-1.5">
                  <InlineText text={item.body.join(' ')} />
                </p>
              ) : null}
              {item.subitems?.length ? (
                <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-muted">
                  {item.subitems.map((sub, j) => (
                    <li key={j}>
                      <InlineText text={sub} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      )
    case 'list':
      return (
        <ul className="my-[18px] list-disc space-y-2 pl-6 font-serif text-[17px] leading-[1.7] marker:text-accent sm:text-[19px]">
          {block.items.map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </ul>
      )
    case 'code':
      return (
        <pre className="my-6 overflow-x-auto rounded-[9px] border border-line bg-card p-4 font-mono text-[13px] leading-relaxed text-ink">
          <code>{block.text}</code>
        </pre>
      )
    case 'quote':
      return (
        <blockquote className="my-7 border-l-2 border-accent pl-5 font-serif text-[17px] italic leading-[1.7] text-muted sm:text-[19px]">
          <InlineText text={block.text} />
        </blockquote>
      )
    case 'paragraph':
    default:
      return (
        <p className="my-[18px] font-serif text-[17px] leading-[1.7] sm:text-[19px]">
          <InlineText text={block.text} />
        </p>
      )
  }
}

export default function PostPage({ params }) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  return (
    <article className="mx-auto max-w-article">
      <Link
        href="/writing"
        className="text-[13px] font-medium text-accent underline-offset-4 hover:underline"
      >
        ← Back to writing
      </Link>
      <p className="mb-3 mt-8 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted">
        <time dateTime={post.date}>{post.date}</time>
        <span>· {post.readingMinutes} min read</span>
        {post.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </p>
      <h1 className="mb-7 font-serif text-[32px] font-normal leading-[1.12] tracking-[-1.2px] sm:text-[38px]">
        {post.title}
      </h1>
      {post.blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
      <div className="mt-12 border-t border-line pt-6">
        <Link
          href="/writing"
          className="text-[13px] font-medium text-accent underline-offset-4 hover:underline"
        >
          ← Back to writing
        </Link>
      </div>
    </article>
  )
}
