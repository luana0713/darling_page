

function updateCharacter(imgSrc, name, description) {
    document.getElementById('character-img').src = imgSrc;
    document.getElementById('character-name').textContent = name;
    document.getElementById('character-description').textContent = description;
  }



  function updateCharacter(mainImgSrc, extraImgSrc, name, description) {
  const mainImg = document.getElementById('character-img');
  const extraImg = document.getElementById('character-extra-img');
  const charName = document.getElementById('character-name');
  const charDesc = document.getElementById('character-description');

  mainImg.src = mainImgSrc;
  charName.textContent = name;
  charDesc.textContent = description;

  if (extraImgSrc) {
    extraImg.src = extraImgSrc;s
    extraImg.style.display = 'block';
  } else {
    extraImg.style.display = 'none';
  }
} 