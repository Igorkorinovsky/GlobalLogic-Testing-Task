import { expect } from 'chai';
import dotenv from 'dotenv';
import LoginPage from '../pages/login.page';
import ComposePage from '../pages/compose.page';
import InboxPage from '../pages/inbox.page';
import { randomString, emailSummary } from '../pages/utils';

dotenv.config();
const username = process.env.EMAIL_USER!;
const password = process.env.EMAIL_PASS!;
const collected: Record<string, string> = {};
  
describe('ProtonMail Flow', () => {

  it('Login to mailbox', async () => {
    await LoginPage.open();
    await LoginPage.enterEmail(username);
   
    await LoginPage.enterPassword(password);
    (await LoginPage.enterBtn).click();        
  });

  it('Send 10 mails to self', async () => { 
    for (let i = 0; i < 10; i++) { 
      const subject = randomString(10); 
      const body = randomString(10); 
      await ComposePage.sendMail(username, subject, body); 
      collected[subject] = body; } 
      await browser.pause(3000);
  });

  it('Resend collected data as summary', async () => { 
    await InboxPage.openInbox(); 
    await browser.pause(3000);
    const mails = await InboxPage.collect(10); 

    for (const [subject, body] of Object.entries(mails)) { 
    const summary = emailSummary(subject, body); 
    await ComposePage.sendMail(username, subject, summary); } 
    
    InboxPage.openInbox(); 
    const summaryMails = await InboxPage.collect(10); 
    for (const body of Object.values(summaryMails)) { 
    expect(body).to.include('Received mail on theme'); }
  });

   it('Delete all mails except last one', async () => { 
    await InboxPage.openInbox(); 
    await InboxPage.deleteAllExceptLast(); 
    await browser.pause(2000);

    const rows = await InboxPage.threads; 
    expect(rows.length).to.equal(1);
    
  });
});
