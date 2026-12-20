function checkElementEnable(obj){
  if(obj.Enable && obj.Visible && obj.Exists){
    return true;
  }
  return false
}