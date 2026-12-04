import ProjectCard from './ProjectCard.jsx';

const projects = [
    {
        name: "Verdix",
        git: "https://github.com/timliiang/Verdix",
        demo: "https://verdix.tliang.dev/",
        img: "./verdix.jpg",
        width: 1024,
        height: 768,
        alt: "Verdix home page in dark mode, showing a featured film with its ranking score above a row of movie posters",
        tech: ["Java", "Spring Boot", "Spring AI", "PostgreSQL", "React", "TypeScript", "Docker"],
        description: "A full-stack movie ranking app. Instead of scoring films in isolation, you rank each new watch head to head against films you've already seen, and AI features read your reviews to roast your taste.",
        highlights: [
            "Beli-style ranking that binary-searches your list with head-to-head comparisons, deriving every score from a film's position",
            "Five AI features built on Spring AI with a swappable provider (Claude, OpenAI or Gemini), with structured output validated against your data, cached in PostgreSQL and rate limited per user",
            "Stateless JWT authentication with a custom Spring Security filter, BCrypt password hashing and author-only edits",
            "CI/CD with GitHub Actions gating deploys of a multi-stage Docker image to Render",
        ],
        featured: true,
    },
    {
        name: "The Little Knight",
        git: "https://github.com/timliiang/The-Little-Knight",
        img: "./boss.png",
        width: 614,
        height: 460,
        tech: ["Python", "Pygame Zero"],
        description: "A 2D platformer inspired by Hollow Knight, built as a high school programming project.",
    },
    {
        name: "3D Renderer in Java",
        git: "https://github.com/timliiang/3D-Renderer-in-Java",
        img: "./renderer.png",
        width: 785,
        height: 595,
        tech: ["Java", "Maven"],
        description: "A 3D renderer written from scratch in Java that draws lit, shaded spheres.",
    },
];

export default function Projects() {
    return (
        <section className="reveal border-t border-frame pt-12 sm:pt-14" id="projects">
            <h2 className="mb-6 px-6 text-[26px] sm:px-10">Projects</h2>
            {/* Cells run edge to edge inside the frame. The 1px grid gap shows the
                rule-coloured list background through, drawing the dividers.
                Featured projects take a full row; the rest pair up below. */}
            <ul className="grid gap-px border-t border-rule bg-rule sm:grid-cols-2">
                {projects.map(project => (
                    <li key={project.name} className={`bg-bg ${project.featured ? 'sm:col-span-2' : ''}`}>
                        <ProjectCard {...project} />
                    </li>
                ))}
            </ul>
        </section>
    );
}
