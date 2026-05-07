export type Language = 'pt' | 'en';

export const translations = {
  pt: {
    nav: { menu: 'Menu', reviews: 'Avaliações', about: 'Sobre', contacts: 'Contactos', reserve: 'Reservar', follow: 'Siga-nos nas redes' },
    hero: { subtitle: "Enraizado nos costumes de Mafra, oferecemos-lhe os saberes e paladares da autêntica cozinha tradicional portuguesa.", btn: "Ver Menu" },
    about: { 
      label: "Sobre nós",
      title: "Uma casa de memórias, onde cada refeição é uma celebração da nossa história.", 
      text: "Desde a fundação que o nosso compromisso é para com a genuinidade dos produtos. Selecionamos carnes da melhor origem, peixe fresco da costa, e confecionamos com o amor que a nossa herança dita."
    },
    reviews: { label: "Avaliações", title: "A Opinião dos Nossos Clientes", btn: "Ver mais no TripAdvisor" },
    footer: { visit: "Visite-nos", contacts: "Contactos", callinfo: "Chamada p/ rede fixa nacional", takeaway: "Temos take-away", hours: "Horário", days: "Sexta a Quarta", closed: "Encerrado à Quinta-feira" },
    menuPage: { label: "Nossa Carta", title: "Sabores Tradicionais" },
    menuCategories: [
      {
        title: "Pratos de Peixe",
        items: [
          { name: "Ala de Maruca à Lagareiro", price: "15€" },
          { name: "Lulinhas Fritas à Algarvia", price: "15€" },
          { name: "Filete de Robalo à Bulhão Pato", price: "16€" },
          { name: "Bife de Atum c/ Cebola e Alcaparras", price: "16€" },
          { name: "Ensopado de Corvina", price: "16€" },
          { name: "Corvina / Salmão Grelhado", price: "16€" },
          { name: "Espetada de Lulas / Tamboril c/ Camarão", price: "16€" },
          { name: "Massinha ou Arrozinho de Tamboril ou Corvina", price: "16€" },
          { name: "Bacalhau à Lagareiro", price: "20€" },
          { name: "Raia à Lagareiro", price: "16€" },
          { name: "Polvo Cozido, Salteado ou à Lagareiro", price: "16€" },
          { name: "Moqueca de Camarão", price: "16€" },
          { name: "Tirinhas de Choco Frito c/ Arroz de Legumes", price: "14€" },
        ]
      },
      {
        title: "Pratos de Carne Naturais",
        items: [
          { name: "Pato no Forno c/ Arroz de Pato", price: "14€" },
          { name: "Feijoada à Transmontana", price: "14€" },
          { name: "Ensopado de Cabrito", price: "22€" },
          { name: "Arroz de Feijão c/ Caracóis", price: "16€" },
          { name: "Coelho à Caçador ou Arroz de Coelho", price: "14€" },
          { name: "Chanfana de Javali", price: "14€" },
          { name: "Peito de Pato na Chapa Flamejado", price: "16€" },
          { name: "Arrozinho de Moelas", price: "12€" },
          { name: "Carne de Porco à Portuguesa", price: "14€" },
          { name: "Peito de Frango Grelhado", price: "12€" },
          { name: "Pastel de Chaves no Forno c/ Arroz", price: "12€" }
        ]
      },
      {
        title: "Churrasco",
        items: [
          { name: "Costeleta de Porco Preto no Churrasco", price: "16€" },
          { name: "Espetada de Javali", price: "16€" },
          { name: "Secretos de Porco Ibérico", price: "16€" },
          { name: "Fraldinha no Churrasco", price: "18€" },
          { name: "Costeleta de Javali no Churrasco", price: "15€" },
          { name: "Lombo de Novilho no Churrasco", price: "22€" },
          { name: "Posta Angus à Lagareiro", price: "18€" },
          { name: "Naco de Vitela dos Açores", price: "16€" },
          { name: "Picanha no Churrasco", price: "18€" },
          { name: "Tirinhas de Novilho ou Entrecosto", price: "14€" },
          { name: "Lombinhos de Porco c/ Farinheira", price: "14€" },
          { name: "Espetada Madeirense", price: "16€" },
          { name: "Lombinhos de Peru c/ Queijo e Bacon", price: "14€" }
        ]
      }
    ],
    reviewsList: [
      {
        title: "Uma Experiência Memorável",
        rating: 5,
        text: "O Bacalhau à Lagareiro estava perfeito. Posta alta, lascas perfeitas, azeite maravilhoso e muito alho como dita a tradição. O cuidado com os detalhes faz deste restaurante uma verdadeira pérola.",
        author: "Maria S."
      },
      {
        title: "Verdadeiro Sabor Tradicional",
        rating: 5,
        text: "Fiquei surpreendido pela positiva. O arroz de pato estava simplesmente divino, no ponto certo de cocção. Uma carta focada nos sabores da região e com sobremesas para finalizar em beleza.",
        author: "João M."
      },
      {
        title: "Serviço formidável",
        rating: 5,
        text: "Serviço formidável e comida maravilhosa! Recomendo vivamente, as doses são muito bem servidas e o preço muito em conta tendo em conta a qualidade/quantidade.",
        author: "Cliente via TripAdvisor"
      },
      {
        title: "Paragem obrigatória",
        rating: 5,
        text: "Sempre que vamos a Mafra é paragem obrigatória. Comida caseira de excelente qualidade, o cuidado com o cliente é espetacular. A não perder!",
        author: "Cliente via TripAdvisor"
      }
    ]
  },
  en: {
    nav: { menu: 'Menu', reviews: 'Reviews', about: 'About', contacts: 'Contacts', reserve: 'Book', follow: 'Follow us' },
    hero: { subtitle: "Rooted in the customs of Mafra, we offer you the knowledge and flavors of authentic traditional Portuguese cuisine.", btn: "View Menu" },
    about: { 
      label: "About us",
      title: "A house of memories, where every meal is a celebration of our history.", 
      text: "Since our founding, our commitment has been to the authenticity of our products. We select meat of the best origin, fresh fish from the coast, and cook with the love that our heritage dictates."
    },
    reviews: { label: "Reviews", title: "What Our Customers Say", btn: "See more on TripAdvisor" },
    footer: { visit: "Visit us", contacts: "Contacts", callinfo: "Call to Portuguese landline", takeaway: "Take-away available", hours: "Hours", days: "Friday to Wednesday", closed: "Closed on Thursdays" },
    menuPage: { label: "Our Menu", title: "Traditional Flavors" },
    menuCategories: [
      {
        title: "Fish Dishes",
        items: [
          { name: "Ling Wing à Lagareiro", price: "15€" },
          { name: "Fried Baby Squid Algarve Style", price: "15€" },
          { name: "Sea Bass Fillet à Bulhão Pato", price: "16€" },
          { name: "Tuna Steak w/ Onion and Capers", price: "16€" },
          { name: "Meagre Stew", price: "16€" },
          { name: "Grilled Meagre / Salmon", price: "16€" },
          { name: "Squid / Monkfish Skewer w/ Shrimp", price: "16€" },
          { name: "Monkfish or Meagre Pasta/Rice", price: "16€" },
          { name: "Codfish à Lagareiro", price: "20€" },
          { name: "Ray à Lagareiro", price: "16€" },
          { name: "Boiled, Sautéed or à Lagareiro Octopus", price: "16€" },
          { name: "Shrimp Moqueca", price: "16€" },
          { name: "Fried Cuttlefish Strips w/ Vegetable Rice", price: "14€" },
        ]
      },
      {
        title: "Natural Meat Dishes",
        items: [
          { name: "Oven-Roasted Duck w/ Duck Rice", price: "14€" },
          { name: "Transmontana Bean Stew", price: "14€" },
          { name: "Kid Goat Stew", price: "22€" },
          { name: "Bean Rice w/ Snails", price: "16€" },
          { name: "Hunter's Rabbit or Rabbit Rice", price: "14€" },
          { name: "Wild Boar Chanfana", price: "14€" },
          { name: "Flambéed Grilled Duck Breast", price: "16€" },
          { name: "Gizzard Rice", price: "12€" },
          { name: "Portuguese Style Pork", price: "14€" },
          { name: "Grilled Chicken Breast", price: "12€" },
          { name: "Oven-Baked Chaves Pastry w/ Rice", price: "12€" }
        ]
      },
      {
        title: "On The Grill",
        items: [
          { name: "Grilled Black Pork Chop", price: "16€" },
          { name: "Wild Boar Skewer", price: "16€" },
          { name: "Iberian Pork Secretos", price: "16€" },
          { name: "Grilled Flank Steak", price: "18€" },
          { name: "Grilled Wild Boar Chop", price: "15€" },
          { name: "Grilled Veal Loin", price: "22€" },
          { name: "Angus Steak à Lagareiro", price: "18€" },
          { name: "Azores Veal Chunk", price: "16€" },
          { name: "BBQ Picanha", price: "18€" },
          { name: "Veal Strips or Ribs", price: "14€" },
          { name: "Pork Tenderloin w/ Farinheira", price: "14€" },
          { name: "Madeiran Skewer", price: "16€" },
          { name: "Turkey Tenderloin w/ Cheese and Bacon", price: "14€" }
        ]
      }
    ],
    reviewsList: [
      {
        title: "A Memorable Experience",
        rating: 5,
        text: "The Codfish à Lagareiro was perfect. Thick cut, perfect flakes, wonderful olive oil and lots of garlic as tradition dictates. The attention to detail makes this restaurant a true gem.",
        author: "Maria S."
      },
      {
        title: "True Traditional Flavor",
        rating: 5,
        text: "I was positively surprised. The duck rice was simply divine, cooked to perfection. A menu focused on the flavors of the region and with desserts to finish beautifully.",
        author: "João M."
      },
      {
        title: "Formidable Service",
        rating: 5,
        text: "Formidable service and wonderful food! I highly recommend it, the portions are very well served and the price is very reasonable considering the quality/quantity.",
        author: "Client via TripAdvisor"
      },
      {
        title: "A Must Stop",
        rating: 5,
        text: "Whenever we go to Mafra it's a must stop. Excellent home-cooked food, customer care is spectacular. Not to be missed!",
        author: "Client via TripAdvisor"
      }
    ]
  }
};
