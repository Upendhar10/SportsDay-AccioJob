// ===================== GLOBALS ===================== //
let startEvent = document.getElementById("StartBtn");
let restartEvent = document.getElementById("RestartBtn");

let StatusLogArr = [];
let StatusLog = document.getElementById("StatusLog");

// ===================== UTILS ===================== //

// Safe log updater
function safeUpdateLog(message) {
  try {
    StatusLogArr.push(message);
    StatusLog.innerHTML = StatusLogArr.join("<br>");
  } catch (err) {
    console.error("Log update failed:", err);
  }
}

// Centralized error handler
function handleError(context, err) {
  console.error(`Error in ${context}:`, err);
  safeUpdateLog(`⚠️ Error occurred in ${context}. Check console for details.`);
}

// ===================== EVENT LISTENERS ===================== //
startEvent?.addEventListener("click", OpeningCeremony);
restartEvent?.addEventListener("click", RestartEvent);

// ===================== EVENTS ===================== //

// Restart Event
function RestartEvent() {
  try {
    StatusLogArr = [];
    StatusLog.innerHTML = "";
    setTimeout(() => OpeningCeremony(), 1000);
  } catch (err) {
    handleError("RestartEvent", err);
  }
}

// Opening Ceremony Event
function OpeningCeremony() {
  try {
    safeUpdateLog(" Sports Day started!");

    let TeamScores = { Red: 0, Blue: 0, Green: 0 };
    console.log("Initial Scores", TeamScores);

    setTimeout(() => Race100M(TeamScores), 1000);
  } catch (err) {
    handleError("OpeningCeremony", err);
  }
}

// Race100M Event
function Race100M(TeamScores) {
  try {
    safeUpdateLog("100M Race started...");

    let Race100Red = document.getElementById("Race100MRed");
    let Race100Blue = document.getElementById("Race100MBlue");
    let Race100Green = document.getElementById("Race100MGreen");

    if (!Race100Red || !Race100Blue || !Race100Green) {
      throw new Error("Race100M scoreboard elements not found");
    }

    // Initialize scoreboard
    Race100Red.innerText = TeamScores.Red;
    Race100Blue.innerText = TeamScores.Blue;
    Race100Green.innerText = TeamScores.Green;

    console.log("Before Race100M", TeamScores);

    setTimeout(() => {
      try {
        // Generate random times
        let times = {
          Red: Math.floor(Math.random() * 6) + 10, // 10–15
          Blue: Math.floor(Math.random() * 6) + 10,
          Green: Math.floor(Math.random() * 6) + 10,
        };

        // Winner = lowest time
        let winner = Object.keys(times).reduce((a, b) =>
          times[a] < times[b] ? a : b
        );

        // Update winner’s score
        TeamScores[winner] += 50;

        // Update scoreboard
        Race100Red.innerText = TeamScores.Red;
        Race100Blue.innerText = TeamScores.Blue;
        Race100Green.innerText = TeamScores.Green;

        safeUpdateLog(`🏆 ${winner} wins the 100M Race!`);
        console.log("After Race100M", TeamScores);

        setTimeout(() => LongJump(TeamScores), 1000);
      } catch (err) {
        handleError("Race100M async block", err);
      }
    }, 3000);
  } catch (err) {
    handleError("Race100M", err);
  }
}

// Long Jump Event
function LongJump(TeamScores) {
  try {
    safeUpdateLog("Long Jump started...");

    let LongJumpRed = document.getElementById("LongJumpRed");
    let LongJumpBlue = document.getElementById("LongJumpBlue");
    let LongJumpGreen = document.getElementById("LongJumpGreen");

    if (!LongJumpRed || !LongJumpBlue || !LongJumpGreen) {
      throw new Error("LongJump scoreboard elements not found");
    }

    LongJumpRed.innerText = TeamScores.Red;
    LongJumpBlue.innerText = TeamScores.Blue;
    LongJumpGreen.innerText = TeamScores.Green;

    console.log("Before LongJump", TeamScores);

    setTimeout(() => {
      try {
        let winner = ["Red", "Blue", "Green"][Math.floor(Math.random() * 3)];
        TeamScores[winner] += 50;

        LongJumpRed.innerText = TeamScores.Red;
        LongJumpBlue.innerText = TeamScores.Blue;
        LongJumpGreen.innerText = TeamScores.Green;

        safeUpdateLog(`🏆 ${winner} wins the Long Jump!`);
        console.log("After LongJump", TeamScores);

        setTimeout(() => HighJump(TeamScores), 2000);
      } catch (err) {
        handleError("LongJump async block", err);
      }
    }, 2000);
  } catch (err) {
    handleError("LongJump", err);
  }
}

// High Jump Event
function HighJump(TeamScores) {
  try {
    safeUpdateLog("High Jump started...");

    const HighJumpRed = document.getElementById("HighJumpRed");
    const HighJumpBlue = document.getElementById("HighJumpBlue");
    const HighJumpGreen = document.getElementById("HighJumpGreen");

    if (!HighJumpRed || !HighJumpBlue || !HighJumpGreen) {
      throw new Error("HighJump scoreboard elements not found");
    }

    // Initial update
    HighJumpRed.innerText = TeamScores.Red;
    HighJumpBlue.innerText = TeamScores.Blue;
    HighJumpGreen.innerText = TeamScores.Green;

    console.log("Before HighJump", TeamScores);

    setTimeout(() => {
      try {
        const userInput = prompt(
          "Who should be the Winner of High Jump (Red/Blue/Green):"
        );

        const winnerMap = { red: "Red", blue: "Blue", green: "Green" };
        const winnerKey = userInput?.trim().toLowerCase();

        if (!winnerKey || !winnerMap[winnerKey]) {
          // invalid input → no winner
          safeUpdateLog("⚠️ No valid winner in High Jump. Scores unchanged.");
        } else {
          // ✅ valid input
          let winner = winnerMap[winnerKey];
          TeamScores[winner] += 50;
          safeUpdateLog(`🏆 ${winner} is the winner of High Jump!`);
        }

        // Update scores
        HighJumpRed.innerText = TeamScores.Red;
        HighJumpBlue.innerText = TeamScores.Blue;
        HighJumpGreen.innerText = TeamScores.Green;

        console.log("After HighJump", TeamScores);

        setTimeout(() => AwardCeremony(TeamScores), 3000);
      } catch (err) {
        handleError("HighJump async block", err);
        // even on error, move forward safely
        setTimeout(() => AwardCeremony(TeamScores), 3000);
      }
    }, 2000);
  } catch (err) {
    handleError("HighJump", err);

    // still proceed
    setTimeout(() => AwardCeremony(TeamScores), 3000);
  }
}

// Award Ceremony Event
function AwardCeremony(TeamScores) {
  try {
    safeUpdateLog("🏅 Award Ceremony started...");

    let TotalScoreRed = document.getElementById("TotalScoreRed");
    let TotalScoreBlue = document.getElementById("TotalScoreBlue");
    let TotalScoreGreen = document.getElementById("TotalScoreGreen");

    if (!TotalScoreRed || !TotalScoreBlue || !TotalScoreGreen) {
      throw new Error("AwardCeremony scoreboard elements not found");
    }

    TotalScoreRed.innerText = TeamScores.Red;
    TotalScoreBlue.innerText = TeamScores.Blue;
    TotalScoreGreen.innerText = TeamScores.Green;

    let winner = "Draw";

    // checking for draw
    if (
      TeamScores.Red === TeamScores.Blue &&
      TeamScores.Red === TeamScores.Green
    ) {
      safeUpdateLog("🎉 Sports Day Draw!");
      winner = "Draw";
    } else {
      // Find winner
      winner = Object.keys(TeamScores).reduce((a, b) =>
        TeamScores[a] > TeamScores[b] ? a : b
      );
    }

    // Display results
    let Results = document.getElementById("Results");
    if (Results) {
      let displayResults = document.createElement("div");
      displayResults.innerHTML = `
    <p> Team Red Score : ${TeamScores.Red}</p>
    <p> Team Blue Score : ${TeamScores.Blue}</p>
    <p> Team Green Score : ${TeamScores.Green}</p>
    ${
      winner === "Draw"
        ? `<h3 style="color: #c1ee0eff; text-transform: uppercase">
             The Sports Day is a Draw!
           </h3>`
        : `<h3 style="color: #c1ee0eff; text-transform: uppercase">
             The winner is Team ${winner}!
           </h3>`
    }`;
      Results.appendChild(displayResults);
    }

    safeUpdateLog("🎉 Sports Day Completed!");
    console.log("After AwardCeremony", TeamScores);

    // After 3s → Reset everything
    setTimeout(() => {
      ClearResults();
    }, 3000);
  } catch (err) {
    handleError("AwardCeremony", err);
  }
}

// Clear Results
function ClearResults() {
  try {
    // Reset all scoreboard cells dynamically
    const teamColors = ["Red", "Blue", "Green"];
    const events = ["Race100M", "LongJump", "HighJump", "TotalScore"];

    events.forEach((event) => {
      teamColors.forEach((color) => {
        let cell = document.getElementById(`${event}${color}`);
        if (cell) {
          cell.innerText = "0";
        }
      });
    });

    // Clear Results section if exists
    const Results = document.getElementById("Results");
    if (Results) {
      Results.innerHTML = "";
    }

    // Reset StatusLog
    StatusLogArr = [];
    StatusLog.innerHTML = StatusLogArr.join("<br>");
    alert("Click on the Start button to start a new Sports Day!");
  } catch (err) {
    console.error("Error while clearing results:", err);
  }
}
