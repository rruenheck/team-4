Sprint 1: I did not use any AI.
Sprint 2: I used AI to help me understand what "await bcrypt.compare(submittedPassword, savedUser.passwordHash)", which I had to use to trouble shoot a "hashing error" (which was due to me unknowingly comparing to test@test.com instead of test2@test.com, the first still used the plaintext password while the former had the correct hashed password). I also used it to ask how to improve the "login" feature in "service" which suggested to use "return{id: savedUser.\_id, name: savedUser.name, email: savedUser.email,};" instead of "return{id, name, email}" which made sure to use the proper userid associated with the email and password.
Sprint 2 (fixes): I used AI to research and understand error handling middleware.
Sprint 3: I used AI to help me understand how to test the bcrypt and hashed passwords. It explained that I could use the unstable_mockModule and then I was able to build off of that understanding to use compare and hash with jest.fn() there to mock the bcrypt.
Sprint 4: I did not use any AI.
Sprint 4 (fixes): I did not use AI.
Sprint 5: I used AI to help me reorganize the instructions and Diagram. I used that visual to help me clean up the instructions and then add in the proper additions to the diagram.
