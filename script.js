

function showInfo(message){

    const popup = document.getElementById("popup");
    const popupText = document.getElementById("popupText");

    popupText.innerText = message;

    popup.classList.add("showPopup");

  }

  function closePopup(){

    document.getElementById("popup")
    .classList.remove("showPopup");

  }

  const quotes = [

    "“Knjiga je san koji držite u rukama.”",

    "“Čovjek koji ne čita nema prednost nad onim koji ne zna čitati.”",

    "“Pisanje je umjetnost otkrivanja svijeta riječima.”",

    "“Dobra knjiga ostavlja trag zauvijek.”"

  ];

  let currentQuote = 0;

  setInterval(() => {

    currentQuote++;

    if(currentQuote >= quotes.length){
      currentQuote = 0;
    }

    document.getElementById("quoteText").innerHTML =
    quotes[currentQuote];

  },4000);
