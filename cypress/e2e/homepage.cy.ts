import{Given, When, Then} from "@badeball/cypress-cucumber-preprocessor";
import { homepage } from "cypress/page-objects/homepage";
import { common } from "cypress/page-objects/common";


Then("greenkart homepage is displayed",()=>{
    common.loadShouldNotExist()
    homepage.verifyHomePageUrl()
    homepage.verifyHomePageContents()
    homepage.kartProductsVisible()
})
