document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('substitute-form');
  const select = document.getElementById('ingredient-select');
  const resultBox = document.getElementById('substitute-result');

  const SUBS = {
    butter:
      'Butter: Use the same amount of neutral oil, or 1 cup butter = 1 cup margarine, or 1/2 cup butter + 1/2 cup unsweetened applesauce for cakes/muffins. [web:112]',
    oil:
      'Vegetable oil: Substitute melted butter 1:1, or use 3/4 cup oil for each 1 cup butter in many cakes. [web:112]',
    olive_oil:
      'Olive oil: Use neutral vegetable or canola oil 1:1. For strong flavor, swap only part and use neutral oil for the rest. [web:112]',
    margarine:
      'Margarine: Use the same amount of butter or baking‑stable shortening 1:1.',
    shortening:
      'Shortening: Use an equal amount of butter, but expect slightly less tenderness; or use 1 cup shortening = 1 cup coconut oil (firm). [web:112]',
    coconut_oil:
      'Coconut oil: Use the same amount of melted butter or neutral oil; note that coconut flavor will be reduced.',

    milk:
      'Milk: Use equal amount of water plus 1–2 tbsp melted butter per cup, or cup‑for‑cup soy, oat, or almond milk. Yogurt or sour cream can replace milk 1:1 in many bakes (thin with a little water if very thick). [web:113][web:116]',
    buttermilk:
      'Buttermilk: For 1 cup, mix just under 1 cup milk with 1 tbsp lemon juice or vinegar and let sit 5–10 minutes; or use thinned plain yogurt or kefir 1:1. [web:115][web:118]',
    heavy_cream:
      'Heavy cream: Use 3/4 cup milk + 1/4 cup melted butter per cup, or use evaporated milk cup‑for‑cup in many recipes. [web:110]',
    sour_cream:
      'Sour cream: Substitute plain yogurt 1:1, or use the same amount of buttermilk or thick milk for baked goods. [web:113][web:116]',
    yogurt:
      'Plain yogurt: Replace with sour cream 1:1, or thinned buttermilk. For buttermilk, use equal amount of plain yogurt thinned with a little milk. [web:109][web:115]',
    cream_cheese:
      'Cream cheese: Use equal parts mascarpone, thick Greek yogurt cheese, or a mix of ricotta + butter blended smooth.',
    evaporated_milk:
      'Evaporated milk: Use equal amount of heavy cream or half‑and‑half; or 60% of the volume of milk plus 40% cream.',
    condensed_milk:
      'Sweetened condensed milk: Substitute 1 cup sugar + 1/2 cup milk gently cooked down until thick, or use dulce de leche in some recipes.',
    half_half:
      'Half‑and‑half: Use 1/2 whole milk + 1/2 heavy cream, or sub heavy cream thinned with a little milk. [web:113]',
    non_dairy_milk:
      'Non‑dairy milk: Most recipes work with soy, oat, or almond milk cup‑for‑cup in place of dairy milk. Soy milk is closest in behavior to dairy. [web:113][web:116]',

    egg:
      'Eggs: For 1 egg, use 1 tbsp ground flax or chia + 3 tbsp water (flax egg); or 1/4 cup unsweetened applesauce; or 3 tbsp plain yogurt; or 1/4 cup aquafaba (chickpea liquid). [web:111][web:112]',
    egg_white:
      'Egg whites: Use 2 tbsp aquafaba per white for meringues or binding; or 3 tbsp pasteurized liquid egg whites.',

    all_purpose_flour:
      'All‑purpose flour: Replace with bread flour for slightly chewier texture, or cake flour for softer crumb (use 1 cup + 2 tbsp cake flour per 1 cup AP). Self‑rising flour = 1 cup AP + 1 1/2 tsp baking powder + 1/4 tsp salt. [web:112]',
    self_rising_flour:
      'Self‑rising flour: For 1 cup, use 1 cup all‑purpose flour + 1 1/2 tsp baking powder + 1/4 tsp salt. [web:112]',
    cake_flour:
      'Cake flour: Use 1 cup minus 2 tbsp all‑purpose flour plus 2 tbsp cornstarch, sifted together. [web:112]',
    bread_flour:
      'Bread flour: Substitute all‑purpose flour 1:1; dough will be slightly softer and less chewy.',
    cornstarch:
      'Cornstarch: Use 2 tbsp all‑purpose flour for every 1 tbsp cornstarch for thickening, or arrowroot/tapioca starch 1:1.',
    cocoa_powder:
      'Cocoa powder: For unsweetened cocoa, use Dutch‑process cocoa 1:1 (adjust leavening if needed), or carob powder for caffeine‑free bakes.',
    baking_powder:
      'Baking powder: For 1 tsp, use 1/4 tsp baking soda + 1/2 tsp cream of tartar, plus 1/4 tsp cornstarch if storing. [web:112]',
    baking_soda:
      'Baking soda: For 1/4 tsp soda, use about 1 tsp baking powder and slightly reduce other acidic ingredients.',

    granulated_sugar:
      'White sugar: Use brown sugar 1:1 by volume for more flavor, or coconut sugar 1:1, or honey/maple at 3/4 cup per 1 cup sugar and reduce other liquid slightly. [web:117][web:120]',
    brown_sugar:
      'Brown sugar: Best is 1 cup white sugar + 1 tbsp molasses, mixed well; or use coconut sugar 1:1, or raw sugars like demerara/turbinado. [web:112][web:114][web:120]',
    powdered_sugar:
      'Powdered/icing sugar: Blend 1 cup granulated sugar with 1 tbsp cornstarch in a blender until very fine.',
    honey:
      'Honey: Use 3/4 cup sugar + 1–2 tbsp liquid for each 1 cup honey; or maple syrup 1:1 in many recipes.',
    maple_syrup:
      'Maple syrup: Use honey 1:1, or 3/4 cup sugar + 2 tbsp water for each 1 cup syrup.',

    vanilla:
      'Vanilla extract: Use vanilla paste 1:1, seeds from a vanilla bean (1 bean ≈ 2–3 tsp extract), or vanilla sugar in place of some sugar.',
    chocolate_chips:
      'Chocolate chips: Substitute chopped chocolate bars equal in weight, or chocolate chunks or discs.',
    buttermilk_powder:
      'Buttermilk powder: Use regular buttermilk or the milk + lemon/vinegar mix, and omit the water called for with the powder. [web:115]',
    yeast:
      'Yeast: For 1 tsp instant yeast, use about 1 1/4 tsp active dry yeast (bloom first), or use sourdough starter (about 100 g starter per 2–3 cups flour, adjusting hydration).'
  };

  form.addEventListener('submit', () => {
    const key = select.value;

    if (!key) {
      resultBox.textContent = 'Please choose an ingredient first.';
      return;
    }

    const text = SUBS[key];

    if (!text) {
      resultBox.textContent = 'No substitute information available yet for this ingredient.';
      return;
    }

    resultBox.textContent = text;
  });
});
