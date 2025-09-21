import { useState, useCallback, useRef } from "react";
import { createEmptyGrid, generateDNA } from "./pattern";

export default function App() {
  const [rows, setRows] = useState(20);
  const [cols, setCols] = useState(12);
  const [shift, setShift] = useState(0);
  const [grid, setGrid] = useState(() => generateDNA(20, 12, 0));
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  // DNA step function (scroll effect)
  const runStep = useCallback(() => {
    setShift((s) => {
      const newShift = s + 1;
      setGrid(generateDNA(rows, cols, newShift));
      return newShift;
    });
  }, [rows, cols]);

  const handleStartStop = () => {
    if (running) {
      clearInterval(intervalRef.current);
      setRunning(false);
    } else {
      setRunning(true);
      intervalRef.current = setInterval(runStep, 500);
    }
  };

  const handleResize = () => {
    setGrid(generateDNA(rows, cols, shift));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>DNA Helix Animation</h1>

      <div style={{ marginBottom: 10 }}>
        Rows:{" "}
        <input
          type="number"
          value={rows}
          onChange={(e) => setRows(Number(e.target.value))}
          min={5}
        />
        Cols:{" "}
        <input
          type="number"
          value={cols}
          onChange={(e) => setCols(Number(e.target.value))}
          min={5}
        />
        <button onClick={handleResize}>Resize</button>
      </div>

      {/* DNA Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 20px)`, // ✅ fixed
        }}
      >
        {grid.map((row, i) =>
          row.map((col, j) => (
            <div
              key={`${i}-${j}`} // ✅ fixed
              style={{
                width: 20,
                height: 20,
                backgroundColor:
                  col === 0
                    ? "white"
                    : col === 1
                    ? "red"
                    : col === 2
                    ? "blue"
                    : "green",
                border: "solid 1px gray",
              }}
            />
          ))
        )}
      </div>

      <div style={{ marginTop: 10 }}>
        <button onClick={handleStartStop}>{running ? "Stop" : "Start"}</button>
        <button onClick={runStep}>Step</button>
        <button
          onClick={() => {
            setShift(0);
            setGrid(createEmptyGrid(rows, cols));
          }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
