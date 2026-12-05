import React from 'react'

const EXPERIENCE = [
    {
        date: '2023 \u2013 now',
        title: 'Software Developer',
        company: 'MFS Investment Management',
        desc: 'Frontend and backend development with SQL, Java Spring Boot and microservices.',
    },
    {
        date: 'Jul \u2013 Sep 2022',
        title: 'Software Engineer Intern',
        company: 'Leapfroggr, Inc.',
        desc: 'iOS frontend with Swift, Texture, Redux, RxSwift and RxCocoa.',
    },
    {
        date: 'Feb \u2013 Jun 2022',
        title: 'Backend Engineer Intern',
        company: 'MoodMe',
        desc: 'Led the backend team building three-tier APIs with serverless, TypeScript, AWS and MySQL.',
    },
    {
        date: '2018 \u2013 2022',
        title: 'BS Computer Science, Software Technology',
        company: 'De La Salle University, Manila',
        desc: 'Magna Cum Laude, 3.7/4.0 GPA, Dean\u2019s Lister. Volunteer, For The Kids.',
    },
]

const Experience = () => (
    <section id="experience" className="section">
        <h2 className="section-title">Experience</h2>
        <div className="exp-list">
            {EXPERIENCE.map((e, i) => (
                <div key={i} className="exp-row">
                    <p className="exp-date">{e.date}</p>
                    <div className="exp-content">
                        <h3 className="exp-title">{e.title}</h3>
                        <p className="exp-company">{e.company}</p>
                        <p className="exp-desc">{e.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    </section>
)

export default Experience
