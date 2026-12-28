// Бир тест суроосунун модели (Flutter'деги QuizQuestionModel аналогу)
export interface QuizQuestion {
  capital: string;
  correctCountry: string;
  imagePath: string;
}

// Континенттин модели (Flutter'деги ContinentModel аналогу)
export interface Continent {
  id: string;
  name: string;
  imagePath: string;
  questions: QuizQuestion[];
}

export const EUROPE_QUESTIONS: QuizQuestion[] = [
  {
    capital: "London",
    correctCountry: "United Kingdom",
    imagePath: "/country_quiz/coutries/europe/UK_London.jpg",
  },
  {
    capital: "Paris",
    correctCountry: "France",
    imagePath: "/country_quiz/coutries/europe/France_Paris.jpg",
  },
  {
    capital: "Berlin",
    correctCountry: "Germany",
    imagePath: "/country_quiz/coutries/europe/Germay_Berlin.jpg",
  },
  {
    capital: "Rome",
    correctCountry: "Italy",
    imagePath: "/country_quiz/coutries/europe/Italy_Rome.jpg",
  },
  {
    capital: "Madrid",
    correctCountry: "Spain",
    imagePath: "/country_quiz/coutries/europe/Madrid_Spain.jpg",
  },
  {
    capital: "Lisbon",
    correctCountry: "Portugal",
    imagePath: "/country_quiz/coutries/europe/Lisbon_Portugal.jpg",
  },
  {
    capital: "Vienna",
    correctCountry: "Austria",
    imagePath: "/country_quiz/coutries/europe/Austria_Vienna.jpg",
  },
  {
    capital: "Athens",
    correctCountry: "Greece",
    imagePath: "/country_quiz/coutries/europe/Greece_Athens.jpg",
  },
  {
    capital: "Amsterdam",
    correctCountry: "Netherlands",
    imagePath: "/country_quiz/coutries/europe/Nederlands_Amsterdam.jpg",
  },
  {
    capital: "Prague",
    correctCountry: "Czech Republic",
    imagePath: "/country_quiz/coutries/europe/CzechRepublic_Praga.jpg",
  },
];

export const AFRICA_QUESTIONS: QuizQuestion[] = [
  {
    capital: "Cairo",
    correctCountry: "Egypt",
    imagePath: "/country_quiz/coutries/africa/egypt_cairo.jpeg",
  },
  {
    capital: "Nairobi",
    correctCountry: "Kenya",
    imagePath: "/country_quiz/coutries/africa/kenya_nairobi.jpeg",
  },
  {
    capital: "Abuja",
    correctCountry: "Nigeria",
    imagePath: "/country_quiz/coutries/africa/nigeria_abuja.jpeg",
  },
  {
    capital: "Rabat",
    correctCountry: "Morocco",
    imagePath: "/country_quiz/coutries/africa/morocco_rabat.jpeg",
  },
  {
    capital: "Algiers",
    correctCountry: "Algeria",
    imagePath: "/country_quiz/coutries/africa/algeria_algir.jpeg",
  },
  {
    capital: "Addis Ababa",
    correctCountry: "Ethiopia",
    imagePath: "/country_quiz/coutries/africa/ethiopia_ababa.jpeg",
  },
  {
    capital: "Dodoma",
    correctCountry: "Tanzania",
    imagePath: "/country_quiz/coutries/africa/tanzania_dodoma.jpeg",
  },
  {
    capital: "Dakar",
    correctCountry: "Senegal",
    imagePath: "/country_quiz/coutries/africa/senegal_dakar.jpg",
  },
  {
    capital: "Lusaka",
    correctCountry: "Zambia",
    imagePath: "/country_quiz/coutries/africa/zambia_Lusaka.jpeg",
  },
  {
    capital: "Antananarivo",
    correctCountry: "Madagascar",
    imagePath: "/country_quiz/coutries/africa/madagascar_antananrivo.jpeg",
  },
];

export const ASIA_QUESTIONS: QuizQuestion[] = [
  {
    capital: "Bishkek",
    correctCountry: "Kyrgyzstan",
    imagePath: "/country_quiz/coutries/asia/Kyrgyzstan_Bishkek.jpeg",
  },
  {
    capital: "Astana",
    correctCountry: "Kazakhstan",
    imagePath: "/country_quiz/coutries/asia/Kazakstan_Astana.jpeg",
  },
  {
    capital: "Tashkent",
    correctCountry: "Uzbekistan",
    imagePath: "/country_quiz/coutries/asia/Ozbekistan_Tashkent.jpeg",
  },
  {
    capital: "Beijing",
    correctCountry: "China",
    imagePath: "/country_quiz/coutries/asia/China_Pekin.jpeg",
  },
  {
    capital: "Tokyo",
    correctCountry: "Japan",
    imagePath: "/country_quiz/coutries/asia/Japan_Tokio.jpeg",
  },
  {
    capital: "Seoul",
    correctCountry: "South Korea",
    imagePath: "/country_quiz/coutries/asia/Korea_Seul.jpeg",
  },
  {
    capital: "Ankara",
    correctCountry: "Turkey",
    imagePath: "/country_quiz/coutries/asia/Turkie_Ankara.jpeg",
  },
  {
    capital: "Bangkok",
    correctCountry: "Thailand",
    imagePath: "/country_quiz/coutries/asia/Tailand_Bangkok.jpeg",
  },
  {
    capital: "Riyadh",
    correctCountry: "Saudi Arabia",
    imagePath: "/country_quiz/coutries/asia/Saudia_Ar_riyad.jpeg",
  },
];

// Дүйнөнүн 6 континентинин тизмеси
export const CONTINENTS: Continent[] = [
  {
    id: "europe",
    name: "Europe",
    imagePath: "/country_quiz/continents/europe.jpeg",
    questions: EUROPE_QUESTIONS,
  },
  {
    id: "asia",
    name: "Asia",
    imagePath: "/country_quiz/continents/asia.jpeg",
    questions: ASIA_QUESTIONS,
  },
  {
    id: "n_america",
    name: "North America",
    imagePath: "/country_quiz/continents/n_america.jpeg",
    questions: [],
  },
  {
    id: "s_america",
    name: "South America",
    imagePath: "/country_quiz/continents/s_america.jpeg",
    questions: [],
  },
  {
    id: "africa",
    name: "Africa",
    imagePath: "/country_quiz/continents/africa.jpeg",
    questions: AFRICA_QUESTIONS,
  },
  {
    id: "australia",
    name: "Australia",
    imagePath: "/country_quiz/continents/australia.jpeg",
    questions: [],
  },
];
