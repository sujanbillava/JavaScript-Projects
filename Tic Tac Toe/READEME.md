# Tic Tac Toe (Mini Project 1)

## 1. HTML (`index.html`): the structure

The HTML creates the elements that the CSS styles and the JavaScript controls.

| Element | Class | Purpose |
|---|---|---|
| `<div>` | `mesg-con hide` | Popup container. Hidden at the start. Shown on win or draw. |
| `<p>` | `mesg` | Text inside the popup (winner or draw message). |
| `<button>` | `newbut` | "New Game" button inside the popup. |
| `<h1>` | | Game title. |
| `<div>` | `container` | Holds the 9 boxes (the board). |
| 9 x `<button>` | `box` | The nine cells of the board. |
| `<button>` | `reset` | Reset button under the board. |


## 2. CSS (`style.css`): the design

| Part | What it does |
|---|---|
| `*` | Removes the default margin and padding from every element. |
| `body` | Dark blue background, centered text, light text color. |
| `.page` | Uses flexbox to center the board on the screen. |
| `.container` | A square board (`60vmin`). `flex-wrap` and `gap` arrange the boxes in a 3 x 3 grid. |
| `.box` | Each cell is `18vmin` wide and tall, with rounded corners, a light background and big bold text. Three boxes plus the gaps fit in one row. |
| `.reset` | Red button with padding and rounded corners. |
| `.mesg-con` | Popup layout. Content is centered in a column with a gap. |
| `.hide` | `display: none`, which hides the popup. JavaScript adds or removes this class. |
| `.newbut` | Red New Game button. |


## 3. JavaScript (`javascript.js`): the game logic

### Step 1: Select elements

`document.querySelector` and `querySelectorAll` grab the popup, message, buttons and the 9 boxes.

### Step 2: Game variables

- `turnO`: `true` means it is O's turn, `false` means X's turn.
- `count`: how many boxes are filled (used to detect a draw).
- `winPattern`: the 8 winning combinations, using box numbers 0 to 8.

```
0 | 1 | 2
3 | 4 | 5
6 | 7 | 8
```

### Step 3: Functions

| Function | What it does |
|---|---|
| `disableBox()` | Locks all 9 boxes after the game ends. |
| `enableBox()` | Unlocks all boxes, clears the letters and removes the red color. |
| `showWinner(winner)` | Shows the winner message (red if X wins) and locks the board. |
| `showDraw()` | Shows the draw message in yellow and locks the board. |
| `checkWinner()` | Checks all 8 patterns. Returns `true` if someone won, otherwise `false`. |
| `resetgame()` | Sets O's turn, `count` to 0, clears the board and hides the popup. |

### Step 4: Event listeners

On every box click:

1. Write **O** or **X** (X is red) and switch the turn.
2. Disable the clicked box.
3. Add 1 to `count`.
4. Call `checkWinner()`.
5. If `count` is 9 and nobody won, call `showDraw()`.

The **New Game** and **Reset** buttons both call `resetgame()`.

### Flow of one click

```
Click box -> put O or X -> lock the box -> count + 1
          -> someone won?
               yes -> show winner popup
               no  -> are all 9 boxes filled?
                        yes -> show draw popup
                        no  -> game continues
```


## Features

- Two players (O and X)
- Red X
- Winner popup, with a red message when X wins
- Draw detection
- New Game and Reset buttons
- Responsive board