var MRZcode = "code";

function modifyCharacters(str) {
  const charsToReplace = { 'D': '0', 'B': '8', 'Z': '2', 'S': '8' };
  return str.split('').map(char => charsToReplace[char] || char).join('');
}
function modifyName(str) {
  const charsToReplace = { '0': 'D', '8': 'B', '2': 'Z'};
  return str.split('').map(char => charsToReplace[char] || char).join('');
}

function Next() {
  document.getElementById('input_image').value = "";
  var Pn = document.getElementById('selectPS').value;
  Pn++;
  document.getElementById('selectPS').value = Pn;

  document.getElementById("inputFN").value = "";
  document.getElementById("inputSN").value = "";
  document.getElementById("inputPN").value = "";
  document.getElementById("selectNT").value = "";
  document.getElementById("selectTI").value = "";
  document.getElementById("dateBD").value = "";
  document.getElementById("dateED").value = "";
}

document.addEventListener('DOMContentLoaded', function(){
  var input_image = document.getElementById('input_image');
  input_image.addEventListener('change', handleInputChange);
});

function handleInputChange(event){
  var input = event.target;
  var file = input.files[0];
  console.log(file);
  Tesseract.recognize(file)
      .progress(function(message){ 
          document.getElementById('progressbar').value = message.progress;
          document.getElementById('progressbar').style.visibility = "visible";
          console.log(message);
      })
      .then(function(result){
          document.getElementById('progressbar').style.visibility = "hidden";
          
          MRZco = result.text;
          MRZcode = MRZco.slice(MRZco.indexOf("P<"));
          
          var SName = document.getElementById("inputSN").value = MRZcode.slice(5 , MRZcode.indexOf("<<"));
          var FName = document.getElementById("inputFN").value = MRZcode.slice(5 + 2 + SName.length, MRZcode.indexOf("<",5 + 2 + SName.length));;
          document.getElementById("inputPN").value = MRZcode.slice(44,MRZcode.indexOf("<", 44));
          document.getElementById("selectNT").value = MRZcode.slice(2 , -MRZcode.length+5);
          document.getElementById("selectTI").value = MRZcode.slice(65,66);

          var BYear = MRZcode.slice(58, 60);
          var BMonth = MRZcode.slice(60,62);
          var BDay = MRZcode.slice(62,64);
         
          var EYear = MRZcode.slice(66,68);
          var EMonth = MRZcode.slice(68,70);
          var EDay = MRZcode.slice(70,72);
    
          BYear = modifyCharacters(BYear);
          BMonth = modifyCharacters(BMonth);
          BDay = modifyCharacters(BDay);

          EYear = modifyCharacters(EYear);
          EMonth = modifyCharacters(EMonth);
          EDay = modifyCharacters(EDay);

          SName = modifyName(SName);
          FName = modifyName(FName);

          document.getElementById("dateBD").value = "00" + BYear + "-" + BMonth + "-" + BDay;

          document.getElementById("dateED").value = "00" + EYear + "-" + EMonth + "-" + EDay;

          document.getElementById("selectPI").value;

          console.log(result);
      })
      .catch(function(err){
          console.error(err);
      });
}

function Getdocs() {
  var FirstnameValue = document.getElementById("inputFN").value;
  var SurnameValue = document.getElementById("inputSN").value;
  const PassportNumberValue = document.getElementById("inputPN").value;
  const NationalityValue = document.getElementById("selectNT").value;
  const TitleValue = document.getElementById("selectTI").value;
  const PassengerNumberValue = document.getElementById("selectPS").value;
  const BirthdayValue = document.getElementById("dateBD").value;
  const ExpirydayValue = document.getElementById("dateED").value;
  const FFlightSegments = document.getElementById("selectFS").value;
  const SFlightSegments = document.getElementById("selectSS").value;

  var fn = FirstnameValue = modifyName(FirstnameValue);
  var sn = SurnameValue = modifyName(SurnameValue);

  document.getElementById("inputFN").value = fn;
  document.getElementById("inputSN").value = sn;


  var BDay = BirthdayValue.slice(8, 10);
  var BMonth = BirthdayValue.slice(5, 7);
  var BYear = BirthdayValue.slice(2, 4);
  var EDay = ExpirydayValue.slice(8, 10);
  var EMonth = ExpirydayValue.slice(5, 7);
  var EYear = ExpirydayValue.slice(2, 4);

  if (BMonth == "01") { BMonth = "JAN" }; if (EMonth == "01") { EMonth = "JAN" };
  if (BMonth == "02") { BMonth = "FEB" }; if (EMonth == "02") { EMonth = "FEB" };
  if (BMonth == "03") { BMonth = "MAR" }; if (EMonth == "03") { EMonth = "MAR" };
  if (BMonth == "04") { BMonth = "APR" }; if (EMonth == "04") { EMonth = "APR" };
  if (BMonth == "05") { BMonth = "MAY" }; if (EMonth == "05") { EMonth = "MAY" };
  if (BMonth == "06") { BMonth = "JUN" }; if (EMonth == "06") { EMonth = "JUN" };
  if (BMonth == "07") { BMonth = "JUL" }; if (EMonth == "07") { EMonth = "JUL" };
  if (BMonth == "08") { BMonth = "AUG" }; if (EMonth == "08") { EMonth = "AUG" };
  if (BMonth == "09") { BMonth = "SEP" }; if (EMonth == "09") { EMonth = "SEP" };
  if (BMonth == "10") { BMonth = "OCT" }; if (EMonth == "10") { EMonth = "OCT" };
  if (BMonth == "11") { BMonth = "NOV" }; if (EMonth == "11") { EMonth = "NOV" };
  if (BMonth == "12") { BMonth = "DEC" }; if (EMonth == "12") { EMonth = "DEC" };
  
  const AirlineValue = document.getElementById("selectAL").value;
  const Placeofissue  = document.getElementById("selectPI").value;

  document.getElementById("AmaduesDocs").textContent = "SRDOCS "+AirlineValue+" HK1-P-"+NationalityValue+"-"+PassportNumberValue+"-LBY-"+BDay+BMonth+BYear+"-"+TitleValue+"-"+EDay+EMonth+EYear+"-"+FirstnameValue+"-"+SurnameValue+"/P"+PassengerNumberValue+"/S"+FFlightSegments+"-"+SFlightSegments;
  document.getElementById("VidecomDocs").textContent = "4-"+PassengerNumberValue+"FDOCS P/"+Placeofissue+"/"+PassportNumberValue+"/"+NationalityValue+"/"+BDay+BMonth+BYear+"/"+TitleValue+"/"+EDay+EMonth+EYear+"/"+FirstnameValue+"/"+SurnameValue;

}

function copyAText() {
  const text = document.getElementById("AmaduesDocs").textContent;
  navigator.clipboard.writeText(text)
}
function copyVText() {
  const text = document.getElementById("VidecomDocs").textContent;
  navigator.clipboard.writeText(text)
}