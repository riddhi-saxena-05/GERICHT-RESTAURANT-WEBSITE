import images from './images';

const pasta = [
  {
    title: 'Capellini Checca',
    price: '$12.25',
    tags: 'felta cheese,garlic,fresh roma tomatoes,basil',
  },
  {
    title: 'Pena Rosa with Sausage',
    price: '$11.74',
    tags: 'brocolli, peas, mushrooms and sausages in a tomato cream sauce',
  },
  {
    title: 'Fettucini Alfredo',
    price: '$14.25',
    tags: 'cream,garlic and imported italian cheese',
  },
  {
    title: 'Grilled Chicken Linguini',
    price: '$25',
    tags: 'pancetta,onion,zucchini',
  },
  {
    title: 'Shrimp Capellini',
    price: '$16.75',
    tags: 'mushrooms,scallops and fresh fish simmered in a delicate pesto-cream sauce',
  },
];

const pizza = [
  {
    title: 'Supreme Pizza',
    price: '$20',
    tags: 'Sausage,pepporini,canadian bacon',
  },
  {
    title: "Margharita Basil pizza",
    price: '$26',
    tags: 'Fresh tomatoes, fresh garlic, fresh basil, olive oil & cheese',
  },
  {
    title: 'Meat Lovers Pizza',
    price: '$21.45',
    tags: 'mozzarella cheese, BBQ sauce & diced or shredded chicken',
  },
  {
    title: 'Hawaiian Pizza',
    price: '$31',
    tags: 'Canadian bacon & pineapple',
  },
  {
    title: 'Veggie Pizza',
    price: '$26',
    tags: 'Mushrooms, green peppers, black olives & onions',
  },
];

const awards = [
  {
    imgUrl: images.award02,
    title: 'Bib Gourmond',
    subtitle: '"A recognition for exceptional cuisine at an accessible price."',
  },
  {
    imgUrl: images.award01,
    title: 'Rising Star',
    subtitle: ' "The future of cooking, a talentto watch." '
 
  },
  {
    imgUrl: images.award05,
    title: 'AA Hospitality',
    subtitle: ' "Impeccaccable service that elevates every dining experience." '
  },
  {
    imgUrl: images.award03,
    title: 'Outstanding Chef',
    subtitle: ' "Creativity and passion that define culinary mastery." '
  },
];

export default { pasta, pizza, awards };
