import React from "react";
import { motion } from "framer-motion";
import gestabsences from "../assets/images/gestabsences.png";
import ksh from "../assets/images/ksh-project.png";
import camping from "../assets/images/camping.png";
import olfactive from "../assets/images/olfactive.png";
import movierecom from "../assets/images/movies.png";

const projects = [
  {
    title: "Movie Recommendation System",
    image: movierecom,
    type: "Academic Project - EMSI",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    live: "https://movie-recom-liard.vercel.app/login",
    code: "https://github.com/05Hanane04/movie-recom",
  },
  {
    title: "Attendance Management System",
    image: gestabsences,
    type: "Final Year Project - EMSI",
    tech: ["Laravel", "Vue.js", "Bootstrap", "MySQL"],
    live: "",
    code: "https://github.com/05Hanane04/gestion-absences",
  },
  {
    title: "KSH Makeup - E-commerce Website",
    image: ksh,
    type: "Academic Project - EMSI",
    tech: ["HTML5", "CSS3", "JavaScript"],
    live: "https://ksh-makeup.netlify.app/",
    code: "https://github.com/05Hanane04/project-js",
  },
  {
    title: "Camping App",
    image: camping,
    type: "Final Year Project - ISFO",
    tech: ["React.js", "JavaScript", "CSS3", "Laravel", "MySQL"],
    live: "https://05hanane04.github.io/Camping-App/",
    code: "https://github.com/05Hanane04/Camping-App",
  },
  {
    title: "Olf'Active - Website",
    image: olfactive,
    type: "Internship Project - ISFO",
    tech: ["React.js", "JavaScript", "CSS3", "Laravel", "MySQL"],
    live: "https://olfactive-website.vercel.app",
    code: "https://github.com/05Hanane04/olfactive-website",
  },
];
const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2 className="h2">Projects</h2>

      <div className="blog-card-group">
        {projects.map((project, index) => (
          <motion.div
            className="blog-card"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="blog-card-banner">
              <img
                src={project.image}
                alt={project.title}
                className="blog-banner-img"
              />
            </div>

            <div className="blog-content-wrapper">
              <button className="blog-topic text-tiny">{project.type}</button>

              <h3 className="h3">{project.title}</h3>

              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span className="tech" key={i}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a href={project.live} className="project-link">
                  <i class="fa-solid fa-globe"></i> Live
                </a>

                <a href={project.code} className="project-link">
                  <i className="fa-brands fa-github"></i> Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
