
// Comprehensive Science Question Bank - K-8 Content
export const scienceQuestionBank = [
  // ===== K-2 GRADE BAND =====
  
  // Life Science Basics (K-2)
  {
    id: 'lifesci-basics:living-1', skillId: 'lifesci-basics', level: 'easy',
    prompt: 'Which is a living thing?',
    choices: ['Rock', 'Tree', 'Car', 'Cloud'],
    correctAnswer: 'Tree',
    explain: 'Living things grow, need food and water, and can reproduce. Trees are alive!'
  },
  {
    id: 'lifesci-basics:living-2', skillId: 'lifesci-basics', level: 'easy',
    prompt: 'What do all animals need to live?',
    choices: ['Toys', 'Food and water', 'Money', 'Cars'],
    correctAnswer: 'Food and water',
    explain: 'All animals need food, water, air, and shelter to survive.'
  },
  {
    id: 'lifesci-basics:living-3', skillId: 'lifesci-basics', level: 'easy',
    prompt: 'Which animal is a mammal?',
    choices: ['Fish', 'Bird', 'Dog', 'Snake'],
    correctAnswer: 'Dog',
    explain: 'Mammals have fur or hair and feed milk to their babies. Dogs are mammals!'
  },
  {
    id: 'lifesci-basics:body-1', skillId: 'lifesci-basics', level: 'easy',
    prompt: 'What do you use to see?',
    choices: ['Ears', 'Eyes', 'Nose', 'Mouth'],
    correctAnswer: 'Eyes',
    explain: 'Eyes are the body parts we use to see and look at things around us.'
  },
  {
    id: 'lifesci-basics:body-2', skillId: 'lifesci-basics', level: 'easy',
    prompt: 'What do you use to smell flowers?',
    choices: ['Eyes', 'Ears', 'Nose', 'Hands'],
    correctAnswer: 'Nose',
    explain: 'The nose contains special sensors that help us smell different scents.'
  },
  {
    id: 'lifesci-basics:needs-1', skillId: 'lifesci-basics', level: 'med',
    prompt: 'What do plants need to grow?',
    choices: ['Only water', 'Only sunlight', 'Sunlight, water, and air', 'Only soil'],
    correctAnswer: 'Sunlight, water, and air',
    explain: 'Plants need sunlight for energy, water for nutrients, and air for breathing.'
  },
  {
    id: 'lifesci-basics:parts-1', skillId: 'lifesci-basics', level: 'med',
    prompt: 'What part of a plant takes in water?',
    choices: ['Leaves', 'Flowers', 'Roots', 'Stem'],
    correctAnswer: 'Roots',
    explain: 'Roots grow underground and absorb water and nutrients from the soil.'
  },

  // Earth Science Weather (K-2)
  {
    id: 'earthsci-weather:weather-1', skillId: 'earthsci-weather', level: 'easy',
    prompt: 'What do you wear when it rains?',
    choices: ['Swimsuit', 'Raincoat', 'T-shirt', 'Shorts'],
    correctAnswer: 'Raincoat',
    explain: 'Raincoats help keep us dry when it is raining outside.'
  },
  {
    id: 'earthsci-weather:weather-2', skillId: 'earthsci-weather', level: 'easy',
    prompt: 'When is it hottest outside?',
    choices: ['Night', 'Morning', 'Afternoon', 'Evening'],
    correctAnswer: 'Afternoon',
    explain: 'The afternoon is usually the hottest part of the day when the sun is highest.'
  },
  {
    id: 'earthsci-weather:seasons-1', skillId: 'earthsci-weather', level: 'easy',
    prompt: 'Which season comes after winter?',
    choices: ['Summer', 'Fall', 'Spring', 'Winter'],
    correctAnswer: 'Spring',
    explain: 'Spring comes after winter, when flowers bloom and weather gets warmer.'
  },
  {
    id: 'earthsci-weather:seasons-2', skillId: 'earthsci-weather', level: 'easy',
    prompt: 'When do leaves fall from trees?',
    choices: ['Spring', 'Summer', 'Fall', 'Winter'],
    correctAnswer: 'Fall',
    explain: 'In fall (autumn), trees lose their leaves as they prepare for winter.'
  },
  {
    id: 'earthsci-weather:water-1', skillId: 'earthsci-weather', level: 'med',
    prompt: 'What happens to water when it gets very cold?',
    choices: ['It becomes steam', 'It freezes into ice', 'It disappears', 'It gets hot'],
    correctAnswer: 'It freezes into ice',
    explain: 'When water gets very cold (32°F or 0°C), it freezes and becomes ice.'
  },
  {
    id: 'earthsci-weather:clouds-1', skillId: 'earthsci-weather', level: 'med',
    prompt: 'What are clouds made of?',
    choices: ['Cotton', 'Tiny water drops', 'Smoke', 'Dust'],
    correctAnswer: 'Tiny water drops',
    explain: 'Clouds are made of tiny water droplets floating in the sky.'
  },

  // Physical Science Properties (K-2)
  {
    id: 'physical-properties:float-1', skillId: 'physical-properties', level: 'easy',
    prompt: 'Which object will float in water?',
    choices: ['Rock', 'Balloon', 'Penny', 'Marble'],
    correctAnswer: 'Balloon',
    explain: 'Light objects like balloons float, while heavy objects sink in water.'
  },
  {
    id: 'physical-properties:sink-1', skillId: 'physical-properties', level: 'easy',
    prompt: 'Which object will sink in water?',
    choices: ['Feather', 'Rock', 'Balloon', 'Cork'],
    correctAnswer: 'Rock',
    explain: 'Heavy objects like rocks sink in water because they weigh more than water.'
  },
  {
    id: 'physical-properties:states-1', skillId: 'physical-properties', level: 'easy',
    prompt: 'What happens to ice when it gets warm?',
    choices: ['It melts', 'It freezes', 'It breaks', 'It flies'],
    correctAnswer: 'It melts',
    explain: 'Ice melts and becomes liquid water when it gets warm.'
  },
  {
    id: 'physical-properties:magnets-1', skillId: 'physical-properties', level: 'med',
    prompt: 'What do magnets attract?',
    choices: ['Plastic', 'Wood', 'Metal', 'Glass'],
    correctAnswer: 'Metal',
    explain: 'Magnets attract certain metals, especially iron and steel objects.'
  },
  {
    id: 'physical-properties:push-1', skillId: 'physical-properties', level: 'med',
    prompt: 'What happens when you push a ball?',
    choices: ['It stops', 'It moves', 'It disappears', 'It changes color'],
    correctAnswer: 'It moves',
    explain: 'Pushing applies force to objects, which makes them move in the direction pushed.'
  },

  // ===== 3-5 GRADE BAND =====
  
  // Life Science Habitats (3-5)
  {
    id: 'lifesci-habitats:habitat-1', skillId: 'lifesci-habitats', level: 'easy',
    prompt: 'What is a habitat?',
    choices: ['A type of food', 'Where animals live', 'A kind of plant', 'A weather pattern'],
    correctAnswer: 'Where animals live',
    explain: 'A habitat is the natural environment where an animal lives and finds everything it needs.'
  },
  {
    id: 'lifesci-habitats:herbivore-1', skillId: 'lifesci-habitats', level: 'easy',
    prompt: 'What do we call animals that eat only plants?',
    choices: ['Carnivores', 'Herbivores', 'Omnivores', 'Producers'],
    correctAnswer: 'Herbivores',
    explain: 'Herbivores are animals that eat only plants, like rabbits, deer, and cows.'
  },
  {
    id: 'lifesci-habitats:carnivore-1', skillId: 'lifesci-habitats', level: 'easy',
    prompt: 'What do we call animals that eat only meat?',
    choices: ['Herbivores', 'Carnivores', 'Omnivores', 'Producers'],
    correctAnswer: 'Carnivores',
    explain: 'Carnivores are animals that eat only meat, like lions, hawks, and sharks.'
  },
  {
    id: 'lifesci-habitats:foodchain-1', skillId: 'lifesci-habitats', level: 'med',
    prompt: 'In a food chain, what do we call the animals that make their own food?',
    choices: ['Consumers', 'Producers', 'Decomposers', 'Predators'],
    correctAnswer: 'Producers',
    explain: 'Producers, usually plants, make their own food using sunlight through photosynthesis.'
  },
  {
    id: 'lifesci-habitats:ecosystem-1', skillId: 'lifesci-habitats', level: 'med',
    prompt: 'What is an ecosystem?',
    choices: ['Only the plants in an area', 'Only the animals in an area', 'All living and non-living things in an area', 'Only the weather in an area'],
    correctAnswer: 'All living and non-living things in an area',
    explain: 'An ecosystem includes all living things and non-living things in an environment working together.'
  },
  {
    id: 'lifesci-habitats:adapt-1', skillId: 'lifesci-habitats', level: 'hard',
    prompt: 'Why do polar bears have thick fur?',
    choices: ['To look pretty', 'To help them swim', 'To keep them warm in cold places', 'To help them see better'],
    correctAnswer: 'To keep them warm in cold places',
    explain: 'Polar bears evolved thick fur as an adaptation to survive in the cold Arctic environment.'
  },

  // Earth Science Systems (3-5)
  {
    id: 'earthsci-systems:rock-1', skillId: 'earthsci-systems', level: 'easy',
    prompt: 'What type of rock is formed by heat and pressure?',
    choices: ['Igneous', 'Sedimentary', 'Metamorphic', 'Granite'],
    correctAnswer: 'Metamorphic',
    explain: 'Metamorphic rocks form when existing rocks are changed by heat and pressure deep in Earth.'
  },
  {
    id: 'earthsci-systems:magma-1', skillId: 'lifesci-systems', level: 'easy',
    prompt: 'What do we call molten rock inside the Earth?',
    choices: ['Lava', 'Magma', 'Coal', 'Granite'],
    correctAnswer: 'Magma',
    explain: 'Magma is molten rock inside the Earth; it becomes lava when it reaches the surface.'
  },
  {
    id: 'earthsci-systems:layers-1', skillId: 'earthsci-systems', level: 'med',
    prompt: 'What is the outermost layer of the Earth called?',
    choices: ['Core', 'Mantle', 'Crust', 'Atmosphere'],
    correctAnswer: 'Crust',
    explain: 'The crust is the thin, solid outer layer of Earth where we live.'
  },
  {
    id: 'earthsci-systems:weather-1', skillId: 'earthsci-systems', level: 'med',
    prompt: 'What causes different seasons on Earth?',
    choices: ['Distance from the Sun', 'Earth\'s tilt', 'Moon phases', 'Ocean currents'],
    correctAnswer: 'Earth\'s tilt',
    explain: 'Earth\'s tilt causes different parts to receive different amounts of sunlight, creating seasons.'
  },

  // Physical Science Forces (3-5)
  {
    id: 'physical-forces:gravity-1', skillId: 'physical-forces', level: 'easy',
    prompt: 'What force pulls objects toward Earth?',
    choices: ['Magnetism', 'Gravity', 'Friction', 'Electricity'],
    correctAnswer: 'Gravity',
    explain: 'Gravity is the force that pulls all objects toward the center of Earth.'
  },
  {
    id: 'physical-forces:friction-1', skillId: 'physical-forces', level: 'easy',
    prompt: 'Which surface has the most friction?',
    choices: ['Ice', 'Sandpaper', 'Glass', 'Oil'],
    correctAnswer: 'Sandpaper',
    explain: 'Sandpaper has a very rough surface, creating lots of friction that slows down moving objects.'
  },
  {
    id: 'physical-forces:motion-1', skillId: 'physical-forces', level: 'med',
    prompt: 'What happens to an object in motion if no force acts on it?',
    choices: ['It stops immediately', 'It keeps moving', 'It speeds up', 'It changes direction'],
    correctAnswer: 'It keeps moving',
    explain: 'Newton\'s first law states that objects in motion stay in motion unless acted upon by a force.'
  },
  {
    id: 'physical-forces:machines-1', skillId: 'physical-forces', level: 'med',
    prompt: 'What simple machine is a ramp?',
    choices: ['Lever', 'Pulley', 'Inclined plane', 'Wheel and axle'],
    correctAnswer: 'Inclined plane',
    explain: 'An inclined plane (ramp) makes it easier to move objects to higher places.'
  },

  // ===== 6-8 GRADE BAND =====
  
  // Life Science Cells (6-8)
  {
    id: 'lifesci-cells:cell-1', skillId: 'lifesci-cells', level: 'easy',
    prompt: 'What is the basic unit of life?',
    choices: ['Tissue', 'Organ', 'Cell', 'Organism'],
    correctAnswer: 'Cell',
    explain: 'Cells are the smallest units of life and the building blocks of all living things.'
  },
  {
    id: 'lifesci-cells:membrane-1', skillId: 'lifesci-cells', level: 'easy',
    prompt: 'What controls what enters and leaves a cell?',
    choices: ['Nucleus', 'Cell membrane', 'Cytoplasm', 'Mitochondria'],
    correctAnswer: 'Cell membrane',
    explain: 'The cell membrane acts like a gatekeeper, controlling what substances enter and exit the cell.'
  },
  {
    id: 'lifesci-cells:nucleus-1', skillId: 'lifesci-cells', level: 'med',
    prompt: 'What is the control center of the cell?',
    choices: ['Cytoplasm', 'Nucleus', 'Cell wall', 'Vacuole'],
    correctAnswer: 'Nucleus',
    explain: 'The nucleus contains DNA and controls all cell activities, like the brain of the cell.'
  },
  {
    id: 'lifesci-cells:dna-1', skillId: 'lifesci-cells', level: 'med',
    prompt: 'What carries genetic information in living things?',
    correctAnswer: 'DNA',
    explain: 'DNA (deoxyribonucleic acid) contains the genetic instructions for all living organisms.'
  },
  {
    id: 'lifesci-cells:photosyn-1', skillId: 'lifesci-cells', level: 'hard',
    prompt: 'What process do plants use to make food from sunlight?',
    correctAnswer: 'Photosynthesis',
    explain: 'Photosynthesis is how plants convert sunlight, carbon dioxide, and water into glucose and oxygen.'
  },

  // Earth Science Geology/Astronomy (6-8)
  {
    id: 'earthsci-geology:plates-1', skillId: 'earthsci-geology', level: 'easy',
    prompt: 'What causes earthquakes?',
    choices: ['Rain', 'Moving tectonic plates', 'Wind', 'Ocean waves'],
    correctAnswer: 'Moving tectonic plates',
    explain: 'Earthquakes occur when tectonic plates in Earth\'s crust move and create sudden releases of energy.'
  },
  {
    id: 'earthsci-geology:fossil-1', skillId: 'earthsci-geology', level: 'easy',
    prompt: 'What are fossils?',
    choices: ['Living animals', 'Remains of ancient organisms', 'Types of rocks', 'Weather patterns'],
    correctAnswer: 'Remains of ancient organisms',
    explain: 'Fossils are preserved remains or traces of organisms that lived millions of years ago.'
  },
  {
    id: 'earthsci-geology:solar-1', skillId: 'earthsci-geology', level: 'med',
    prompt: 'What is at the center of our solar system?',
    choices: ['Earth', 'Moon', 'Sun', 'Jupiter'],
    correctAnswer: 'Sun',
    explain: 'The Sun is a star at the center of our solar system, and all planets orbit around it.'
  },
  {
    id: 'earthsci-geology:moon-1', skillId: 'earthsci-geology', level: 'med',
    prompt: 'What causes ocean tides on Earth?',
    choices: ['Wind', 'Earth\'s rotation', 'Moon\'s gravity', 'Sun\'s heat'],
    correctAnswer: 'Moon\'s gravity',
    explain: 'The Moon\'s gravitational pull on Earth\'s oceans causes the rise and fall of tides.'
  },

  // Physical Science Matter/Energy (6-8)
  {
    id: 'physical-matter:atom-1', skillId: 'physical-matter', level: 'easy',
    prompt: 'What is the smallest unit of an element?',
    correctAnswer: 'Atom',
    explain: 'Atoms are the smallest particles that still have the properties of an element.'
  },
  {
    id: 'physical-matter:states-1', skillId: 'physical-matter', level: 'easy',
    prompt: 'What are the three main states of matter?',
    choices: ['Hot, cold, warm', 'Solid, liquid, gas', 'Big, medium, small', 'Fast, medium, slow'],
    correctAnswer: 'Solid, liquid, gas',
    explain: 'The three main states of matter are solid, liquid, and gas, defined by particle movement.'
  },
  {
    id: 'physical-matter:element-1', skillId: 'physical-matter', level: 'med',
    prompt: 'What is an element?',
    choices: ['A mixture of atoms', 'A substance made of one type of atom', 'A compound', 'A solution'],
    correctAnswer: 'A substance made of one type of atom',
    explain: 'An element is a pure substance made of only one type of atom, like oxygen or gold.'
  },
  {
    id: 'physical-matter:energy-1', skillId: 'physical-matter', level: 'med',
    prompt: 'What type of energy does a moving object have?',
    choices: ['Potential energy', 'Kinetic energy', 'Chemical energy', 'Nuclear energy'],
    correctAnswer: 'Kinetic energy',
    explain: 'Kinetic energy is the energy of motion - any moving object has kinetic energy.'
  },

  // Additional questions to reach ~100+ items
  {
    id: 'lifesci-basics:growth-1', skillId: 'lifesci-basics', level: 'easy',
    prompt: 'What happens to living things as they get older?',
    choices: ['They shrink', 'They grow', 'They stay the same', 'They disappear'],
    correctAnswer: 'They grow',
    explain: 'All living things grow and develop as they age, from babies to adults.'
  },
  {
    id: 'lifesci-basics:baby-1', skillId: 'lifesci-basics', level: 'easy',
    prompt: 'What do we call a baby cat?',
    choices: ['Puppy', 'Kitten', 'Cub', 'Chick'],
    correctAnswer: 'Kitten',
    explain: 'A baby cat is called a kitten, just like a baby dog is called a puppy.'
  },
  {
    id: 'earthsci-weather:sun-1', skillId: 'earthsci-weather', level: 'easy',
    prompt: 'What gives us light during the day?',
    choices: ['Moon', 'Stars', 'Sun', 'Clouds'],
    correctAnswer: 'Sun',
    explain: 'The Sun is our closest star and provides light and heat during the day.'
  },
  {
    id: 'physical-properties:hot-1', skillId: 'physical-properties', level: 'easy',
    prompt: 'What happens to most things when they get hot?',
    choices: ['They shrink', 'They expand', 'They turn blue', 'They become heavy'],
    correctAnswer: 'They expand',
    explain: 'Most materials expand (get bigger) when heated because their particles move more.'
  },
  {
    id: 'lifesci-habitats:predator-1', skillId: 'lifesci-habitats', level: 'med',
    prompt: 'What do we call an animal that hunts other animals?',
    choices: ['Prey', 'Predator', 'Producer', 'Decomposer'],
    correctAnswer: 'Predator',
    explain: 'A predator is an animal that hunts and eats other animals for food.'
  },
  {
    id: 'earthsci-systems:volcano-1', skillId: 'earthsci-systems', level: 'med',
    prompt: 'What comes out of a volcano during an eruption?',
    choices: ['Water', 'Lava', 'Snow', 'Wind'],
    correctAnswer: 'Lava',
    explain: 'During a volcanic eruption, hot melted rock called lava flows out of the volcano.'
  },
  {
    id: 'physical-forces:balance-1', skillId: 'physical-forces', level: 'med',
    prompt: 'What happens when forces on an object are balanced?',
    choices: ['It speeds up', 'It slows down', 'It doesn\'t change motion', 'It disappears'],
    correctAnswer: 'It doesn\'t change motion',
    explain: 'When forces are balanced, an object at rest stays at rest, and moving objects keep moving.'
  },
  {
    id: 'lifesci-cells:plant-1', skillId: 'lifesci-cells', level: 'med',
    prompt: 'What do plant cells have that animal cells don\'t?',
    choices: ['Nucleus', 'Cell membrane', 'Cell wall', 'Cytoplasm'],
    correctAnswer: 'Cell wall',
    explain: 'Plant cells have a rigid cell wall outside the membrane that gives plants structure and support.'
  }
];

// Utility functions for question selection
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateScienceSeed(total = 500) {
  // For now, return the base bank and extend with variations
  let questions = [...scienceQuestionBank];
  
  // If we need more questions, create variations
  while (questions.length < total) {
    const baseQuestion = questions[Math.floor(Math.random() * scienceQuestionBank.length)];
    const variation = {
      ...baseQuestion,
      id: `${baseQuestion.id}-var-${questions.length}`,
    };
    questions.push(variation);
  }
  
  return questions.slice(0, total);
}

export function sampleQuestions({ count = 20, gradeBand = '3-5', skillId = null }) {
  const gradeSkillMap = {
    'K-2': ['lifesci-basics', 'earthsci-weather', 'physical-properties'],
    '3-5': ['lifesci-habitats', 'earthsci-systems', 'physical-forces'], 
    '6-8': ['lifesci-cells', 'earthsci-geology', 'physical-matter']
  };
  
  // Start with all questions
  let filteredQuestions = [...scienceQuestionBank];
  
  // Filter by grade band
  if (gradeBand && gradeSkillMap[gradeBand]) {
    filteredQuestions = filteredQuestions.filter(q => 
      gradeSkillMap[gradeBand].includes(q.skillId)
    );
  }
  
  // Filter by specific skill
  if (skillId && skillId !== 'mixed') {
    filteredQuestions = filteredQuestions.filter(q => q.skillId === skillId);
  }

  // If there are no questions matching the criteria, return an empty array.
  if (filteredQuestions.length === 0) {
    console.warn("No questions found matching the criteria.");
    return [];
  }

  // Shuffle the filtered questions to ensure randomness.
  const shuffledQuestions = shuffleArray(filteredQuestions);
  
  // Return up to `count` questions.
  // If `count` is greater than the number of available unique questions,
  // it will return all available unique questions without repetition.
  return shuffledQuestions.slice(0, count);
}
