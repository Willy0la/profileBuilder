# KodeKamp Track 1 Assessment

## About

- **Name:** Adenuga Willy
- **Track:** React


```bash
node profileBuilder.js
```
---

# Project Structure

```bash
project/
│
├── profileBuilder.js    # Main file containing all 7 steps
└── README.md            # Project documentation
└── termsnap.png           # screenshot
```

---

# How to Run

## Prerequisites

Make sure you have Node.js installed.

```bash
node --version
```

Recommended version:

```bash
v14 or higher
```

## Run the Project

```bash
node profileBuilder.js
```

The application executes all 7 steps and prints the results directly to the console.

---

# Project Overview

This project demonstrates the use of modern JavaScript ES6+ features to manage and manipulate developer profile data while maintaining immutability and clean coding practices.

---

# Step 1 — Profile Cards

The `buildProfileCard` function generates formatted developer profile cards using modern JavaScript features.

## Features Implemented

- Used destructuring in function parameters to extract:
  - `name`
  - `track`
  - `skills`
  - `projects`
  - `isAvailable`
  - `mentor`

- Used a ternary operator to display developer availability:
  - `"Available"`
  - `"Not Available"`

- Used optional chaining (`?.`) and nullish coalescing (`??`) to safely access mentor information

- Checked if the skills array is empty before displaying skills

- Used template literals for multiline formatting

- Used `.map()` to generate profile cards for all developers

## Sample Output

```bash
****************************************
Name: Amara Johnson
Track: Frontend
Skills: HTML, CSS, JavaScript, React
Projects Completed: 8
Ongoing Projects: 2
Status: Available
Mentor: Sarah Chen
****************************************
```

---

# Step 2 — Unique Skills Pool

All developer skills were collected into a single array and duplicates were removed to create a unique skills pool.

## Features Implemented

- Used `.flatMap()` to gather all skills
- Used `new Set()` to remove duplicates
- Used spread operator (`...`) to convert the set back into an array
- Used `.sort()` to arrange skills alphabetically

## Expected Result

```bash
****************************************
UNIQUE SKILLS
****************************************

[
  'CSS',
  'Dart',
  'Django',
  'Express',
  'Flutter',
  'GraphQL',
  'HTML',
  'JavaScript',
  'MongoDB',
  'Node.js',
  'Python',
  'React',
  'SQL',
  'TypeScript',
  'Vue'
]
```

---

# Step 3 — Track Summary

A summary was generated for each developer track showing:
- Total developers
- Available developers
- Total completed projects

## Features Implemented

- Used `.map()`, `Set`, and spread operator to generate unique track names
- Used `.filter()` to group developers by track
- Used `.reduce()` to calculate completed projects
- Used `.map()` to generate formatted summaries

## Expected Result

```bash
****************************************
Track: Frontend
Total Developers: 3
Available Developers: 2
Completed Projects: 18
****************************************

****************************************
Track: Backend
Total Developers: 2
Available Developers: 1
Completed Projects: 12
****************************************

****************************************
Track: Mobile
Total Developers: 1
Available Developers: 1
Completed Projects: 3
****************************************
```

---

# Step 4 — Add a New Developer

The `addDeveloper` function was created to add a new developer without mutating the original array.

## Features Implemented

- Accepted:
  - Existing developers array
  - New developer object

- Used spread operator (`...`) to create a new array

- Maintained immutability by avoiding direct mutation methods like `.push()`

## Expected Result

```bash
Original Length: 6
New Length: 7
```

This confirms:
- The original array remained unchanged
- A new updated array was successfully created

---

# Step 5 — Update a Developer

The `updateDeveloper` function updates a developer’s information without mutating the original array or objects.

## Features Implemented

- Accepted:
  - Developers array
  - Developer ID
  - Updates object

- Used `.map()` to locate the matching developer

- Used object spread syntax:

```javascript
{ ...developer, ...updates }
```

- Preserved immutability throughout the update process

## Developer Update Performed

Updated Emeka (`id: 4`) by:
- Adding new skills
- Updating availability status

## Expected Result

```javascript
{
  id: 4,
  name: 'Emeka Nwosu',
  track: 'Mobile',
  skills: ['Dart', 'Flutter', 'Firebase'],
  projects: { completed: 3, ongoing: 1 },
  isAvailable: false,
  mentor: {
    name: 'Femi Adeyemi',
    specialty: 'Mobile Architecture'
  }
}
```

---

# Step 6 — Mentor Workload

A mentor workload summary was generated to calculate how many developers are assigned to each mentor.

## Features Implemented

- Used `.reduce()` to build the mentor summary object
- Used optional chaining (`mentor?.name`) for safe property access
- Used nullish coalescing (`??`) to group developers without mentors under `"Unassigned"`

## Expected Result

```javascript
{
  'Sarah Chen': 2,
  'James Udo': 1,
  'Femi Adeyemi': 1,
  Unassigned: 2
}
```

---

# Step 7 — Experience Ranking

Developers were ranked based on their total number of completed and ongoing projects.

## Features Implemented

- Created a copy of the developers array before sorting
- Used destructuring inside `.sort()`
- Calculated total experience using:

```javascript
completed + ongoing
```

- Sorted developers in descending order
- Used `.map()` to generate a ranking list
- Used conditional rendering for top rankings

## Expected Result

```bash
🥇 1. Chidi Okafor
Total Projects: 8

🥈 2. Amara Johnson
Total Projects: 10

🥉 3. Zara Ahmed
Total Projects: 9

4. Fatima Hassan
Total Projects: 11

5. Emeka Nwosu
Total Projects: 4

6. Grace Eze
Total Projects: 0
```

---

# JavaScript Concepts Used

The project was implemented using modern JavaScript ES6+ best practices.

## Concepts Applied

- `const` and `let`
- Arrow functions
- Template literals
- Destructuring
- Optional chaining (`?.`)
- Nullish coalescing (`??`)
- Spread operator (`...`)
- Array methods:
  - `.map()`
  - `.filter()`
  - `.reduce()`
  - `.sort()`
  - `.flatMap()`

---

# Immutability Practices

The project maintains immutability throughout all operations.

## Implemented Practices

- Original arrays were never mutated
- Original objects were never directly modified
- Used array copying and object merging patterns
- Avoided mutation methods like `.push()`

---

# Final Notes

- The project successfully executes all 7 required tasks
- All outputs are printed cleanly to the console
- The solution follows modern JavaScript development standards and clean code principles

## Run Command

```bash
node profileBuilder.js
```