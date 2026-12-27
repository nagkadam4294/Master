import { Selector } from 'testcafe';

type TestController = typeof import('testcafe').t;
type TestSelector = ReturnType<typeof Selector>;

export class UiActions {
    constructor(private readonly t: TestController) {}

    async click(selector: TestSelector): Promise<void> {
        await this.t.click(selector);
    }

    async typeText(selector: TestSelector, text: string, confidential = false): Promise<void> {
        await this.t.typeText(selector, text, { confidential });
    }

    async expectVisible(selector: TestSelector, message: string): Promise<void> {
        await this.t.expect(selector.exists).ok(message);
    }

    async expectNotVisible(selector: TestSelector, message: string): Promise<void> {
        await this.t.expect(selector.exists).notOk(message);
    }

    async expectCount(selector: TestSelector, count: number, message: string): Promise<void> {
        await this.t.expect(selector.count).eql(count, message);
    }

    async expectTextContains(selector: TestSelector, text: string, message: string): Promise<void> {
        await this.t.expect(selector.innerText).contains(text, message);
    }

    async isVisible(selector: TestSelector): Promise<boolean> {
        return selector.exists;
    }
}
