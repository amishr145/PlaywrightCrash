import { test, expect } from '@playwright/test';


test("Handling Dropdown", async ({ page }) => {

    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("https://www.wikipedia.org/")
    /*
    await page.selectOption('select',{label:'Asturianu'})
    await page.waitForTimeout(2000);
    await page.selectOption('select',{value:'en'})
    await page.waitForTimeout(2000);
    await page.selectOption('select',{index: 3})
    await page.waitForTimeout(2000);
    */
    //Storing the options from dropdown in a variable
    const options = await page.locator('option').all();
    console.log("Total options in dropdown are: " + options.length);

    for (const option of options) {
        const optionText = await option.innerText();
        const optionLang = await option.getAttribute('lang');
        console.log(optionText + " <-----> (" + optionLang + ")");
    }
})

test("Handling Links", async({page})=> {
    await page.goto("https://www.wikipedia.org/")
    const allLinks = await page.locator('a').all();
    console.log("Total no of links in the page are:" +allLinks.length);
    for(const link of allLinks) {
        const linkText = await link.getAttribute('href');
        console.log(linkText);
    }
})

test("Handling Links from a section", async({page})=> {
    await page.goto("https://www.wikipedia.org/")
    const section = await page.getByLabel("Other projects",{exact: true})
    const sectionLinks = await section.locator('a').all();

    console.log("Total no of links in the section are:" +sectionLinks.length);
    
    for(const link of sectionLinks) {
        const linkText = await link.getAttribute('href');
        console.log(linkText);
    }
})

//Assignment

test("Getting all the links from google search", async({page})=> {
    await page.goto("https://www.google.com/")
    const search = await page.locator('//*[@id="ti6dpd"]')
    await search.fill("Way2Automation")

    const searchBtn = await page.locator('input').filter({hasText: 'Google Search'})
    await searchBtn.click();
    await page.waitForTimeout(2000);

    const linksAfterSearch = await page.locator('a').all();
    console.log("Total no of links are:" +linksAfterSearch.length);
    
    for(const link of linksAfterSearch) {
        const linkText = await link.getAttribute('href');
        console.log(await link.innerText() + " <-----> " + linkText);
    }
})