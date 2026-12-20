

function getListView(){
  var list = Sys.Process("Orders").WinFormsObject("MainForm").WinFormsObject("OrdersView");
  return list;
}
module.exports.getListView = getListView;