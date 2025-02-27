curWord = "hello"

$(document).ready(function() {
    
    $(document).on('click', '#addOButton', addAnO)

})


function addAnO() {
    curWord += 'o'
    $('#hello_text').text(curWord)
}