export interface Blog {
  id: string;
  title: string;
  description: string;
  publishedDate: string;
  readTime: string;
  tags: string[];
  url: string;
  coverImage: string;
}

export const blogs: Blog[] = [
  {
    id: "blog-1",
    title: "A Small Schema Mistake That Slowed Down My Chat System (And How I Fixed It)",
    description: "A practical backend lesson on fixing chat application performance by redesigning database schema and eliminating write bottlenecks.",
    publishedDate: "2026-03-19",
    readTime: "6 min read",
    tags: ["Database", "MongoDB", "Web Development", "System Design"],
    url: "https://mohithere.hashnode.dev/chat-database-design-mistake-fix",
    coverImage: "https://cdn.hashnode.com/uploads/covers/64f2e4b017b66c6d6d7201fe/780b7930-300f-4279-82ed-e92d9bcb93fc.jpg"
  },
  {
    id: "blog-2",
    title: "Var vs. Let vs. Const: What's the difference?",
    description: "Learn the basics of the types used in javascript.",
    publishedDate: "2023-09-04",
    readTime: "6 min read",
    tags: ["Javascript", "Web Devlopment"],
    url: "https://devhubcommunity.hashnode.dev/var-vs-let-vs-const-whats-the-difference",
    coverImage: "https://images.unsplash.com/photo-1619410283995-43d9134e7656?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  
];
