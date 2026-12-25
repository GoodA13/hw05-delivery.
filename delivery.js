//მონაცემები:

const orderTotal = 49;
const deliveryDistance = 7;
const isMember = true;

//გამოთვლა:
//გადაწყვეტილება:

let deliveryFee;
let isFreeDelivery;

if (isMember || orderTotal >= 50) {
    deliveryFee =0;
    isFreeDelivery = true;

} else {
    deliveryFee = 3 + (0.5 * deliveryDistance);
    isFreeDelivery = false;
}

//შედეგი:

const finalTotal = orderTotal + deliveryFee;

if (isFreeDelivery) {
    console.log(`მიტანა უფასოა. თქვენი შეკვეთის ღირებულება ${finalTotal} ლარი.`);
}else {
    console.log(`მიტანის საფასურია ${deliveryFee} ლარი (${deliveryDistance} კმ. მანძილზე), გადასახდელი თანხა შეადგენს ${finalTotal} ლარს.`);
}

//ძირათადად მქონდა SyntaxError რომლის მიზეზი იყო დამხურავი ფრჩხილები და წერტილ_მძიმე, მარტივად აღმოვაჩინე შევასწორე და კოდი გაეშვა უპრობლემოდ.

/*const orderTotal = 49;
const deliveryDistance = 7;
const isMember = false;
ასეთ შემთხვევაში კოდი დაბეჭდავს
მიტანის საფასურია 6.5 ლარი (7 კმ. მანძილზე), 
გადასახდელი თანხა შეადგენს 55.5 ლარს.*/

/*const orderTotal = 130;
const deliveryDistance = 7;
const isMember = false;
ამ შემთხვევაში კოდი დაბეჭდავს
მიტანა უფასოა. თქვენი შეკვეთის ღირებულება 130 ლარი.*/

/*const orderTotal = 23;
const deliveryDistance = 55;
const isMember = false;
ამ შემთხვევაში კოდი დაბეჭდავს
მიტანის საფასურია 30.5 ლარი (55 კმ. მანძილზე), 
გადასახდელი თანხა შეადგენს 53.5 ლარს.*/

/*const orderTotal = 23;
const deliveryDistance = 55;
const isMember = true;
თუ isMember იქნება true ამ შემთხვევაში მხოლოდ 
შეკვეთის ღირებულებას გადაიხდის მომხმარებელი.*/