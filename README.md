# Selenium WebDriver - Dynamic Controls Automation

## Project Overview

This project automates two end-to-end test cases on the **Dynamic Controls** demo page using **JavaScript (Node.js)**, **Selenium WebDriver**, and **Mocha**.

- **Target Website:** https://the-internet.herokuapp.com/dynamic_controls

## Technologies Used

- **JavaScript** (Node.js, ES Modules)
- **Selenium WebDriver** (`selenium-webdriver` `^4.51.0`)
- **Mocha** (`^12.0.3`)
- **Node.js Assert** (`node:assert/strict`)
- **Google Chrome**

## Test Cases

All tests live in `tests/dynamicControls.test.js` under the `Dynamic Controls Automation` suite.

### Test 1: Remove the Checkbox (`should remove the checkbox successfully`)

1. Open the Dynamic Controls page in a fresh, maximized Chrome window.
2. Wait until the **Remove** button is enabled and click it.
3. Wait until the checkbox is removed from the DOM.
4. Wait until the `"It's gone!"` message appears.
5. Assert that the checkbox no longer exists and the message text matches `"It's gone!"`.

### Test 2: Enable the Text Field (`should enable the text field and enter a name`)

1. Open a fresh Dynamic Controls page in a new Chrome session.
2. Wait for the text input to appear and assert that it is initially disabled.
3. Wait until the **Enable** button is enabled and click it.
4. Wait until the text input becomes enabled.
5. Type the name (`Sanchita`) into the input field and assert that the entered value matches.
6. Wait for and assert that the `"It's enabled!"` message appears.

## Automation Features

- Explicit waits using `driver.wait()` and `until` conditions (`elementLocated`, `elementIsEnabled`, `elementTextIs`, and custom wait predicates)
- No hard-coded delays (no `driver.sleep()` or `setTimeout()`)
- Strict assertions via `node:assert/strict`
- Isolated browser session per test with Mocha `beforeEach` and automatic cleanup via `afterEach` (`driver.quit()`)
- 30-second test timeout configured in npm scripts (`--timeout 30000`)

## Project Structure

```text
selenium-dynamic-controls/
├── tests/
│   └── dynamicControls.test.js
├── screenshots/
│   └── tests-passed.png
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## How to Run

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (included with Node.js)
- Google Chrome

### Installation & Execution

1. Clone the repository:

   ```bash
   git clone https://github.com/Sanchita229/selenium-dynamic-controls.git
   cd selenium-dynamic-controls
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the test suite:

   ```bash
   npm test
   ```

   This executes:

   ```bash
   mocha tests/**/*.test.js --timeout 30000
   ```

## Test Execution Screenshot

![Both Selenium tests passed](screenshots/tests-passed.png)

## Test Results

- **Total Tests:** 2
- **Passed:** 2
- **Failed:** 0
- **Skipped:** 0

## Author

Sanchita
