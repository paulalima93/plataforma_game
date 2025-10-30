let player;
let chao;
const worldWidth = 2000;
let moedasColetadas = 0;

// let convidado1 = "aaaa"
// let convidado2 = "bbbb"
// let convidado3 = "cccc"

// // index =          0        1        2       3     ...
// let convidados = ["aaaaa", "bbbb", "cccc", "ddddd", "..."];
// convidados[1] //acesso o convidado n2, que está no indice 1

let grupoMoedas;
//por enquanto, cada item é a posição X da moeda
const moedasPosicoes = [200, 400, 600, 800, 1000, 1200, 1400, 1600];
//                       0    1    2    3     4     5     6     7
function setup() {
  createCanvas(800, 600);

  player = createSprite(100, 300, 50, 50);
  player.shapeColor = "lightgreen";
  chao = createSprite(worldWidth / 2, 575, worldWidth, 50);

  grupoMoedas = new Group();

  for(let i = 0; i < moedasPosicoes.length; i++){
    let moeda = createSprite(moedasPosicoes[i], 400, 20, 20);
    moeda.shapeColor = "yellow";
    grupoMoedas.add(moeda);
  }

}

function draw() {
  background("black");

  moveCamera();
  movePlayer();

  //gravidade
  player.velocity.y += 0.7;
  player.collide(chao);

  player.overlap(grupoMoedas, coletarMoeda);

  fill("lightblue");
  rect(0, 0, worldWidth, 600);

  drawSprites();

  camera.off(); //desligando a camera
  fill("black");
  textSize(20);
  text("Moedas: " + moedasColetadas, 20, 50);
  camera.on(); //religando a camera
}

//responsavel por movimentar o player no cenário 
function movePlayer() {
  if (keyDown(LEFT_ARROW) || keyDown('A')) {
    if (player.position.x > 25) { //limita movimentação dentro do cenário - esquerda
      player.position.x -= 10;
    }
  }

  if (keyDown(RIGHT_ARROW) || keyDown('D')) {
    if (player.position.x < worldWidth - 25) { //limita movimentação dentro do cenário - direita
      player.position.x += 10;
    }
  }

  if (keyDown('SPACE') && player.collide(chao)) {
    player.velocity.y = -15;
  }
}

//responsável pela movimentação da camera
function moveCamera() {
  //posiciona a camera em relacão a posição do player
  camera.position.x = player.position.x + 300

  //limitar a movimentação da camera de acordo com o tamanho do cenario
  camera.position.x = constrain(camera.position.x, width / 2, worldWidth - width / 2);
}

function coletarMoeda(player, moeda){
  moeda.remove();
  moedasColetadas += 1;
}