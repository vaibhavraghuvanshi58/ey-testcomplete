function login(username, password){
  var browser = Sys.Browser("*"); 
  var swagPage = browser.Page("*");
  
  try{
      var userNameTextBox  = swagPage.WaitElement("//input[@id='user-name']", 10000)
      //if (userNameTextBox.Exists){
        userNameTextBox.WaitProperty("Enabled", true, 5000)
        userNameTextBox.SetText(username)
      //}
      var passwordTextBox = swagPage.FindElement("//input[@name='password']")
      passwordTextBox.SetText(password)
      swagPage.FindElement("//input[@name='login-button']").Click()
      
  }catch(error){
     Log.Error("It seems some issue in locator " + error) 
  }finally{
    Log.Message("This is finally block always execute.")
  }
}
module.exports.login = login;