
import { Builder, By, until } from 'selenium-webdriver';
import assert from 'node:assert/strict';

describe('Dynamic Controls Automation', function () {

    let driver;

    const URL =
        'https://the-internet.herokuapp.com/dynamic_controls';

    const USERNAME = 'Sanchita';

    // Runs before each test
    beforeEach(async function () {

        driver = await new Builder()
            .forBrowser('chrome')
            .build();

        await driver.manage().window().maximize();

        // Open fresh page
        await driver.get(URL);
    });

    // Test 1: Remove Checkbox
    it('should remove the checkbox successfully', async function () {

        const removeButton = By.css(
            '#checkbox-example button'
        );

        await driver.wait(
            until.elementIsEnabled(
                await driver.findElement(removeButton)
            ),
            10000
        );

        await driver.findElement(removeButton).click();

        const checkbox = By.css('#checkbox input');

        // Wait until checkbox is removed
        await driver.wait(async () => {
            const elements = await driver.findElements(checkbox);
            return elements.length === 0;
        }, 15000);

        const message = By.id('message');

        // Wait for success message
        await driver.wait(
            until.elementTextIs(
                await driver.findElement(message),
                "It's gone!"
            ),
            15000
        );

        // Verify checkbox removed
        const remainingCheckboxes =
            await driver.findElements(checkbox);

        assert.equal(remainingCheckboxes.length, 0);

        // Verify message
        const actualMessage =
            await driver.findElement(message).getText();

        assert.equal(actualMessage, "It's gone!");

        console.log('TEST 1 PASSED: Checkbox removed successfully.');
    });

    // Test 2: Enable Text Field
    it('should enable the text field and enter a name', async function () {

    // Locate input using CSS Selector
    const inputLocator = By.css('#input-example input');

    // Wait until input appears in DOM
    let input = await driver.wait(
        until.elementLocated(inputLocator),
        15000
    );

    // Verify input is initially disabled
    assert.strictEqual(
        await input.isEnabled(),
        false,
        'Input should be disabled initially'
    );

    // Locate Enable button
    const enableButton = By.css('#input-example button');

    // Wait until button is clickable
    const button = await driver.wait(
        until.elementIsEnabled(
            await driver.findElement(enableButton)
        ),
        10000
    );

    // Click Enable
    await driver.findElement(enableButton).click();

    // Wait until input becomes enabled
    await driver.wait(
        async function () {
            const element = await driver.findElement(inputLocator);
            return element.isEnabled();
        },
        15000
    );

    // Find input again
    input = await driver.findElement(inputLocator);

    // Enter your name
    await input.sendKeys(USERNAME);

    // Verify entered name
    const actualValue = await input.getAttribute('value');

    assert.strictEqual(
        actualValue,
        USERNAME,
        'Entered name does not match'
    );

    // Locate success message
    const messageLocator = By.css('#input-example #message');

    // Wait for success message
    await driver.wait(
        until.elementTextIs(
            await driver.findElement(messageLocator),
            "It's enabled!"
        ),
        15000
    );

    // Verify message
    const actualMessage = await driver
        .findElement(messageLocator)
        .getText();

    assert.strictEqual(
        actualMessage,
        "It's enabled!"
    );

    console.log(
        'TEST 2 PASSED: Text field enabled successfully.'
    );
});

    // Runs after each test
    afterEach(async function () {

        if (driver) {
            await driver.quit();
            driver = null;
        }
    });

});
