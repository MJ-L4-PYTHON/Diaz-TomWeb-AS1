const featuredRecipes = [
  {
    id: "choc_cake_classic",
    name: "Classic Chocolate Cake",
    type: "Cake",
    image: "./media/chococake.jpg",
    shortDescription: "Moist cocoa cake with rich chocolate buttercream.",
    servings: 12,
    time: "1 hr 15 min",
    difficulty: "Intermediate",
    ingredients: [
      "200 g all-purpose flour",
      "60 g cocoa powder",
      "300 g granulated sugar",
      "2 tsp baking powder",
      "1 tsp baking soda",
      "1/2 tsp salt",
      "2 large eggs",
      "240 ml milk",
      "120 ml vegetable oil",
      "2 tsp vanilla extract",
      "240 ml hot coffee or hot water"
    ],
    instructions: [
      "Preheat oven to 180°C and grease two 8-inch round cake tins.",
      "Whisk flour, cocoa powder, sugar, baking powder, baking soda, and salt.",
      "Add eggs, milk, oil, and vanilla; mix until smooth.",
      "Slowly pour in hot coffee and stir; batter will be thin.",
      "Divide into pans and bake 30-35 minutes, until a skewer comes out clean.",
      "Cool completely before frosting with chocolate buttercream."
    ]
  },
  {
    id: "vanilla_cupcakes",
    name: "Vanilla Bean Cupcakes",
    type: "Cupcakes",
    image: "./media/VB.jpg",
    shortDescription: "Soft vanilla cupcakes topped with fluffy vanilla frosting.",
    servings: 12,
    time: "45 min",
    difficulty: "Easy",
    ingredients: [
      "160 g all-purpose flour",
      "150 g granulated sugar",
      "1 1/2 tsp baking powder",
      "1/4 tsp salt",
      "115 g butter, softened",
      "2 large eggs",
      "120 ml milk",
      "1 tsp vanilla extract or vanilla bean paste"
    ],
    instructions: [
      "Preheat oven to 180°C and line a 12-cup muffin tin.",
      "Beat butter and sugar until light and fluffy.",
      "Add eggs one at a time, then mix in vanilla.",
      "Whisk dry ingredients separately, then add alternately with milk.",
      "Divide batter into liners and bake 18-20 minutes.",
      "Cool and frost with vanilla buttercream."
    ]
  },
  {
    id: "choc_chip_cookies",
    name: "Chocolate Chip Cookies",
    type: "Cookies",
    image: "./media/cookie.jpg",
    shortDescription: "Chewy cookies loaded with chocolate chips.",
    servings: 24,
    time: "35 min",
    difficulty: "Easy",
    ingredients: [
      "225 g butter, softened",
      "200 g brown sugar",
      "100 g granulated sugar",
      "2 large eggs",
      "2 tsp vanilla extract",
      "320 g all-purpose flour",
      "1 tsp baking soda",
      "1/2 tsp salt",
      "250 g chocolate chips"
    ],
    instructions: [
      "Preheat oven to 180°C and line baking trays.",
      "Cream butter with both sugars until fluffy.",
      "Beat in eggs and vanilla.",
      "Stir in flour, baking soda, and salt.",
      "Fold in chocolate chips.",
      "Scoop dough onto trays and bake 10-12 minutes until edges are golden."
    ]
  },
  {
    id: "brownies_fudgy",
    name: "Fudgy Brownies",
    type: "Brownies",
    image: "./media/FB.jpg",
    shortDescription: "Dense, fudgy brownies with crackly tops.",
    servings: 16,
    time: "45 min",
    difficulty: "Easy",
    ingredients: [
      "170 g dark chocolate",
      "115 g butter",
      "200 g granulated sugar",
      "2 large eggs",
      "1 tsp vanilla extract",
      "95 g all-purpose flour",
      "25 g cocoa powder",
      "1/4 tsp salt"
    ],
    instructions: [
      "Preheat oven to 180°C and line a 20 cm square pan.",
      "Melt chocolate and butter together, then cool slightly.",
      "Whisk in sugar, eggs, and vanilla until glossy.",
      "Fold in flour, cocoa, and salt just until combined.",
      "Pour into pan and bake 20-25 minutes.",
      "Cool completely before slicing."
    ]
  },
  {
    id: "lemon_loaf",
    name: "Lemon Drizzle Loaf",
    type: "Loaf Cake",
    image: "./media/ldl.jpeg",
    shortDescription: "Soft lemon loaf soaked in tangy lemon syrup.",
    servings: 10,
    time: "1 hr",
    difficulty: "Easy",
    ingredients: [
      "190 g all-purpose flour",
      "200 g granulated sugar",
      "2 tsp baking powder",
      "1/4 tsp salt",
      "115 g butter, melted",
      "2 large eggs",
      "120 ml milk",
      "Zest of 2 lemons",
      "60 ml lemon juice"
    ],
    instructions: [
      "Preheat oven to 175°C and line a loaf tin.",
      "Mix flour, sugar, baking powder, and salt.",
      "Whisk melted butter, eggs, milk, lemon zest, and half the juice.",
      "Combine wet and dry ingredients until just mixed.",
      "Bake 40-45 minutes until a skewer comes out clean.",
      "While warm, poke holes and pour remaining lemon juice mixed with a little sugar over the loaf."
    ]
  },
  {
    id: "banana_bread",
    name: "Banana Bread",
    type: "Bread",
    image: "./media/bb.jpg",
    shortDescription: "Moist banana loaf with a hint of cinnamon.",
    servings: 10,
    time: "1 hr",
    difficulty: "Easy",
    ingredients: [
      "3 ripe bananas, mashed",
      "75 g butter, melted",
      "150 g brown sugar",
      "1 large egg",
      "1 tsp vanilla extract",
      "190 g all-purpose flour",
      "1 tsp baking soda",
      "1/2 tsp cinnamon",
      "Pinch of salt"
    ],
    instructions: [
      "Preheat oven to 175°C and grease a loaf tin.",
      "Combine mashed bananas, melted butter, sugar, egg, and vanilla.",
      "Mix in flour, baking soda, cinnamon, and salt.",
      "Pour into tin and bake 50-55 minutes.",
      "Cool in tin 10 minutes, then on a rack."
    ]
  },
  {
    id: "cinnamon_rolls",
    name: "Cinnamon Rolls",
    type: "Yeasted",
    image: "./media/cr.jpg",
    shortDescription: "Soft rolls rolled with cinnamon sugar and glaze.",
    servings: 12,
    time: "2 hrs",
    difficulty: "Intermediate",
    ingredients: [
      "480 g bread flour",
      "50 g sugar",
      "7 g instant yeast",
      "1 tsp salt",
      "240 ml warm milk",
      "60 g butter, softened",
      "1 large egg",
      "Filling: 100 g brown sugar, 2 tbsp cinnamon, 60 g softened butter"
    ],
    instructions: [
      "Mix flour, sugar, yeast, and salt.",
      "Add warm milk, egg, and butter; knead until smooth and elastic.",
      "Let dough rise until doubled, about 1 hour.",
      "Roll out, spread butter, sprinkle brown sugar and cinnamon.",
      "Roll up, slice, and place in a baking dish. Rise 30 minutes.",
      "Bake at 180°C for 20-25 minutes and glaze if desired."
    ]
  },
  {
    id: "apple_pie",
    name: "Apple Pie",
    type: "Pie",
    image: "./media/ap.jpg",
    shortDescription: "Buttery crust filled with spiced apples.",
    servings: 8,
    time: "2 hrs",
    difficulty: "Intermediate",
    ingredients: [
      "Pie crust for a 23 cm pie (top and bottom)",
      "6 apples, sliced",
      "150 g sugar",
      "2 tbsp flour",
      "1 tsp cinnamon",
      "1/4 tsp nutmeg",
      "1 tbsp lemon juice",
      "1 tbsp butter"
    ],
    instructions: [
      "Preheat oven to 200°C.",
      "Line pie dish with bottom crust.",
      "Toss apples with sugar, flour, spices, and lemon juice.",
      "Fill crust, dot with butter, and cover with top crust.",
      "Cut slits, brush with egg wash, and bake 45-50 minutes.",
      "Cool before slicing."
    ]
  },
  {
    id: "cheesecake_baked",
    name: "Baked Cheesecake",
    type: "Cheesecake",
    image: "./media/cc.jpg",
    shortDescription: "Creamy baked cheesecake on a cookie crust.",
    servings: 12,
    time: "1 hr 30 min",
    difficulty: "Intermediate",
    ingredients: [
      "200 g digestive biscuits, crushed",
      "80 g butter, melted",
      "600 g cream cheese, softened",
      "150 g sugar",
      "3 large eggs",
      "200 ml sour cream",
      "1 tsp vanilla extract"
    ],
    instructions: [
      "Preheat oven to 160°C. Line a 23 cm springform tin.",
      "Mix biscuit crumbs with butter and press into base.",
      "Beat cream cheese and sugar until smooth.",
      "Add eggs one at a time, then sour cream and vanilla.",
      "Pour over crust and bake 50-60 minutes until nearly set.",
      "Cool completely and chill several hours."
    ]
  },
  {
    id: "macarons",
    name: "Almond Macarons",
    type: "Cookies",
    image: "./media/am.jpg",
    shortDescription: "Delicate almond shells with buttercream filling.",
    servings: 24,
    time: "2 hrs",
    difficulty: "Advanced",
    ingredients: [
      "100 g egg whites (about 3)",
      "100 g almond flour",
      "100 g icing sugar",
      "100 g caster sugar",
      "Food colouring (optional)",
      "Buttercream or ganache for filling"
    ],
    instructions: [
      "Sift almond flour and icing sugar together.",
      "Whisk egg whites to soft peaks, gradually add caster sugar until glossy.",
      "Fold in dry ingredients and colouring to a lava-like batter.",
      "Pipe circles on trays, rest 30 minutes to form a skin.",
      "Bake at 150°C for 14-16 minutes and cool.",
      "Sandwich with filling."
    ]
  },
  {
    id: "shortbread",
    name: "Butter Shortbread",
    type: "Cookies",
    image: "./media/bc.jpg",
    shortDescription: "Crisp, buttery shortbread fingers.",
    servings: 20,
    time: "50 min",
    difficulty: "Easy",
    ingredients: [
      "225 g butter, softened",
      "110 g sugar",
      "275 g all-purpose flour",
      "Pinch of salt"
    ],
    instructions: [
      "Preheat oven to 160°C and line a baking tray.",
      "Cream butter and sugar until pale.",
      "Mix in flour and salt to a soft dough.",
      "Press into a rectangle, score fingers, and prick with a fork.",
      "Bake 30-35 minutes until pale golden.",
      "Cool, then cut fully."
    ]
  },
  {
    id: "scones",
    name: "Classic Scones",
    type: "Scones",
    image: "./media/cs.jpg",
    shortDescription: "Tender scones perfect with jam and cream.",
    servings: 8,
    time: "35 min",
    difficulty: "Easy",
    ingredients: [
      "250 g self-raising flour",
      "50 g cold butter",
      "150 ml milk",
      "1 tbsp sugar",
      "Pinch of salt"
    ],
    instructions: [
      "Preheat oven to 220°C and line a tray.",
      "Rub butter into flour, sugar, and salt until crumbly.",
      "Stir in milk to form a soft dough.",
      "Pat out, cut rounds, and place on tray.",
      "Bake 10-12 minutes until risen and golden."
    ]
  },
  {
    id: "blueberry_muffins",
    name: "Blueberry Muffins",
    type: "Muffins",
    image: "./media/bm.jpg",
    shortDescription: "Soft muffins packed with juicy blueberries.",
    servings: 12,
    time: "35 min",
    difficulty: "Easy",
    ingredients: [
      "250 g all-purpose flour",
      "150 g sugar",
      "2 tsp baking powder",
      "1/4 tsp salt",
      "2 large eggs",
      "120 ml milk",
      "80 ml oil or melted butter",
      "150 g blueberries"
    ],
    instructions: [
      "Preheat oven to 190°C and line a muffin tin.",
      "Mix dry ingredients in one bowl.",
      "Whisk eggs, milk, and oil in another.",
      "Combine and fold in blueberries.",
      "Fill liners and bake 18-20 minutes."
    ]
  },
  {
    id: "brookies",
    name: "Brookies",
    type: "Bars",
    image: "./media/bck.jpg",
    shortDescription: "Half brownie, half cookie bar.",
    servings: 16,
    time: "1 hr",
    difficulty: "Intermediate",
    ingredients: [
      "Prepare 1 batch brownie batter",
      "Prepare 1 batch chocolate chip cookie dough"
    ],
    instructions: [
      "Preheat oven to 180°C and line a 20 cm square pan.",
      "Spread brownie batter in an even layer.",
      "Dot cookie dough over the top.",
      "Bake 30-35 minutes until set around edges.",
      "Cool completely before slicing."
    ]
  },
  {
    id: "pumpkin_pie",
    name: "Pumpkin Pie",
    type: "Pie",
    image: "media/pp.jpg",
    shortDescription: "Spiced pumpkin custard in a flaky crust.",
    servings: 8,
    time: "1 hr 20 min",
    difficulty: "Intermediate",
    ingredients: [
      "1 unbaked pie crust",
      "425 g pumpkin purée",
      "2 large eggs",
      "240 ml evaporated milk",
      "150 g brown sugar",
      "1 tsp cinnamon",
      "1/2 tsp ginger",
      "1/4 tsp nutmeg",
      "Pinch of cloves and salt"
    ],
    instructions: [
      "Preheat oven to 200°C.",
      "Whisk all filling ingredients until smooth.",
      "Pour into crust and bake 15 minutes.",
      "Reduce to 180°C and bake 35-40 minutes more.",
      "Cool completely before serving."
    ]
  },
  {
    id: "pavlova",
    name: "Berry Pavlova",
    type: "Meringue",
    image: "media/bplv.jpg",
    shortDescription: "Crisp meringue shell with soft center and berries.",
    servings: 8,
    time: "2 hrs",
    difficulty: "Intermediate",
    ingredients: [
      "4 large egg whites",
      "220 g caster sugar",
      "1 tsp cornstarch",
      "1 tsp vinegar",
      "300 ml whipped cream",
      "Fresh berries"
    ],
    instructions: [
      "Preheat oven to 120°C and line a tray.",
      "Whip egg whites to soft peaks, add sugar gradually to stiff peaks.",
      "Fold in cornstarch and vinegar.",
      "Shape into a circle, bake 1 hour, then cool in oven.",
      "Top with whipped cream and berries."
    ]
  },
  {
    id: "tiramisu_tray",
    name: "Tray Tiramisu",
    type: "No-bake",
    image: "./media/tmt.jpg",
    shortDescription: "Coffee-soaked ladyfingers layered with mascarpone cream.",
    servings: 12,
    time: "30 min + chilling",
    difficulty: "Intermediate",
    ingredients: [
      "300 ml strong coffee, cooled",
      "2 tbsp sugar",
      "400 g ladyfingers",
      "500 g mascarpone",
      "300 ml whipping cream",
      "80 g sugar",
      "Cocoa powder for dusting"
    ],
    instructions: [
      "Sweeten coffee with 2 tbsp sugar.",
      "Whip cream and 80 g sugar to soft peaks.",
      "Fold into mascarpone until smooth.",
      "Dip ladyfingers in coffee, layer in dish with mascarpone cream.",
      "Repeat layers and chill at least 4 hours.",
      "Dust with cocoa before serving."
    ]
  },
  {
    id: "granola_bars",
    name: "Chocolate Granola Bars",
    type: "Bars",
    image: "./media/cgb.jpg",
    shortDescription: "Chewy oat bars with chocolate chips.",
    servings: 16,
    time: "40 min",
    difficulty: "Easy",
    ingredients: [
      "250 g rolled oats",
      "80 g brown sugar",
      "80 g honey",
      "80 g butter, melted",
      "1 tsp vanilla",
      "80 g chocolate chips"
    ],
    instructions: [
      "Preheat oven to 175°C and line a baking tin.",
      "Mix oats, sugar, honey, butter, and vanilla.",
      "Press into tin and sprinkle with chocolate chips.",
      "Bake 20-25 minutes until golden.",
      "Cool completely, then slice."
    ]
  },
  {
    id: "fruit_tart",
    name: "Fresh Fruit Tart",
    type: "Tart",
    image: "./media/fft.jpg",
    shortDescription: "Crisp tart shell with vanilla custard and fruit.",
    servings: 8,
    time: "2 hrs",
    difficulty: "Advanced",
    ingredients: [
      "Sweet tart dough for a 23 cm tart",
      "500 ml pastry cream",
      "Assorted fresh fruit",
      "Apricot jam for glaze"
    ],
    instructions: [
      "Blind-bake tart shell at 180°C until golden and cool.",
      "Fill with chilled pastry cream.",
      "Arrange fruit decoratively on top.",
      "Warm apricot jam with a little water and brush over fruit."
    ]
  },
  {
  id: "carrot_cake",
  name: "Classic Carrot Cake",
  type: "Cake",
  image: "./media/carrotcake.jpg",
  shortDescription: "Moist spiced carrot cake with creamy cream cheese frosting.",
  servings: 10,
  time: "1 hr 30 mins",
  difficulty: "Medium",
  ingredients: [
    "2 cups grated carrots",
    "1 3/4 cups all-purpose flour",
    "1 cup granulated sugar",
    "1/2 cup brown sugar",
    "1 cup vegetable oil",
    "4 large eggs",
    "2 tsp baking powder",
    "1 1/2 tsp baking soda",
    "2 tsp ground cinnamon",
    "1/2 tsp nutmeg",
    "1/2 tsp salt",
    "1 tsp vanilla extract",
    "1/2 cup chopped walnuts (optional)",
    "1/2 cup raisins (optional)",
    "250 g cream cheese",
    "1/2 cup butter, softened",
    "2 cups powdered sugar",
    "1 tsp vanilla (for frosting)"
  ],
  instructions: [
    "Preheat oven to 180°C and grease two 20 cm round cake pans.",
    "In a bowl, whisk together flour, baking powder, baking soda, cinnamon, nutmeg, and salt.",
    "In another bowl, mix sugars, oil, eggs, and vanilla until smooth.",
    "Gradually mix the dry ingredients into the wet ingredients.",
    "Fold in grated carrots, walnuts, and raisins.",
    "Divide batter evenly between pans and bake for 30-35 minutes, until a toothpick comes out clean.",
    "Let cakes cool completely.",
    "Beat cream cheese, butter, powdered sugar, and vanilla until smooth.",
    "Spread frosting between layers and over the cake."
  ]
    }
];
