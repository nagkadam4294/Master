# TestCafe TypeScript Demo

A small UI automation project using TestCafe and TypeScript. It tests login behavior on [The Internet](https://the-internet.herokuapp.com/login), including a successful login and an invalid-password attempt.

## Requirements

- Node.js and npm
- Google Chrome installed
- Internet access to reach the test website

## Setup

Clone the repository, open a terminal in the project folder, and install dependencies:

```bash
npm ci
```

## Run the login tests

```bash
npm run test:login
```

The test command launches Google Chrome. To use a different browser supported by TestCafe, edit the `test:login` script in `package.json`.

## Project structure

```text
pages/       Page objects for the login and secure-area pages
tests/       TestCafe login tests
utils/       Shared test data and UI actions
```

## Tests included

- Logs in with valid credentials and checks that the secure area is displayed.
- Tries an invalid password and checks that login is rejected.

The credentials are sample credentials for the public demo site and should not be used for any other service.
