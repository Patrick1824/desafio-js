// Array para armazenar os objetos do carrossel
let carouselArr = [];

// Classe Carousel
class Carousel {

    // O construtor recebe os dados e os armazena no objeto
    constructor(image, title, url) {
        this.image = image;
        this.title = title;
        this.url = url;
    }

    // Método estático para iniciar o carrossel
    static Start(arr) {
        if (arr) {
            if (arr.length > 0) {
                Carousel._sequence = 0; // Inicia o contador
                Carousel._size = arr.length; // Armazena o total de itens
                Carousel.Next(); // Mostra o primeiro item imediatamente
                 
                Carousel._interval = setInterval(() => { Carousel.Next(); }, 2000); 
            }
        } else {
            throw "O método Start precisa de um Array como parâmetro.";
        }
    }

    // Método estático para exibir o próximo item
    static Next() {
        // Pega o objeto atual do array usando o contador
        const currentItem = carouselArr[Carousel._sequence];
        
        // Acessa os elementos DIV do HTML
        const carouselDiv = document.getElementById("carousel");
        const titleDiv = document.getElementById("carousel-title");

        // Insere a imagem na primeira DIV
        carouselDiv.innerHTML = `<img src="img/${currentItem.image}" class="carousel-img">`;
        
        // Insere o link com o título na segunda DIV
        titleDiv.innerHTML = `<a href="${currentItem.url}">${currentItem.title}</a>`;

        // Incrementa o contador para a próxima execução
        Carousel._sequence++;

        // Se o contador passar do tamanho do array, ele volta para o início (0)
        if (Carousel._sequence >= Carousel._size) {
            Carousel._sequence = 0;
        }
    }
}