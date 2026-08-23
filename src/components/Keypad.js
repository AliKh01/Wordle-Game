import { useEffect, useState } from "react";

const Keypad = ({ useKeys }) => {
    const [letters, setLetters] = useState(null)

    useEffect(() => {
        fetch('http://localhost:3001/letters').then(res => res.json()).then(json => {
            setLetters(json)
        })
    }, [])
    return (
        <div className="keypad">
            {letters && letters.map((letter) => {
                const color = useKeys[letter.key]
                return (
                    <div key={letter.key} className={color}>{letter.key}</div>
                )
            })}
        </div>
    );
}

export default Keypad;