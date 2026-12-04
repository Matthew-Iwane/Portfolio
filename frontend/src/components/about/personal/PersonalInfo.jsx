import "./module.PersonalInfo.css"

import { useState } from "react";
import { Reorder } from "framer-motion";
import { Item } from "../../shared/grabbableItems/Item";
import { PiMapPin, PiLaptop, PiLightbulb, PiCake, PiUserCircle } from "react-icons/pi";

const initialItems = [
    { label: "Tokyo, Japan", icon: PiMapPin },
    { label: "Software Engineer", icon: PiLaptop },
    { label: "Application Developer", icon: PiLightbulb },
    { label: "24 Years Old", icon: PiCake },
];

const PersonalInfo = () => {
    const [items, setItems] = useState(initialItems);

    return (
        <div className="personal-information-section">
            <div className="info-container personal-information-container">
                <h2>Personal Information <PiUserCircle aria-hidden="true" className="heading-icon" /></h2>
                <Reorder.Group axis="y" onReorder={setItems} values={items}>
                    {items.map((item) => (
                       <Item key={item.label} item={item} />
                    ))}
                </Reorder.Group>
            </div>
        </div>
    )
}

export default PersonalInfo