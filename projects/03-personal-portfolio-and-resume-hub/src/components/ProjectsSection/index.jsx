import { useState } from "react";
import { Col, Empty, Row, Segmented } from "antd";
import { projectFilters, projects } from "../../data/portfolioData.js";
import ProjectCard from "../ProjectCard/index.jsx";
import SectionHeading from "../SectionHeading/index.jsx";
import styles from "./styles.module.css";

const ProjectsSection = () => {
    const [filter, setFilter] = useState(projectFilters[0]);
    const visibleProjects = filter === projectFilters[0]
        ? projects
        : projects.filter((project) => project.category === filter);

    return (
        <section className={styles.section} id="projects" aria-labelledby="projects-heading">
            <div className={styles.topline}>
                <SectionHeading
                    eyebrow="Selected work"
                    title="Projects built to be useful."
                    description="A few recent interfaces exploring design systems, guided learning, and product storytelling."
                    id="projects-heading"
                />
                <Segmented
                    className={styles.filter}
                    options={projectFilters}
                    value={filter}
                    onChange={setFilter}
                    aria-label="Filter projects by type"
                />
            </div>
            <Row gutter={[20, 20]} aria-live="polite">
                {visibleProjects.length ? visibleProjects.map((project) => (
                    <Col key={project.id} xs={24} md={12} xl={8}>
                        <ProjectCard project={project} />
                    </Col>
                )) : <Col span={24}><Empty description="No projects in this category yet." /></Col>}
            </Row>
        </section>
    );
};

export default ProjectsSection;
