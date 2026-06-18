const fs = require('fs');
const path = require('path');

const srcFile = path.join(__dirname, '../src/app/category/dog-food/page.tsx');
let content = fs.readFileSync(srcFile, 'utf8');

const categoriesToCreate = [
  {
    name: "Frozen Meat",
    slug: "frozen-meat",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1759742114_buffalo-forequarter-5.jpg",
    aboutPara1: "Delivering freshness that travels the world — our Frozen Meat category offers a wide range of high-quality meat products, carefully processed and blast-frozen to lock in natural taste, tenderness, and nutrition. Sourced from trusted farms and produced under strict hygienic conditions, each product meets international export and food safety standards.",
    aboutPara2: "We supply frozen beef, buffalo, lamb, goat, and chicken cuts in various grades and packaging options suitable for wholesalers, retailers, and distributors across global markets. Whether you require custom cuts, bulk packaging, or private labeling, we ensure consistent quality, on-time delivery, and competitive pricing.",
    aboutPara3: "Partner with us to deliver trusted, healthy, and delicious meat across the globe."
  },
  {
    name: "Omasum & Offal",
    slug: "omasum-offal",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1759824630_omasum-1.jpg",
    aboutPara1: "We specialize in the export of high-quality frozen Omasum and Offal, sourced from healthy livestock and processed under stringent hygiene standards. Our offal products are thoroughly cleaned, bleached (or left natural depending on client preference), and expertly frozen to preserve their freshness, texture, and nutritional value.",
    aboutPara2: "Omasum is a highly sought-after delicacy in many international markets, known for its unique texture and culinary versatility. In addition to omasum, our offal range includes liver, heart, tongue, and other premium by-products. We cater to bulk orders, offering customized packaging and grading to meet the specific demands of importers, distributors, and food processors worldwide.",
    aboutPara3: "With a commitment to quality and prompt delivery, Alnabi Exports is your trusted partner for premium frozen omasum and offal products."
  },
  {
    name: "Dry Guts",
    slug: "tendons-frozen-hock",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1759824683_dry-guts-1.jpg",
    aboutPara1: "We supply high-quality frozen tendons and hocks, carefully processed from healthy livestock and preserved under strict temperature-controlled environments. These products are rich in collagen and protein, making them highly valuable for both culinary applications—such as traditional soups and slow-cooked dishes—and for the production of premium pet chews.",
    aboutPara2: "Our tendons and hocks are meticulously cleaned, trimmed, and blast-frozen to maintain their natural integrity and freshness. We offer a variety of packaging options, including bulk cartons and customized packing, to serve the specific needs of wholesalers, importers, and manufacturers globally.",
    aboutPara3: "Choose Alnabi Exports for consistent quality, safe processing, and reliable supply of frozen tendons and hocks."
  },
  {
    name: "Tail Hairs",
    slug: "tail-hairs",
    image: "https://alnabiexports.com//admin/Assets/uploaded-img/1759824741_tail-hair-1.jpg",
    aboutPara1: "Our Premium Tail Hair Category features carefully selected Goat Tail Hair and Buffalo Tail Hair, sourced from healthy livestock and processed to meet the highest industry standards. Known for their durability, strength, and natural texture, these animal fibers are widely used in various commercial and artisanal applications.",
    aboutPara2: "Goat and buffalo tail hairs are essential materials in the manufacturing of high-quality brushes (such as cosmetic, industrial, and artists' brushes), textiles, upholstery, and traditional crafts. Each batch is thoroughly cleaned, washed, and sterilized to ensure it is free from impurities and safe for immediate use.",
    aboutPara3: "We offer sorted and graded tail hair in different lengths and colors, accommodating bulk orders with customizable packaging for global export. Trust Alnabi Exports for consistent quality and reliable supply in natural animal fibers."
  }
];

categoriesToCreate.forEach(cat => {
  let newContent = content;
  
  // Replace Component Name
  const componentName = cat.name.replace(/[^a-zA-Z]/g, '') + 'Page';
  newContent = newContent.replace(/export default function DogFoodPage\(\) \{/, `export default function ${componentName}() {`);
  
  // Replace Main Image
  newContent = newContent.replace(/https:\/\/alnabiexports\.com\/\/admin\/Assets\/uploaded-img\/1759824513_natural-ear-flat\.jpg/, cat.image);
  
  // Replace Main Title
  newContent = newContent.replace(/<h1 className="showcase-title">Dog Food<\/h1>/, `<h1 className="showcase-title">${cat.name}</h1>`);
  
  // Replace Alt Text
  newContent = newContent.replace(/alt="Dog Food - Premium Quality Products"/, `alt="${cat.name} - Premium Quality Products"`);
  
  // Replace WhatsApp Text
  newContent = newContent.replace(/Dog\+Food/, encodeURIComponent(cat.name).replace(/%20/g, '+'));
  
  // Replace About Heading
  newContent = newContent.replace(/<h2>About Dog Food<\/h2>/, `<h2>About ${cat.name}</h2>`);
  
  // Replace Paragraphs
  newContent = newContent.replace(/<p data-start="184" data-end="449">.*?<\/p>/, `<p>${cat.aboutPara1}</p>`);
  newContent = newContent.replace(/<p data-start="451" data-end="731">.*?<\/p>/, `<p>${cat.aboutPara2}</p>`);
  newContent = newContent.replace(/<p data-start="733" data-end="870">.*?<\/p>/, `<p>${cat.aboutPara3}</p>`);
  
  // Replace Related Products Heading
  newContent = newContent.replace(/<h4 className="mb-0">Products related To Dog Food<\/h4>/, `<h4 className="mb-0">Products related To ${cat.name}</h4>`);
  
  const dirPath = path.join(__dirname, '../src/app/category', cat.slug);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  fs.writeFileSync(path.join(dirPath, 'page.tsx'), newContent);
  console.log('Created', cat.slug);
});

console.log('Done mapping categories.');
