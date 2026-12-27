# TestCafe TypeScript Demo

A small UI automation project using TestCafe and TypeScript. It tests login behavior on [The Internet](https://the-internet.herokuapp.com/login) and adds selected products to the cart on [SauceDemo](https://www.saucedemo.com/).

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

The test commands launch Google Chrome. To use a different browser supported by TestCafe, edit the scripts in `package.json`.

Run the SauceDemo cart test:

```bash
npm run test:saucedemo
```

## Project structure

```text
pages/       Page objects for login, inventory, cart, and secure-area pages
tests/       TestCafe login and cart tests
utils/       Shared test data and UI actions
```

## Tests included

- Logs in with valid credentials and checks that the secure area is displayed.
- Tries an invalid password and checks that login is rejected.
- Logs in to SauceDemo, adds four selected products, and checks their names and count in the cart.

The credentials are sample credentials for the public demo site and should not be used for any other service.
