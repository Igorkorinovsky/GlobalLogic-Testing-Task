# TestingTask – Gmail E2E Automation

 # Description
A project to automate an end-to-end Gmail workflow:
- Login to your mailbox
- Send 10 emails to yourself
- Check received emails
- Create a message with letter/number counting
- Resend a message
- Delete all emails except the last one

# Structure

testingtask/
├── package.json
├── tsconfig.json
├── .env
├── .gitignore
├── wdio.conf.ts
└── src/
├── login.page.ts
├── compose.page.ts
├── inbox.page.ts
└── email.e2e.test.ts
