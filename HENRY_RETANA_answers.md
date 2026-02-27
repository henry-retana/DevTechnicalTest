# Team Lead Engineer — Technical Assessment - questions
===========
Question 1.
===========
A client reports that conversion dropped about 20% after our last deploy. Our stack includes Shopify, CheckoutChamp CRM, our dashboards, and a new A/B sales funnel (Checkout + 3 Upsell/Downsell pages).
 
> In 3–6 short steps, how would you run the investigation? 
(what would you do, in what order, and who would own what if you have a small team)

R/ My steps to tackle this as principal will be: 
1. Lead the QA team or the tester in the project to validate and check the data from CheckOutChamp and there is not mismatches of the data with the other components.
2. Since there is a new A/B Sales funnel I as a principal would check the whole process before and after the implementation of this new funnel. It could be the reason.
3. As a principal, I will lead the team to compare main differences in the code changes which were deployed. 
4. With the devs and tester lead some UAT/QA environment tests using real data to validate some potencial issues we missed before. 
5. I will own the checking of monitors and logs to validate events in the flow. 

> What’s the first place you’d look in our stack and why?
R/ Since more of the logical parts in this project seems to happen in the CheckoutChamp CRM, this is the first place I would look into, check if there a critical changes in the logic behind the calculations or 
any other critical change that could cause this issue. 


===========
Question 2.
===========
The team is using AI coding tools.

> What guidelines or guardrails would you set so AI use improves quality and speed without increasing risk?
(e.g. review requirements, testing, security)
R/ Below a few of the guidelines I would suggest for this AI coding tools implementation: 
1. There is always be a dev or lead checking code integration. 
2. It is mandatory to have a great percentage of code coverage in the project. There must be unit tests in place. 
3. If there is a pull request, it must be reviewed line by line for not only one developer. 
4. There must not be big requirements handle by the tool. 
5. This tool should not handle modifications which required any kind of production keys or sensitive information. 


===========
Question 3.
===========
You have 2 engineers with bandwidth for 6 weeks to deliver: client portal + internal dashboard + payment routing prototype.

> What do you build first, what do you defer, and why?
R/ 
1. The first thing I will suggest to build first is the payment routing prototype. This requires the  deepest technical  work and will act as the core for the solution.
2. After that part is complete, the second component to build would be the internal dashboard, this would give the option to test and check that the payment routing prototype is working as expected. 
3. Finally the client portal would be deferred for later, while it is a very important, it requires a lot of UI/UX and it has low technical risk. By securing we have the engine and the dashboard done, 
we can safety integrate the client portal. 

> Provide a 6-week plan with milestones and risks.
R/ 
Below the 6-week plan and risks: 
Weeks 1-2: 
- Set up payment routing prototype initial code
- Create routing engine rules and authentication
- Set up APIs
- DB Schema

Risks: Complexity in API and DB Logic, check all posible use cases. 

Week 3: 
- Testing, use all possible scenarios to cover the code. 
- Unit testing 
- Logging

Risks: Edge cases, misconfiguration in environments. 

Weeks 4-5: 
- Start work on dashboard
- Set up connection to the payment routing prototype
- Check dashboard metrics and logging 
- Data validation. 
- Documentation

Risks: possible connectivity issues. 

Week 6: 
- Final work on dashboard 
- Start work on Client Portal

Risks: Full pressure on client portal implementation. 



===========
# Task 1. Code in attached repo (5 min)
===========
Open `codebase/routes/orders.js` (your version after fixes).

> In your own words: what was wrong with the original `syncOrder` logic (before your fixes), and why did those issues matter for production?
R/
1. First thing I can see the body in the code does not match with what the api could receive.
2. There are no checks on the data from the body, this could generate errors, check if the order id is empty 
3. The idempotencyKey is never checked, and this could be key for multiple or repeating operations. 
4. if the idempotencyKey exists check for the order linked to that and return
5. if the order exists already, link that to the idempotencyKey and return the order
6. add a validation at the end to link the key to the order. 

> What did you change first and why that order?
R/
1. Change the body to match the documentation and check the values of the order and idempotencyKey



===========
# Task 2. Code in attached repo (5 min)
===========
Open `codebase/routes/funnel.js`. Reference original file for this question; Just review it.

> List 2–3 specific risks or bugs in `recordFunnelStep` (security, correctness, or reliability). Be specific (e.g. “X could happen because Y”).
R/ 
1. There is no data validation, the clickId and stepKey could be null or have a different type. 
2. There is no validation of the ids or key is the data, that could cause an issue in the store with duplicity, if needed check if the ids or keys are already in the store.
3. The payload could be basically anything causing some errors on the parsing or basically memory leaking, since there is 0 validation. 

> What would you add or change first before this code goes to production, and why that order?
R/ 
1.First thing I would add is data validation. Check if the data in the payload is correct to be process and save. Check if the clickId is not null, same as the stepKey, validate if the data is already in the store and check the payload type to match with what we need to save.