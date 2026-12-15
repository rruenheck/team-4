# team-4

|---------|--------------|-----------|----------------|----------------|
| Name | Ray Ruenheck | Dylan Liu | Artemisia Li | Jackson Seely |
|---------|--------------|-----------|----------------|----------------|
| Github | rruenheck | T5auce | Artemisia1223 | jacksonSeely |
|---------|--------------|-----------|----------------|----------------|

- Working Agreement
  - communication will be done on discord
  - done means that it passes a review from atleast one teammate
  - disagreements will be put to a vote and then a coinflip if the vote is a tie

- project
  - We are going to make a game
  - it is interesting becaues it is visual and interactive
  - it serves the purpose of entertainment

## Setup, Run, and Test

ALL commands below should be run from the project root in the official CS326 course dev-container terminal.

### Environment Variables

copy .env.example to .env

1. MONGODB_URI= set in .env.example
   - MongoDB connection string read in db.js
   - if missing db.js throws and server wont start

2. SESSION_SECRET= run node -e paste output
   - signs the session cookie in server.js
   - if missing warning at start and errors once logged in
3. NODE_ENV=development
   - When its in production, the session cookie is https-only
   - if missing its treated as not production, so cookies work over http on localhost

### First-Time Setup

1. Clone the repository and open it in the course dev container (if not automatic, then reopen in `Gantry` dev-container)
2. Confirm Node.js and npm are available:
   `node --version`
   `npm --version`
3. Install the project dependencies:
   `npm install`
4. Create the local environment file:
   `cp .env.example .env`
5. Generate a secure session secret:
   `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
6. Replace "change-me-to-secret" in `.env` with the previously generated value. Keep the provided `MONGODB_URI` (uses the course container's `mongo` service)
7. Start MongoDB:
   `dc-up mongo`
8. Create or Update the seeded administrator account:
   `npm run seed`
9. Run the application
   `npm start`
10. Visit `http://localhost:3000`
    The server should report that MongoDB connected successfully and that the server is running on port 3000 (stop with `Ctrl+C`)

### Use the Application

1. Open `http://localhost:3000` (if stopped server, run `npm start` again)
2. Select **Register** and enter:
   - An email Address
   - A password
   - The same password in the confirmation field
3. After receiving the registration-success message, go to **Login**
4. A successful login opens the **My Pet** game page.
5. Click the pet to earn one point and one coin. The pet changes appearance as it reaches new growth stages.
6. Use coins to purchase accessories from the **Shop**.
7. Purchased items appear in the player navigation bar. Select an item to equip it; select the equipped item again to remove it.
8. Open **Account** to view the account information or change the display name.
9. Select **Log out** when finished. Protected pages such as `/game` and `/account` require the user to log in.
10. Use `Ctrl+C` to end the session.

### Use the Admin features

Running `npm run seed` creates or updates the default administrator account:

- Email: `admin@example.com`
- Password: `team4!`

1. Log in using the seeded administrator credentials (above).
2. The game page displays a **Users** sidebar for administrators only.
3. Select **Ban** beside another account to prevent that account from logging in.
4. The button changes to **Unban**, selecting it will restore login access.
5. Admins cannot ban their own accounts. They can ban or unban other admins.
6. Attempting to log in with a banned account returns `This account has been banned`

- Banning is currently checked during login. A user who already has an active session is not immediately logged out.
- To promote an existing registered account from the course dev-container terminal, ensure MongoDB is running and use:
  `npm run create-admin -- user@example.com`

(account must already be registered)

### Run Automated Tests

After installing the dependencies, run:
`npm test`

expected results:

- 3 passing test suites
- 18 passing tests

The suites cover:

- auth.test.js: registration, password hashing, login validation, and banned-account rejection
- acc.test.js: account lookup, name-update authorization, and administrator ban permissions
- game.test.js: pet progression, currency, purchases, and item ownership

The server and MongoDB do not need to be running to test, as they are service layer unit tests that mock the repository and bcrypt (when applicable)

### Manual Test Verification

Start MongoDB and the server before performing these tests.

#### Health Check

- run this command in the terminal
  `curl -i http://localhost:3000/health`

- expected results: HTTP 200, a JSON content type and `{"status":"ok"}`

#### Registration and Login

- Register a new account with matching password fields.
- Register the same email again; expect Email already registered.
- Submit mismatched passwords; expect Passwords do not match.
- Log in with an unknown email; expect Email not registered.
- Log in with an incorrect password; expect Invalid password.
- Log in with valid credentials; expect a redirect to /game.
- Using browser developer tools, temporarily remove the `required` attribute and submit a blank email or password; expect `Email and password required`.
- Restart the server and log in again to confirm the account persisted in MongoDB.

#### Session and Account Authorization

- Log out and confirm that the browser returns `/login`.
- Visit `/account` or `/game` while logged out; expect a redirect to `/login`.
- Change your own display name and confirm it is saved.
- Using browser developer tools, change the account-update form's ID:
  - A nonexistent account ID should return `Account not found`.
  - Another real user's ID should return `You cannot edit another person's account`.

#### Admin Commands

Ensure MongoDB is running before testing these commands.

- Run `npm run create-admin --` without an email, expected response: `Could not create admin. Format: npm run create-admin -- <email>`
- Run `npm run create-admin -- unregistered@example.com`, expected response: `Account not found, register this email first.`
- Run `npm run create-admin -- user@example.com` using a registered account, expected response: `Admin access granted to user@example.com`

#### Game

- Click the pet and confirm that points and coins each increase by one.
- Continue clicking and confirm that the pet changes at growth milestones.
- Purchase an affordable item and confirm that coins are deducted.
- Confirm that the purchased item appears in the owned-items navigation.
- Equip the item, then select it again to remove it.
- Attempt to purchase an item without enough coins, expected response `Not enough coins`.

#### Accessibility

- Navigate the pages using only the keyboard.
- Confirm that links, inputs, and buttons have visible focus indicators.
- Submit invalid registration data and confirm that the result message receives focus.
- Confirm that every form input has a visible label.

### Development and Database Commands

#### Rebuild the Stylesheet

The compiled stylesheet is already included. Rebuild it after changing `src/input.css` or Tailwind classes in the views:
`npm run build:css`

#### Inspect MongoDB

With the MongoDB service running, connect using:
`mongosh "mongodb://dev:devpassword@mongo:27017/devdb?authSource=admin"`

- We use the `user` database. Select it with:
  `use user`
- To inspect the stored accounts without displaying password hashes:
  `db.users.find({}, {name: 1, email: 1, role: 1, banned: 1, points: 1, money: 1})`

## Sprint 1 Update

- project
  - This project is a game that will have pets who are able to be customized and leveled up by feeding them.

- changes
  - Initialized server file and Express.
  - Added views folder, account page, and a homepage route.
  - Updated README

- why
  - Gives visitors an updated “Welcome” to the homepage and allows visitors to view their account page.

- verify
  - Clone the repository.
  - Confirm that you have installed the project's dependencies, including Express in “pachage.json” file with “npm install”.
  - Then, start the server with node server.js and visit http://localhost:3000 to confirm the homepage and then visit http://localhost:3000/account.
  - The homepage and account page should load with no console errors.

## Sprint 2 Update

- project
  - This project is a game that will have pets who are able to be customized and leveled up by feeding them.

- changes
  - added controller, public, repository, routes, and service folders;
    - added auth.js within each of those folders.
  - Added db.js.
  - added login.ejs and register.ejs to views folder.
  - updated home.ejs in views folder.
  - Updated AI disclosures and README, server.js, package.json, package-lock.json amd style.css (in public).
  - added user "Log in" and "Registration" features split into 4 layers: routes, controller, service, and repository.
  - connect to MongoDB
  - added login page and register page.
  - updated css style for html page views.

- why
  - additions made to implement the added user "Log in" and "Registration" features.
  - also added views and css so end user can see a page to interact with for the home, log in, and registration.
  - User "Log in" and "Registration" added for end users to either sign into an existing account or register a new account.

## System Diagram

```

Browser
|-- session cookie
|
v
server.js
|-- db.js
|-- connectToMongoDB --> Mongoose / MongoDB
|
|-- middleware
|-- express.json()
|-- express.urlencoded()
|-- express.static --> public/(style.css, game.js, assets/)
|-- express-session
|
|-- GET / --> redirect to /home
|-- GET /home --> views/home.ejs
|
|-- routes/health.js
|-- GET /health --> JSON {status: "ok"} (public)
|
|-- routes/auth.js
| |-- GET /login --> views/login.ejs
| |-- GET /register --> views/register.ejs
| |-- POST /login
| |-- POST /register
|-- POST /logout
|-- requireLogin --> logoutUser
| |
| v
| controller/auth.js
| |-- loginUser
|-- regenerates session and saves userId
|-- registerUser
| |-- views/partials/register-message.ejs
|-- logoutUser
|-- destroys session, clears cookie, redirects to /login
| |
v
| service/auth.js <--> bcrypt
|-- login --> verifies password
|-- register --> validates password confirmation and hashes password
| |
| v
| repository/user.js
|
|-- routes/account.js
|-- middleware/requireLogin.js
|-- GET /account
|-- requireLogin --> showAccount
|-- POST /account/:id/name
|-- requireLogin --> updateAccName
|-- PATCH /account/:id/admin
|-- requireLogin --> makeAdmin
|-- PATCH /admin/users/:id/ban
|-- requireLogin --> banUser
|-- PATCH /admin/users/:id/unban
|-- requireLogin --> unbanUser
|
v
controller/account.js
|-- showAccount --> views/account.ejs
|-- updateAccName
|-- makeAdmin
|-- banUser / unbanUser
|-- HTMX --> views/partials/user-row.ejs
|-- other requests --> JSON
|
v
service/account.js
|-- getAccount --> user.findById
|-- updateName --> isOwnerOrAdmin (403 if unauthorized), user.updateById
|-- makeAdmin --> isAdmin (403 if unauthorized), user.updateById (role.admin=true)
|-- listUsers --> admin-only user list
|-- setBanned --> admin check, prevents self-ban, user.updateById
|-- isOwnerOrAdmin
|-- check account ownership
|-- else calls isAdmin
|-- isAdmin
|-- checks role.admin === true
|
v
repository/user.js
|
|-- routes/game.js
|-- all routes use middleware/requireLogin.js
|-- GET /game --> showGame
|-- POST /game/click --> clickPet
|-- POST /game/buy/:itemId --> buyItem
|-- POST /game/wield/:itemId --> wieldItem
|
v
controller/game.js
|-- showGame --> views/game.ejs
|-- clickPet --> JSON (points, money, stage, remaining)
|-- buyItem --> 204 response
|-- wieldItem --> 204 response
|
v
service/game.js
|-- getGame, clickPet, buyItem, wieldItem
|-- getGame --> service/account.js (getAccount, listUsers for admins)
|-- data/game.js --> pet stages, shop items, growth calculations
|
v
repository/user.js

|-- error-handling middleware
|-- err.status or 500
|-- HTMX request --> views/partials/register-message.ejs
|-- other requests --> JSON {error: message}

repository/user.js
(findUser, findById, getAll, create,
updateById, removeById)
|
v
Mongoose User model
|-- identity: name, email (required/unique), passwordHash (required)
|-- permissions: role.member, role.admin, banned
|-- game state: points, money, inventory[], wielded
|
v
MongoDB "users" collection

express-session
|-- session cookie
|-- req.session.userId

__tests__/ (Jest)
|-- auth.test.js
| |-- tests --> service/auth.js
| |-- mocks --> repository/user.js
| |-- mocks --> bcrypt
|
|-- acc.test.js
| |-- tests --> service/account.js
| |-- mocks --> repository/user.js
|
|-- game.test.js
|-- tests --> service/game.js
|-- mocks --> repository/user.js

```

### Design Decisions

Sprint 2

- Dylan
  - I chose to implement the authentication routes in a separate file under the routes folder. The other acceptable method would have been to add them to the server file, but I chose to refrain from this in order to promote long-term readability and modularity practices. As our application grows, it will become extremely important that we separate behavior into multiple files, so that they become easier to find and the file navigation is more intuitive. This also supports the structure of a layered architecture, as each layer is meant to handle different responsibilities without interfering or having knowledge of the others.

- Jackson
- One decision I made was to add the login feature onto the same layers as our registration feature which kept things easier to navigate and grouped them by responsibility. An alternative would have been to use separate folders for each feature, which would have been a perfectly valid approach. But for the scope and current state of the project (only login and registration features implemented), grouping the features together right now makes more sense for ease of use for our team. Although we can switch to the alternative in the future if the scope expands significantly further for those features. I also chose to add another check to the login feature in our service folder that checks if the password is correct or not rather than using the (!savedUser) function. A credible alternative would have been to use that "if (!savedUser)" function to check both, but this would have made it impossible for the end user to tell whether it was the password being wrong or the email not being valid. This helps the end user understand that first whether the email is valid or not, then checks if the password is correct as well so an end user can only see the incorrect password if their email was valid.

- Artemisia
  - I choose to use fetch() for the login and registration page. Since if I use the HTML form to display, our backend returns JSON and users will see the raw JSON which is not good looking and lack of feedback for them. Using fetch() will allow them to stay at the same page while get useful and clear responce of success or error messages.

- Ray
  - One design decision I made was to store our data in MongoDB rather than a local file. MongoDB handles concurrent writes safely, lets us query and update individual documents without loading everything, and keeps the data persistent independent of the app server. The alternative was a local .json file that we read and write with fs. That would be simpler, since it needs no database setup and the data is easy to inspect and reset, but it doesn’t handle simultaneous writes well and doesn’t scale past a small dataset which is why I ultimately went with MongoDB.

## Sprint 3

- Ray's changes
  - Switched the user repository from the MongoDB driver to Mongoose
  - Added a User schema with email and passwordHash marked required: true and email set to unique
  - Repository exports findUser, findById, getAll, create, updateById and removeById, all are calling Mongoose model method

  - How to test
    - npm install
    - npm test
    - start the app and register a new user, this will save and show a success message, same email will reject
    - login with that created user and it will load your info.

- changes
  - the registration submission now uses HTMX, allowing the submission messages to be returned by the server as an HTML fragment and swapped into #message, replacing the hand-written fetch() and DOM update.
  - added jest tests for every business rule in the service layer.
  - added MongoDB operations for user data. POST /register creates users, POST /login and GET /account read user data, and POST /account/:id/name updates user names.
  - updated home, login, register, and account pages with Tailwind CSS for different screen sizes. Use browser DevTools to check mobile and desktop views. Run npm run build:css to rebuild the CSS.

- why:
  - HTMX fits the registration behavior well and is more manageable than the hand-written fetch()
  - test everybusiness rule in the service layer without a live database connection

verify:

- Jest tests
  - install dependencies with 'npm install'
  - run 'npm test' in the terminal with an expected result of 1 passing suite and 9 passing tests
  - in the devcontainer's terminal, verify the tests also pass with database URL variables unset with 'env -u MONGO_URL -u MONGODB_URI npm test'

### Design Decisions

- Dylan
  - I chose to convert the registration submission to HTMX rather than the login submission. Registration fits HTMX's pattern better as the result is just a success or error message swapped into the same page. This means the server can return a small HTML fragment and the hand-written fetch() and DOM update can be removed, and so there is less code to maintain and fewer places for bugs. I chose registration over login because its result is just a message swapped into the same page, while a successful login redirects to /account and would need extra handling such as an HX-Redirect header.

- Jackson
  - One design decision I made was to mock the bcrypt and hashing test to remain consistent with the other tests as well as focusing on the service business rule. We also mock it because we can control the password comparison resullt and test our logion logic directly. A reasonable alternative that could be taken would be to use real bcrypt to test by generating a hash for a known password, use the mock repository, and attempt a login with a different password because the mock doesn't explicitly prove that bcyrpt is actually comparing the passwords correctly. The reason for mocking the bcrypt is because it is faster than actually testing a real bcrypt which is purposefully slower.

- Ray
  - This sprint I switched our user repository from the plain MongoDB driver to Mongoose. We could have kept the driver, since it already worked. I picked Mongoose because the schema checks that every user has an email and a password hash before it gets saved. The driver saved anything we gave it. Mongoose blocks records like that, and making email unique stops two accounts from using the same email. Keeping the driver would have meant doing all those checks by hand in the service. The cost was one more package, and Mongoose quietly drops fields that aren’t in the schema.

- Artemisia
  - I choose to use Tailwind css to style four pages, home, login, register, account. An alternative could be the traditional CSS. Tailwind allows me to use responsive utility classes directly in the EJS files, so these four pages can adjust to different screen sizes without writing separate media queries for each page. However, it will make the ejs files harder to read since it adds a lot of long class attributes. If I choose to use the traditional CSS, I need to write more CSS rules to keep the styling consistent for all four pages.

## Sprint-4

- ## How to make an admin account
  - make an initial admin through mongo db, only and admin can make a non admin an admin
  - npm start
  - log in as an admin
  - curl -c cookies.txt -X POST localhost:3000/login \
    -H "Content-Type: application/json" \
    -d '{"email":"<admin-email>","password":"<password>"}'
  - curl -b cookies.txt -X PATCH localhost:3000/account/<target-user-id>/admin

- Ray's changes
- Added role field to the User model, this field is an Object that contains
  two fields, member: String and admin: String

- Dylan's changes
  - Updating names in the account page now checks for the proper owner and also utilizes the roles to give admins special permission to also change the field
  - When the user attempts to update the name using a valid user id that is not the account owner or an admin it rejects with 403
  - When the user attempts to update the name using an invalid user id it rejects with 404

- Artemisia's changes
- Change the color for error and success message
- Added role="alert" to the error message and updated the error styling to use the message error class.
- Added tabindex="-1" to the result message and an HTMX event listener to move focus to the message after a submission.

- Jackson changes
- Added password confirmation during registration
- Added server-side validation for mismatched passwords
- added a public GET/health endpoint
- updated system diagram

test:

- Confirmed mismatched passwords are rejected with npm test run
- Confirmed GET/health returns 200 with Content-Type: application/json and `{"status":"ok"}' with curl -i localhost:3000/health

## Accessibility Audit

- I tested the accessibility for Home, Login, Register and Account page. I first checked the keyboard only navigation. All buttons, links and input fields can be accessed with Tab, Enter also works well.
  For the second part, I improved the accessibility by letting the focus land to the input field when there’s an input error. For example, if the user enters “aaa” in the Email input field and pressed Login, the focus will back to the input field of Email and an error message will occur since this is not a valid email address.
  Every input has a real label. Yes, there’re labels for the input fields for all the pages.
  I checked the color for the four pages using WebAIM Contrast Checker and changed some color, so all tested colors meet the WCAG AA 4.5:1 requirement for normal text.
  Login/Register button – 6.83:1
  Login/Register button hover - 8.82:1
  Success message – 5.79:1
  Error message – 7.49:1
  Body text – 11.78:1
  Account button – 12.63:1
  To check the accessibility, run the webpage and navigate through the pages using only keyboard. Submit the Register form using incorrect email and press Register to check whether the focus moves back to the Email input field. Also use WebAIM to check the color of button and text.

### Design Decisions

- Ray
- I was tasked with making a change to the User model, the design decision was
  to add a role field to User and include member and admin in that field. One
  alternative to that was to add more roles to the role. This would add a
  broader selection of types of users, and allow for different capabilities a
  user can do based on their separate roles. I chose to keep it simple to just
  two roles. I felt that with the scope of our project, only 2 roles was
  necessary. These 2 roles are necessary for the game because we want to have
  two separate abilities for the roles, with a user being a member, we want
  them to be able to access all the features that the game has, and be able to
  use the normal flow of the game. We need an admin role for the game because we
  want an admin to be able to access admin pages that are hidden from a regular
  member, and they will be able to do back end tasks such us updating a regular
  members account. Having more roles would have cost more variation between who
  can access what in the app, and for the scope of the project would be too much
  code to manage and maintain for the engineers.

- Dylan
  - I chose to make changing a user's name on the account page reject with a 404 instead of a 403 when using an account that does not actually exist. Previously this was the method used to test the behavior and we rejected with a 403 which is an easy to use and straightforward alternative to test if the inputs on the website actually reach the service layer checks, but now with the proper role management and authorization checks implemented I went with this to distinguish between rejecting a nonexistent account (404) and rejecting an existing account without permission (403). If I chose the 403 instead, it would have simplified the response handling by using a single status code for all rejected authorization requests, but would have lacked the differentiation regarding this particular nuance. Additionally, this is not a 401 because a session must have been created and the user must be authenticated to reach the account page. When they try to update the name using an invalid id the client requests and does not receive the resource from the server and so it rejects with 404.

- Artemisia
- I decided to add a consistent focus visible outline to interactive elements through src/input.css. A possible alternative would be adding individual Tailwind focus classes to each button, link, and input field. However, the shared CSS rule is easier to maintain because our application has multiple pages using the same styles. The alternative would require editing each page separately and could lead to inconsistent focus indicators if some elements were missed.

- Jackson
- I made the decision to give the health check its own route file with health.js. I made this decison partly because it felt as the intended location for this and partly because placing it in either of the other routes we want the health check to be independent from the authentication and accounts. By placing it in its own route, we reduce coupling and reduce the chances of it breaking if the other routes are altered in the future.

```

```
