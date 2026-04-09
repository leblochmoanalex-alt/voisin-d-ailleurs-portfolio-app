export const MOOD_MAP = {
  chill: ["chill", "relax", "tea ceremony", "yoga", "philosophy", "meditation", "wine"],
  explore: ["explore", "culture", "walking", "architecture", "photography", "urban", "history", "temples", "markets", "hiking"],
  eat: ["food", "cooking", "pasta", "sushi", "street food", "baking", "curry", "tacos", "wine"],
  goOut: ["music", "party", "dance", "jazz", "opera", "nightlife"],
  meet: ["social", "community", "philosophy", "storytelling", "yoga"]
};

export const CULTURES_INFO = {
  italian: "Traditional Italian experiences Marco loves to share, from pasta making to opera nights.",
  japanese: "Discover the harmony of Tokyo with Yuki, from ancient tea ceremonies to neon jazz bars.",
  moroccan: "Experience the soulful storytelling and vibrant markets of Marrakech with Amara.",
  brazilian: "Feel the energy of Rio with Ricardo, where music and beach life meet in every corner.",
  french: "Explore the hidden artistic soul of Paris with Alex, far beyond the typical tourist paths.",
  portuguese: "Connect with the ocean and philosophy in Lisbon with Sara's unique perspective.",
  indian: "Dive into the vibrant colors and spices of Mumbai with Priya's local workshops.",
  mexican: "Taste the history of Mexico City with Diego's deep knowledge of street food and culture.",
  thai: "Navigate the secret floating markets and sacred temples of Bangkok with Niran.",
  "south african": "Experience the natural beauty and soulful sounds of Cape Town with Lerato."
};

export const SPECIALTIES_INFO = {
  pasta: "Learn the art of third-generation pasta making in a traditional Roman kitchen.",
  sushi: "Master the delicate balance of flavors in an authentic Tokyo sushi workshop.",
  "tea ceremony": "Experience the meditative peace of a traditional Japanese tea ritual.",
  "street food": "Discover the hidden culinary gems of local markets and vibrant streets.",
  "curry workshop": "Explore the complex world of spices in a hands-on Mumbai cooking session.",
  "taco tour": "A historical journey through the best taco stands of Mexico City.",
  "floating market": "Navigate the bustling waterways of Bangkok like a true local.",
  "wine tasting": "Savor the unique flavors of Cape Town's world-renowned vineyards.",
  samba: "Learn the rhythmic steps of Samba in the heart of Rio de Janeiro.",
  baking: "Master the secrets of French pastry in a hidden Parisian bakery."
};

export const MOCK_USERS = [
  {
    id: '1',
    name: 'Alex',
    age: 24,
    city: 'Paris',
    culture: 'french',
    specialty: 'baking',
    bio: 'Passionate about street photography and hidden bakeries. I love showing people the "real" Paris.',
    interests: ['photography', 'baking', 'urban', 'food'],
    vibes: ['eat', 'explore'],
    profilePicture: 'https://picsum.photos/seed/alex/600/800',
    languages: ['French', 'English'],
    matchReason: 'You both love food and urban photography',
    whyMatch: "Alex's artistic eye for Paris perfectly matches your love for urban exploration and authentic local flavors."
  },
  {
    id: '2',
    name: 'Marco',
    age: 31,
    city: 'Rome',
    culture: 'italian',
    specialty: 'pasta',
    bio: 'Third-generation pasta maker. I believe food is the ultimate language of love and connection.',
    interests: ['cooking', 'opera', 'history', 'food'],
    vibes: ['eat', 'explore'],
    profilePicture: 'https://picsum.photos/seed/marco/600/800',
    languages: ['Italian', 'English'],
    matchReason: 'You both love cooking and historical stories',
    whyMatch: "Marco's deep Roman roots and culinary passion align with your interest in history and traditional cooking."
  },
  {
    id: '3',
    name: 'Yuki',
    age: 22,
    city: 'Tokyo',
    culture: 'japanese',
    specialty: 'tea ceremony',
    bio: 'Tech enthusiast by day, jazz bar explorer by night. I can show you the neon lights and the quiet shrines.',
    interests: ['architecture', 'jazz', 'tea ceremony', 'technology'],
    vibes: ['chill', 'explore'],
    profilePicture: 'https://picsum.photos/seed/yuki/600/800',
    languages: ['Japanese', 'English'],
    matchReason: 'You share the same vibe: chill and architectural curiosity',
    whyMatch: "Yuki's blend of modern tech and traditional peace matches your balanced approach to exploration."
  },
  {
    id: '4',
    name: 'Priya',
    age: 28,
    city: 'Mumbai',
    culture: 'indian',
    specialty: 'curry workshop',
    bio: 'Yoga teacher and spice lover. I love sharing the vibrant colors and flavors of my city through food and movement.',
    interests: ['yoga', 'cooking', 'dance', 'spices'],
    vibes: ['eat', 'explore'],
    profilePicture: 'https://picsum.photos/seed/priya/600/800',
    languages: ['Hindi', 'English', 'Marathi'],
    matchReason: 'You both love Indian street food and yoga',
    whyMatch: "Priya's holistic view of Mumbai's culture through movement and spice is perfect for your wellness-focused travel."
  },
  {
    id: '5',
    name: 'Diego',
    age: 26,
    city: 'Mexico City',
    culture: 'mexican',
    specialty: 'taco tour',
    bio: 'History buff and street food expert. Let me take you to the best taco stands and tell you the stories behind them.',
    interests: ['street food', 'music', 'history', 'tacos'],
    vibes: ['eat', 'goOut'],
    profilePicture: 'https://picsum.photos/seed/diego/600/800',
    languages: ['Spanish', 'English'],
    matchReason: 'You both love street food and historical narratives',
    whyMatch: "Diego's passion for the stories behind every taco matches your desire for meaningful cultural experiences."
  },
  {
    id: '6',
    name: 'Niran',
    age: 29,
    city: 'Bangkok',
    culture: 'thai',
    specialty: 'floating market',
    bio: 'Chef and market explorer. I know all the secret spots in the floating markets and the most beautiful temples.',
    interests: ['cooking', 'markets', 'temples', 'street food'],
    vibes: ['explore', 'eat'],
    profilePicture: 'https://picsum.photos/seed/niran/600/800',
    languages: ['Thai', 'English'],
    matchReason: 'You share the same vibe: explore and culinary discovery',
    whyMatch: "Niran's knowledge of Bangkok's hidden waterways and flavors aligns with your adventurous spirit."
  },
  {
    id: '7',
    name: 'Lerato',
    age: 27,
    city: 'Cape Town',
    culture: 'south african',
    specialty: 'wine tasting',
    bio: 'Nature lover and music enthusiast. Cape Town has the best hiking trails and the most soulful jazz bars.',
    interests: ['hiking', 'music', 'wine', 'nature'],
    vibes: ['explore', 'chill'],
    profilePicture: 'https://picsum.photos/seed/lerato/600/800',
    languages: ['English', 'Xhosa', 'Afrikaans'],
    matchReason: 'You both love hiking and soulful music',
    whyMatch: "Lerato's connection to Cape Town's natural beauty and jazz scene matches your love for outdoors and culture."
  },
  {
    id: '8',
    name: 'Sara',
    age: 27,
    city: 'Lisbon',
    culture: 'portuguese',
    specialty: 'surfing',
    bio: 'Yoga teacher and ocean lover. Let\'s share a sunset and talk about life and philosophy.',
    interests: ['yoga', 'surfing', 'philosophy', 'ocean'],
    vibes: ['chill', 'meet'],
    profilePicture: 'https://picsum.photos/seed/sara/600/800',
    languages: ['Portuguese', 'English', 'Spanish'],
    matchReason: 'You both love the ocean and deep conversations',
    whyMatch: "Sara's philosophical approach to life by the sea matches your desire for thoughtful travel connections."
  },
  {
    id: '9',
    name: 'Ricardo',
    age: 26,
    city: 'Rio',
    culture: 'brazilian',
    specialty: 'samba',
    bio: 'Musician and beach lover. I can show you the best live music spots in Rio and teach you some Samba steps!',
    interests: ['music', 'dance', 'beach', 'samba'],
    vibes: ['goOut', 'meet'],
    profilePicture: 'https://picsum.photos/seed/ricardo/600/800',
    languages: ['Portuguese', 'English'],
    matchReason: 'You both love music and energetic social scenes',
    whyMatch: "Ricardo's vibrant Rio energy and musical talent align with your love for dance and community."
  },
  {
    id: '10',
    name: 'Amara',
    age: 29,
    city: 'Marrakech',
    culture: 'moroccan',
    specialty: 'tea ceremony',
    bio: 'Social entrepreneur and storyteller. I love connecting people through shared community projects.',
    interests: ['social', 'community', 'storytelling', 'tea'],
    vibes: ['meet', 'eat'],
    profilePicture: 'https://picsum.photos/seed/amara/600/800',
    languages: ['Arabic', 'French', 'English'],
    matchReason: 'You both love storytelling and community impact',
    whyMatch: "Amara's focus on Marrakech's social fabric and storytelling matches your interest in meaningful human connection."
  }
];

export const MOCK_MESSAGES = [
  { id: '1', sender: 'Alex', text: 'Hey! I saw you are coming to Paris soon.', timestamp: '10:30 AM' },
  { id: '2', sender: 'Me', text: 'Yes! I am so excited to explore the local bakeries you mentioned.', timestamp: '10:32 AM' },
  { id: '3', sender: 'Alex', text: 'Awesome! I know a place in the 11th that has the best croissants in the world.', timestamp: '10:35 AM' },
];
