//refs to dom

const prevbtn = document.querySelector("#prevBtn");
const nextbtn = document.querySelector("#nextBtn");

const book = document.querySelector(".book");
const paper1 = document.querySelector("#p1");
const paper2 = document.querySelector("#p2");
const paper3 = document.querySelector("#p3");

prevbtn.addEventListener("click", goPrevPage);
nextbtn.addEventListener("click", goNextPage);

let currentPage = 1;
let papersCount = 3;
let maxLocation = papersCount + 1;

function openBook() {
  book.style.transform = "translateX(50%)";
  prevbtn.style.transform = "translateX(-180px)";
  nextbtn.style.transform = "translateX(180px)";
}

function closeBook(isAtBeggining) {
  if (isAtBeggining) {
    book.style.transform = "translateX(0%)";
  } else {
    book.style.transform = "translateX(100%)";
  }
  prevbtn.style.transform = "translateX(0px)";
  nextbtn.style.transform = "translateX(0px)";
}

function goNextPage() {
  if (currentPage < maxLocation) {
    switch (currentPage) {
      case 1:
        openBook();
        paper1.classList.add("flipped");
        paper1.style.zIndex = 1;
        break;
      case 2:
        paper2.classList.add("flipped");
        paper2.style.zIndex = 2;
        break;
      case 3:
        paper3.classList.add("flipped");
        paper3.style.zIndex = 3;
        closeBook();
        break;
      default:
        throw new Error("хз че случ");
    }
    currentPage++;
  }
}

function goPrevPage() {
  if (currentPage > 1) {
    switch (currentPage) {
      case 2:
        closeBook(true);
        paper1.classList.remove("flipped");
        paper1.style.zIndex = 3;
        break;
      case 3:
        paper2.classList.remove("flipped");
        paper2.style.zIndex = 2;
        break;
      case 4:
        openBook();
        paper3.classList.remove("flipped");
        paper3.style.zIndex = 1;
        break;
      default:
        throw new Error("хз че случ");
    }
    currentPage--;
  }
}
