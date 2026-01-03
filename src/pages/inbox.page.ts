import { $, $$ } from '@wdio/globals';

class InboxPage {
  get inboxLink() { return $('[data-testid="navigation-link:inbox"]'); }
  get threads() { return $$('[data-testid^="message-item"]'); }
  get subjects() { return $$('[data-testid="message-row:subject"]'); }
  get messageContent() { return $('[data-testid="message-content"]'); }
  get deleteButton() { return $('[data-testid="toolbar:movetotrash"]'); }

  async openInbox() {
    await this.inboxLink.click();
    await $('[data-testid^="message-item"]').waitForDisplayed({ timeout: 15000 });
  }

  /**
   *
   * @param count 
   * @returns 
   */
  async collect(count: number): Promise<Record<string, string>> {
    const result: Record<string, string> = {};
    const rows = await this.subjects;

    for (let i = 0; i < Math.min(count, rows.length); i++) {
      const subject = await rows[i].getAttribute('title'); 
      await rows[i].click(); 

      await this.messageContent.waitForDisplayed({ timeout: 10000 });
      const body = await this.messageContent.getText();
      result[subject!] = body;

      await this.openInbox();
    }

    return result;
  }
     async deleteAllExceptLast() { 
      
      while ((await this.threads).length > 1) { 
     
     const rows = await this.threads; 
     await rows[0].click(); 
     await this.deleteButton.click(); 
     await this.openInbox(); 
     
     await browser.pause(6000);
     }
    }
  }
export default new InboxPage();
