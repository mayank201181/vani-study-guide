/* Biology — Edexcel IGCSE (9-1) Higher / Triple
   Topics: Fundamental Biology, Digestive System, Plant Biology, Ecology & Environment */
window.BIOLOGY = {
  id: 'biology',
  name: 'Biology',
  color: '#16a085',
  soft: '#e3f5f0',
  note: 'Triple',
  blurb: 'Cells, enzymes, photosynthesis and how living things fit together in ecosystems.',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3c0 7 10 11 10 18"/><path d="M17 3c0 7-10 11-10 18"/><path d="M8.5 6h7"/><path d="M7.5 10h9"/><path d="M7.5 14h9"/><path d="M8.5 18h7"/></svg>',

  topics: [
    /* ============================ 1. FUNDAMENTAL BIOLOGY ============================ */
    {
      id: 'fundamentals',
      name: 'Fundamentals of Life',
      blurb: 'Characteristics of living things, cell structure and respiration.',
      learn: `
        <h3>What makes something "alive"?</h3>
        <p>All living organisms share <strong>seven life processes</strong>. Remember them with <span class="key">MRS GREN</span>:</p>
        <table>
          <tr><th>Letter</th><th>Process</th><th>Meaning</th></tr>
          <tr><td>M</td><td>Movement</td><td>Change position or move parts of the body</td></tr>
          <tr><td>R</td><td>Respiration</td><td>Release energy from food</td></tr>
          <tr><td>S</td><td>Sensitivity</td><td>Respond to surroundings (stimuli)</td></tr>
          <tr><td>G</td><td>Growth</td><td>Get bigger / more complex</td></tr>
          <tr><td>R</td><td>Reproduction</td><td>Produce offspring</td></tr>
          <tr><td>E</td><td>Excretion</td><td>Remove waste products of reactions</td></tr>
          <tr><td>N</td><td>Nutrition</td><td>Take in nutrients for energy and growth</td></tr>
        </table>

        <h3>Levels of organisation</h3>
        <p>Living things are built up in stages:</p>
        <p class="eq">organelles → cells → tissues → organs → organ systems → organism</p>
        <ul>
          <li>A <span class="key">cell</span> is the basic unit of life.</li>
          <li>A <span class="key">tissue</span> is a group of similar cells doing one job (e.g. muscle tissue).</li>
          <li>An <span class="key">organ</span> is several tissues working together (e.g. the heart).</li>
          <li>An <span class="key">organ system</span> is several organs (e.g. the digestive system).</li>
        </ul>

        <h3>Cell structure</h3>
        <h4>Parts found in both animal and plant cells</h4>
        <ul>
          <li><span class="key">Nucleus</span> — controls the cell and contains DNA (the genetic instructions).</li>
          <li><span class="key">Cytoplasm</span> — jelly where most chemical reactions happen.</li>
          <li><span class="key">Cell membrane</span> — controls what enters and leaves the cell.</li>
          <li><span class="key">Mitochondria</span> — site of <strong>aerobic respiration</strong> (release energy).</li>
          <li><span class="key">Ribosomes</span> — make proteins (protein synthesis).</li>
        </ul>
        <h4>Extra parts found <em>only</em> in plant cells</h4>
        <ul>
          <li><span class="key">Cell wall</span> (made of cellulose) — strong outer layer for support.</li>
          <li><span class="key">Chloroplasts</span> — contain chlorophyll, absorb light for photosynthesis.</li>
          <li><span class="key">Permanent vacuole</span> — filled with cell sap, keeps the cell firm (turgid).</li>
        </ul>
        <div class="callout tip"><strong>Exam tip:</strong> If you can see a cell wall, chloroplasts and a large vacuole, it must be a <strong>plant</strong> cell. Animal cells have none of these three.</div>

        <h3>Respiration — releasing energy</h3>
        <p>Respiration happens in <strong>every living cell, all the time</strong>. It transfers energy from glucose so the cell can work. The energy is stored briefly as a molecule called <span class="key">ATP</span>.</p>
        <h4>Aerobic respiration (with oxygen)</h4>
        <p class="eq">glucose + oxygen → carbon dioxide + water (+ energy)</p>
        <p class="eq">C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O</p>
        <p>Releases a <strong>lot</strong> of energy. Takes place in the mitochondria.</p>
        <h4>Anaerobic respiration (without oxygen)</h4>
        <p>In <strong>animals/muscles</strong>:</p>
        <p class="eq">glucose → lactic acid (+ a little energy)</p>
        <p>In <strong>plants and yeast</strong> (called <span class="key">fermentation</span>):</p>
        <p class="eq">glucose → ethanol + carbon dioxide (+ a little energy)</p>
        <p>Anaerobic respiration releases <strong>much less</strong> energy because glucose is only partly broken down.</p>

        <h3>Microorganisms put to work</h3>
        <ul>
          <li><strong>Yeast</strong> ferments sugar → CO₂ makes bread rise; ethanol is used in brewing.</li>
          <li><strong>Bacteria (Lactobacillus)</strong> turn the sugar (lactose) in milk into lactic acid, which thickens it into <span class="key">yoghurt</span>.</li>
        </ul>
      `,
      diagram: [
        {
          caption: 'Animal cell vs plant cell — the plant cell has three extra parts',
          svg: `<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" role="img">
            <!-- animal cell -->
            <ellipse cx="160" cy="160" rx="120" ry="95" fill="#ffe9ef" stroke="#e85d8a" stroke-width="3"/>
            <circle cx="150" cy="150" r="34" fill="#c44569"/>
            <circle cx="150" cy="150" r="12" fill="#7d2748"/>
            <ellipse cx="210" cy="200" rx="22" ry="11" fill="#f6b93b" transform="rotate(20 210 200)"/>
            <ellipse cx="110" cy="205" rx="20" ry="10" fill="#f6b93b" transform="rotate(-15 110 205)"/>
            <circle cx="195" cy="115" r="4" fill="#6a4cff"/><circle cx="120" cy="110" r="4" fill="#6a4cff"/><circle cx="95" cy="160" r="4" fill="#6a4cff"/>
            <text x="160" y="40" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#c44569">Animal cell</text>
            <text x="150" y="155" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#fff">nucleus</text>
            <text x="210" y="245" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#b8860b">mitochondria</text>
            <!-- plant cell -->
            <rect x="360" y="70" width="240" height="190" rx="10" fill="#e3f5e9" stroke="#3aa063" stroke-width="6"/>
            <rect x="368" y="78" width="224" height="174" rx="6" fill="#eafaf0" stroke="#7bc99b" stroke-width="2"/>
            <rect x="430" y="130" width="100" height="70" rx="8" fill="#bfe3cf"/>
            <circle cx="410" cy="115" r="26" fill="#c44569"/><circle cx="410" cy="115" r="9" fill="#7d2748"/>
            <ellipse cx="540" cy="110" rx="14" ry="9" fill="#2ecc71" transform="rotate(25 540 110)"/>
            <ellipse cx="400" cy="225" rx="14" ry="9" fill="#2ecc71"/>
            <ellipse cx="555" cy="225" rx="18" ry="9" fill="#f6b93b"/>
            <text x="480" y="40" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="bold" fill="#3aa063">Plant cell</text>
            <text x="480" y="170" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#3a7a5a">vacuole</text>
            <text x="410" y="118" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#fff">nucleus</text>
            <text x="540" y="95" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#1e8449">chloroplast</text>
            <text x="480" y="285" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#3aa063">+ cell wall, chloroplasts, vacuole</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'MRS GREN — the 7 life processes', text: '<b>M</b>ovement, <b>R</b>espiration, <b>S</b>ensitivity, <b>G</b>rowth, <b>R</b>eproduction, <b>E</b>xcretion, <b>N</b>utrition.' },
        { title: 'Plant-only parts', text: 'A plant needs a <b>W</b>all, <b>C</b>hloroplasts and a <b>V</b>acuole → "<b>Walls Catch Vines</b>". If a cell has these, it is a plant.' },
        { title: 'Mitochondria', text: '"<b>Mighty</b>-chondria" are the <b>powerhouse</b> — they release the most energy, by aerobic respiration.' }
      ],
      realWorld: [
        { title: 'Brewing and baking', text: 'Every loaf of bread and bottle of beer relies on yeast fermentation — the same anaerobic respiration you learn here.' },
        { title: 'Sports science', text: 'When athletes sprint, their muscles run out of oxygen and respire anaerobically, building up lactic acid — that burning feeling. Coaches train athletes to clear it faster.' },
        { title: 'Medicine & cancer research', text: 'Cancer cells have unusual mitochondria and energy use. Understanding cell respiration is central to designing drugs that target tumours without harming healthy cells.' },
        { title: 'Yoghurt and probiotics', text: 'A billion-dollar food industry is built on Lactobacillus bacteria turning milk into yoghurt and cheese.' }
      ],
      mistakes: [
        '<b>Respiration is NOT breathing.</b> Breathing (ventilation) moves air; respiration is a chemical reaction inside cells. Don\'t mix them up.',
        '<b>All cells respire</b> — including plant cells, all the time, day and night. Plants both respire AND photosynthesise.',
        'Saying a cell is a plant cell just because it has a nucleus, cytoplasm and membrane — those are in animal cells too. Look for the <b>three plant-only features</b>.',
        'Writing "energy is made" or "produced". Energy is <b>released / transferred</b>, never created.',
        'Forgetting the balanced symbol equation needs <b>6</b> in front of O₂, CO₂ and H₂O.'
      ],
      flashcards: [
        { q: 'What do the letters MRS GREN stand for?', a: 'Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition.' },
        { q: 'Name the three structures found in plant cells but NOT animal cells.', a: 'Cell wall (cellulose), chloroplasts, and a permanent vacuole.' },
        { q: 'What is the job of the mitochondria?', a: 'Site of aerobic respiration — they release energy from glucose.' },
        { q: 'Word equation for aerobic respiration?', a: 'Glucose + oxygen → carbon dioxide + water (+ energy).' },
        { q: 'What does anaerobic respiration in yeast produce?', a: 'Ethanol + carbon dioxide (this is fermentation).' },
        { q: 'What does anaerobic respiration in muscle produce?', a: 'Lactic acid.' },
        { q: 'Which organelle makes proteins?', a: 'Ribosomes.' },
        { q: 'What molecule stores the energy released by respiration?', a: 'ATP.' }
      ]
    },

    /* ============================ 2. DIGESTIVE SYSTEM ============================ */
    {
      id: 'digestion',
      name: 'Diet & the Digestive System',
      blurb: 'Balanced diet, enzymes and how food is broken down and absorbed.',
      learn: `
        <h3>A balanced diet</h3>
        <p>A balanced diet contains the right proportions of seven things:</p>
        <table>
          <tr><th>Nutrient</th><th>Why you need it</th><th>Food source</th></tr>
          <tr><td>Carbohydrates</td><td>Main energy source</td><td>Bread, rice, pasta</td></tr>
          <tr><td>Proteins</td><td>Growth & repair</td><td>Meat, fish, beans</td></tr>
          <tr><td>Lipids (fats)</td><td>Energy store, insulation</td><td>Butter, oils, nuts</td></tr>
          <tr><td>Vitamins (A, C, D)</td><td>Various — e.g. vitamin C prevents scurvy</td><td>Fruit & veg</td></tr>
          <tr><td>Minerals (Ca, Fe)</td><td>Calcium for bones, iron for blood</td><td>Dairy, red meat</td></tr>
          <tr><td>Fibre</td><td>Keeps food moving through the gut</td><td>Wholegrains, veg</td></tr>
          <tr><td>Water</td><td>Needed for all reactions</td><td>Drinks, food</td></tr>
        </table>
        <p>Energy needs change with <strong>activity level, age, sex and pregnancy</strong> — an active teenager needs more energy than an inactive adult.</p>

        <h3>The building blocks</h3>
        <p>Large food molecules are made of small basic units joined together:</p>
        <ul>
          <li><span class="key">Carbohydrates</span> are made of <strong>simple sugars</strong> (e.g. starch → glucose).</li>
          <li><span class="key">Proteins</span> are made of <strong>amino acids</strong>.</li>
          <li><span class="key">Lipids</span> are made of <strong>fatty acids + glycerol</strong> (3 fatty acids + 1 glycerol).</li>
        </ul>

        <h3>Enzymes — biological catalysts</h3>
        <p>Enzymes <strong>speed up reactions</strong> without being used up. Digestion uses three groups:</p>
        <table>
          <tr><th>Enzyme</th><th>Breaks down</th><th>Into</th></tr>
          <tr><td>Carbohydrase (e.g. amylase)</td><td>Starch</td><td>Simple sugars (glucose)</td></tr>
          <tr><td>Protease</td><td>Proteins</td><td>Amino acids</td></tr>
          <tr><td>Lipase</td><td>Lipids</td><td>Fatty acids + glycerol</td></tr>
        </table>
        <div class="callout"><strong>Lock and key:</strong> each enzyme has an <span class="key">active site</span> with a specific shape that fits only one substrate — like a key in a lock.</div>

        <h4>What affects enzyme activity?</h4>
        <ul>
          <li><strong>Temperature:</strong> rate rises as it warms, peaks at the optimum (~37 °C in humans), then falls sharply. Too hot and the enzyme <span class="key">denatures</span> — the active site changes shape permanently.</li>
          <li><strong>pH:</strong> each enzyme has an optimum pH. Stomach protease (pepsin) likes acidic pH ~2; intestinal enzymes like a slightly alkaline pH. Wrong pH also denatures the enzyme.</li>
        </ul>
        <div class="callout warn"><strong>Key word:</strong> a denatured enzyme is <strong>not</strong> "killed". Enzymes are not alive — say the active site has <strong>changed shape</strong> so the substrate no longer fits.</div>

        <h3>The journey of food</h3>
        <ul>
          <li><strong>Mouth:</strong> teeth chew; amylase in saliva starts digesting starch.</li>
          <li><strong>Oesophagus:</strong> food is pushed down by <span class="key">peristalsis</span> — waves of muscle contraction.</li>
          <li><strong>Stomach:</strong> protease + hydrochloric acid (kills microbes, gives protease its optimum pH).</li>
          <li><strong>Liver:</strong> makes <span class="key">bile</span>, stored in the <strong>gall bladder</strong>. Bile does two jobs: it <strong>neutralises</strong> stomach acid (so intestinal enzymes work) and <strong>emulsifies</strong> fats — breaking big fat drops into tiny ones to increase surface area for lipase.</li>
          <li><strong>Small intestine:</strong> digestion finishes; small molecules are <strong>absorbed</strong> into the blood.</li>
        </ul>

        <h3>Adapted for absorption</h3>
        <p>The small intestine is covered in tiny finger-like <span class="key">villi</span>. They give a <strong>large surface area</strong>, have a <strong>thin wall</strong> (one cell thick) and a <strong>rich blood supply</strong> — perfect for fast absorption.</p>
      `,
      diagram: [
        {
          caption: 'Effect of temperature on enzyme rate — peak at the optimum, then denaturing',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <line x1="60" y1="240" x2="430" y2="240" stroke="#5b6275" stroke-width="2"/>
            <line x1="60" y1="240" x2="60" y2="30" stroke="#5b6275" stroke-width="2"/>
            <path d="M60 235 C 130 220, 190 70, 240 55 C 270 48, 290 120, 320 200 C 335 235, 360 238, 410 239" fill="none" stroke="#16a085" stroke-width="3.5"/>
            <line x1="240" y1="55" x2="240" y2="240" stroke="#e67e22" stroke-width="1.5" stroke-dasharray="5 4"/>
            <text x="240" y="258" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#e67e22">optimum ~37°C</text>
            <text x="245" y="284" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">Temperature →</text>
            <text x="30" y="140" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275" transform="rotate(-90 30 140)">Rate of reaction →</text>
            <text x="360" y="215" font-family="sans-serif" font-size="11" fill="#e74c3c">denatured</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'The three enzyme groups', text: 'Each is named after what it breaks: <b>Carbohydr</b>ase → carbohydrates, <b>Prote</b>ase → proteins, <b>Lip</b>ase → lipids. The ending "-ase" always means "enzyme".' },
        { title: 'Bile\'s two jobs — "NE"', text: '<b>N</b>eutralise acid + <b>E</b>mulsify fats. "Bile makes things <b>NE</b>at for the intestine."' },
        { title: 'Villi', text: 'Villi = <b>V</b>ery <b>L</b>arge surface, thin walls, good blood supply → fast absorption.' }
      ],
      realWorld: [
        { title: 'Washing powders', text: 'Biological detergents contain protease and lipase to digest food and blood stains at low temperatures — saving energy and clothes.' },
        { title: 'Lactose-free milk', text: 'The enzyme lactase is added to milk so people who can\'t digest lactose can still drink it.' },
        { title: 'Treating disease', text: 'People with cystic fibrosis take enzyme tablets to digest food, because their pancreas can\'t release enough enzymes.' },
        { title: 'Sports nutrition', text: 'Understanding how fast carbs, protein and fat are digested lets athletes time meals for energy and muscle repair.' }
      ],
      mistakes: [
        'Saying enzymes are "killed" by heat — they are <b>denatured</b> (active site changes shape). Enzymes are not living.',
        'Confusing <b>where bile is made vs stored</b>: made in the <b>liver</b>, stored in the <b>gall bladder</b>.',
        'Thinking bile is an enzyme — it is <b>not</b>. It emulsifies fat and neutralises acid, but does no chemical digestion itself.',
        'Saying emulsification "breaks down" or "digests" fat — it only breaks big drops into small drops to <b>increase surface area</b> for lipase.',
        'Forgetting that the high temperature increases rate only <b>up to the optimum</b>; after that the rate drops.'
      ],
      flashcards: [
        { q: 'What does amylase (a carbohydrase) break starch into?', a: 'Simple sugars (glucose).' },
        { q: 'What does protease break protein into?', a: 'Amino acids.' },
        { q: 'What does lipase break lipids into?', a: 'Fatty acids and glycerol.' },
        { q: 'What are the two jobs of bile?', a: 'Neutralise stomach acid, and emulsify fats (increase surface area).' },
        { q: 'Where is bile made and where is it stored?', a: 'Made in the liver; stored in the gall bladder.' },
        { q: 'What is "denaturing"?', a: 'When an enzyme\'s active site permanently changes shape (from heat or wrong pH) so the substrate no longer fits.' },
        { q: 'Name three ways villi are adapted for absorption.', a: 'Large surface area, thin (one-cell) wall, good blood supply.' },
        { q: 'What is peristalsis?', a: 'Waves of muscle contraction that push food along the gut.' }
      ]
    },

    /* ============================ 3. PLANT BIOLOGY ============================ */
    {
      id: 'plants',
      name: 'Plant Biology',
      blurb: 'Photosynthesis, limiting factors, transport and gas exchange.',
      learn: `
        <h3>Photosynthesis</h3>
        <p>Plants make their own food by <span class="key">photosynthesis</span> — converting light energy into chemical energy (glucose). It happens in the <strong>chloroplasts</strong> using <strong>chlorophyll</strong>.</p>
        <p class="eq">carbon dioxide + water → glucose + oxygen (light energy needed)</p>
        <p class="eq">6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂</p>
        <p>This is the <strong>reverse</strong> of respiration. The glucose made is used for respiration, or stored as <strong>starch</strong>, or used to build cellulose walls.</p>

        <h3>Limiting factors</h3>
        <p>The rate of photosynthesis is controlled by whichever factor is in shortest supply. The three <span class="key">limiting factors</span> are:</p>
        <ul>
          <li><strong>Light intensity</strong> — more light, faster rate (until something else runs short).</li>
          <li><strong>Carbon dioxide concentration</strong> — usually the main limit outdoors.</li>
          <li><strong>Temperature</strong> — speeds reactions, but too hot denatures the enzymes.</li>
        </ul>
        <div class="callout tip"><strong>Greenhouses</strong> increase yield by raising light, CO₂ and temperature together — removing the limits.</div>

        <h3>The leaf — built for the job</h3>
        <ul>
          <li><strong>Large, flat surface</strong> — catches lots of light.</li>
          <li><strong>Thin</strong> — gases diffuse in/out quickly.</li>
          <li><strong>Palisade cells at the top</strong> — packed with chloroplasts.</li>
          <li><strong>Stomata</strong> (pores, mostly on the underside) — let CO₂ in and O₂ out, controlled by <span class="key">guard cells</span>.</li>
          <li><strong>Network of veins</strong> — xylem brings water, phloem takes sugar away.</li>
        </ul>

        <h3>Transport in plants</h3>
        <table>
          <tr><th>Tube</th><th>Carries</th><th>Direction</th></tr>
          <tr><td>Xylem</td><td>Water + dissolved minerals</td><td>Roots → leaves (up only)</td></tr>
          <tr><td>Phloem</td><td>Dissolved sugars (food)</td><td>Up and down (translocation)</td></tr>
        </table>

        <h3>Transpiration</h3>
        <p><span class="key">Transpiration</span> is the loss of water vapour from the leaves through the stomata. It pulls a continuous stream of water up from the roots (the transpiration stream). Water enters through <strong>root hair cells</strong>, which have a large surface area.</p>
        <h4>What speeds transpiration up?</h4>
        <ul>
          <li>↑ <strong>Temperature</strong> — more evaporation.</li>
          <li>↑ <strong>Wind / air movement</strong> — carries vapour away.</li>
          <li>↑ <strong>Light</strong> — stomata open in light.</li>
          <li>↓ <strong>Humidity</strong> — dry air = faster loss.</li>
        </ul>

        <h3>Gas exchange day and night</h3>
        <p>A leaf does <strong>both</strong> processes:</p>
        <ul>
          <li><strong>Daytime:</strong> photosynthesis is faster than respiration → net <strong>CO₂ in, O₂ out</strong>.</li>
          <li><strong>Night:</strong> only respiration → net <strong>O₂ in, CO₂ out</strong>.</li>
        </ul>
      `,
      diagram: [
        {
          caption: 'Photosynthesis and respiration are opposites',
          svg: `<svg viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="70" width="150" height="60" rx="10" fill="#e3f5f0" stroke="#16a085" stroke-width="2"/>
            <text x="105" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#16a085">CO₂ + H₂O</text>
            <text x="105" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">+ light energy</text>
            <rect x="320" y="70" width="150" height="60" rx="10" fill="#fff3e0" stroke="#e67e22" stroke-width="2"/>
            <text x="395" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#e67e22">glucose + O₂</text>
            <text x="395" y="115" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">(energy stored)</text>
            <path d="M185 88 H 315" stroke="#16a085" stroke-width="2.5" marker-end="url(#a1)"/>
            <path d="M315 112 H 185" stroke="#e67e22" stroke-width="2.5" marker-end="url(#a2)"/>
            <text x="250" y="78" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#16a085">photosynthesis →</text>
            <text x="250" y="135" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#e67e22">← respiration</text>
            <defs>
              <marker id="a1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#16a085"/></marker>
              <marker id="a2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#e67e22"/></marker>
            </defs>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Xylem vs Phloem', text: '<b>Xylem</b> carries water and rises — "<b>X</b> marks the spot water goes <b>UP</b>". <b>Phloem</b> carries <b>F</b>ood (phood!) both ways.' },
        { title: 'Three limiting factors', text: '"<b>Light, Temperature, CO₂</b>" — a plant is like a factory needing power (light), the right warmth, and raw material (CO₂).' },
        { title: 'Transpiration speeds up with…', text: '<b>H</b>ot, <b>W</b>indy, <b>L</b>ight, <b>D</b>ry → "Hot Windy Light Dry days dry the washing AND the leaves."' }
      ],
      realWorld: [
        { title: 'Feeding the planet', text: 'Photosynthesis is the source of almost all food and oxygen on Earth. Boosting crop photosynthesis is key to feeding 10 billion people.' },
        { title: 'Vertical & greenhouse farming', text: 'Singapore and the UAE grow food indoors using LED light, controlled CO₂ and temperature — directly applying limiting factors.' },
        { title: 'Fighting climate change', text: 'Forests and oceans absorb CO₂ by photosynthesis. Scientists are even designing "artificial leaves" to capture carbon and make fuel.' },
        { title: 'Space travel', text: 'Long missions to Mars will need plants (or algae) to recycle CO₂ into oxygen and food — a living life-support system.' }
      ],
      mistakes: [
        'Forgetting that plants <b>respire too</b> — they don\'t only photosynthesise. At night they only respire.',
        'Saying photosynthesis "makes energy". It <b>converts</b> light energy into chemical energy stored in glucose.',
        'Mixing up xylem and phloem, or their directions. <b>Xylem = water UP; phloem = sugar both ways.</b>',
        'Saying stomata are on the top of the leaf — most are on the <b>underside</b> to reduce water loss.',
        'On a limiting-factor graph, forgetting to say <b>which factor</b> is limiting on the flat (plateau) part.'
      ],
      flashcards: [
        { q: 'Word equation for photosynthesis?', a: 'Carbon dioxide + water → glucose + oxygen (using light energy).' },
        { q: 'Where in the cell does photosynthesis happen?', a: 'In the chloroplasts (which contain chlorophyll).' },
        { q: 'Name the three limiting factors of photosynthesis.', a: 'Light intensity, carbon dioxide concentration, temperature.' },
        { q: 'What does the xylem carry, and in which direction?', a: 'Water and dissolved minerals, from roots up to the leaves.' },
        { q: 'What does the phloem carry?', a: 'Dissolved sugars (food) — up and down the plant (translocation).' },
        { q: 'What is transpiration?', a: 'The loss of water vapour from the leaves through the stomata.' },
        { q: 'Give four factors that increase transpiration rate.', a: 'Higher temperature, more wind, more light, lower humidity.' },
        { q: 'What gas does a leaf release at night, overall?', a: 'Carbon dioxide (only respiration happens at night).' }
      ]
    },

    /* ============================ 4. ECOLOGY & ENVIRONMENT ============================ */
    {
      id: 'ecology',
      name: 'Ecology & Environment',
      blurb: 'Ecosystems, food chains, the carbon & nitrogen cycles and human impact.',
      learn: `
        <h3>Key ecology words</h3>
        <table>
          <tr><th>Term</th><th>Meaning</th></tr>
          <tr><td>Habitat</td><td>The place where an organism lives</td></tr>
          <tr><td>Population</td><td>All the organisms of one species in an area</td></tr>
          <tr><td>Community</td><td>All the different populations living together</td></tr>
          <tr><td>Ecosystem</td><td>The community + the non-living (abiotic) environment</td></tr>
          <tr><td>Biodiversity</td><td>The variety of different species in an area</td></tr>
        </table>
        <div class="callout"><strong>Measuring populations:</strong> a <span class="key">quadrat</span> (a square frame) is placed randomly to count organisms. Multiply the average per quadrat by the total area to estimate the whole population.</div>

        <h3>Feeding relationships</h3>
        <p>Energy enters an ecosystem as <strong>sunlight</strong> and flows along food chains:</p>
        <p class="eq">producer → primary consumer → secondary consumer → tertiary consumer</p>
        <ul>
          <li><span class="key">Producers</span> (plants) make food by photosynthesis.</li>
          <li><span class="key">Consumers</span> eat other organisms (herbivores, carnivores).</li>
          <li><span class="key">Decomposers</span> (bacteria & fungi) break down dead material and release nutrients.</li>
        </ul>
        <p>Only about <span class="key">10%</span> of energy passes to the next level — the rest is lost as heat (respiration), movement and waste. That\'s why food chains are rarely longer than 4–5 links, and why pyramids of biomass get smaller going up.</p>

        <h3>The carbon cycle</h3>
        <ul>
          <li>CO₂ is removed from the air by <strong>photosynthesis</strong>.</li>
          <li>CO₂ is returned by <strong>respiration</strong> (of animals, plants, decomposers) and <strong>combustion</strong> (burning fuels).</li>
          <li>Carbon is passed along food chains when organisms are eaten.</li>
        </ul>

        <h3>The nitrogen cycle</h3>
        <p>Plants need nitrogen to make proteins, but can\'t use nitrogen gas directly. Four groups of bacteria help:</p>
        <ul>
          <li><strong>Nitrogen-fixing bacteria</strong> — turn N₂ gas into nitrates (some live in root nodules of legumes).</li>
          <li><strong>Decomposers</strong> — break down proteins → ammonia.</li>
          <li><strong>Nitrifying bacteria</strong> — turn ammonia → nitrates (which plants absorb).</li>
          <li><strong>Denitrifying bacteria</strong> — turn nitrates back into N₂ gas.</li>
        </ul>

        <h3>Human impact</h3>
        <ul>
          <li><strong>Deforestation</strong> — less photosynthesis, more CO₂, lost habitats and biodiversity, soil erosion.</li>
          <li><strong>Greenhouse gases</strong> (CO₂, methane, CFCs, nitrous oxide) — trap heat → <span class="key">global warming</span> and climate change.</li>
          <li><strong>Eutrophication</strong> — fertilisers or sewage wash into water → algae bloom → block light → plants die → bacteria use up the oxygen → fish die.</li>
          <li><strong>Acid rain</strong> — sulfur dioxide & nitrogen oxides from burning fuels.</li>
        </ul>
        <div class="callout warn"><strong>Eutrophication chain of events:</strong> nutrients → algal bloom → blocks light → water plants die → decomposing bacteria multiply → oxygen used up → animals suffocate. Learn this order!</div>

        <h3>Microorganisms in food production</h3>
        <p>Bacteria and fungi are grown on a huge scale in <span class="key">fermenters</span> to make food (e.g. mycoprotein/Quorn) and medicines (e.g. insulin, antibiotics). Conditions — temperature, pH, oxygen, nutrients — are carefully controlled.</p>
      `,
      diagram: [
        {
          caption: 'Energy pyramid — only ~10% passes to each level',
          svg: `<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg">
            <polygon points="180,30 280,30 250,75 210,75" fill="#c0392b"/>
            <polygon points="150,80 310,80 285,125 175,125" fill="#e67e22"/>
            <polygon points="110,130 350,130 320,175 140,175" fill="#f1c40f"/>
            <polygon points="60,180 400,180 370,225 90,225" fill="#27ae60"/>
            <text x="230" y="58" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#fff">tertiary</text>
            <text x="230" y="108" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#fff">secondary consumer</text>
            <text x="230" y="158" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#000">primary consumer</text>
            <text x="230" y="208" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#fff">producers (plants)</text>
            <text x="425" y="205" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275" transform="rotate(-90 425 130)">energy lost as heat ↑</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Ecology hierarchy', text: 'Population → Community → Ecosystem. "<b>P</b>eople <b>C</b>reate <b>E</b>cosystems." Each one is bigger than the last.' },
        { title: 'The 10% rule', text: 'Picture <b>£10</b> at each level — you keep only <b>£1</b> and lose £9 as heat and waste. That\'s why top predators are rare.' },
        { title: 'Nitrogen bacteria — "Fix, Decompose, Nitrify, Denitrify"', text: '<b>F</b>ixing makes nitrates from air, <b>N</b>itrifying makes nitrates from ammonia, <b>De</b>nitrifying <b>undoes</b> it back to gas.' }
      ],
      realWorld: [
        { title: 'Climate policy', text: 'The carbon cycle is the science behind net-zero targets, carbon credits and reforestation projects worth trillions of dollars.' },
        { title: 'Sustainable farming', text: 'Crop rotation with legumes (which host nitrogen-fixing bacteria) naturally fertilises soil — used for thousands of years and central to organic farming.' },
        { title: 'Cleaning up pollution', text: 'Sewage works and river clean-ups are designed around stopping eutrophication and keeping oxygen levels high for fish.' },
        { title: 'Making medicine', text: 'Industrial fermenters grow microorganisms to mass-produce insulin for diabetics, antibiotics, and vaccines.' }
      ],
      mistakes: [
        'Confusing <b>population</b> (one species) with <b>community</b> (all species). Ecosystem also includes the non-living surroundings.',
        'Saying energy is "recycled" through a food chain — energy <b>flows through and is lost</b>; only nutrients (carbon, nitrogen) are recycled.',
        'Getting the eutrophication steps in the wrong order, or forgetting that it\'s the <b>bacteria</b> using up oxygen that kills fish.',
        'In quadrat questions, forgetting to <b>scale up</b> from the average per quadrat to the whole area.',
        'Mixing up the nitrogen bacteria — remember nitrogen-<b>fixing</b> uses gas, <b>denitrifying</b> returns gas.'
      ],
      flashcards: [
        { q: 'Define "ecosystem".', a: 'A community of organisms together with the non-living (abiotic) parts of their environment.' },
        { q: 'What is a producer?', a: 'An organism (usually a plant) that makes its own food by photosynthesis — the start of a food chain.' },
        { q: 'Roughly how much energy passes to the next trophic level?', a: 'About 10% — the rest is lost as heat, movement and waste.' },
        { q: 'Two processes that add CO₂ to the air?', a: 'Respiration and combustion (burning fuels).' },
        { q: 'What do nitrogen-fixing bacteria do?', a: 'Convert nitrogen gas (N₂) from the air into nitrates that plants can use.' },
        { q: 'Describe eutrophication in order.', a: 'Excess nutrients → algal bloom → blocks light → plants die → bacteria multiply and use up oxygen → animals (fish) die.' },
        { q: 'What is a quadrat used for?', a: 'To estimate the size or distribution of a population by sampling a known area.' },
        { q: 'Name two greenhouse gases.', a: 'Carbon dioxide and methane (also nitrous oxide, CFCs).' }
      ]
    }
  ]
};
