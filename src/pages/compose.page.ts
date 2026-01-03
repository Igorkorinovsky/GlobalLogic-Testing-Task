import { $ } from '@wdio/globals';

 class ComposePage {

 get newMessageButton() { return $('button.button.button-large.button-solid-norm.w-full.hidden.md\\:inline'); }
 get toField() { return $('[data-testid="composer:to"]'); }
 get subjectField() { return $('[data-testid="composer:subject"]'); }
 get iframe() { return $('[data-testid="rooster-iframe"]'); }
 get bodyField() { return $('#rooster-editor'); }
 get sendButton() { return $('[data-testid="composer:send-button"]'); }

  async sendMail(to: string, subject: string, body: string) {
    await this.newMessageButton.waitForClickable({ timeout: 40000 });
    await this.newMessageButton.click();

    await this.toField.waitForDisplayed({ timeout: 10000 });
    await this.toField.setValue(to);

    await this.subjectField.setValue(subject);
    await this.iframe.waitForDisplayed({ timeout: 15000 }); 
    await browser.switchToFrame(await this.iframe);

    await this.bodyField.waitForDisplayed({ timeout: 10000 });

    await this.bodyField.click();
    await this.bodyField.setValue(body);
    await browser.switchToParentFrame();

    await this.sendButton.waitForClickable({ timeout: 10000 });
    await this.sendButton.click();
  }
}
export default new ComposePage();
