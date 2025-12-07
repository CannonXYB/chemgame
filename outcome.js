var btn = document.getElementById("start");
btn.onclick = function(){
    var wisdom = parseInt(document.getElementById("wisdom").value); //注意要在输入完后用点击操作读取
    var strength = parseInt(document.getElementById("strength").value);
    var agility = parseInt(document.getElementById("agility").value);
    var san = parseInt(document.getElementById("san").value);
    console.log(wisdom+strength+agility+san);
    if(wisdom + strength + agility + san == 100){
        alert("Successfuly restart! Best wishes!");
        if (wisdom < 5){
            window.location.href = "./conditions/wis_too_low.html";
        }
        else if (strength < 5){
            window.location.href = "./conditions/str_too_low.html"
        }
        else if (agility < 5){
            window.location.href = "./conditions/agi_too_low.html"
        }
        else if (san < 5){
            window.location.href = "./conditions/san_too_low.html"
        }
        else{
            window.location.href = "./conditions/normal.html"
        }
    }
    else{
        alert("The total value must be 100, please re-enter!");
    }
}
