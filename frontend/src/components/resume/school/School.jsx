import bu_emblem_circle from "../../../assets/pfp/bu_emblem_circle.webp"

// CSS
import "./module.School.css"

import { useState } from "react";
import { Reorder } from "framer-motion";
import { Item } from "../../shared/grabbableItems/Item";
import { PiBooks } from "react-icons/pi";

const initialItems = [
    "Full Stack Development", 
    "Software Engineering", 
    "Fundamentals of Web Development", 
    "Natural Language Processing",
    "Data Structures & Algorithms",
];

const School = () => {
    const [items, setItems] = useState(initialItems);

    return (
        <div className="school-section">
            <div className="school-container">
                <div className="school-info-container">
                    <div className="school-info-desc">
                        <h1>Boston University</h1>

                        <div className="degree-list">
                            <div className="degree">
                                <h2>Computer Science &amp; Artificial Intelligence</h2>
                                <p>
                                    Master of Science - Expected May 2027
                                    <span className="degree-badge">In Progress</span>
                                </p>
                            </div>

                            <div className="degree">
                                <h2>Computer Science</h2>
                                <p>Bachelor of Arts - May 2024</p>
                            </div>
                        </div>
                    </div>
                    <div className="bu-img-container">

                        <img src={bu_emblem_circle} alt="image of boston university's emblem" className="bu-image" />
                    </div>
                </div>

                <div className="related-coursework">
                    <h2>Related Coursework <PiBooks aria-hidden="true" className="heading-icon" /></h2>
                    <Reorder.Group axis="y" onReorder={setItems} values={items}>
                        {items.map((item) => (
                            <Item key={item} item={item} />
                        ))}
                    </Reorder.Group>
                </div>
            </div>
        </div>
    )
}

export default School