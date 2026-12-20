function addToCart(itemName){
    var browser = Sys.Browser("*"); 
    var swagPage = browser.Page("*");
    swagPage.FindElement("//div[text()='"+itemName+"']/ancestor::div[@class='inventory_item_description']//button").Click();
}

function sortProducts(sortingPattern){
  var browser = Sys.Browser("*"); 
  var swagPage = browser.Page("*");
  var dropdown = swagPage.FindElement("//select[@data-test='product-sort-container']")
  
  dropdown.Click();
  dropdown.ClickItem(sortingPattern)
}

module.exports.addToCart = addToCart;
module.exports.sortProducts = sortProducts;