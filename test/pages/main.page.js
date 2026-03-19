class MainPage {

    get selBtn() { return $('a[href="https://jobs.dou.ua/salaries/"]') } // нажатие на кнопку "Сел"
    get text() { return $('h4.dws-block-header') } // знайти слово I Квартиль
    get jobsBtn() { return $('a[href="https://jobs.dou.ua/"]') } // нажатие на кнопку Jobs
    get searchInput() { return $('input.dui-button.btn-search') } //перевірити чи видно та нажати
    get fastBtn() { return $('.example') }// перервірити чи є текст 

    async clickOnSelBtn() {
        await this.selBtn.click()
    }
    async clickOnJobsBtn() {
        await this.jobsBtn.click()
    }
    async clickOnSearchInput() {
        await this.searchInput.click()
    }  
    async getTextContent(value) {
       return await this.text.getText()
    }
    async isSearchInputVisible() {
        return await this.searchInput.isDisplayed()
    }
    async isFastBtnExist() {
        return await this.fastBtn.isExisting()
    }
}

export default new MainPage()