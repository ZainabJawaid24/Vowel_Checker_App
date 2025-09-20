function checkVowels(){
    const input = document.getElementById("textInput").value.toLowerCase();
    const vowels = ['a', 'e', 'i', 'o', 'u'];

    let count = 0;
    for(let char of input){
        if(vowels.includes(char)){
            count++;
        }
    }
    document.getElementById("result").textContent = `Vowel Count: ${count}`;
}