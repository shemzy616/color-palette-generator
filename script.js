const generate = document.getElementById('generate-Btn');
const paletteContainer = document.querySelector('.palette-container');

generate.addEventListener('click', generatePalette);
if (paletteContainer) {
  paletteContainer.addEventListener('click', function (event) {
    if(event.target.classList.contains('copy-btn')){
        const hexValue=event.target.previousElementSibling.textContent;
        navigator.clipboard.writeText(hexValue)
        .then(()=>showCopySuccess(event.target))
        .catch((err)=>console.error('Failed to copy text: ',err));
    }else if(event.target.classList.contains('color')){
        const hexValue=event.target.nextElementSibling.querySelector('.hex-value').textContent;
        navigator.clipboard.writeText(hexValue)
        .then(()=>showCopySuccess(event.target.nextElementSibling.querySelector('.copy-btn')))
        .catch((err)=>console.error('Failed to copy text: ',err));
    }
    function showCopySuccess(Element){
        // toggle icon classes properly
        Element.classList.remove('far', 'fa-copy');
        Element.classList.add('fas', 'fa-check');
        const prevColor = Element.style.color;
        Element.style.color = 'green';
        setTimeout(()=>{
            Element.classList.remove('fas', 'fa-check');
            Element.classList.add('far', 'fa-copy');
            Element.style.color = prevColor || '';
        },1000);
    }
  });
} else {
  console.warn('Palette container not found: .palette-container');
}
function generatePalette(){
const colors=[]
for(let i=0;i<5;i++){
    colors.push(generateRandomColor());
}

updatePaletteDisplay(colors);
}
function generateRandomColor(){
    const letters='0123456789ABCDEF';
    let color='#';
    for(let i=0;i<6;i++){
        color+=letters[Math.floor(Math.random()*16)];
    }
    return color;
}
function updatePaletteDisplay(colors){

    const colorBoxes = document.querySelectorAll('.colour-box');
    colorBoxes.forEach((box, index) => {
        const color = colors[index];
        const colorDiv = box.querySelector('.colour');
        const hexvalue = box.querySelector('.hex-value');
        if (colorDiv) colorDiv.style.backgroundColor = color;
        if (hexvalue) hexvalue.textContent = color;
    });

}
generatePalette();