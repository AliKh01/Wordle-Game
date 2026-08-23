const Modal = ({ isCorrect, trun, solution }) => {
    return (
        <div className="modal">
            {isCorrect && (
                <div>
                    <h1>You Win!</h1>
                    <p className="solution">{solution}</p>
                    <p>You Found The solution In {trun} Guesses :)</p>
                </div>
            )}
            {!isCorrect && (
                <div>
                    <h1>NeverMind!</h1>
                    <p className="solution">{solution}</p>
                    <p>Better Luck Next Time :)</p>
                </div>
            )}
        </div>
    );
}

export default Modal;