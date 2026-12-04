// Component Imports
import Projects from "./projects/ProjectSection"
import Experience from "./experience/Experience";

// React
import { useState, useEffect } from "react"

// CSS
import "./module.Portfolio.css"

// Framer Motion
import { motion } from "framer-motion"

// Icons
import { PiRocketLaunch, PiLaptop } from "react-icons/pi";

const tabs = [
    { id: "projects", label: "Projects", icon: PiRocketLaunch },
    { id: "experience", label: "Experience", icon: PiLaptop },
];

const experienceImages = [
    '/images/experience/aws.png',
    '/images/experience/bootstrap.png',
    '/images/experience/css.png',
    '/images/experience/figma.webp',
    '/images/experience/graphql.png',
    '/images/experience/html.png',
    '/images/experience/javascript.png',
    '/images/experience/mongodb.png',
    '/images/experience/mysql.png',
    '/images/experience/nextjs.png',
    '/images/experience/node.png',
    '/images/experience/python.png',
    '/images/experience/react.png',
    '/images/experience/sql.png',
    '/images/experience/tailwind.png',
    '/images/experience/typescript.svg',
];

const Portfolio = () => {
    const [activeTab, setActiveTab] = useState("projects");
    const [projectData, setProjectData] = useState([]);

    const [loadingProjects, setLoadingProjects] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
          setLoadingProjects(true)
          try {
            // load firebase on demand so it doesn't block the initial render
            const [{ collection, getDocs, orderBy, query }, { db }] = await Promise.all([
              import("firebase/firestore"),
              import("./../../../../firebase.config.js"),
            ]);

            const projectsQuery = query(
              collection(db, "projects"),
              orderBy("order", "asc")
            );

            const projectSnapshot = await getDocs(projectsQuery)

            const projectData = projectSnapshot.docs.map(doc => ({
              id: doc.id,
              link: doc.data().link,
              name: doc.data().project_name,
              tools: doc.data().project_tools,
              description: doc.data().project_description || doc.data().description || null,
            }));

            setProjectData(projectData);
          } catch (error) {
            console.error("Error fetching data: ", error);
          }
          setLoadingProjects(false)
        };

        fetchData();
      }, []);

    return (
        <div className="portfolio-section" id="portfolio-section">
            <div id="btn-text"><span id="click-text">Click</span> on a <span id="tab-text">tab below</span> to change the <span id="cards-text">cards</span></div>
            <div className="portfolio-buttons" role="tablist">
                {tabs.map(({ id, label, icon: Icon }) => (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === id}
                        onClick={() => setActiveTab(id)}
                        className={activeTab === id ? "tab-active" : "not-active"}
                    >
                        {activeTab === id && (
                            <motion.span
                                layoutId="portfolio-tab-pill"
                                className="tab-pill"
                                transition={{ type: "spring", stiffness: 500, damping: 40 }}
                            />
                        )}
                        <span className="tab-label">{label} <Icon aria-hidden="true" /></span>
                    </button>
                ))}
            </div>
            {/* min-height keeps the page from shrinking (and the browser from jumping the scroll) when tabs swap */}
            <div className="portfolio-panel">
                {activeTab === "projects" && <Projects data={projectData} loader={loadingProjects}/>}
                {activeTab === "experience" && <Experience images={experienceImages}/>}
            </div>
        </div>
    )
}

export default Portfolio