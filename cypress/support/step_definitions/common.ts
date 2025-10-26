import{Given, When, Then} from "@badeball/cypress-cucumber-preprocessor";
import { homepage } from "cypress/page-objects/homepage";
import { common } from "cypress/page-objects/common";

When("user visits greenkart page",()=>{
    common.navigateToUrl()
})
