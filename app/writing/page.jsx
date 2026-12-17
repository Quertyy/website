import { getAllPosts } from '@/lib/posts'
import PostList from '@/components/PostList'

export const metadata = {
  title: 'Writing',
  description: 'Notes on Linux infrastructure, Rust backends, low-latency networking, and security.',
}

export default function WritingPage() {
  const posts = getAllPosts()

  return (
    <>
      <h1 className="mb-4 font-serif text-[32px] font-normal leading-[1.12] tracking-[-1.6px] sm:text-[44px]">
        Writing
      </h1>
      <p className="text-[15px] text-muted">
        Notes on Linux infrastructure, Rust backends, low-latency networking, and security.
      </p>
      <div className="mt-6">
        <PostList posts={posts} showMeta />
      </div>
    </>
  )
}
