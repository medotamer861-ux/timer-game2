import { useEffect, useState } from "react";
import "./App.css";

function formatTime(ms) {
  return (ms / 1000).toFixed(2);
}

// الرقم السري المشترك لكل اللاعبين العاديين
function generateSecretTime() {
  return (Math.random() * 8 + 2).toFixed(2);
}

function App() {
  const [screen, setScreen] = useState("home");

  const [players, setPlayers] = useState([
    "Player 1",
    "Player 2",
    "Player 3",
    "Player 4",
  ]);

  const [imposter, setImposter] = useState(null);
  const [secretTime, setSecretTime] = useState(null);

  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [startTime, setStartTime] = useState(null);

  const [results, setResults] = useState([]);

  // =========================================
  // TIMER SPEED
  // =========================================

  // 1.0 = طبيعي
  // 0.7 = أبطأ شوية
  // 0.5 = أبطأ أكتر
  const TIMER_SPEED = 0.7;

  // =========================================
  // TIMER UPDATE
  // =========================================

  useEffect(() => {
    if (!timerRunning || startTime === null) return;

    const interval = setInterval(() => {
      const realElapsed = Date.now() - startTime;

      setElapsed(realElapsed * TIMER_SPEED);
    }, 20);

    return () => clearInterval(interval);
  }, [timerRunning, startTime]);

  // =========================================
  // HOME
  // =========================================

  function startSetup() {
    setScreen("setup");
  }

  function goHome() {
    setScreen("home");

    setImposter(null);
    setSecretTime(null);

    setCurrentPlayer(0);
    setRevealed(false);

    setTimerRunning(false);
    setElapsed(0);
    setStartTime(null);

    setResults([]);
  }

  // =========================================
  // PLAYERS
  // =========================================

  function addPlayer() {
    if (players.length >= 10) return;

    setPlayers((prev) => [
      ...prev,
      `Player ${prev.length + 1}`,
    ]);
  }

  function removePlayer(index) {
    if (players.length <= 3) return;

    setPlayers((prev) =>
      prev.filter((_, i) => i !== index)
    );
  }

  function updatePlayer(index, value) {
    setPlayers((prev) => {
      const copy = [...prev];
      copy[index] = value;
      return copy;
    });
  }

  // =========================================
  // START ROUND
  // =========================================

  function startRound() {
    // اختيار Imposter عشوائي
    const randomImposter = Math.floor(
      Math.random() * players.length
    );

    // رقم واحد فقط للجولة كلها
    const randomTime = generateSecretTime();

    setImposter(randomImposter);
    setSecretTime(randomTime);

    setCurrentPlayer(0);
    setRevealed(false);

    setTimerRunning(false);
    setElapsed(0);
    setStartTime(null);

    setResults([]);

    setScreen("reveal");
  }

  // =========================================
  // REVEAL
  // =========================================

  function revealRole() {
    setRevealed(true);
  }

  // =========================================
  // NEXT REVEAL PLAYER
  // =========================================

  function nextRevealPlayer() {
    if (currentPlayer < players.length - 1) {
      setCurrentPlayer((prev) => prev + 1);
      setRevealed(false);
    } else {
      setCurrentPlayer(0);

      setElapsed(0);
      setTimerRunning(false);
      setStartTime(null);

      setScreen("timerIntro");
    }
  }

  // =========================================
  // TIMER INTRO
  // =========================================

  function startTimerPhase() {
    setCurrentPlayer(0);

    setElapsed(0);
    setTimerRunning(false);
    setStartTime(null);

    setScreen("timer");
  }

  // =========================================
  // START TIMER
  // =========================================

  function startTimer() {
    setElapsed(0);
    setStartTime(Date.now());
    setTimerRunning(true);
  }

  // =========================================
  // STOP TIMER
  // =========================================

  function stopTimer() {
    if (startTime === null) return;

    const realElapsed = Date.now() - startTime;

    const finalTime =
      realElapsed * TIMER_SPEED;

    setElapsed(finalTime);
    setTimerRunning(false);

    setResults((prev) => [
      ...prev,
      {
        player: players[currentPlayer],
        time: finalTime,
      },
    ]);
  }

  // =========================================
  // NEXT TIMER PLAYER
  // =========================================

  function nextTimerPlayer() {
    if (currentPlayer < players.length - 1) {
      setCurrentPlayer((prev) => prev + 1);

      setElapsed(0);
      setTimerRunning(false);
      setStartTime(null);
    } else {
      setScreen("results");
    }
  }

  // =========================================
  // HOME SCREEN
  // =========================================

  if (screen === "home") {
    return (
      <div className="app">

        <div className="home-screen">

          <div className="brand">
            <div className="brand-light" />
            A7med's GAME
          </div>

          <div className="hero-device">

            <div className="device-top">
              A7MED'S GAME
            </div>

            <div className="game-name-display">
              A7med's
              <br />
              <span>GAME</span>
            </div>

            <div className="device-line" />

            <div className="device-status">
              READY
            </div>

          </div>

          <div className="home-title">
            A7med's
            <span> GAME</span>
          </div>

          <p className="home-description">
            Find the Imposter
            <br />
            and test your timing.
          </p>

          <button
            className="primary-button"
            onClick={startSetup}
          >
            START GAME
            <span>→</span>
          </button>

          <div className="home-info">
            <span>3–10 PLAYERS</span>
            <i />
            <span>TIME HIDE</span>
          </div>

        </div>

      </div>
    );
  }

  // =========================================
  // SETUP SCREEN
  // =========================================

  if (screen === "setup") {
    return (
      <div className="app">

        <div className="setup-screen">

          <header className="page-header">

            <button
              className="icon-button"
              onClick={goHome}
            >
              ←
            </button>

            <div className="header-logo">
              A7med's <span>GAME</span>
            </div>

            <div className="player-number">
              {players.length}/10
            </div>

          </header>

          <section className="setup-section">

            <div className="section-label">
              GAME SETUP
            </div>

            <h1>Players</h1>

            <p className="section-description">
              Add everyone playing this round.
            </p>

            <div className="players-list">

              {players.map((player, index) => (
                <div
                  className="player-input-row"
                  key={index}
                >

                  <div className="player-index">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <input
                    value={player}
                    maxLength={20}
                    onChange={(e) =>
                      updatePlayer(
                        index,
                        e.target.value
                      )
                    }
                  />

                  {players.length > 3 && (
                    <button
                      className="delete-button"
                      onClick={() =>
                        removePlayer(index)
                      }
                    >
                      ×
                    </button>
                  )}

                </div>
              ))}

            </div>

            <button
              className="add-button"
              onClick={addPlayer}
              disabled={players.length >= 10}
            >
              + ADD PLAYER
            </button>

          </section>

          <section className="settings-box">

            <div className="section-label">
              RULES
            </div>

            <div className="rule">
              <span>PLAYERS</span>
              <strong>3–10</strong>
            </div>

            <div className="rule">
              <span>IMPOSTERS</span>
              <strong>1</strong>
            </div>

            <div className="rule">
              <span>SECRET TIME</span>
              <strong>ONE NUMBER</strong>
            </div>

          </section>

          <button
            className="full-button"
            onClick={startRound}
          >
            START ROUND
            <span>→</span>
          </button>

        </div>

      </div>
    );
  }

  // =========================================
  // REVEAL SCREEN
  // =========================================

  if (screen === "reveal") {

    const isImposter =
      currentPlayer === imposter;

    return (
      <div className="app">

        <div className="roles-screen">

          <div className="role-progress">
            <span>
              {currentPlayer + 1}
            </span>
            /{players.length}
          </div>

          <div className="pass-phone">
            PLAYER {currentPlayer + 1}
          </div>

          <h1>
            {players[currentPlayer]}
          </h1>

          <p className="private-text">
            Make sure nobody else
            <br />
            can see your screen.
          </p>

          {!revealed && (
            <button
              className="secret-card"
              onClick={revealRole}
            >

              <div className="secret-icon">
                ?
              </div>

              <strong>
                TAP TO REVEAL
              </strong>

              <small>
                Your role is secret
              </small>

            </button>
          )}

          {revealed && (
            <div
              className={
                isImposter
                  ? "role-card imposter"
                  : "role-card normal"
              }
            >

              {isImposter ? (
                <>
                  <div className="imposter-warning">
                    YOU ARE
                  </div>

                  <div className="imposter-text">
                    IMPOSTER
                  </div>

                  <div className="red-divider" />

                  <p>
                    You don't know
                    <br />
                    the secret time.
                  </p>
                </>
              ) : (
                <>
                  <div className="your-time">
                    YOUR TIME
                  </div>

                  <div className="secret-time-number">
                    {secretTime}
                  </div>

                  <div className="green-divider" />

                  <p>
                    Remember this number.
                    <br />
                    You will need it later.
                  </p>
                </>
              )}

              <button
                className="role-next"
                onClick={nextRevealPlayer}
              >
                {currentPlayer === players.length - 1
                  ? "START TIMER"
                  : "NEXT PLAYER"}

                <span>→</span>
              </button>

            </div>
          )}

        </div>

      </div>
    );
  }

  // =========================================
  // TIMER INTRO
  // =========================================

  if (screen === "timerIntro") {
    return (
      <div className="app">

        <div className="timer-intro">

          <div className="result-brand">
            A7med's <span>GAME</span>
          </div>

          <div className="timer-icon">
            ⏱
          </div>

          <div className="section-label">
            EVERYONE READY?
          </div>

          <h1>
            TIME
          </h1>

          <p>
            Each player gets one turn.
            <br />
            Start the timer and stop it
            <br />
            when you think it's right.
          </p>

          <button
            className="primary-button"
            onClick={startTimerPhase}
          >
            START
            <span>→</span>
          </button>

        </div>

      </div>
    );
  }

  // =========================================
  // TIMER SCREEN
  // =========================================

  if (screen === "timer") {

    const finished =
      !timerRunning && elapsed > 0;

    return (
      <div className="app">

        <div className="timer-screen">

          <div className="role-progress">
            <span>
              {currentPlayer + 1}
            </span>
            /{players.length}
          </div>

          <div className="pass-phone">
            PLAYER {currentPlayer + 1}
          </div>

          <h1>
            {players[currentPlayer]}
          </h1>

          <div
            className={
              timerRunning
                ? "big-timer running"
                : "big-timer"
            }
          >
            {formatTime(elapsed)}
          </div>

          {!finished && !timerRunning && (
            <button
              className="big-start-button"
              onClick={startTimer}
            >
              START
              <span>▶</span>
            </button>
          )}

          {timerRunning && (
            <button
              className="big-stop-button"
              onClick={stopTimer}
            >
              STOP
              <span>■</span>
            </button>
          )}

          {finished && (
            <>
              <div className="timer-stopped">
                TIMER STOPPED
              </div>

              <button
                className="role-next"
                onClick={nextTimerPlayer}
              >
                {currentPlayer === players.length - 1
                  ? "SHOW RESULTS"
                  : "NEXT PLAYER"}

                <span>→</span>
              </button>
            </>
          )}

        </div>

      </div>
    );
  }

  // =========================================
  // RESULTS SCREEN
  // =========================================

  if (screen === "results") {
    return (
      <div className="app">

        <div className="result-screen">

          <div className="result-brand">
            A7med's <span>GAME</span>
          </div>

          <div className="result-check">
            ✓
          </div>

          <div className="result-label">
            ROUND COMPLETE
          </div>

          <h1>RESULTS</h1>

          <p>
            Everyone has finished.
          </p>

          {/* الرقم السري الأصلي */}
          <div className="secret-result-time">

            <span>
              SECRET TIME
            </span>

            <strong>
              {secretTime}s
            </strong>

          </div>

          {/* نتائج اللاعبين */}
          <div className="results-list">

            {results.map((result, index) => (
              <div
                className={
                  index === imposter
                    ? "result-player imposter-result"
                    : "result-player"
                }
                key={index}
              >

                <div className="result-player-info">

                  <div className="result-player-name">

                    <span className="result-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>
                      {result.player}
                    </strong>

                    {index === imposter && (
                      <small>
                        IMPOSTER
                      </small>
                    )}

                  </div>

                  {/* وقت اللاعب تحت اسمه */}
                  <div className="player-result-time">
                    {formatTime(result.time)}s
                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* كشف الـImposter */}
          <div className="imposter-result-card">

            <div className="result-small">
              THE IMPOSTER
            </div>

            <div className="result-name">
              {players[imposter]}
            </div>

          </div>

          <button
            className="primary-button"
            onClick={startRound}
          >
            NEW ROUND
            <span>↻</span>
          </button>

          <button
            className="secondary-button"
            onClick={goHome}
          >
            BACK TO HOME
          </button>

        </div>

      </div>
    );
  }

  return null;
}

export default App;