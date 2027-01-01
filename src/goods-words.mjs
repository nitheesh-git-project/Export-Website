// Words of the five product pages. One entry for each product; inside it, one entry for each type, by pack picture.
// Everything here is also in src/content.mjs or follows from it. Nothing is promised that the packs or the limits do not say.
// title  the big name on the page        line  the line below it (left out: the line from content.mjs)
// pour, pick, look  the words on those pictures: [big words, handwriting]        row  the words beside each type in "side by side"

const proof = (limit) => ['An unmarked pack, or ours?', ['Type and weight on the front', 'Origin written on the pack', 'Packing date and lot number', limit, 'New pack or money back if it arrives damaged or wrong']];
const beside = (limit) => ['Type and weight up front', 'Origin on the pack', 'Packing date and lot number', limit];
const icons = (pure) => [['bowl', pure], ['list', 'Quality limits in writing'], ['pin', 'Origin on every pack'], ['back', 'New pack or money back if damaged']];
const less = 'or less', more = 'or more';

export const goods = {
  cashew: {
    kinds: {
      cashew: { title: 'Whole cashews', line: 'Whole kernels, for snacking, sweets and guests.', pour: ['Whole cashews', 'creamy, every day'], pick: 'just one more', look: ['Look at the nut', 'whole, clean, creamy'], row: ['Whole', 'snacks and guests'] },
      cashewcut: { title: 'Cashew splits', pour: ['Cashew splits', 'ready for the pan'], pick: 'handy halves', look: ['Look at the nut', 'two clean halves'], row: ['Splits', 'sweets and ghee'] },
      cashewbit: { title: 'Cashew pieces', pour: ['Cashew pieces', 'ready for sweets'], pick: 'ready to sprinkle', look: ['Look at the nut', 'small and even'], row: ['Pieces', 'gravies, baking'] },
    },
    rows: [26.2, 55.7, 85.2],
    eat: ['Make kaju katli', 'cashew, sugar, a little ghee'], story: ['One fruit, one nut', 'the nut grows under the fruit'], weights: 'from a snack to a festival',
    checks: [['Moisture', '5%', less], ['Broken, in whole packs', '5%', less], ['Surface damage', '2%', less], ['Dark spots', '0.5%', less], ['Insect damage', '0.5%', less], ['Anything not cashew', '0.05%', less]],
    beside: beside('Limits for broken nuts'), versus: proof('Limits for broken and spotted nuts, in writing'),
    icons: icons('Plain cashews, nothing added'),
    about: [['Ingredient', 'Cashew nuts. Nothing else'], ['Tastes like', 'Mild, sweet and buttery'], ['Best before', '6 months from packing, 12 in a vacuum pack'], ['Store it', 'Airtight and cool. Once open, a jar in the fridge'], ['Origin', 'Written on every pack'], ['Allergy', 'Cashew is a tree nut. Do not eat it if you have a nut allergy']],
    uses: ['What will you make?', [
      ['katli', 'Kaju katli', 'Ground to a paste with sugar and a little ghee', 'cashewcut', 'Choose splits'],
      ['pulao', 'Pulao', 'Fried golden in ghee and stirred through', 'cashew', 'Choose whole cashews'],
      ['barfi', 'Barfi', 'Scattered on top while it is still warm', 'cashewbit', 'Choose pieces'],
      ['guests', 'For your guests', 'A bowl on the table beside the sweets', 'cashew', 'Choose whole cashews'],
    ]],
    steps: [['Steamed or roasted', 'in the shell'], ['Shelled', 'the hard shell comes off'], ['Dried', 'to 5% moisture or less'], ['Peeled', 'the thin skin comes off'], ['Sorted', 'whole, splits and pieces']],
    // share of a day's need in 28 g, USDA food tables, raw cashews
    handful: [['Copper', 69], ['Magnesium', 20], ['Zinc', 15], ['Iron', 10], ['Protein', 10]],
  },

  arecanut: {
    kinds: {
      areca: { title: 'White chali arecanut', pour: ['White chali', 'whole and sun dried'], pick: 'hard and dry', look: ['Look at the nut', 'dry, hard and whole'], row: ['White chali', 'whole nuts'] },
      redareca: { title: 'Red Rashi and Api', pour: ['Red Rashi', 'boiled, dried, deep red'], pick: 'deep red', look: ['Look at the nut', 'deep red all over'], row: ['Red Rashi', 'and Api, boiled'] },
      arecacut: { title: 'Split arecanut', pour: ['Split nuts', 'cut in half'], pick: 'clean halves', look: ['Look at the nut', 'white flesh, brown veins'], row: ['Split nuts', 'cut in half'] },
      arecadice: { title: 'Diamond cut arecanut', pour: ['Diamond cut', 'slices and small pieces'], pick: 'cut and ready', look: ['Look at the cut', 'thin slices, clear veins'], row: ['Diamond cut', 'slices and pieces'] },
    },
    rows: [20.8, 42.1, 63.8, 85.8],
    eat: ['For pooja and festivals', 'laid out with flowers and lamps'], story: ['It starts on a palm', 'in shaded, watered gardens'], weights: 'from one tray to a wedding',
    checks: [['Moisture', '7%', less], ['Cracked, broken or dark inside', '12%', less], ['Mould or insects', '3%', less], ['Added colour', 'None']],
    beside: beside('Limits for damaged nuts'), versus: proof('Limits for cracked and damaged nuts, in writing'),
    icons: icons('No added colour'),
    about: [['Ingredient', 'Arecanut. Nothing else'], ['Also called', 'Betel nut, supari or adike'], ['Best before', '12 months from packing'], ['Store it', 'Dry and sealed. Damp turns the centre dark'], ['Origin', 'Written on every pack']],
    uses: ['What is it for?', [
      ['pooja', 'Pooja', 'Whole nuts for the tray, beside the betel leaf', 'areca', 'Choose white chali'],
      ['wedding', 'Weddings', 'Part of the tray of betel leaves and gifts', 'redareca', 'Choose Red Rashi'],
      ['festival', 'Festivals', 'Laid out with flowers, lamps and fruit', 'arecacut', 'Choose split nuts'],
      ['trade', 'Your business', 'Cut and ready, for buyers who process it further', 'arecadice', 'Choose diamond cut'],
    ]],
    steps: [['Grown on a palm', 'in shaded, watered gardens'], ['Picked', 'ripe for white, tender for red'], ['Dried and shelled', 'in the husk, under the sun'], ['Boiled for red', 'only Red Rashi and Api'], ['Sorted and cut', 'whole, halves or slices']],
    home: [['Cut one across the middle', 'White flesh, sharp veins and no dark ring'], ['Knock two together', 'A dry nut clicks'], ['Look at the whole pack', 'Clean, dry and even in colour']],
  },

  'black-pepper': {
    kinds: {
      pepper: { title: 'Whole black pepper', pour: ['Black pepper', 'whole and sun dried'], pick: 'small but sharp', look: ['Look at the berry', 'dark and wrinkled'], row: ['Whole black', 'for every day'] },
      pepperbold: { title: 'Bold black pepper', line: 'Larger berries, sieved out and packed on their own.', pour: ['Bold pepper', 'the larger berries'], pick: 'bigger berries', look: ['Look at the berry', 'round and well filled'], row: ['Bold', 'for pepper fry'] },
      pepperxb: { title: 'Extra bold black pepper', line: 'The largest berries we sieve out, packed on their own.', pour: ['Extra bold pepper', 'our largest size'], pick: 'the big ones', look: ['Look at the berry', 'large and heavy'], row: ['Extra bold', 'for fresh grinding'] },
      wpepper: { title: 'Whole white pepper', pour: ['White pepper', 'skin off, then dried'], pick: 'pale and smooth', look: ['Look at the berry', 'pale, with the skin off'], row: ['White', 'for pale soups'] },
    },
    rows: [20.8, 42.3, 64.3, 86.2],
    eat: ['Crack it over eggs', 'just before you eat'], story: ['It starts on a vine', 'picked by hand, spike by spike'], weights: 'for a jar or a big kitchen',
    checks: [['Moisture', '12%', less], ['Light berries', '5%', less], ['Pinheads and broken', '4%', less], ['Stalks', '1%', less], ['Stones and dust', '0.5%', less], ['Heat (piperine)', '4%', more]],
    beside: beside('Limits for light berries'), versus: proof('Limits for light and broken berries, in writing'),
    icons: icons('Whole berries, nothing added'),
    about: [['Ingredient', 'Whole peppercorns. Nothing else'], ['Tastes like', 'Sharp and warm, with a woody, slightly citrus smell'], ['Best before', '24 months from packing'], ['Store it', 'Whole, sealed and out of the light'], ['Origin', 'Written on every pack']],
    uses: ['What will you make?', [
      ['eggs', 'Eggs', 'Cracked on top just before you eat', 'pepper', 'Choose whole black'],
      ['fry', 'Pepper fry', 'Crushed coarse and fried with curry leaves', 'pepperbold', 'Choose bold'],
      ['masala', 'Fresh masala', 'Ground at home with your other spices', 'pepperxb', 'Choose extra bold'],
      ['soup', 'Soup', 'White pepper leaves no dark specks', 'wpepper', 'Choose white pepper'],
    ]],
    steps: [['Picked by hand', 'when the first berries turn red'], ['Threshed', 'the berries come off the spike'], ['Dried in the sun', 'until the skin wrinkles'], ['Cleaned', 'dust, stalks and light berries go'], ['Sorted by size', 'with a sieve']],
    home: [['Drop a handful in water', 'Heavy berries sink, light ones float'], ['Crush one', 'The smell should reach you at once'], ['Look at the skin', 'Dark, with even wrinkles']],
  },

  cardamom: {
    kinds: {
      cardamom: { title: 'Green cardamom, 8 mm', line: 'Our largest pods, 8 mm across. Picked just before they ripen and dried slowly to keep the colour.', pour: ['8 mm cardamom', 'bold green pods'], pick: 'green and full', look: ['Look at the pod', 'green, closed and full'], row: ['8 mm bold', 'biryani and sweets'] },
      card7: { title: 'Green cardamom, 7 mm', line: 'Green pods, 7 mm across. Picked just before they ripen and dried slowly to keep the colour.', pour: ['7 mm cardamom', 'for every day'], pick: 'closed and full', look: ['Look at the pod', 'green, with clear ribs'], row: ['7 mm', 'for every day'] },
      card6: { title: 'Green cardamom, 6 mm', line: 'Smaller green pods, 6 mm across. Picked just before they ripen and dried slowly to keep the colour.', pour: ['6 mm cardamom', 'small green pods'], pick: 'small and green', look: ['Look at the pod', 'small, green and closed'], row: ['6 mm', 'for the tea pot'] },
      cardseed: { title: 'Cardamom seeds', pour: ['Cardamom seeds', 'out of the pod'], pick: 'just the seeds', look: ['Look at the seeds', 'dark and a little sticky'], row: ['Seeds', 'for grinding'] },
    },
    rows: [20.8, 42.1, 63.8, 85.8],
    eat: ['Sweets love it', 'a pod or two is enough'], story: ['Picked by hand', 'a few pods at a time'], weights: 'a little goes a long way',
    checks: [['Moisture', '13%', less], ['Empty or badly shaped pods', '3%', less], ['Unripe pods', '3%', less], ['Insect damage', '1%', less], ['Aroma (oil)', '3.5%', more], ['Added colour', 'None']],
    beside: beside('Limits for empty pods'), versus: proof('Limits for empty and unripe pods, in writing'),
    icons: icons('No added colour'),
    about: [['Ingredient', 'Green cardamom. Nothing else'], ['Tastes like', 'Sweet, cool and fresh, with a strong smell'], ['Best before', '12 months from packing for whole pods, 6 months for seeds'], ['Store it', 'Whole, sealed, cool and in the dark'], ['Origin', 'Written on every pack']],
    uses: ['What will you make?', [
      ['chai', 'Chai', 'One crushed pod in the pot', 'card6', 'Choose 6 mm'],
      ['biryani', 'Biryani', 'Whole pods in hot ghee, before the rice', 'cardamom', 'Choose 8 mm bold'],
      ['jamun', 'Gulab jamun', 'In the syrup while it is warm', 'card7', 'Choose 7 mm'],
      ['payasam', 'Payasam', 'A pinch of fresh powder at the end', 'cardseed', 'Choose seeds'],
    ]],
    steps: [['Picked by hand', 'just before it ripens'], ['Washed', 'in clean water'], ['Dried slowly', 'in a warm room'], ['Rubbed clean', 'stalks and dust come off'], ['Sorted by size', '8 mm, 7 mm and 6 mm']],
    home: [['Open a pod', 'Dark seeds, packed close together'], ['Rub one seed', 'The smell should stay on your skin'], ['Look at the tip', 'Green, full and closed']],
  },

  coffee: {
    kinds: {
      coffee: { title: 'Roasted coffee beans', pour: ['Roasted beans', 'one even roast'], pick: 'smell this one', look: ['Look at the bean', 'even colour, clean crease'], row: ['Beans', 'grind them fresh'] },
      ground: { title: 'Filter coffee powder', pour: ['Filter powder', 'ready for your filter'], pick: 'just a pinch', look: ['Look at the powder', 'ground for the filter'], row: ['Powder', 'for your filter'] },
    },
    rows: [28.8, 70.8],
    eat: ['Pour it over ice', 'strong coffee, cold milk'], story: ['It starts as a cherry', 'grown slowly, in the shade'], weights: 'for one cup or the whole house',
    checks: [['Moisture', '5%', less], ['Caffeine', '1%', more], ['Chicory', 'None'], ['Added colour', 'None'], ['Added flavour or glaze', 'None']],
    beside: beside('No chicory, in writing'), versus: proof('No chicory and no added flavour, in writing'),
    icons: icons('Pure coffee, no chicory'),
    about: [['Ingredient', 'Coffee. Nothing else'], ['Tastes like', 'Arabica is mild with a gentle sharpness. Robusta is strong, full and good with milk'], ['Best before', '6 months from packing for roasted beans, 4 months for powder'], ['Store it', 'Sealed after every use, away from heat'], ['Origin', 'Written on every pack']],
    uses: ['What will you make?', [
      ['filter', 'Filter coffee', 'With hot milk, in your favourite cup', 'ground', 'Choose filter powder'],
      ['cold', 'Cold coffee', 'Poured over ice with cold milk', 'ground', 'Choose filter powder'],
      ['black', 'Black coffee', 'Ground fresh, with nothing to hide behind', 'coffee', 'Choose roasted beans'],
      ['tiramisu', 'Tiramisu', 'Strong coffee, soaked into the sponge', 'coffee', 'Choose roasted beans'],
    ]],
    steps: [['Picked ripe', 'when the cherry is red'], ['Dried', 'washed first, or in the fruit'], ['Hulled', 'the dry skin comes off'], ['Roasted', 'to one even colour'], ['Packed', 'as beans, or ground for the filter']],
    home: [['Snap a bean', 'The inside should match the outside'], ['Look at the colour', 'Even all over, with no pale centre'], ['Smell the pack', 'Finish it while it still smells fresh']],
    bulk: 'Green beans too: unroasted arabica and robusta, in bulk packs and 60 kg sacks.',
  },
};
