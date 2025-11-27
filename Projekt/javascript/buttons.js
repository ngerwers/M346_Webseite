function icon() {
  var nav = document.querySelector("nav");
  nav.classList.toggle("responsive");
}

window.onload = function() {
  var img = document.getElementById('bilder/left.png'); // Assuming you give your image an id
  img.onclick = left_freeride;
};

window.onload = function() {
  var img = document.getElementById('bilder/right.png'); // Assuming you give your image an id
  img.onclick = right_freeride;
};



function left_freeride() {
  window.location.href = '../pages/slalom.html';
}

function right_freeride() {
  window.location.href = '../pages/on_piste.html';
}



function left_all_mountain() {
  window.location.href = '../pages/touren_ski.html';
}

function right_all_mountain() {
  window.location.href = '../pages/race.html';
}



function left_on_piste() {
  window.location.href = '../index.html';
}

function right_on_piste() {
  window.location.href = '../pages/touren_ski.html';
}



function left_race() {
  window.location.href = '../pages/all_mountain.html';
}

function right_race() {
  window.location.href = '../pages/slalom.html';
}



function left_slalom() {
  window.location.href = '../pages/race.html';
}

function right_slalom() {
  window.location.href = '../index.html';
}



function left_touren_ski() {
  window.location.href = '../pages/on_piste.html';
}

function right_touren_ski() {
  window.location.href = '../pages/all_mountain.html';
}

document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const nav = document.getElementById('header_navigation');
    const menu = nav.querySelector('ul');

    burger.addEventListener('click', () => {
        menu.classList.toggle('active');
        burger.classList.toggle('open');
    });
});