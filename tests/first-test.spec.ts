import {test, expect} from '@playwright/test';
//imports two functions from the playwright test module. 
// test is used to define and run tests,
// while expect is used for assertions in the tests.

test("First Test", async({page})=>{
    //Defines a test named "First Test" using the test function.
    //aync({page}) indicates that the test function is asynchronous
    //and will receive a page object as an argument, which represents a browser page.
    //page is instance of the Page class provided by Playwright, which allows interaction with the web page.
    await page.goto("https://www.google.com/");
    //await makes sure that each operation completes before moving on to the next one.
    const title = await page.title();
    expect(title).toContain("Google");

    await page.goto("https://www.gmail.com/");
    await page.waitForTimeout(2000);
    //Naviation functionality is provided by the page object, which allows you to navigate to different URLs.
    await page.goBack();
    await page.waitForTimeout(2000);
    await page.goForward();
    await page.waitForTimeout(2000);
    await page.reload();
    await page.waitForTimeout(2000);

})

test("Finding Elements", async({page})=>{
    await page.setViewportSize({width: 1920, height: 1080});
    await page.goto("https://www.gmail.com/");

    await page.getByLabel("Email or phone",{exact: true}).fill("amishssr145@gmail.com")
    //exact:true ensures that the label text matches exactly, preventing partial matches.
    //getByLabel takes two arguments: the label text to search for and an options object.
    await page.waitForTimeout(2000);
    await page.locator("//*[@id = 'identifierId']").fill("amishr145@gmail.com");
    await page.waitForTimeout(2000);


    await page.locator('button').filter({hasText: 'Next'}).click();
    //filter({hasText: 'Next'}) filters the located button elements to find the one that contains the text "Next".
    await page.waitForTimeout(2000);


})

test("Validate the error messsage", async({page})=>{
    await page.setViewportSize({width: 1920, height: 1080});
    await page.goto("https://www.gmail.com/");
    await page.locator('button').filter({hasText: 'Next'}).click();
    const errorMessage = await page.locator('//*[@id="i8"]/div');
    await expect(errorMessage).toHaveText("Enter an email or phone number");
    
    console.log(await errorMessage.innerText());
    await expect(errorMessage).toContainText('Enter an email');

})