# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s): ChatGPT
- What I asked for: Help when I was unsure where to create or edit files, how to use the terminal, and explanations of React concepts that I did not understand from the lab sheet.
- What I kept, changed or rejected, and why: I mainly followed the lab sheet and instructions provided by the lecturer. I used ChatGPT only when I needed clarification, then typed and followed the steps myself.
- One thing the AI got wrong and how I fixed it: ChatGPT initially gave Git guidance based on my project folder structure, but I realised that my Git repository included more than just the CampusEats project. I then checked my GitHub repository and set up a separate repository for CampusEats.

## Week 2

- Tool(s): ChatGPT
- What I asked for: Help with parts of the lab that I did not understand, such as where to select or edit files, where to type commands, and explanations of React concepts such as state, props, and event handlers.
- What I kept, changed or rejected, and why: I mainly followed the lab sheet provided by the lecturer and tried to understand the code from the given examples. I used ChatGPT for clarification when I was unsure, and I typed the code and commands myself.
- One thing the AI got wrong and how I fixed it: ChatGPT initially thought my App.jsx code was the source of an error, but the browser error showed that the actual problem was a duplicate `cartCount` declaration in Header.jsx. I checked the error message and fixed the duplicate declaration.

## Week 3

- Tool(s): ChatGPT
- What I asked for: Help with implementing and debugging the mock API, cart functionality, checkout form, and favourite items. I also asked for explanations of React code, help fixing errors, and guidance on updating the README.
- What I kept, changed or rejected, and why: I used ChatGPT to understand the lab tasks and troubleshoot problems. I tested the features in the browser and kept the changes that worked correctly. I followed the lecturer's lab sheet and made sure I understood the code before using it.
- One thing the AI got wrong and how I fixed it: ChatGPT initially gave guidance that did not fully match my project setup. I checked my actual files and browser behaviour, then adjusted the code to match my project structure and tested the changes again.

## Week 4

- Tool(s): ChatGPT
- What I asked for: Help with implementing and debugging custom hooks, Cart Context, React Router, and the Favourites page. I also asked for explanations of React code, help fixing errors, and guidance on testing the application and using Git commands.
- What I kept, changed or rejected, and why: I used ChatGPT to understand the lab tasks and implement the required features. I followed the lecturer's lab sheet, checked the suggested code against my project, and tested the features in the browser. I kept the changes that worked correctly and matched the lab requirements.
- One thing the AI got wrong and how I fixed it: ChatGPT initially provided some guidance that did not fully match the lab instructions and my project setup. I checked the lecturer's slides and my actual project files, then adjusted the implementation and tested it again to make sure everything worked correctly.

## Week 5

- Tool(s): ChatGPT
- What I asked for: Help with reviewing and cleaning up the code related to Firebase Authentication and the personal feature (Favourite Items). I also asked for explanations of React code, help checking the implementation against the lab requirements, and guidance on testing the application and using Git commands.
- What I kept, changed or rejected, and why: I used ChatGPT to review my existing code and improve its readability. I checked the suggestions against the lecturer's lab sheet and my project files, then tested the application to make sure the features still worked correctly.
- One thing the AI got wrong and how I fixed it: ChatGPT initially misunderstood my project setup and thought I was using a separate Week 5 starter project. However, I was continuing from my existing CampusEats M1 React project. I clarified this and provided the correct project folder so that the guidance could match my actual project structure.

## Week 6

- Tool(s): ChatGPT
- What I asked for: Help with implementing the Week 6 Firestore features, especially Favourite Items, order creation, order management and real-time data updates. I also asked for explanations of Firestore functions such as writeBatch(), serverTimestamp(), arrayUnion(), arrayRemove() and onSnapshot(). Additionally, I asked for help troubleshooting errors, testing the features, preparing the M2 screenshots, and using Git commands.
- What I kept, changed or rejected, and why: I used ChatGPT's guidance to migrate Favourite Items from localStorage to Firestore and implement real-time updates. I also followed the suggestions for Firestore order management and tested the features in my own CampusEats application. I kept my existing UI and project structure while making the required changes.
- One thing the AI got wrong and how I fixed it: ChatGPT initially suggested using setDoc() with an empty items array before adding a favourite item. This could overwrite the existing favourites array. I corrected the implementation to use arrayUnion() with setDoc(..., { merge: true }) so that new favourite IDs could be added without removing existing ones.
