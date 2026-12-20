function hardAssertion(expected, actual, component){
    if (expected == actual){
      Log.Checkpoint("component passed")
    }else{
      Log.Error(component +" Failed");
      Runner.Stop()
    }
}

function softAssertion(expected, actual, component){
    if (expected == actual){
      Log.Checkpoint("component passed")
    }else{
      Log.Error(component +" Failed");     
    }
}
module.exports.hardAssertion = hardAssertion;
module.exports.softAssertion = softAssertion;