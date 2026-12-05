import React from 'react'

// Sorted newest first
const POSTS = [
    {
        date: 'Aug 21, 2023',
        title: 'Journey to Becoming a Software Engineer',
        summary: '200 applications, 2 interviews, and one offer.',
        href: 'https://dev.to/kweisvee/journey-to-becoming-a-software-engineer-navigating-challenges-and-staying-consistent-3gbf',
    },
    {
        date: 'Aug 20, 2023',
        title: 'Maven for Spring Boot',
        summary: 'A beginner-friendly guide to Apache Maven.',
        href: 'https://dev.to/kweisvee/maven-for-spring-boot-1ngh',
    },
    {
        date: 'Jul 16, 2023',
        title: 'What are Materialized Views?',
        summary: 'Views and materialized views, explained.',
        href: 'https://dev.to/kweisvee/what-are-materialized-views-54i6',
    },
]

const Blog = () => (
    <section id="blog" className="section">
        <h2 className="section-title">Writing</h2>
        <div className="blog-list">
            {POSTS.map((p) => (
                <a
                    key={p.href}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="blog-row"
                >
                    <p className="blog-date">{p.date}</p>
                    <div className="blog-content">
                        <h3 className="blog-title">{p.title}</h3>
                        <p className="blog-summary">{p.summary}</p>
                    </div>
                </a>
            ))}
        </div>
    </section>
)

export default Blog
