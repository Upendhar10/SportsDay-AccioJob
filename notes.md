# 🎯 Final End Product (Big Picture)

## 1. **UI (User Interface)**

Since this is a _console-first project_ (focus on callbacks, async, and logic), the UI can be minimal. But it helps to visualize:

- **Header** → “🏆 Sports Day Simulation”
- **Log Section** → Where event updates will appear (like: "Opening Ceremony Started", "Race Completed", etc.)
- **Scoreboard Section** → A simple table showing player scores after each event.
- **Results Announcement Section** → Shows the final results at the end.

👉 This means our HTML only needs:

```html
<header>Sports Day Simulation</header>
<div id="StatusControls">
  <section id="ControlBtns"></section>
  <section id="StatusLog"></section>
</div>
<div id="ScoreboardResults">
  <section id="Scoreboard"></section>
  <section id="Results"></section>
</div>
```

---

## 2. **Data Handling (Behind the Scenes)**

At the core, we’ll manage a **`score` object** that keeps track of each player's points.
Example structure:

```js
let TeamScores = {
  Red: 0,
  Blue: 0,
  Green: 0,
};
```

- **Opening Ceremony**: Initializes score object (all 0s).
- **Race100M**: After 3 sec → generates random times, ranks players, updates scores.
- **Long Jump**: After 2 sec → randomly picks a winner color, updates score.
- **High Jump**: Asks user via `prompt()` for input, updates score if valid.
- **Award Ceremony**: Sorts by scores, determines 1st, 2nd, 3rd, displays them.

👉 Think of it as a **relay race for data**:

```
Opening Ceremony → Race100M → Long Jump → High Jump → Award Ceremony
        score -------------> score ---------------> score
```

---

## 3. **End Experience (What Happens)**

Here’s how the simulation will “feel”:

1. **Opening Ceremony starts**

   - Log: "Opening Ceremony has started"
   - Scoreboard appears with all 0s.

2. **100M Race**

   - Wait 3 sec (simulating race).
   - Log: "Race completed, Red finished 1st"
   - Score updated.

3. **Long Jump**

   - Wait 2 sec.
   - Log: "Blue won the Long Jump"
   - Score updated.

4. **High Jump**

   - Prompt user: "Which color jumped the highest?"
   - If valid → update scores.
   - If invalid → log: "Invalid input" and move to next event.

5. **Award Ceremony**

   - Logs scores.
   - Declares winner.

---
