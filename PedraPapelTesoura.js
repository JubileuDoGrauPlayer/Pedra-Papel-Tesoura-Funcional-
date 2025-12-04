var esqueletobot;
var voce;
var bot123456789;
onEvent("buttonpedra", "click", function( ) {
  setImageURL("image1", "R.gif");
  vemlogopalhaco();
  geraradorderesultadosayla22(1);
});
onEvent("buttonpapel", "click", function( ) {
  setImageURL("image1", "P.gif");
  vemlogopalhaco();
  geraradorderesultadosayla22(2);
});
onEvent("buttontesoura", "click", function() {
  setImageURL("image1", "S.gif");
  vemlogopalhaco();
  geraradorderesultadosayla22(3);
});
function vemlogopalhaco() {
  bot123456789 = randomNumber(1, 3);
  if (bot123456789 == 1) {
    setImageURL("Bot", "R2.gif");
  }
  if (bot123456789 == 2) {
    setImageURL("Bot", "P2.gif");
  }
  if (bot123456789 == 3) {
    setImageURL("Bot", "S2.gif");
  }
}
function geraradorderesultadosayla22(myoption) {
  esqueletobot = getNumber("botPlacar");
  voce = getNumber("label2");
  if (myoption - bot123456789 == 1) {
    console.log(bot123456789);
    console.log(myoption);
    setTimeout(function() {
      setNumber("label2", voce + 1);
      setText("empate", "voce ganho um potinho de 1000 dolares");
    }, 2000);
  }
  if (bot123456789 - myoption == 1) {
    console.log(bot123456789);
    console.log(myoption);
    setTimeout(function() {
      setNumber("botPlacar", esqueletobot + 1);
      setText("empate", "vc e tao ruim q perdeu para um bot");
    }, 2000);
  }
  if (myoption - bot123456789 == 2) {
    console.log(bot123456789);
    console.log(myoption);
    setTimeout(function() {
      setNumber("botPlacar", esqueletobot + 1);
      setText("empate", "vc e tao ruim q perdeu para um bot");
    }, 2000);
  }
  if (bot123456789 - myoption == 2) {
    console.log(bot123456789);
    console.log(myoption);
    setTimeout(function() {
      setText("empate", "voce ganho na lotetia 3 vezes");
      setNumber("label2", voce + 1);
    }, 2000);
  }
  if (bot123456789 == myoption) {
    console.log(myoption);
    console.log(bot123456789);
    setTimeout(function() {
      setText("empate", "Vocês empataram!");
    }, 2000);
  }
}
