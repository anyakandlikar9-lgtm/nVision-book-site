export function getBook(productId) {
  let matchingProduct;

    products.forEach((product) => {
      if(product.id === productId) {
        matchingProduct = product;
      }
    })
    return matchingProduct;
}

export const products = [
  {
    id:"book-one",
    image:"img/book/trending-booke-one.png",
    name: "Invisible Life of AddieLaRue",
    rating: {
      stars: 4.5,
      count: 829
    },
    priceCents: 1490,
    keywords: [
      "books",
      "urban-fantasy"
    ]
  },
  {
    id: "book-two",
    image: "img/book/trending-booke-two.png",
    name: "Fearless",
    rating: {
      stars: 4.5,
      count: 523
    },
    priceCents: 1800,
    keywords: [
      "books",
      "romantasy"
    ]
  },
  {
    id: "book-three",
    image: "img/book/trending-booke-three.png",
    name: "7 year slip",
    rating: {
      stars: 4.5,
      count: 120
    },
    priceCents: 1130,
    keywords: [
      "books",
      "contemporary-romance",
      "magical-realism"
    ]
  }, 
  {
    id: "book-four",
    image: "img/book/trending-booke-four.png",
    name: "The Silent Patient",
    rating: {
      stars: 4,
      count: 338
    },
    priceCents: 1675,
    keywords: [
      "books",
      "thriller",
      "mystery"
    ]
  }, 
  {
    id: "book-five",
    image:"img/book/trending-booke-five.png",
    name: "The Women",
    rating: {
      stars: 5,
      count: 5
    }, 
    priceCents: 2008,
    keywords: [
      "books",
      "feminism"
    ]
  }, 
  {
    id: "book-six",
    image: "img/book/trending-booke-six.png",
    name: "7 husbands of Evelyn Hugo",
    rating: {
      stars: 4,
      count: 995
    },
    priceCents: 1999,
    keywords:[
      "books",
      "feminism",
      "emotional"
    ]
  },
  {
    id:"book-seven",
    image:"img/book/trending-booke-seven.png",
    name:"bride",
    rating: {
      stars:3,
      count:262
    },
    priceCents:1306,
    keywords:[
      "books",
      "fantasy",
      "paranormal romance",
    ]
  },
  { 
    id:"book-eight",
    image:"img/book/trending-booke-eight.png",
    name: "Archer's Voice",
    rating:{
      stars: 4,
      count: 434
    },
    priceCents: 1490,
    keywords: [
      "books",
      "sad",
      "contemporary-romance"
    ]
  },
  {
    id:"book-nine",
    image:"img/book/trending-booke-nine.png",
    name: "Funny Story",
    rating: {
      stars: 5,
      count: 669
    },
    priceCents: 2200,
    keywords: [
      "books",
      "contemporary-romance"
    ]
  }, 
  {
    id: "book-ten",
    image: "img/book/trending-booke-ten.png",
    name: "Normal People",
    rating: {
      stars: 3,
      count: 700
    },
    priceCents: 1563,
    keywords: [
      "books",
      "romance",
      "psychological-fiction"
    ]
  },
  {
    id: "book-eleven",
    image:"img/book/trending-booke-eleven.png",
    name: "Assistant to the Villain",
    rating: {
      stars: 4.5,
      count:116
    },
    priceCents: 1145,
    keywords:[
      "books",
      "cozy-fantasy",
      "romantasy"
    ]
  },
  {
    id:"book-twelve",
    image:"img/book/trending-booke-twelve.png",
    name:"The Unmaking of JuneFarrow",
    rating:{
      stars:4,
      count:260
    },
    priceCents: 1095,
    keywords:[
      "books",
      "romance",
      "magical-realism",
      "urban-fantasy"
    ]
  }, {
    id:"book-thirteen",
    image:"img/book/trending-booke-thirteen.png",
    name:"The Housemaid",
    rating: {
      stars: 3.5,
      count: 330
    },
    priceCents: 1621,
    keywords: [
      "books",
      "mystery",
      "thriller"
    ]
  }, 
  {
    id: "book-fourteen",
    image: "img/book/trending-booke-fourteen.png",
    name: "Little Women",
    rating: {
      stars: 4.5,
      count: 900
    },
    priceCents: 2030,
    keywords:[
      "books",
      "historical-romance",
      "comedy"
    ]
  },{
    id: "book-fifteen",
    image: "img/book/trending-booke-fifteen.png",
    name: "Once Upon A Broken Heart",
    rating: {
      stars: 4,
      count: 755
    },
    priceCents: 1760,
    keywords:[
      "books",
      "romantasy"
    ]
  }, 
  {
    id: "book-sixteen",
    image: "img/book/trending-booke-sixteen.png",
    name: "Educated",
    rating: {
      stars: 3.5,
      count: 933
    },
    priceCents: 1900,
    keywords:[
      "books",
      "non-fiction",
      "memoir"
    ]
  }, 
  {
    id: "book-seventeen",
    image: "img/book/trending-booke-seventeen.png",
    name: "Powerless",
    rating: {
      stars: 5,
      count: 968
    },
    priceCents: 2116,
    keywords:[
      "books",
      "romantasy"
    ]
  }, 
  {
    id: "book-eighteen",
    image: "img/book/trending-booke-eighteen.png",
    name: "Bell Jar",
    rating: {
      stars: 4.5,
      count: 999
    },
    priceCents: 2300,
    keywords:[
      "books",
      "literary-fiction",
      "feminist literature'"
    ]
  }
]




