// Each question is: question text, answer options, index of correct answer.
// Correct answer indexes start at 0.

const quizData = {
  easy: [
    ["What is the capital of India?", ["Mumbai", "New Delhi", "Kolkata", "Chennai"], 1],
    ["How many days are there in a leap year?", ["365", "366", "364", "360"], 1],
    ["Which planet is known as the Red Planet?", ["Venus", "Jupiter", "Mars", "Saturn"], 2],
    ["What is the national animal of India?", ["Lion", "Tiger", "Elephant", "Leopard"], 1],
    ["How many colours are traditionally listed in a rainbow?", ["5", "6", "7", "8"], 2],
    ["Which is the largest ocean?", ["Indian", "Atlantic", "Arctic", "Pacific"], 3],
    ["Which animal is the fastest on land?", ["Lion", "Cheetah", "Horse", "Tiger"], 1],
    ["Which gas do humans need to breathe to survive?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], 0],
    ["Who wrote the Indian national anthem?", ["Rabindranath Tagore", "Mahatma Gandhi", "Bankim Chandra Chatterjee", "Sarojini Naidu"], 0],
    ["How many days are there in a week?", ["5", "6", "7", "8"], 2]
  ],
  medium: [
    ["Which is the smallest continent by land area?", ["Asia", "Europe", "Australia", "Africa"], 2],
    ["Who is credited with inventing the telephone?", ["Thomas Edison", "Alexander Graham Bell", "Isaac Newton", "Guglielmo Marconi"], 1],
    ["What is the currency of Japan?", ["Yuan", "Won", "Yen", "Dollar"], 2],
    ["Which is the longest river in Africa?", ["Congo", "Nile", "Niger", "Zambezi"], 1],
    ["In which year did India gain independence?", ["1942", "1945", "1947", "1950"], 2],
    ["Which vitamin can the human body produce with sunlight exposure?", ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], 3],
    ["What is the chemical symbol for gold?", ["Ag", "Au", "Fe", "Hg"], 1],
    ["Who was the first woman Prime Minister of India?", ["Pratibha Patil", "Indira Gandhi", "Sarojini Naidu", "Sushma Swaraj"], 1],
    ["Which country is known as the Land of the Rising Sun?", ["China", "Thailand", "Japan", "South Korea"], 2],
    ["What is the scientific study of earthquakes called?", ["Meteorology", "Seismology", "Ecology", "Oceanography"], 1]
  ],
  hard: [
    ["Which element has atomic number 74?", ["Tungsten", "Platinum", "Gold", "Mercury"], 0],
    ["Who led the first successful expedition to reach the South Pole?", ["Robert Falcon Scott", "Roald Amundsen", "Ernest Shackleton", "James Cook"], 1],
    ["What is the Hardy–Ramanujan number?", ["1001", "1729", "2025", "1634"], 1],
    ["What is the deepest known point in the world's oceans?", ["Java Trench", "Tonga Trench", "Challenger Deep", "Puerto Rico Trench"], 2],
    ["Which treaty formally ended the state of war between Germany and the Allied Powers after World War I?", ["Treaty of Paris", "Treaty of Versailles", "Treaty of Rome", "Treaty of Vienna"], 1],
    ["What is the SI unit of electric capacitance?", ["Ohm", "Volt", "Farad", "Watt"], 2],
    ["Which ancient centre of learning was located in present-day Bihar?", ["Taxila", "Nalanda", "Vallabhi", "Ujjain"], 1],
    ["Who formulated the uncertainty principle in quantum mechanics?", ["Albert Einstein", "Niels Bohr", "Werner Heisenberg", "Max Planck"], 2],
    ["Which planet has the shortest day in the Solar System?", ["Mars", "Jupiter", "Earth", "Mercury"], 1],
    ["What is the boundary between Earth's crust and mantle called?", ["Gutenberg discontinuity", "Mohorovičić discontinuity", "Lehmann discontinuity", "Conrad discontinuity"], 1]
  ]
};
