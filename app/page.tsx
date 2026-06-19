"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Full-Stack Development",
    description:
      "Building modern apps with React, Next.js, Node.js, Express.js, TypeScript, and MySQL with a focus on performance and clean architecture."
  },
  {
    title: "Backend Systems",
    description:
      "Designing secure APIs, authentication flows, database schemas, and deployment-ready services for real products."
  },
  {
    title: "Product Delivery",
    description:
      "Turning ideas into shipped web applications through strong collaboration, agile execution, and attention to user experience."
  }
];

const projects = [
  {
    name: "Tomato",
    category: "Food Delivery Application",
    description:
      "A MERN food delivery platform with secure authentication, real-time order tracking, and scalable REST APIs.",
    repository: "https://github.com/vivekv88/FoodDelivery",
    live: "https://fooddelivery-frontend-x3hf.onrender.com",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe API", "Tailwind CSS", "Render"]
  },
  {
    name: "Cyber Cafe Management System",
    category: "Full-Stack App",
    description:
      "A management system with session tracking, automated billing workflows, CRUD APIs, and an admin dashboard.",
    repository: "https://github.com/vivekv88/CyberCafeManagement",
    live: "https://cybercafemanagement-2.onrender.com/",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Render"]
  }
];

const skills = [
  "Java",
  "JavaScript",
  "C++",
  "TypeScript",
  "Python",
  "HTML",
  "CSS",
  "MongoDB",
  "MySQL",
  "React.js",
  "Node.js",
  "Express.js",
  "Next.js",
  "Redis",
  "Tailwind CSS",
  "Prisma",
  "AWS",
  "Vercel",
  "Netlify",
  "GitHub",
  "Postman"
];

const experiences = [
  {
    role: "Software Developer Trainee",
    company: "Bureaume (Stealth Startup)",
    duration: "January 2026 - May 2026",
    location: "Remote",
    points: [
      "Led a team of 4 developers to build and launch the BureauMe platform from scratch with the founder.",
      "Developed core modules including Expense Tracker and Bill Generator with JWT authentication, MySQL, Prisma ORM, and AWS deployment.",
      "Architected frontend, backend, database, and cloud infrastructure for the product launch."
    ]
  },
  {
    role: "Web Development Intern",
    company: "Oasis Infobyte",
    duration: "May 2024 - July 2024",
    location: "Remote",
    points: [
      "Built and deployed 3 full-stack MERN applications with secure authentication and responsive user interfaces.",
      "Collaborated with a 2-member team to optimize MongoDB queries and improve backend performance and application security.",
      "Delivered RESTful APIs and scalable web solutions with efficient database management."
    ]
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05
    }
  }
};

const cardRise = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <motion.main
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(244,201,93,0.18),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(71,199,176,0.16),transparent_24%),linear-gradient(180deg,#141824_0%,#0f1117_55%,#0c0e13_100%)] text-[#f5efe6]"
    >
      <motion.div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 sm:px-8 lg:px-12">
        <motion.header
          variants={fadeUp}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex items-center justify-between border-b border-white/10 pb-5 text-xs uppercase tracking-[0.35em] text-white/70 sm:text-sm"
        >
          <a href="#home" className="font-semibold text-white">
            Vivek Vishwakarma
          </a>
          <nav className="hidden gap-6 md:flex">
            <a href="#about" className="transition hover:text-[#f4c95d]">
              About
            </a>
            <a href="#services" className="transition hover:text-[#f4c95d]">
              Services
            </a>
            <a href="#experience" className="transition hover:text-[#f4c95d]">
              Experience
            </a>
            <a href="#work" className="transition hover:text-[#f4c95d]">
              Work
            </a>
            <a href="#contact" className="transition hover:text-[#f4c95d]">
              Contact
            </a>
          </nav>
        </motion.header>

        <motion.section
          id="home"
          variants={staggerContainer}
          className="grid flex-1 items-start gap-10 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-16"
        >
          <motion.div variants={staggerContainer} className="space-y-8">
            <motion.div variants={staggerContainer} className="space-y-4">
              <p className="text-xs uppercase tracking-[0.5em] text-[#f4c95d]/85 sm:text-sm">Hey, I&apos;m</p>
              <motion.h1
                variants={fadeUp}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="max-w-4xl font-(family-name:--font-display) text-6xl font-medium leading-none text-white sm:text-7xl lg:text-[7.5rem]"
              >
                Vivek Vishwakarma
              </motion.h1>
              <motion.p
                variants={fadeUp}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
                className="max-w-xl text-lg uppercase tracking-[0.35em] text-white/75 sm:text-xl"
              >
                Software Developer
              </motion.p>
            </motion.div>

            <motion.p
              id="about"
              variants={fadeUp}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
              className="max-w-2xl text-base leading-8 text-white/72 sm:text-lg"
            >
              Software Developer with hands-on experience in full-stack and backend development using
              React.js, Next.js, Node.js, TypeScript, Express.js, and MySQL. Built and deployed multiple
              full-stack applications and solved 250+ DSA problems with a strong foundation in software
              engineering principles.
            </motion.p>

            <motion.div variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }} className="flex flex-wrap gap-4">
              <a
                href="#work"
                className="rounded-sm bg-[#a48128] px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#11151f] transition hover:-translate-y-0.5 hover:bg-[#b18e35]"
              >
                View Projects
              </a>
              {/* <a
                href="mailto:vivekraj2955@gmail.com"
                className="rounded-sm border border-white/15 px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white/90 transition hover:border-white/35 hover:bg-white/5"
              >
                Contact Me
              </a> */}
            </motion.div>
          </motion.div>

          <motion.aside
            variants={fadeUp}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.16 }}
            className="animate-float-slow relative w-full min-w-0 overflow-hidden rounded-md border border-white/10 bg-white/5 p-5 shadow-[0_0_80px_rgba(244,201,93,0.12)] backdrop-blur-sm sm:p-6"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(244,201,93,0.16),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(71,199,176,0.14),transparent_30%)]" />
            <div className="relative w-full min-w-0 space-y-6">
              <motion.div
                className="animate-soft-glow w-full rounded-lg border border-white/10 bg-[#111522]/85 p-5"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.22 }}
              >
                <p className="text-sm uppercase tracking-[0.3em] text-[#f4c95d]/85">Professional Summary</p>
                <p className="mt-4 text-base leading-7 text-white/90 sm:text-lg lg:text-xl lg:leading-8">
                  Full-stack and backend developer focused on shipping practical products with modern web
                  technologies and clean execution.
                </p>
              </motion.div>

              <div className="grid gap-4 sm:grid-cols-2">
                <motion.div
                  className="w-full rounded-lg border border-white/10 bg-[#111522]/85 p-5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: 0.3 }}
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-white/55">Education</p>
                  <p className="mt-3 text-base sm:text-lg">CS &amp; Engineering</p>
                </motion.div>
              </div>
            </div>
          </motion.aside>
        </motion.section>

        <section id="services" className="border-t border-white/10 py-12 lg:py-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-[#f4c95d]/80">What I do</p>
              {/* <h2 className="mt-3 font-(family-name:--font-display) text-4xl text-white sm:text-5xl">
                What I do
              </h2> */}
            </div>
            {/* <p className="max-w-xl text-white/70">
              Focused on product-grade development, clean backend systems, and polished user-facing interfaces.
            </p> */}
          </motion.div>

          <div className="grid gap-4 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                className="rounded-lg border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-white/20"
                variants={cardRise}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.08 }}
              >
                <p className="text-xs uppercase tracking-[0.45em] text-[#f4c95d]/80">0{index + 1}</p>
                <h2 className="mt-5 font-(family-name:--font-display) text-2xl text-white">
                  {service.title}
                </h2>
                <p className="mt-4 leading-7 text-white/72">{service.description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/10 py-12 lg:py-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-[#f4c95d]/80">Education</p>
            </div>
          </motion.div>

          <motion.div
            className="mt-8 rounded-md border border-white/10 bg-[#111522]/85 p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }}
          >
            <p className="text-xs uppercase tracking-[0.35em] text-white/55">University</p>
            <h3 className="mt-4 font-(family-name:--font-display) text-2xl text-white">
              Chhatrapati Shahu Ji Maharaj University
            </h3>
            <p className="mt-3 text-white/70">Bachelor of Technology (B.Tech) in Computer Science &amp; Engineering</p>
            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-[#f4c95d]/80">Kanpur, UP · June 2026</p>
          </motion.div>
        </section>

        <section id="experience" className="border-t border-white/10 py-12 lg:py-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-[#f4c95d]/80">Experience</p>
              {/* <h2 className="mt-3 font-(family-name:--font-display) text-4xl text-white sm:text-5xl">
                Professional experience
              </h2> */}
            </div>
            {/* <p className="max-w-xl text-white/70">
              Experience focused on shipping products, working with founders and small teams, and
              contributing across frontend, backend, and deployment.
            </p> */}
          </motion.div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {experiences.map((experience) => (
              <motion.article
                key={experience.role}
                className="rounded-md border border-white/10 bg-[#111522]/85 p-6"
                variants={cardRise}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: "easeOut", delay: experience.role.includes("Trainee") ? 0.08 : 0.18 }}
              >
                <p className="text-xs uppercase tracking-[0.35em] text-white/55">{experience.duration}</p>
                <h3 className="mt-4 font-(family-name:--font-display) text-2xl text-white">
                  {experience.role}
                </h3>
                <p className="mt-2 text-white/70">
                  {experience.company} · {experience.location}
                </p>
                <ul className="mt-5 space-y-3 text-white/72">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-7">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#f4c95d]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="work" className="border-t border-white/10 py-12 lg:py-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-[#f4c95d]/80">Projects</p>
            </div>
          </motion.div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.name}
                className="group relative overflow-hidden rounded-md border border-white/10 bg-[linear-gradient(180deg,rgba(17,21,34,0.96),rgba(17,21,34,0.78))] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.28)] transition hover:-translate-y-1 hover:border-[#f4c95d]/35"
                variants={cardRise}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: "easeOut", delay: index * 0.12 }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(244,201,93,0.12),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(71,199,176,0.12),transparent_32%)] opacity-70" />
                <div className="relative space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-white/55">{project.category}</p>
                      <h3 className="mt-4 font-(family-name:--font-display) text-2xl text-white sm:text-3xl">
                        {project.name}
                      </h3>
                    </div>
                  </div>

                  <p className="max-w-2xl leading-7 text-white/72">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-sm border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/65"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 transition hover:border-[#f4c95d]/40 hover:bg-white/10 hover:text-[#f4c95d]"
                    >
                      Repository
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#a48128] px-4 py-2 text-sm font-semibold text-[#11151f] transition hover:bg-[#b18e35]"
                    >
                      Live Demo
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/10 py-12 lg:py-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-[#f4c95d]/80">Technical Skills</p>
            </div>
          </motion.div>

          <div className="mt-8 flex flex-wrap gap-3 text-xs uppercase tracking-[0.25em] text-white/60">
            {skills.map((skill) => (
              <span key={skill} className="rounded-sm border border-white/10 px-4 py-2">
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="flex flex-wrap items-start justify-between gap-6 border-t border-white/10 py-12 pb-10 lg:py-14"
        >
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <p className="text-xs uppercase tracking-[0.45em] text-[#f4c95d]/80">Contact</p>
            <p className="mt-4 text-white/72">
              Phone: 8874262627&nbsp; Email: vivekraj2955@gmail.com
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
            className="flex items-center gap-4 self-center"
          >
            <a
              href="https://www.linkedin.com/in/vivek-vishwakarma-2323a9358/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/15 bg-white/5 text-white/85 transition hover:border-[#f4c95d]/50 hover:bg-white/10 hover:text-[#f4c95d]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.03-1.85-3.03-1.85 0-2.13 1.44-2.13 2.93v5.67H9.37V9h3.41v1.56h.05c.47-.89 1.63-1.85 3.35-1.85 3.58 0 4.24 2.35 4.24 5.42v6.32ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.77 13.02H3.56V9h3.55v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.77 24h20.45C23.2 24 24 23.22 24 22.26V1.74C24 .78 23.2 0 22.22 0Z" />
              </svg>
            </a>
            <a
              href="https://github.com/vivekv88"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/15 bg-white/5 text-white/85 transition hover:border-[#f4c95d]/50 hover:bg-white/10 hover:text-[#f4c95d]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.76.5 12.25c0 5.19 3.29 9.59 7.86 11.14.58.11.79-.26.79-.57 0-.28-.01-1.02-.02-2-3.2.72-3.88-1.58-3.88-1.58-.52-1.36-1.27-1.72-1.27-1.72-1.04-.74.08-.72.08-.72 1.15.08 1.76 1.21 1.76 1.21 1.02 1.79 2.67 1.27 3.32.97.11-.76.4-1.27.73-1.57-2.56-.3-5.25-1.32-5.25-5.86 0-1.29.45-2.34 1.19-3.17-.12-.3-.52-1.5.11-3.13 0 0 .97-.32 3.17 1.21a10.72 10.72 0 0 1 5.76 0c2.2-1.53 3.17-1.21 3.17-1.21.63 1.63.23 2.83.11 3.13.74.83 1.19 1.88 1.19 3.17 0 4.56-2.7 5.56-5.27 5.85.41.37.77 1.1.77 2.22 0 1.6-.01 2.89-.01 3.28 0 .31.2.69.79.57A11.76 11.76 0 0 0 23.5 12.25C23.5 5.76 18.35.5 12 .5Z" />
              </svg>
            </a>
            <a
              href="https://x.com/vivekraj2955"
              target="_blank"
              rel="noreferrer"
              aria-label="X profile"
              className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/15 bg-white/5 text-white/85 transition hover:border-[#f4c95d]/50 hover:bg-white/10 hover:text-[#f4c95d]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2H21l-6.58 7.54L22 22h-6.828l-5.34-6.85L3.84 22H1.08l6.97-7.99L2 2h6.98l4.9 6.28L18.244 2Zm-1.2 18h1.53L7.94 3.96H6.3L17.044 20Z" />
              </svg>
            </a>
          </motion.div>
        </section>
      </motion.div>
    </motion.main>
  );
}