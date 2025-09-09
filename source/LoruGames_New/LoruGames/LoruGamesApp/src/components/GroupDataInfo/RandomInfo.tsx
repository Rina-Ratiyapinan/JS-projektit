import React, { useState } from 'react';
/**
 * ### Renders random children.
 */
export default function RandomInfo({ children }: { children: any[] }) {

    const [randomIndex, setRandomIndex] = useState<number>(Math.floor((Math.random() * children.length)));
    const handleClick = () => {
        setRandomIndex(Math.floor((Math.random() * children.length)));
    }
    return (
        <div onClick={handleClick}>
            {children[randomIndex]}
        </div>
    )
}