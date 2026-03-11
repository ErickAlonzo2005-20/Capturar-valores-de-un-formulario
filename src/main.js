// main.js

import './style.css'

const formulario = document.getElementById('miFormulario');

formulario.addEventListener('submit', (e) => {
  e.preventDefault();

  const fname = document.getElementById('fname').value;
  const lname = document.getElementById('lname').value;

  const generoSeleccionado = document.querySelector('input[name="genero"]:checked');
  const genero = generoSeleccionado ? generoSeleccionado.value : '';

  const checkboxes = document.querySelectorAll('input[name="intereses"]:checked');
  const intereses = Array.from(checkboxes).map((cb) => cb.value);

  const pais = document.getElementById('pais').value;

  const comentario = document.getElementById('comentario').value;

  const persona = {
    fname,
    lname,
    genero,
    intereses,
    pais,
    comentario,
  };

  console.log(persona);
  console.table(persona);
});
