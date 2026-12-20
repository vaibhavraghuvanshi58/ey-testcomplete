function getTodaysDate(){
  var today = aqDateTime.Today()
  return aqConvert.DateTimeToFormatStr(today, "%d-%m-%Y")
}

function formatDate(dateObject){
  return aqConvert.DateTimeToFormatStr(dateObject, "%d-%m-%Y")
}


function getFutureDate(daysToAdd){
  var today = aqDateTime.Today()
  var futureDate = aqDateTime.AddDays(today, daysToAdd)
  return formatDate(futureDate)
}


function tryM(){
  Log.Message(getFutureDate(5))
}
