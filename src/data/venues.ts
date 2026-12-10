export const venues = {
  bowling: {
    names: ["Neon Bowl", "ნეონ ბოული"],
    categories: ["Bowling", "ბოულინგი"],
    rating: "4.7",
    reviewCount: 190,
    descriptions: [
      "Enjoy a lively night of bowling with friends.",
      "ისიამოვნე ბოულინგით მეგობრებთან ერთად.",
    ],
    addresses: ["Tbilisi, Georgia", "თბილისი, საქართველო"],
    photos: [
      "photo-1650313525306-b3698a4f3ccd",
      "photo-1650313525306-b3698a4f3ccd",
      "photo-1650313525306-b3698a4f3ccd",
      "photo-1650313525306-b3698a4f3ccd",
    ],
  },
  billiards: {
    names: ["Cue Club", "ქიუ კლუბი"],
    categories: ["Billiards", "ბილიარდი"],
    rating: "4.7",
    reviewCount: 190,
    descriptions: [
      "Settle in for a relaxed game of billiards.",
      "მოეწყვე კომფორტულად და ითამაშე ბილიარდი.",
    ],
    addresses: ["Tbilisi, Georgia", "თბილისი, საქართველო"],
    photos: [
      "photo-1750271328021-d847af57c03c",
      "photo-1770802938506-4ff457fb59c4",
      "photo-1750271328021-d847af57c03c",
      "photo-1770802938506-4ff457fb59c4",
    ],
  },
  games: {
    names: ["Game Zone", "გეიმ ზონა"],
    categories: ["Game zone", "თამაშები"],
    rating: "4.8",
    reviewCount: 275,
    descriptions: [
      "Discover arcade games and a neon-lit night out.",
      "აღმოაჩინე არკადული თამაშები და ფერადი საღამო.",
    ],
    addresses: ["Tbilisi, Georgia", "თბილისი, საქართველო"],
    photos: [
      "photo-1511882150382-421056c89033",
      "photo-1511882150382-421056c89033",
      "photo-1511882150382-421056c89033",
      "photo-1511882150382-421056c89033",
    ],
  },
  dining: {
    names: ["Terrace 21", "ტერასა 21"],
    categories: ["Restaurant & cafe", "რესტორანი და კაფე"],
    rating: "4.9",
    reviewCount: 410,
    descriptions: [
      "A welcoming table, thoughtful food, and a warm atmosphere.",
      "გემრიელი კერძები და თბილი გარემო მყუდრო საღამოსთვის.",
    ],
    addresses: ["Tbilisi, Georgia", "თბილისი, საქართველო"],
    photos: [
      "photo-1517248135467-4c7edcad34c4",
      "photo-1414235077428-338989a2e8c0",
      "photo-1517248135467-4c7edcad34c4",
      "photo-1414235077428-338989a2e8c0",
    ],
  },
  events: {
    names: ["The Yard", "ეზო"],
    categories: ["Events", "ღონისძიებები"],
    rating: "4.6",
    reviewCount: 146,
    descriptions: [
      "Find a welcoming setting for your next celebration.",
      "იპოვე მყუდრო სივრცე შენი შემდეგი ღონისძიებისთვის.",
    ],
    addresses: ["Tbilisi, Georgia", "თბილისი, საქართველო"],
    photos: [
      "photo-1492684223066-81342ee5ff30",
      "photo-1492684223066-81342ee5ff30",
      "photo-1492684223066-81342ee5ff30",
      "photo-1492684223066-81342ee5ff30",
    ],
  },
  karting: {
    names: ["Karting Arena", "კარტინგ არენა"],
    categories: ["Karting", "კარტინგი"],
    rating: "4.9",
    reviewCount: 238,
    descriptions: [
      "Take on the track and race your friends.",
      "გამოდი ტრასაზე და შეეჯიბრე მეგობრებს.",
    ],
    addresses: ["Tbilisi, Georgia", "თბილისი, საქართველო"],
    photos: [
      "photo-1560990817-2a0037ed1246",
      "photo-1560990817-2a0037ed1246",
      "photo-1560990817-2a0037ed1246",
      "photo-1560990817-2a0037ed1246",
    ],
  },
} as const;

export type VenueId = keyof typeof venues;
