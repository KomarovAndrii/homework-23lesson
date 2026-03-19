import MainPage from "../pages/main.page.js"
import { expect } from "expect-webdriverio";

describe("Webdriverio main page", () => {

    it("done", async () => {
        await browser.url(`https://dou.ua`);
        await MainPage.clickOnSelBtn()
        await browser.pause(2000)
        const text = await MainPage.getTextContent()
        await expect(text).toContain("I КВАРТИЛЬ")
        
        await MainPage.clickOnJobsBtn()
        await browser.pause(2000)

        const searchinput = await MainPage.isSearchInputVisible()
        await expect(searchinput).toBe(true)
        await MainPage.clickOnSearchInput()
        await browser.pause(2000)

        await MainPage.clickOnSearchInput()
        await browser.pause(2000)

        const isFastExist = await MainPage.isFastBtnExist()
        await expect(isFastExist).toBe(true)

    });
});