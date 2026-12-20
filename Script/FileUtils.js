function writeFile1(){
  var filePath = "C:\\ProgramData\\testCompleteFile.txt"
  var result = aqFile.WriteToTextFile(filePath, "hello", aqFile.ctUTF8, true)
  Log.Message("File Created Successfully " + result)
}
