const scoresDiv = document.getElementById("scores");

async function getScores() {
  try {
    const res = await fetch("https://www.thesportsdb.com/api/v1/json/3/eventspastleague.php?id=4387");
    const data = await res.json();

    scoresDiv.innerHTML = "";

    data.events.slice(0, 5).forEach(game => {
      const gameDiv = document.createElement("div");
      gameDiv.classList.add("game");

      gameDiv.innerHTML = `
        <h2>${game.strEvent}</h2>
        <p>${game.dateEvent} | ${game.strTime}</p>
        <p><strong>${game.intHomeScore}</strong> - <strong>${game.intAwayScore}</strong></p>
      `;

      scoresDiv.appendChild(gameDiv);
    });
  } catch (error) {
    scoresDiv.innerHTML = "Error loading scores.";
  }
}

getScores();