import test from "@playwright/test";

test("PVR",async ({page}) => {
   await page.goto("https://www.pvrcinemas.com/");
   await page.locator('(//span[contains(text(),"Chennai")])[1]').click();
   await page.locator('(//span[contains(text(),"Cinema")])[1]').click();
    await page.locator('(//span[contains(text(),"Cinema")])[2]').click();
   await page.locator('//span[contains(text(),"INOX National,Virugambakkam Chennai")]').click();
    await page.locator('(//ul[@role="listbox"]//li[@role="option"])[2]').click();
   await page.locator('//span[contains(text(),"Select Movie")]').click();
    await page.locator('(//ul[@role="listbox"]//li[@role="option"])[1]').click();
   await page.locator('(//ul[@role="listbox"]//li[@role="option"])[2]').click();
    await page.locator('(//span[contains(text(),"Book")])[4]').click();
   await page.locator('//button[contains(text(),"Accept")]').click();
   await page.locator('//span[@id="SL.SILVER|D:8"]').click();
   const movieSummary = page.locator('//div[@class="summary-movies-content"]')
   console.log(await movieSummary.innerText());
   await page.locator('//button[contains(text(),"Proceed")]').click();
   
})