var DashboardModule = require("DashboardModule");
var LoginModule = require("LoginModule");
var Assertions = require("Assertions");

function SauceDemo1()
{
  TestedApps.chrome.Run(); 
  LoginModule.login("standard_user","secret_sauce")  
  DashboardModule.sortProducts("Price (low to high)")
  DashboardModule.addToCart("Sauce Labs Backpack")
  DashboardModule.addToCart("Sauce Labs Bike Light")
  
  
  //var option1 = swagPage.FindElement("//option[text()='Price (low to high)']")
  //option1.Click();
    
  
}

function printStepPass(content){
  Log.Message(content);
}



