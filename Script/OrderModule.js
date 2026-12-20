var OrderPage = require("OrderPage");
function getAllListValue(columnName){ 
   var table = OrderPage.getListView()
   var index  = -1 
   for(var i = 0; i < table.wColumnCount;i++){
      var headerText = table.Columns.Item(i).Text
      //Log.Message((headerText))
      if ( headerText == columnName){
        index= i;
        break;
      }
   }
   
   for(var i = 0; i < table.wItemCount;i++){
      Log.Message(table.wItem(i,index))
   }
}

function validateAddedUser(userName){ 
  columnName = "Customer Name"
   var table = OrderPage.getListView()
   var index  = -1 
   for(var i = 0; i < table.wColumnCount;i++){
      var headerText = table.Columns.Item(i).Text
      //Log.Message((headerText))
      if ( headerText == columnName){
        index= i;
        break;
      }
   }
   
   for(var i = 0; i < table.wItemCount;i++){
      let name = table.wItem(i,index);
      if (name == userName){
        
      }
   }
}

function placeOrder(customerName){
  let orders = Aliases.Orders;
  let listView = orders.MainForm.OrdersView;
  listView.ClickR(205, 139);
  //listView
  
  aqUtils.Delay(5000)
  
  Options.Run.Timeout = 15000
  
  
  // wait for popup - 10sec 
  
  
//   3000, 5000
  
  
  var popup = orders.WaitWindow("#32768", "", 1, 10000)  
  if(popup.Exists){
    Log.Message("Exist")
  }else{
    Log.Message("Not Exist")
  }
  
  listView.PopupMenu.Click("New order...");
  let orderForm = orders.OrderForm;
  let groupBox = orderForm.Group;
  groupBox.ProductNames.ClickItem("ScreenSaver");
  let numericUpDown = groupBox.Quantity;
  let upDownEdit = numericUpDown.UpDownEdit;
  
  upDownEdit.Click(11, 9);
  numericUpDown.wValue = 1;
  upDownEdit.SetText("");
  numericUpDown.wValue = 100;
  groupBox.Discount.Click(16, 10);
  groupBox.Date.wDate = "2024-04-06";
  let textBox = groupBox.Customer;
  textBox.Click();
  textBox.SetText(customerName);
  textBox = groupBox.Street;
  textBox.Click(58, 11);
  textBox.SetText("Wagholi");
  textBox = groupBox.City;
  textBox.Click(59, 7);
  textBox.SetText("Pune");
  textBox = groupBox.State;
  textBox.Click(60, 8);
  textBox.SetText("MH");
  textBox = groupBox.Zip;
  textBox.Click(32, 17);
  textBox.SetText("411027");
  textBox = groupBox.CardNo;
  textBox.Click(33, 0);
  textBox.Click(26, 5);
  textBox.SetText("1234567890123456");
  groupBox.MasterCard.ClickButton();
  groupBox.ExpDate.wDate = "2029-04-06";
  //orderForm.ButtonOK.ClickButton(); 
  
  var buttons = orderForm.FindAllChildren("ClrFullClassName","System.Windows.Forms.Button");
  let totalButtons = buttons.length
  for (var i = 0; i < totalButtons; i++){
    Log.Message(buttons[i].WndCaption) 
  }
  var orderF = Sys.Process("Orders").WinFormsObject("OrderForm")
  //var button1 = orderF.WaitChild("ButtonOK", 10000)
  
// var childName = 'Window("Button", "OK")';
// var button = app.WaitChild(childName, 15000);
  
  var button = orderForm.FindChild(
  ["WndCaption"],
  ["OK"]
  )
  if(button.Visible){
    button.Click();
  }
  
   
}

module.exports.getAllListValue = getAllListValue;
module.exports.placeOrder = placeOrder;