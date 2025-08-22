import { useEffect, useState } from "react";
import './card.css'

const Card = () => {

    const [color, setColor] = useState("#4a3b6dff");
    const [counter, setCounter] = useState(0);
    // const [colors, setColors] = useState(["#6cbdb1ff", "#ee00ffff", "#ff9100ff", "#0059ffff", "#8b8b29ff"]);

    useEffect(() => {
        const newColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
        // const newColor = colors[counter % colors.length];
        // const newColor = colors[Math.floor(Math.random() * colors.length)];
        setColor(newColor);
    }, [counter]);

    return (
        <div className="card" style={{ backgroundColor: `${color}` }}>
            <h2>🎨Card That changes color</h2>
            <p>You have changed the color {counter} times!</p>
            <button id="change-button" onClick={() => setCounter(counter + 1)}>Change The Color! 🚀</button>
        </div>
    )
};

export default Card;
