
document.getElementById("Execute").addEventListener("click", function(){

let sentence = document.getElementById("sentence").value;

let cleaned = sentence.replace(/[,*:;.!?]/g,"");

let words = cleaned.trim().split(" ").filter(w => w.length>0);

let wordsDiv = document.getElementById("words");
wordsDiv.innerHTML = "";

words.forEach(function(word){
let span = document.createElement("span");
span.textContent = word;
wordsDiv.appendChild(span);
});

document.getElementById("sent-count").value = words.length;
document.getElementById("count").innerHTML = "Total words: " + words.length;

});
