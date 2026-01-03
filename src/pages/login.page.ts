import { $, browser } from '@wdio/globals';

class LoginPage {

  get emailInput() { return $('#username'); }
  get nextEmailBtn() { return $('#identifierNext'); }

  get passwordInput() { return $('#password'); }
  get enterBtn() { return $('button[type="submit"]'); }

  get navigation() { return $('div[role="navigation"]'); }
  get notNowBtn() { return $('span[jsname="V67aGc"]'); }


  async open() {
    await browser.url('https://account.proton.me/mail');
  }
  async enterEmail(email: string) {
    await this.emailInput.waitForDisplayed({ timeout: 20000 });
    await this.emailInput.setValue(email);
  }
  async proceedFromEmail() {
    await this.nextEmailBtn.waitForClickable({ timeout: 10000 });
    await this.nextEmailBtn.click();
  }
  async enterPassword(password: string) {
    await this.passwordInput.waitForDisplayed({ timeout: 20000 });
    await this.passwordInput.setValue(password);
  }
  async proceedFromPassword() {
   await this.enterBtn.waitForClickable({ timeout: 10000 });
    await this.enterBtn.click();
  }

  async login(email: string, password: string) {
    await this.open();
    await this.enterEmail(email);
    await this.proceedFromEmail();
    await this.enterPassword(password);
    await this.proceedFromPassword();
    await this.navigation.waitForDisplayed({ timeout: 20000 });
  }
  async handleNotNow() { 
    if (await this.notNowBtn.isDisplayed()) { 
    await this.notNowBtn.click(); }
}
}

export default new LoginPage();
