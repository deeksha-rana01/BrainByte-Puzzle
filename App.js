import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

function App() {

  // 🔥 Dynamic Puzzle Generator
  const generatePuzzle = (level) => {

    let seq = [];
    let ans = 0;
    let hint = "";

    switch(level) {

      // EASY
      case "Easy":

        const startEasy = Math.floor(Math.random() * 10) + 1;
        const stepEasy = Math.floor(Math.random() * 5) + 2;

        seq = [
          startEasy,
          startEasy + stepEasy,
          startEasy + stepEasy * 2,
          startEasy + stepEasy * 3
        ];

        ans = startEasy + stepEasy * 4;

        hint = `Add ${stepEasy} each time`;

        break;

      // MEDIUM
      case "Medium":

        const startMedium = Math.floor(Math.random() * 5) + 2;

        seq = [
          startMedium,
          startMedium * 2,
          startMedium * 4,
          startMedium * 8
        ];

        ans = startMedium * 16;

        hint = "Multiply by 2";

        break;

      // HARD
      case "Hard":

        const startHard = Math.floor(Math.random() * 5) + 1;

        seq = [
          startHard,
          startHard ** 2 + 3,
          startHard ** 2 + 8,
          startHard ** 2 + 15
        ];

        ans = startHard ** 2 + 24;

        hint = "Pattern based increasing differences";

        break;

      // SUPER HARD
      case "Super Hard":

        const a = Math.floor(Math.random() * 5) + 1;
        const b = Math.floor(Math.random() * 5) + 2;

        seq = [a, b];

        for(let i = 2; i < 5; i++) {
          seq.push(seq[i - 1] + seq[i - 2]);
        }

        ans = seq[3] + seq[4];

        hint = "Add previous two numbers";

        break;

      // ULTRA HARD
      case "Ultra Hard":

        const startUltra = Math.floor(Math.random() * 3) + 1;

        seq = [
          Math.pow(startUltra, 3),
          Math.pow(startUltra + 1, 3),
          Math.pow(startUltra + 2, 3),
          Math.pow(startUltra + 3, 3)
        ];

        ans = Math.pow(startUltra + 4, 3);

        hint = "Cube number pattern";

        break;

      default:

        seq = [1, 2, 3, 4];

        ans = 5;

        hint = "Simple sequence";
    }

    return {
      seq: seq.join(" → ") + " → ?",
      ans,
      hint,
      level
    };
  };

  // 🎯 Daily Puzzle Generator
  const getDailyPuzzles = () => {

    // Today's date
    const today = new Date().toDateString();

    // Check saved puzzles
    const savedPuzzles = localStorage.getItem("dailyPuzzles");

    // Check saved date
    const savedDate = localStorage.getItem("puzzleDate");

    // If same day, use old puzzles
    if (savedPuzzles && savedDate === today) {

      return JSON.parse(savedPuzzles);
    }

    // Generate new puzzles
    const newPuzzles = [

      generatePuzzle("Easy"),

      generatePuzzle("Medium"),

      generatePuzzle("Hard"),

      generatePuzzle("Super Hard"),

      generatePuzzle("Ultra Hard")
    ];

    // Save puzzles
    localStorage.setItem(
      "dailyPuzzles",
      JSON.stringify(newPuzzles)
    );

    // Save today's date
    localStorage.setItem(
      "puzzleDate",
      today
    );

    return newPuzzles;
  };

  const [dailyPuzzles] = useState(getDailyPuzzles());

  const [currentIndex, setCurrentIndex] = useState(0);

  const [answer, setAnswer] = useState("");

  const [result, setResult] = useState("");

  const [time, setTime] = useState(0);

  const [showHint, setShowHint] = useState(false);

  const [isCompleted, setIsCompleted] = useState(false);

  const currentPuzzle = dailyPuzzles[currentIndex];

  // ⏱️ Timer
  useEffect(() => {

    if (isCompleted) return;

    const timer = setInterval(() => {

      setTime((prev) => prev + 1);

    }, 1000);

    return () => clearInterval(timer);

  }, [isCompleted]);

  // ✅ Check Answer
  const checkAnswer = () => {

    if (parseInt(answer) === currentPuzzle.ans) {

      if (currentIndex === dailyPuzzles.length - 1) {

        setResult("🎉 All puzzles completed!");

        setIsCompleted(true);

      } else {

        setCurrentIndex(currentIndex + 1);

        setAnswer("");

        setShowHint(false);

        setResult("");
      }

    } else {

      setResult("❌ Try Again!");
    }
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)"
      }}
    >

      {isCompleted && <Confetti />}

      <motion.div

        initial={{ opacity: 0, scale: 0.9 }}

        animate={{ opacity: 1, scale: 1 }}

        transition={{ duration: 0.5 }}

        style={{
          width: "380px",
          padding: "30px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          color: "white",
          textAlign: "center"
        }}
      >

        <h2>🔥 Daily Puzzle Challenge</h2>

        {!isCompleted ? (
          <>

            <p>
              Level {currentIndex + 1} / 5 |
              <b> {currentPuzzle.level}</b>
            </p>

            <h3>⏱️ Total Time: {time}s</h3>

            <p style={{ color: "#ddd" }}>
              Think logically before answering 🤔
            </p>

            <h3>{currentPuzzle.seq}</h3>

            <input
              type="number"
              placeholder="Enter your answer"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  checkAnswer();
                }
              }}
              style={{
                padding: "10px",
                width: "80%",
                borderRadius: "8px",
                border: "none",
                outline: "none"
              }}
            />

            <br /><br />

            <motion.button

              whileHover={{ scale: 1.1 }}

              whileTap={{ scale: 0.95 }}

              onClick={checkAnswer}

              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                backgroundColor: "#0a66c2",
                color: "white",
                border: "none",
                cursor: "pointer",
                marginRight: "10px"
              }}
            >
              Submit
            </motion.button>

            <motion.button

              whileHover={{ scale: 1.1 }}

              whileTap={{ scale: 0.95 }}

              onClick={() => setShowHint(true)}

              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                backgroundColor: "#ffc107",
                color: "black",
                border: "none",
                cursor: "pointer"
              }}
            >
              Hint 💡
            </motion.button>

            <h3>{result}</h3>

            {showHint && (
              <p style={{ color: "#ffd700" }}>
                💡 Hint: {currentPuzzle.hint}
              </p>
            )}

          </>
        ) : (
          <>
            <h2>🎉 All Puzzles Completed!</h2>

            <p style={{ fontSize: "18px", color: "#00ffcc" }}>
              🏁 Finished in {time} seconds
            </p>

            <p style={{ color: "#ddd" }}>
              Come back tomorrow for new challenges 🚀
            </p>
          </>
        )}

      </motion.div>

    </div>
  );
}

export default App;