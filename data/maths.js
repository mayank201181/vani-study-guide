/* Mathematics — Edexcel IGCSE (9-1) Higher tier
   Topics: Algebraic Expressions, Proportional Reasoning, Indices & Surds,
   Length/Area/Volume, Solving Equations, Statistics, Graphs of Functions,
   Pythagoras & Trigonometry */
window.MATHS = {
  id: 'maths',
  name: 'Maths',
  color: '#e67e22',
  soft: '#fdeedd',
  note: 'Higher',
  blurb: 'Algebra, number, geometry, statistics and trigonometry — the toolkit for everything quantitative.',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21 L21 3"/><path d="M3 21 V8"/><path d="M3 21 H16"/><path d="M3 14 C 8 14, 9 7, 13 3"/><path d="M6 6 L9 9 M9 6 L6 9"/></svg>',

  topics: [
    /* ============================ 1. ALGEBRAIC EXPRESSIONS ============================ */
    {
      id: 'algebra',
      name: 'Algebraic Expressions',
      blurb: 'Expanding, factorising, completing the square and function notation.',
      learn: `
        <h3>Collecting like terms</h3>
        <p><span class="key">Like terms</span> have exactly the same letters and powers. You can only add or subtract like terms — the letter part stays the same.</p>
        <p class="eq">5x + 3y − 2x + 4y<br>= (5x − 2x) + (3y + 4y)<br>= 3x + 7y</p>
        <p>Note that <strong>x</strong>, <strong>x²</strong> and <strong>xy</strong> are all <em>different</em> terms — you cannot combine them.</p>

        <h3>Expanding single brackets</h3>
        <p>Multiply every term inside the bracket by the term outside.</p>
        <p class="eq">3(2x − 5) = 6x − 15</p>
        <p class="eq">−2x(x + 4) = −2x² − 8x</p>
        <div class="callout warn">Watch the sign on the outside term. <span class="key">−2x × +4 = −8x</span>, not +8x.</div>

        <h3>Expanding two brackets</h3>
        <p>Every term in the first bracket multiplies every term in the second. Use <span class="key">FOIL</span> (First, Outer, Inner, Last), then collect like terms.</p>
        <p class="eq">(x + 3)(x − 2)<br>F: x·x = x²&nbsp;&nbsp;O: x·(−2) = −2x<br>I: 3·x = 3x&nbsp;&nbsp;L: 3·(−2) = −6<br>= x² − 2x + 3x − 6<br>= x² + x − 6</p>

        <h3>Three brackets</h3>
        <p>Expand two of them first, then multiply the result by the third bracket.</p>
        <p class="eq">(x + 1)(x + 2)(x + 3)<br>(x + 1)(x + 2) = x² + 3x + 2<br>(x² + 3x + 2)(x + 3)<br>= x³ + 3x² + 3x² + 9x + 2x + 6<br>= x³ + 6x² + 11x + 6</p>

        <h3>Difference of two squares</h3>
        <p>A special pattern worth memorising — it works both ways.</p>
        <p class="eq">a² − b² = (a + b)(a − b)</p>
        <p class="eq">(x + 5)(x − 5) = x² − 25<br>x² − 49 = (x + 7)(x − 7)</p>

        <h3>Factorising — common factor</h3>
        <p>Factorising is the reverse of expanding. Take out the highest factor common to every term.</p>
        <p class="eq">6x² + 9x = 3x(2x + 3)</p>
        <p class="eq">8ab − 12a²b = 4ab(2 − 3a)</p>

        <h3>Factorising quadratics x² + bx + c</h3>
        <p>Find two numbers that <strong>multiply to c</strong> and <strong>add to b</strong>.</p>
        <p class="eq">x² + 7x + 12<br>Two numbers: multiply to 12, add to 7 → 3 and 4<br>= (x + 3)(x + 4)</p>
        <p class="eq">x² − x − 12<br>Multiply to −12, add to −1 → −4 and 3<br>= (x − 4)(x + 3)</p>

        <h3>The harder ax² + bx + c</h3>
        <p>Use <span class="key">splitting the middle term</span>: find two numbers that multiply to <strong>a × c</strong> and add to <strong>b</strong>, then factorise in pairs.</p>
        <p class="eq">3x² + 11x + 6<br>a × c = 3 × 6 = 18, and they add to 11 → 9 and 2<br>3x² + 9x + 2x + 6<br>= 3x(x + 3) + 2(x + 3)<br>= (3x + 2)(x + 3)</p>

        <h3>Completing the square</h3>
        <p>Write x² + bx + c in the form <span class="key">(x + p)² + q</span>, where p = b/2.</p>
        <p class="eq">x² + 6x + 1<br>p = 6 ÷ 2 = 3<br>= (x + 3)² − 9 + 1<br>= (x + 3)² − 8</p>
        <h4>When a ≠ 1</h4>
        <p>Factor the a out of the x² and x terms first.</p>
        <p class="eq">2x² + 12x + 5<br>= 2(x² + 6x) + 5<br>= 2[(x + 3)² − 9] + 5<br>= 2(x + 3)² − 18 + 5<br>= 2(x + 3)² − 13</p>

        <h3>Substitution</h3>
        <p>Replace each letter with its value, using BIDMAS. Use brackets to stay safe with negatives.</p>
        <p class="eq">If a = 3, b = −2, find 2a² − ab<br>= 2(3)² − (3)(−2)<br>= 2(9) + 6<br>= 24</p>

        <h3>Function notation f(x)</h3>
        <p><span class="key">f(x)</span> is a rule. f(4) means "put 4 in place of x".</p>
        <p class="eq">f(x) = 3x − 5<br>f(4) = 3(4) − 5 = 7</p>
        <p>To <strong>solve</strong> f(x) = value, set the rule equal to that value:</p>
        <p class="eq">Solve f(x) = 16<br>3x − 5 = 16<br>3x = 21<br>x = 7</p>
        <div class="callout tip">Expanding makes things longer; factorising makes them shorter. They are opposites — you can always check a factorisation by expanding it back.</div>
      `,
      diagram: [
        {
          caption: 'The grid method for (x + 3)(x − 2) — every cell is a product, then add them',
          svg: `<svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg">
            <rect x="120" y="60" width="120" height="80" fill="#fdeedd" stroke="#e67e22" stroke-width="2"/>
            <rect x="240" y="60" width="120" height="80" fill="#fdeedd" stroke="#e67e22" stroke-width="2"/>
            <rect x="120" y="140" width="120" height="80" fill="#fef6ec" stroke="#e67e22" stroke-width="2"/>
            <rect x="240" y="140" width="120" height="80" fill="#fef6ec" stroke="#e67e22" stroke-width="2"/>
            <text x="180" y="48" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#c0392b">x</text>
            <text x="300" y="48" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#c0392b">+3</text>
            <text x="100" y="105" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#c0392b">x</text>
            <text x="100" y="185" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#c0392b">−2</text>
            <text x="180" y="106" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#5b6275">x²</text>
            <text x="300" y="106" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#5b6275">+3x</text>
            <text x="180" y="186" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#5b6275">−2x</text>
            <text x="300" y="186" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#5b6275">−6</text>
            <text x="240" y="248" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#e67e22">= x² + x − 6</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'FOIL for two brackets', text: '<b>F</b>irst, <b>O</b>uter, <b>I</b>nner, <b>L</b>ast — the four pairs you must multiply when expanding (a+b)(c+d). Then collect like terms.' },
        { title: 'Quadratic factorising — "multiply to c, add to b"', text: 'For x² + bx + c, hunt for two numbers that <b>multiply to give c</b> and <b>add to give b</b>. Get the signs right by checking both.' },
        { title: 'Completing the square — "halve and square"', text: 'p is <b>half of b</b>; then you <b>subtract p squared</b>. (x + p)² − p² + c. Halve, square, subtract.' }
      ],
      realWorld: [
        { title: 'Engineering & physics', text: 'Completing the square and quadratics describe projectile paths, bridge cables and the maximum range of a sprinkler — the turning point gives the peak height.' },
        { title: 'Computer graphics', text: 'Every shape on a screen is built from algebraic functions. Game engines expand and simplify huge expressions thousands of times per second to render motion.' },
        { title: 'Finance & spreadsheets', text: 'Formulae in Excel are function notation — f(x) with x as the cell value. Algebraic rearrangement underlies pricing models and break-even analysis.' },
        { title: 'Coding & algorithms', text: 'Factorising and simplifying expressions makes code faster. A factorised formula does fewer multiplications, which matters at scale.' }
      ],
      mistakes: [
        '<b>Sign errors</b> when expanding −2(x − 3): the answer is −2x + 6, not −2x − 6. The minus flips both terms.',
        'Only multiplying the first term of a bracket — every term inside must be multiplied by the term outside.',
        'When factorising x² − x − 12, ignoring that the numbers must <b>add to −1</b>: they are −4 and +3, giving (x − 4)(x + 3).',
        'Forgetting to take out the <b>highest</b> common factor: 6x² + 9x = 3x(2x + 3), not 3(2x² + 3x).',
        'In completing the square with a ≠ 1, forgetting to multiply the −p² back by a. 2(x + 3)² gives −18, not −9.'
      ],
      flashcards: [
        { q: 'Expand and simplify (x + 4)(x − 3).', a: 'x² + x − 12 (FOIL: x² − 3x + 4x − 12).' },
        { q: 'Factorise x² + 9x + 20.', a: '(x + 4)(x + 5) — multiply to 20, add to 9.' },
        { q: 'Factorise the difference of two squares x² − 36.', a: '(x + 6)(x − 6).' },
        { q: 'Factorise 2x² + 7x + 3.', a: '(2x + 1)(x + 3) — split 7x into 6x + x using a×c = 6.' },
        { q: 'Complete the square: x² + 8x + 3.', a: '(x + 4)² − 13.' },
        { q: 'Complete the square: 2x² − 12x + 7.', a: '2(x − 3)² − 11.' },
        { q: 'If f(x) = 5x − 2, find f(3).', a: 'f(3) = 5(3) − 2 = 13.' },
        { q: 'If f(x) = 5x − 2, solve f(x) = 18.', a: '5x − 2 = 18 → 5x = 20 → x = 4.' },
        { q: 'Take out the common factor: 12a²b − 8ab².', a: '4ab(3a − 2b).' }
      ]
    },

    /* ============================ 2. PROPORTIONAL REASONING ============================ */
    {
      id: 'proportional-reasoning',
      name: 'Proportional Reasoning',
      blurb: 'Fractions, recurring decimals, percentages, compound interest and ratio.',
      learn: `
        <h3>Four operations with fractions</h3>
        <h4>Adding and subtracting — common denominator</h4>
        <p class="eq">⅔ + ¼<br>= 8/12 + 3/12<br>= 11/12</p>
        <h4>Multiplying — multiply tops and bottoms</h4>
        <p class="eq">⅗ × ¾ = 9/20</p>
        <h4>Dividing — "Keep, Change, Flip"</h4>
        <p>Keep the first fraction, change ÷ to ×, flip the second.</p>
        <p class="eq">⅔ ÷ ⅘ = ⅔ × 5/4 = 10/12 = ⅚</p>
        <h4>Mixed numbers</h4>
        <p>Always turn mixed numbers into <span class="key">improper fractions</span> first.</p>
        <p class="eq">2½ × 1⅓<br>= 5/2 × 4/3<br>= 20/6 = 10/3 = 3⅓</p>
        <h4>Algebraic fractions</h4>
        <p class="eq">x/3 + x/4 = 4x/12 + 3x/12 = 7x/12</p>

        <h3>Recurring decimals to fractions</h3>
        <p>The dots mark the digits that repeat. Multiply by 10 for each recurring digit, then subtract.</p>
        <p class="eq">Convert 0.4̇5̇ to a fraction<br>Let x = 0.454545…<br>100x = 45.454545…<br>100x − x = 45.4545… − 0.4545…<br>99x = 45<br>x = 45/99 = 5/11</p>
        <div class="callout tip">One recurring digit → multiply by 10 and subtract (denominator 9). Two recurring digits → ×100 (denominator 99). Three → ×1000 (denominator 999).</div>

        <h3>Percentage change with multipliers</h3>
        <p>A multiplier turns a percentage change into a single multiplication.</p>
        <table>
          <tr><th>Change</th><th>Multiplier</th></tr>
          <tr><td>Increase by 20%</td><td>1.20</td></tr>
          <tr><td>Decrease by 15%</td><td>0.85</td></tr>
          <tr><td>Increase by 5%</td><td>1.05</td></tr>
        </table>
        <p class="eq">Increase $240 by 35%<br>= 240 × 1.35 = $324</p>

        <h3>Reverse percentages</h3>
        <p>If a price is shown <em>after</em> a change, divide by the multiplier to find the original. <strong>Do not</strong> just add the percentage back.</p>
        <p class="eq">A jacket costs $48 after 20% off. Find the original.<br>Multiplier for −20% is 0.80<br>0.80 × original = 48<br>original = 48 ÷ 0.80 = $60</p>
        <div class="callout warn">A common trap: adding 20% of $48 gives $57.60, which is <span class="key">wrong</span>. The 20% was taken off the larger original, so you must divide.</div>

        <h3>Compound interest & depreciation</h3>
        <p>Apply the multiplier once for each year. Use the formula with a power.</p>
        <p class="eq">Final = Start × (multiplier)ⁿ</p>
        <p class="eq">$2000 at 4% compound interest for 3 years<br>= 2000 × 1.04³<br>= 2000 × 1.124864<br>= $2249.73</p>
        <p><span class="key">Depreciation</span> uses a multiplier below 1:</p>
        <p class="eq">A car worth $18000 loses 12% per year for 4 years<br>= 18000 × 0.88⁴<br>= 18000 × 0.59969…<br>= $10794.50 (to nearest cent)</p>

        <h3>Ratio</h3>
        <h4>Simplifying</h4>
        <p class="eq">12 : 18 = 2 : 3 (divide both by 6)</p>
        <h4>Sharing an amount</h4>
        <p class="eq">Share $200 in the ratio 3 : 5<br>Total parts = 3 + 5 = 8<br>One part = 200 ÷ 8 = 25<br>Shares: 3 × 25 = $75 and 5 × 25 = $125</p>
        <h4>Algebraic ratio problems</h4>
        <p class="eq">A : B = 2 : 3 and B = 18, find A.<br>One part = 18 ÷ 3 = 6<br>A = 2 × 6 = 12</p>
      `,
      diagram: [
        {
          caption: 'Compound growth (4% rising) vs depreciation (12% falling) over time',
          svg: `<svg viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg">
            <line x1="55" y1="230" x2="430" y2="230" stroke="#5b6275" stroke-width="2"/>
            <line x1="55" y1="230" x2="55" y2="30" stroke="#5b6275" stroke-width="2"/>
            <path d="M55 150 C 150 138, 250 118, 410 80" fill="none" stroke="#27ae60" stroke-width="3"/>
            <path d="M55 150 C 150 168, 250 192, 410 215" fill="none" stroke="#c0392b" stroke-width="3"/>
            <circle cx="55" cy="150" r="4" fill="#5b6275"/>
            <text x="300" y="95" font-family="sans-serif" font-size="13" fill="#27ae60">growth ×1.04ⁿ</text>
            <text x="300" y="208" font-family="sans-serif" font-size="13" fill="#c0392b">decay ×0.88ⁿ</text>
            <text x="245" y="258" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">years (n) →</text>
            <text x="30" y="135" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275" transform="rotate(-90 30 135)">value →</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Dividing fractions — "Keep Change Flip"', text: 'Keep the first fraction, Change ÷ to ×, Flip the second upside down. Then multiply as normal. (Some say "KFC — Keep, Flip, Change".)' },
        { title: 'Reverse % — "divide, do not add"', text: 'After a change you are given the <b>new</b> amount, so <b>divide by the multiplier</b> to undo it. Never add the percentage back on.' },
        { title: 'Multipliers — "1 plus or minus the decimal"', text: '+30% → 1.30. −30% → 0.70. Increase adds to 1; decrease subtracts from 1. Then power it for compound years.' }
      ],
      realWorld: [
        { title: 'Banking & savings', text: 'Every savings account, mortgage and credit card uses the compound interest formula. Understanding multiplier^n shows why debt snowballs and savings grow.' },
        { title: 'Retail sales & VAT', text: 'Shops mark prices up and down constantly. Reverse percentages let you find the pre-tax or pre-discount price — exactly what accountants do daily.' },
        { title: 'Cars and assets', text: 'Cars, phones and machinery lose value by depreciation. Insurers and fleet managers use the decay multiplier to value assets each year.' },
        { title: 'Cooking & engineering scaling', text: 'Ratios scale recipes, mix concrete and dilute chemicals. Sharing in a ratio is how profits, bills and ingredients get split fairly.' }
      ],
      mistakes: [
        'Adding fractions by adding tops <b>and</b> bottoms (⅔ + ¼ ≠ 3/7). You must use a common denominator first.',
        'In reverse percentages, adding the percentage back instead of <b>dividing by the multiplier</b> — gives the wrong original.',
        'Using simple interest (×n) instead of compound (multiplier raised to the power n) when the question says "compound".',
        'Forgetting to convert mixed numbers to improper fractions before multiplying or dividing.',
        'Sharing in a ratio but forgetting to find <b>one part first</b> (total ÷ sum of parts), then multiplying each share.'
      ],
      flashcards: [
        { q: 'How do you divide by a fraction?', a: 'Keep, Change, Flip — keep the first, change ÷ to ×, flip (reciprocal of) the second.' },
        { q: 'Convert 0.4̇5̇ (0.454545…) to a fraction.', a: '5/11 (100x − x = 45, so x = 45/99 = 5/11).' },
        { q: 'What is the multiplier for a 15% decrease?', a: '0.85.' },
        { q: 'A price is $48 after 20% off. What was the original?', a: '$60 (48 ÷ 0.80).' },
        { q: 'Find $2000 at 4% compound interest for 3 years.', a: '2000 × 1.04³ = $2249.73.' },
        { q: 'Write the compound interest/depreciation formula.', a: 'Final value = Start × (multiplier)ⁿ, where n is the number of periods.' },
        { q: 'Share $200 in the ratio 3 : 5.', a: '$75 and $125 (8 parts, one part = $25).' },
        { q: 'Calculate 2½ × 1⅓.', a: '5/2 × 4/3 = 20/6 = 3⅓.' }
      ]
    },

    /* ============================ 3. INDICES & SURDS ============================ */
    {
      id: 'indices-surds',
      name: 'Indices & Surds',
      blurb: 'Index laws, standard form and simplifying / rationalising surds.',
      learn: `
        <h3>Index laws</h3>
        <table>
          <tr><th>Rule</th><th>Law</th><th>Example</th></tr>
          <tr><td>Multiply → add powers</td><td>aᵐ × aⁿ = aᵐ⁺ⁿ</td><td>x³ × x⁴ = x⁷</td></tr>
          <tr><td>Divide → subtract powers</td><td>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</td><td>x⁵ ÷ x² = x³</td></tr>
          <tr><td>Power of a power → multiply</td><td>(aᵐ)ⁿ = aᵐⁿ</td><td>(x²)³ = x⁶</td></tr>
        </table>
        <h4>Special powers</h4>
        <ul>
          <li><span class="key">Power 0:</span> anything (except 0) to the power 0 is 1. So 7⁰ = 1.</li>
          <li><span class="key">Negative power:</span> means reciprocal. x⁻ⁿ = 1/xⁿ. So 2⁻³ = 1/8.</li>
          <li><span class="key">Fractional power:</span> the denominator is a root. x^(1/2) = √x, x^(1/3) = ∛x.</li>
        </ul>
        <p class="eq">8^(2/3)<br>= (∛8)² = 2² = 4</p>
        <p class="eq">16^(−1/2)<br>= 1 ÷ √16 = 1/4</p>

        <h3>Standard form</h3>
        <p>A number written as <span class="key">A × 10ⁿ</span> where 1 ≤ A < 10. Big numbers have positive n; tiny numbers have negative n.</p>
        <p class="eq">4 500 000 = 4.5 × 10⁶<br>0.00032 = 3.2 × 10⁻⁴</p>
        <h4>Calculating in standard form</h4>
        <p class="eq">(3 × 10⁵) × (2 × 10³)<br>= (3 × 2) × 10⁵⁺³<br>= 6 × 10⁸</p>
        <p class="eq">(8 × 10⁷) ÷ (4 × 10²)<br>= 2 × 10⁵</p>

        <h3>Surds — exact roots</h3>
        <p>A <span class="key">surd</span> is a root that cannot be simplified to a whole number, like √2 or √8. We keep them exact instead of rounding.</p>
        <h4>Simplifying</h4>
        <p>Split off the largest square factor.</p>
        <p class="eq">√8 = √(4 × 2) = √4 × √2 = 2√2</p>
        <p class="eq">√50 = √(25 × 2) = 5√2</p>
        <h4>Multiply and divide</h4>
        <p class="eq">√3 × √12 = √36 = 6<br>√20 ÷ √5 = √4 = 2</p>
        <h4>Expanding brackets with surds</h4>
        <p class="eq">(2 + √3)(2 − √3)<br>= 4 − 2√3 + 2√3 − 3<br>= 1</p>

        <h3>Rationalising the denominator</h3>
        <p>We never leave a surd on the bottom of a fraction. Multiply top and bottom by something that clears it.</p>
        <h4>Simple case</h4>
        <p class="eq">2/√8 = 2/(2√2) = 1/√2<br>= (1 × √2)/(√2 × √2) = √2/2</p>
        <h4>Mixed case — multiply by the conjugate</h4>
        <p>For a denominator like (2 − √3), multiply top and bottom by (2 + √3); the cross terms cancel.</p>
        <p class="eq">1/(2 − √3)<br>= [1 × (2 + √3)] / [(2 − √3)(2 + √3)]<br>= (2 + √3) / (4 − 3)<br>= (2 + √3) / 1<br>= 2 + √3</p>
        <div class="callout tip">The conjugate of (a − √b) is (a + √b). Multiplying them gives a² − b — a whole number, with no surd left.</div>
      `,
      diagram: [
        {
          caption: 'Why √8 = 2√2 — a square of area 8 has side √8',
          svg: `<svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg">
            <rect x="60" y="40" width="140" height="140" fill="#fdeedd" stroke="#e67e22" stroke-width="2.5"/>
            <text x="130" y="115" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#c0392b">area 8</text>
            <text x="130" y="205" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#5b6275">side = √8</text>
            <text x="230" y="115" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#5b6275">=</text>
            <rect x="270" y="40" width="99" height="99" fill="#fef0e0" stroke="#e67e22" stroke-width="2"/>
            <text x="320" y="95" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#c0392b">area 4</text>
            <text x="320" y="160" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#5b6275">side √4 = 2</text>
            <text x="385" y="195" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#e67e22">2√2</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Index laws — "MAD" times, divide, power', text: '<b>M</b>ultiply → <b>A</b>dd powers; <b>D</b>ivide → subtract powers; power of a power → <b>multiply</b> powers. Same base required.' },
        { title: 'Negative power flips', text: 'A <b>minus sign in the power means reciprocal</b> — flip it under 1. 2⁻³ = 1/2³ = 1/8. The fraction itself isn\'t negative.' },
        { title: 'Rationalise with the conjugate', text: 'To clear (a − √b), multiply by (a + √b) — "<b>change the middle sign</b>". The surds cancel via difference of two squares.' }
      ],
      realWorld: [
        { title: 'Science & astronomy', text: 'Standard form is how scientists write the mass of an electron (9.1 × 10⁻³¹ kg) or the distance to the Sun (1.5 × 10¹¹ m) without endless zeros.' },
        { title: 'Computing & data', text: 'File sizes and processing speeds use powers of 2 and standard form. Index laws underpin how memory (kilo, mega, giga, tera) scales.' },
        { title: 'Engineering & construction', text: 'Surds give exact diagonal lengths (a unit square has diagonal √2) so designs stay precise rather than accumulating rounding errors.' },
        { title: 'Finance & growth', text: 'Indices model exponential growth and decay — population, compound interest and radioactive half-life all rely on powers.' }
      ],
      mistakes: [
        'Adding the bases instead of the powers: x³ × x⁴ = x⁷, <b>not</b> x¹² and <b>not</b> 2x⁷.',
        'Thinking a negative power makes a <b>negative answer</b>. 2⁻³ = 1/8, a positive fraction.',
        'Writing standard form with A outside the range 1 ≤ A < 10 (e.g. 45 × 10⁵ is not standard form; it should be 4.5 × 10⁶).',
        'Leaving a surd in the denominator — you must <b>rationalise</b>. 1/√2 should become √2/2.',
        'Saying √8 + √2 = √10. You can only add <b>like</b> surds: √8 = 2√2, so √8 + √2 = 3√2.'
      ],
      flashcards: [
        { q: 'Simplify x⁵ × x³.', a: 'x⁸ (multiply → add powers).' },
        { q: 'What is any non-zero number to the power 0?', a: '1.' },
        { q: 'Evaluate 2⁻⁴.', a: '1/16 (negative power means reciprocal).' },
        { q: 'Evaluate 27^(2/3).', a: '9 — (∛27)² = 3² = 9.' },
        { q: 'Write 0.00056 in standard form.', a: '5.6 × 10⁻⁴.' },
        { q: 'Simplify √72.', a: '6√2 (√72 = √(36 × 2)).' },
        { q: 'Simplify (3 + √5)(3 − √5).', a: '4 (9 − 5).' },
        { q: 'Rationalise 1/(2 − √3).', a: '2 + √3 (multiply top and bottom by 2 + √3).' },
        { q: 'Work out (4 × 10⁶) × (2 × 10⁻²).', a: '8 × 10⁴.' }
      ]
    },

    /* ============================ 4. LENGTH, AREA & VOLUME ============================ */
    {
      id: 'mensuration',
      name: 'Length, Area & Volume',
      blurb: 'Circles, sectors, prisms, cones, spheres, similar shapes and compound measures.',
      learn: `
        <h3>Circles</h3>
        <p class="eq">Circumference C = πd = 2πr<br>Area A = πr²</p>
        <p class="eq">Circle of radius 5 cm<br>C = 2π(5) = 10π ≈ 31.4 cm<br>A = π(5)² = 25π ≈ 78.5 cm²</p>

        <h3>Arc length and sector area</h3>
        <p>A sector is a "pizza slice". Take the fraction θ/360 of the whole circle.</p>
        <p class="eq">Arc length = (θ/360) × 2πr<br>Sector area = (θ/360) × πr²</p>
        <p class="eq">Sector, r = 6 cm, angle 90°<br>Arc = (90/360) × 2π(6) = 3π ≈ 9.42 cm<br>Area = (90/360) × π(6)² = 9π ≈ 28.3 cm²</p>

        <h3>Compound shapes</h3>
        <p>Split the shape into simple parts (rectangles, triangles, semicircles), work out each, then add or subtract. For perimeter, trace round the <strong>outside edge only</strong>.</p>

        <h3>Surface area & volume of solids</h3>
        <table>
          <tr><th>Solid</th><th>Volume</th><th>Surface area</th></tr>
          <tr><td>Prism</td><td>cross-section area × length</td><td>add all faces</td></tr>
          <tr><td>Cylinder</td><td>πr²h</td><td>2πr² + 2πrh</td></tr>
          <tr><td>Cone</td><td>⅓πr²h</td><td>πr² + πrl (l = slant)</td></tr>
          <tr><td>Sphere</td><td>4/3 πr³</td><td>4πr²</td></tr>
        </table>
        <p class="eq">Cone, r = 3 cm, h = 4 cm<br>Volume = ⅓π(3)²(4) = ⅓π(36) = 12π ≈ 37.7 cm³</p>
        <p class="eq">Sphere, r = 6 cm<br>Volume = 4/3 π(6)³ = 4/3 π(216) = 288π ≈ 904.8 cm³</p>

        <h3>Forming equations to find a length</h3>
        <p>Set the formula equal to the known value, then rearrange.</p>
        <p class="eq">A cylinder has volume 500 cm³ and radius 5 cm. Find h.<br>πr²h = 500<br>π(25)h = 500<br>h = 500 ÷ (25π) ≈ 6.37 cm</p>

        <h3>Similar shapes — the scale factor rules</h3>
        <p>If lengths scale by a factor <span class="key">k</span>:</p>
        <ul>
          <li>Lengths multiply by <span class="key">k</span></li>
          <li>Areas multiply by <span class="key">k²</span></li>
          <li>Volumes multiply by <span class="key">k³</span></li>
        </ul>
        <p class="eq">Two similar jugs, heights 10 cm and 15 cm → k = 1.5<br>Small jug holds 400 ml. Big jug?<br>Volume scale = k³ = 1.5³ = 3.375<br>= 400 × 3.375 = 1350 ml</p>
        <div class="callout warn">Volume scales by k³, not k. Doubling every length makes the volume <span class="key">8 times</span> bigger (2³ = 8), not twice.</div>

        <h3>Compound measures</h3>
        <table>
          <tr><th>Measure</th><th>Formula</th><th>Units</th></tr>
          <tr><td>Speed</td><td>distance ÷ time</td><td>m/s, km/h</td></tr>
          <tr><td>Density</td><td>mass ÷ volume</td><td>g/cm³, kg/m³</td></tr>
          <tr><td>Pressure</td><td>force ÷ area</td><td>N/m² (pascals)</td></tr>
        </table>
        <p class="eq">A car travels 150 km in 2.5 hours<br>Speed = 150 ÷ 2.5 = 60 km/h</p>
        <p class="eq">A block has mass 240 g and volume 30 cm³<br>Density = 240 ÷ 30 = 8 g/cm³</p>
      `,
      diagram: [
        {
          caption: 'A sector is a fraction θ/360 of the full circle',
          svg: `<svg viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg">
            <circle cx="180" cy="150" r="100" fill="none" stroke="#cbd1dc" stroke-width="2"/>
            <path d="M180 150 L280 150 A100 100 0 0 0 230 63.4 Z" fill="#fdeedd" stroke="#e67e22" stroke-width="2.5"/>
            <line x1="180" y1="150" x2="280" y2="150" stroke="#e67e22" stroke-width="2.5"/>
            <line x1="180" y1="150" x2="230" y2="63.4" stroke="#e67e22" stroke-width="2.5"/>
            <path d="M212 150 A32 32 0 0 0 196 122" fill="none" stroke="#c0392b" stroke-width="2"/>
            <text x="220" y="138" font-family="sans-serif" font-size="14" fill="#c0392b">θ</text>
            <text x="235" y="168" font-family="sans-serif" font-size="13" fill="#5b6275">r</text>
            <text x="180" y="245" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#e67e22">arc = (θ/360)·2πr</text>
            <text x="370" y="120" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#5b6275">sector area</text>
            <text x="370" y="142" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#5b6275">= (θ/360)·πr²</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Circle formulae — "Cherry pie / Apple pies"', text: '"<b>C</b>herry pie\'s delicious" → C = πd. "<b>A</b>pple pies are too" → A = πr². The phrase keeps d with circumference and r² with area.' },
        { title: 'Sector — "the fraction of a pizza"', text: 'A sector is <b>θ/360</b> of the whole circle. Multiply that fraction by the full circumference (for arc) or full area (for sector area).' },
        { title: 'Scale factors — "1, 2, 3 powers"', text: 'Length uses k¹, Area uses <b>k²</b>, Volume uses <b>k³</b>. The power matches the number of dimensions.' }
      ],
      realWorld: [
        { title: 'Architecture & construction', text: 'Working out volumes of concrete, surface areas to paint, and arc lengths for curved roofs is daily work for architects and builders.' },
        { title: 'Manufacturing & packaging', text: 'Designing cans (cylinders) and bottles to minimise material while holding a fixed volume is a classic optimisation using these formulae.' },
        { title: 'Materials & engineering', text: 'Density tells engineers whether a beam will float, sink or bear a load. Pressure underlies hydraulics, tyres and aircraft design.' },
        { title: 'Scale models & 3D printing', text: 'Similar-shape rules explain why a model at half scale uses one-eighth of the material (k³ = ⅛) — vital for costing prints and models.' }
      ],
      mistakes: [
        'Using the diameter instead of the radius in A = πr² (or vice versa). The area uses <b>r</b>; radius = diameter ÷ 2.',
        'Mixing up area and volume <b>units</b>: cm² for area, cm³ for volume. Wrong units lose marks even with the right number.',
        'For similar shapes, scaling volume by k instead of <b>k³</b> (and area by k instead of k²).',
        'Forgetting the ⅓ in the cone volume, or using the slant height instead of the perpendicular height h.',
        'In compound measures, not converting units (e.g. minutes to hours) before dividing — 30 minutes is 0.5 hours, not 30.'
      ],
      flashcards: [
        { q: 'Formula for the area of a circle?', a: 'A = πr².' },
        { q: 'Formula for the volume of a sphere?', a: 'V = 4/3 πr³.' },
        { q: 'Formula for the volume of a cone?', a: 'V = ⅓πr²h.' },
        { q: 'How do you find a sector area?', a: '(θ/360) × πr² — the fraction of the full circle.' },
        { q: 'Lengths of similar shapes scale by k. How do volumes scale?', a: 'By k³.' },
        { q: 'Two similar solids have heights 2 cm and 6 cm. Volume scale factor?', a: 'k = 3, so volume scales by k³ = 27.' },
        { q: 'Write the formula for density.', a: 'Density = mass ÷ volume (e.g. g/cm³).' },
        { q: 'A car goes 90 km in 1.5 hours. Find the speed.', a: '60 km/h (90 ÷ 1.5).' }
      ]
    },

    /* ============================ 5. SOLVING EQUATIONS ============================ */
    {
      id: 'solving-equations',
      name: 'Solving Equations',
      blurb: 'Linear, simultaneous, rearranging formulae and three ways to crack quadratics.',
      learn: `
        <h3>Linear equations</h3>
        <p>Do the same to both sides to isolate x. Expand brackets first; collect the unknown on one side.</p>
        <p class="eq">3(2x − 1) = 4x + 7<br>6x − 3 = 4x + 7<br>2x = 10<br>x = 5</p>

        <h3>Setting up equations from context</h3>
        <p class="eq">A number, doubled then add 5, gives 23.<br>2x + 5 = 23<br>2x = 18 → x = 9</p>

        <h3>Simultaneous equations</h3>
        <h4>Elimination</h4>
        <p>Make the coefficients of one letter match, then add or subtract to remove it.</p>
        <p class="eq">3x + 2y = 16&nbsp;&nbsp;…(1)<br>x − 2y = 0&nbsp;&nbsp;…(2)<br>Add (1)+(2): 4x = 16 → x = 4<br>Sub into (2): 4 − 2y = 0 → y = 2</p>
        <h4>Substitution</h4>
        <p class="eq">y = 2x + 1&nbsp;&nbsp;…(1)<br>3x + y = 11&nbsp;&nbsp;…(2)<br>3x + (2x + 1) = 11<br>5x = 10 → x = 2, then y = 5</p>
        <h4>Three variables</h4>
        <p>Eliminate one letter from two different pairs, leaving two equations in two unknowns; then solve as usual.</p>
        <p class="eq">x + y + z = 6, x − y + z = 2, x + y − z = 0<br>From the first two: subtract → 2y = 4 → y = 2<br>From the first and third: subtract → 2z = 6 → z = 3<br>Then x = 6 − 2 − 3 = 1</p>

        <h3>Rearranging formulae</h3>
        <p class="eq">Make r the subject of A = πr²<br>r² = A/π<br>r = √(A/π)</p>
        <h4>When the subject appears twice</h4>
        <p>Collect every term with the subject on one side, then <strong>factorise</strong> it out.</p>
        <p class="eq">Make x the subject: ax = bx + c<br>ax − bx = c<br>x(a − b) = c<br>x = c / (a − b)</p>

        <h3>Solving quadratics</h3>
        <h4>1) By factorising</h4>
        <p>Set it equal to 0, factorise, then each bracket = 0.</p>
        <p class="eq">x² + x − 12 = 0<br>(x + 4)(x − 3) = 0<br>x = −4 or x = 3</p>
        <h4>2) By completing the square</h4>
        <p class="eq">x² + 6x + 2 = 0<br>(x + 3)² − 9 + 2 = 0<br>(x + 3)² = 7<br>x + 3 = ±√7<br>x = −3 ± √7</p>
        <h4>3) The quadratic formula</h4>
        <p>Works every time, for ax² + bx + c = 0:</p>
        <p class="eq">x = (−b ± √(b² − 4ac)) / (2a)</p>
        <p class="eq">2x² + 3x − 5 = 0&nbsp;&nbsp;(a=2, b=3, c=−5)<br>x = (−3 ± √(9 + 40)) / 4<br>x = (−3 ± √49) / 4 = (−3 ± 7) / 4<br>x = 1 or x = −2.5</p>
        <div class="callout warn">Never forget the <span class="key">±</span> — every quadratic has two solutions (or one repeated). Dropping the minus loses half the answer.</div>

        <h3>Quadratics with algebraic fractions</h3>
        <p>Multiply through to clear fractions, rearrange to = 0, then solve.</p>
        <p class="eq">x/2 + 6/x = 4&nbsp;&nbsp;(× 2x)<br>x² + 12 = 8x<br>x² − 8x + 12 = 0<br>(x − 2)(x − 6) = 0 → x = 2 or 6</p>

        <h3>One linear, one quadratic</h3>
        <p>Substitute the linear equation into the quadratic.</p>
        <p class="eq">y = x + 1 and y = x² − 1<br>x² − 1 = x + 1<br>x² − x − 2 = 0<br>(x − 2)(x + 1) = 0<br>x = 2 (y = 3) or x = −1 (y = 0)</p>
      `,
      diagram: [
        {
          caption: 'Solving a quadratic graphically — the roots are where y = 0 (the x-axis)',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <line x1="40" y1="220" x2="430" y2="220" stroke="#5b6275" stroke-width="2"/>
            <line x1="235" y1="40" x2="235" y2="270" stroke="#5b6275" stroke-width="2"/>
            <path d="M90 60 Q 235 320, 380 60" fill="none" stroke="#e67e22" stroke-width="3"/>
            <circle cx="150" cy="220" r="5" fill="#c0392b"/>
            <circle cx="320" cy="220" r="5" fill="#c0392b"/>
            <text x="150" y="245" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#c0392b">root 1</text>
            <text x="320" y="245" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#c0392b">root 2</text>
            <text x="420" y="212" font-family="sans-serif" font-size="13" fill="#5b6275">x</text>
            <text x="245" y="52" font-family="sans-serif" font-size="13" fill="#5b6275">y</text>
            <text x="375" y="80" font-family="sans-serif" font-size="13" fill="#e67e22">y = x² + bx + c</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'The quadratic formula song', text: 'Sing to "Pop Goes the Weasel": "x equals minus b, <b>plus or minus</b> root, b squared minus four a c, all over two a." The ± and the 2a denominator are the bits people forget.' },
        { title: 'Subject appears twice → factorise', text: 'If the letter you want is in two places, gather it on one side and <b>factorise it out of a bracket</b>, then divide.' },
        { title: 'Elimination — "Same Sign Subtract"', text: 'When matched coefficients have the <b>Same Sign, Subtract</b>; if signs are different, add. (SSS / different-add.)' }
      ],
      realWorld: [
        { title: 'Physics & motion', text: 'Quadratics solve "when does the ball hit the ground?" — projectile equations are quadratic in time, so the quadratic formula gives the landing moment.' },
        { title: 'Business optimisation', text: 'Profit is often a quadratic in price; completing the square finds the price that gives maximum profit (the turning point).' },
        { title: 'Engineering systems', text: 'Simultaneous equations solve circuits, force balances and supply-and-demand — multiple conditions that must all hold at once.' },
        { title: 'Rearranging formulae', text: 'Scientists rearrange formulae constantly to make the unknown the subject — converting temperature scales, or solving for time in a rate equation.' }
      ],
      mistakes: [
        'Dropping the <b>±</b> in the quadratic formula, so only one root is found.',
        'A sign slip inside the formula, especially with a negative c: b² − 4ac with c = −5 gives + 40, not − 40.',
        'Not setting the quadratic to <b>= 0</b> before factorising — you cannot read off roots from x² + x = 12 directly.',
        'In elimination, adding when you should subtract (or vice versa). Match the sign rule, and watch the constant column too.',
        'When the subject appears twice, dividing too early instead of <b>factorising it out</b> first.'
      ],
      flashcards: [
        { q: 'Solve 3(2x − 1) = 4x + 7.', a: 'x = 5.' },
        { q: 'Write the quadratic formula.', a: 'x = (−b ± √(b² − 4ac)) / (2a).' },
        { q: 'Solve x² + x − 12 = 0 by factorising.', a: '(x + 4)(x − 3) = 0, so x = −4 or x = 3.' },
        { q: 'Solve 2x² + 3x − 5 = 0.', a: 'x = 1 or x = −2.5 (factorises to (2x + 5)(x − 1)).' },
        { q: 'Solve x² + 6x + 2 = 0 by completing the square.', a: 'x = −3 ± √7.' },
        { q: 'Make r the subject of A = πr².', a: 'r = √(A/π).' },
        { q: 'Make x the subject of ax = bx + c.', a: 'x = c / (a − b) (factorise x out first).' },
        { q: 'In elimination with same-sign matched coefficients, do you add or subtract?', a: 'Subtract (Same Sign → Subtract).' },
        { q: 'How do you solve a pair of one linear and one quadratic equation?', a: 'Substitute the linear equation into the quadratic, then solve the quadratic.' }
      ]
    },

    /* ============================ 6. STATISTICS ============================ */
    {
      id: 'statistics',
      name: 'Statistics',
      blurb: 'Averages, quartiles, grouped data, cumulative frequency and histograms.',
      learn: `
        <h3>The averages and range</h3>
        <ul>
          <li><span class="key">Mean</span> = total ÷ how many.</li>
          <li><span class="key">Median</span> = the middle value when ordered (the (n+1)/2 th value).</li>
          <li><span class="key">Mode</span> = the most common value.</li>
          <li><span class="key">Range</span> = highest − lowest (a measure of spread).</li>
        </ul>
        <p class="eq">Data: 4, 7, 7, 9, 13<br>Mean = 40 ÷ 5 = 8<br>Median = 7 (middle)<br>Mode = 7<br>Range = 13 − 4 = 9</p>

        <h3>From a frequency table</h3>
        <p>Multiply each value by its frequency (fx), sum, then divide by the total frequency.</p>
        <p class="eq">Mean = Σ(fx) ÷ Σf</p>

        <h3>Quartiles & interquartile range</h3>
        <p>Quartiles split ordered data into four equal parts.</p>
        <ul>
          <li>Lower quartile Q1 is at the <span class="key">(n+1)/4</span> th position.</li>
          <li>Median Q2 is at the (n+1)/2 th position.</li>
          <li>Upper quartile Q3 is at the 3(n+1)/4 th position.</li>
        </ul>
        <p class="eq">IQR = Q3 − Q1</p>
        <p>The IQR is a better measure of spread than the range because it ignores extreme outliers.</p>

        <h3>Grouped frequency tables</h3>
        <p>We lose the exact values, so we estimate using <span class="key">midpoints</span>.</p>
        <ul>
          <li><span class="key">Modal class</span> = the group with the highest frequency.</li>
          <li><span class="key">Class containing the median</span> = where the (n/2)th value falls (using a running total).</li>
          <li><span class="key">Estimated mean</span> = Σ(f × midpoint) ÷ Σf.</li>
        </ul>
        <table>
          <tr><th>Length (cm)</th><th>f</th><th>midpoint</th><th>f × midpoint</th></tr>
          <tr><td>0–10</td><td>3</td><td>5</td><td>15</td></tr>
          <tr><td>10–20</td><td>7</td><td>15</td><td>105</td></tr>
          <tr><td>20–30</td><td>5</td><td>25</td><td>125</td></tr>
        </table>
        <p class="eq">Estimated mean = (15 + 105 + 125) ÷ 15 = 245 ÷ 15 ≈ 16.3 cm</p>

        <h3>Cumulative frequency curves</h3>
        <p>Plot the <strong>running total</strong> of frequency against the <strong>upper bound</strong> of each class. The smooth S-shaped curve lets you read off:</p>
        <ul>
          <li><span class="key">Median</span> — read across from n/2 up the cumulative axis.</li>
          <li><span class="key">Q1</span> — read across from n/4; <span class="key">Q3</span> — from 3n/4.</li>
          <li><span class="key">Percentiles</span> — e.g. the 90th percentile is read across from 0.9n.</li>
        </ul>

        <h3>Histograms with unequal class widths</h3>
        <p>When bars have different widths, the <strong>height is frequency density</strong> and the <strong>area equals the frequency</strong>.</p>
        <p class="eq">Frequency density = frequency ÷ class width</p>
        <p class="eq">Class 20–40 (width 20) has frequency 30<br>Frequency density = 30 ÷ 20 = 1.5</p>
        <div class="callout warn">In a histogram with unequal widths, <span class="key">area = frequency</span>, not height. A tall narrow bar can hold fewer items than a short wide one.</div>
      `,
      diagram: [
        {
          caption: 'Cumulative frequency curve — read the median across from n/2',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <line x1="55" y1="240" x2="430" y2="240" stroke="#5b6275" stroke-width="2"/>
            <line x1="55" y1="240" x2="55" y2="30" stroke="#5b6275" stroke-width="2"/>
            <path d="M55 235 C 140 230, 175 180, 230 130 C 285 80, 340 55, 415 48" fill="none" stroke="#e67e22" stroke-width="3"/>
            <line x1="55" y1="135" x2="232" y2="135" stroke="#c0392b" stroke-width="1.3" stroke-dasharray="5 4"/>
            <line x1="232" y1="135" x2="232" y2="240" stroke="#c0392b" stroke-width="1.3" stroke-dasharray="5 4"/>
            <text x="48" y="139" text-anchor="end" font-family="sans-serif" font-size="11" fill="#c0392b">n/2</text>
            <text x="232" y="258" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#c0392b">median</text>
            <text x="245" y="285" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">value →</text>
            <text x="30" y="135" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275" transform="rotate(-90 30 135)">cumulative frequency →</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'The averages — "Mo = most, Median = middle"', text: '<b>Mo</b>de = <b>mo</b>st common. <b>Median</b> = <b>middle</b> when ordered. Mean = add up and divide (the most arithmetic).' },
        { title: 'Histogram — "FD = F over W"', text: '<b>F</b>requency <b>D</b>ensity = <b>F</b>requency ÷ <b>W</b>idth. And remember: <b>area</b> equals the frequency, not the height.' },
        { title: 'Quartile positions', text: 'Q1 at <b>(n+1)/4</b>, median at <b>(n+1)/2</b>, Q3 at <b>3(n+1)/4</b>. Spread = IQR = Q3 − Q1.' }
      ],
      realWorld: [
        { title: 'Data science & machine learning', text: 'Mean, median and quartiles are the first things any data scientist computes to understand a dataset before building models.' },
        { title: 'Medicine & health', text: 'Growth charts use percentiles from cumulative frequency — "your child is on the 75th percentile for height" comes straight from this topic.' },
        { title: 'Quality control', text: 'Factories use frequency distributions and IQR to spot when a process drifts out of its normal range and needs fixing.' },
        { title: 'Sport & finance', text: 'Box plots (built from quartiles) compare players or funds; the IQR shows consistency, ignoring one freak outlier.' }
      ],
      mistakes: [
        'Confusing the median (middle value) with the mean (total ÷ count). The median needs the data <b>in order</b> first.',
        'In a histogram with unequal widths, plotting frequency as the height instead of <b>frequency density</b>.',
        'For grouped data, treating the estimated mean as exact — it is only an <b>estimate</b> because midpoints are used.',
        'Reading the median off a cumulative frequency curve at the wrong place — it is at <b>n/2</b> on the cumulative axis.',
        'Forgetting that the range is affected by outliers, whereas the <b>IQR</b> is more reliable for spread.'
      ],
      flashcards: [
        { q: 'How do you find the mean from a frequency table?', a: 'Mean = Σ(fx) ÷ Σf (sum of value×frequency, divided by total frequency).' },
        { q: 'What is the interquartile range?', a: 'IQR = Q3 − Q1 (the spread of the middle 50% of data).' },
        { q: 'How do you estimate the mean of grouped data?', a: 'Use midpoints: Σ(f × midpoint) ÷ Σf.' },
        { q: 'What is the modal class?', a: 'The group (class interval) with the highest frequency.' },
        { q: 'On a cumulative frequency curve, where do you read the median?', a: 'Across from n/2 on the cumulative frequency axis.' },
        { q: 'What does the height of a bar represent in a histogram?', a: 'Frequency density = frequency ÷ class width.' },
        { q: 'In a histogram, what does the area of a bar represent?', a: 'The frequency.' },
        { q: 'A class of width 20 has frequency 30. Find the frequency density.', a: '1.5 (30 ÷ 20).' }
      ]
    },

    /* ============================ 7. GRAPHS OF FUNCTIONS ============================ */
    {
      id: 'graphs',
      name: 'Graphs of Functions',
      blurb: 'Straight lines, parabolas, cubics, reciprocals and graphical solutions.',
      learn: `
        <h3>Straight lines: y = mx + c</h3>
        <ul>
          <li><span class="key">m</span> = gradient (steepness) = rise ÷ run.</li>
          <li><span class="key">c</span> = y-intercept (where it crosses the y-axis).</li>
        </ul>
        <h4>Gradient between two points</h4>
        <p class="eq">m = (y₂ − y₁) / (x₂ − x₁)</p>
        <p class="eq">Through (1, 2) and (4, 11)<br>m = (11 − 2) / (4 − 1) = 9/3 = 3</p>
        <h4>Equation of a line through a point</h4>
        <p class="eq">Gradient 3 through (1, 2)<br>y = 3x + c → 2 = 3(1) + c → c = −1<br>y = 3x − 1</p>

        <h3>Parallel and perpendicular gradients</h3>
        <ul>
          <li><span class="key">Parallel</span> lines have the <strong>same gradient</strong> m.</li>
          <li><span class="key">Perpendicular</span> lines have gradients that multiply to −1 → use the <strong>negative reciprocal</strong> (flip and change sign).</li>
        </ul>
        <p class="eq">A line has gradient 2.<br>Parallel gradient = 2<br>Perpendicular gradient = −½</p>
        <h4>Equation of a normal</h4>
        <p>A normal is perpendicular to a line/curve at a point. Take the negative reciprocal of the gradient, then use the point.</p>
        <p class="eq">Tangent gradient 4 at point (2, 5)<br>Normal gradient = −¼<br>y − 5 = −¼(x − 2) → y = −¼x + 5.5</p>

        <h3>Quadratic graphs — the parabola</h3>
        <p>y = ax² + bx + c gives a <span class="key">parabola</span> (U-shape if a > 0, ∩-shape if a < 0).</p>
        <ul>
          <li><span class="key">Roots</span> — where it crosses the x-axis (y = 0); found by factorising or the formula.</li>
          <li><span class="key">Turning point</span> — the vertex; found by completing the square.</li>
        </ul>
        <p class="eq">y = x² − 6x + 5<br>= (x − 3)² − 4<br>Turning point at (3, −4); roots at x = 1 and x = 5</p>

        <h3>Cubic graphs</h3>
        <p>y = x³ has an S-shaped curve through the origin. A cubic can cross the x-axis up to <strong>three</strong> times and has up to two turning points.</p>

        <h3>Reciprocal / rational graphs</h3>
        <p>y = 1/x is a <span class="key">hyperbola</span> in two pieces. It never touches the axes — the x-axis and y-axis are <span class="key">asymptotes</span> (the curve gets infinitely close but never reaches them).</p>

        <h3>Solving simultaneous equations graphically</h3>
        <p>Plot both graphs; the <span class="key">point(s) of intersection</span> give the solution(s). A line crossing a parabola can meet it at 0, 1 or 2 points.</p>
        <div class="callout tip">To solve f(x) = g(x), draw both and read the x-coordinate where they cross. To solve f(x) = 0, read where the curve crosses the x-axis.</div>
      `,
      diagram: [
        {
          caption: 'A parabola y = x² − 6x + 5 — roots at x = 1 and 5, turning point (3, −4)',
          svg: `<svg viewBox="0 0 460 320" xmlns="http://www.w3.org/2000/svg">
            <line x1="40" y1="200" x2="430" y2="200" stroke="#5b6275" stroke-width="2"/>
            <line x1="90" y1="40" x2="90" y2="300" stroke="#5b6275" stroke-width="2"/>
            <path d="M120 80 Q 230 380, 340 80" fill="none" stroke="#e67e22" stroke-width="3"/>
            <circle cx="150" cy="200" r="5" fill="#c0392b"/>
            <circle cx="310" cy="200" r="5" fill="#c0392b"/>
            <circle cx="230" cy="270" r="5" fill="#16a085"/>
            <text x="150" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#c0392b">(1, 0)</text>
            <text x="310" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#c0392b">(5, 0)</text>
            <text x="230" y="293" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#16a085">(3, −4) min</text>
            <text x="420" y="193" font-family="sans-serif" font-size="13" fill="#5b6275">x</text>
            <text x="100" y="52" font-family="sans-serif" font-size="13" fill="#5b6275">y</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'y = mx + c', text: '<b>m</b> is the <b>m</b>ovement (gradient, rise over run); <b>c</b> is where it <b>c</b>rosses the y-axis.' },
        { title: 'Perpendicular — "flip and negate"', text: 'A perpendicular gradient is the <b>negative reciprocal</b>: turn it upside down and change the sign. m × m⊥ = −1.' },
        { title: 'Gradient — "change in y over change in x"', text: 'm = (y₂ − y₁)/(x₂ − x₁). Always y on top. Keep the points in the <b>same order</b> top and bottom.' }
      ],
      realWorld: [
        { title: 'Economics & break-even', text: 'Cost and revenue lines on a graph cross at the break-even point — exactly solving simultaneous equations graphically.' },
        { title: 'Physics — motion graphs', text: 'The gradient of a distance–time graph is speed; the gradient of a speed–time graph is acceleration. Reading gradients is everyday physics.' },
        { title: 'Computer graphics & animation', text: 'Parabolas and cubics (Bézier curves) define smooth paths for animated motion and font shapes on every screen.' },
        { title: 'Engineering design', text: 'Asymptotes model limits — like a signal that approaches but never hits a maximum, or cooling that approaches room temperature.' }
      ],
      mistakes: [
        'Reading the gradient and intercept the wrong way round in y = mx + c — m is the number with x, c is the constant.',
        'For a perpendicular gradient, only changing the sign or only flipping — you must do <b>both</b> (negative reciprocal).',
        'Putting x on top of the gradient formula. It is always <b>(change in y) ÷ (change in x)</b>.',
        'Reading the turning point off the equation directly — you must <b>complete the square</b> first to see it.',
        'Drawing a reciprocal graph touching the axes — y = 1/x has asymptotes and <b>never</b> reaches them.'
      ],
      flashcards: [
        { q: 'In y = mx + c, what do m and c represent?', a: 'm is the gradient; c is the y-intercept.' },
        { q: 'Write the gradient formula between two points.', a: 'm = (y₂ − y₁) / (x₂ − x₁).' },
        { q: 'Find the gradient between (1, 2) and (4, 11).', a: '3 (since 9/3).' },
        { q: 'A line has gradient 2. What is a perpendicular gradient?', a: '−½ (negative reciprocal).' },
        { q: 'How do you find the turning point of a parabola?', a: 'Complete the square: y = (x + p)² + q has turning point (−p, q).' },
        { q: 'Find the turning point of y = x² − 6x + 5.', a: '(3, −4), since it equals (x − 3)² − 4.' },
        { q: 'What is an asymptote?', a: 'A line the curve approaches infinitely closely but never touches (e.g. the axes for y = 1/x).' },
        { q: 'How do you solve simultaneous equations graphically?', a: 'Plot both graphs; the point(s) of intersection give the solution(s).' }
      ]
    },

    /* ============================ 8. PYTHAGORAS & TRIGONOMETRY ============================ */
    {
      id: 'pythagoras-trig',
      name: 'Pythagoras & Trigonometry',
      blurb: 'Pythagoras, SOHCAHTOA, sine & cosine rules, bearings and trig graphs.',
      learn: `
        <h3>Pythagoras' theorem</h3>
        <p>In a right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides.</p>
        <p class="eq">a² + b² = c²&nbsp;&nbsp;(c is the hypotenuse, opposite the right angle)</p>
        <p class="eq">Legs 3 and 4, find the hypotenuse<br>c² = 3² + 4² = 9 + 16 = 25<br>c = 5</p>
        <h4>In surd form</h4>
        <p class="eq">Legs 1 and 2<br>c² = 1 + 4 = 5<br>c = √5 (exact)</p>
        <h4>In 3D</h4>
        <p>Apply Pythagoras twice. The diagonal of a cuboid is √(l² + w² + h²).</p>
        <p class="eq">Cuboid 2 × 3 × 6<br>diagonal = √(4 + 9 + 36) = √49 = 7</p>

        <h3>Right-angled trig — SOHCAHTOA</h3>
        <p>Label the sides relative to the angle: <span class="key">Opposite, Adjacent, Hypotenuse</span>.</p>
        <p class="eq">sin θ = O/H&nbsp;&nbsp;cos θ = A/H&nbsp;&nbsp;tan θ = O/A</p>
        <p class="eq">Find x: opposite = x, hypotenuse = 10, angle 30°<br>sin 30 = x/10<br>x = 10 × sin 30 = 10 × 0.5 = 5</p>
        <p class="eq">Find the angle: opposite 6, adjacent 8<br>tan θ = 6/8<br>θ = tan⁻¹(0.75) = 36.9°</p>

        <h3>Exact trig values</h3>
        <table>
          <tr><th>θ</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th></tr>
          <tr><td>sin</td><td>0</td><td>½</td><td>√2/2</td><td>√3/2</td><td>1</td></tr>
          <tr><td>cos</td><td>1</td><td>√3/2</td><td>√2/2</td><td>½</td><td>0</td></tr>
          <tr><td>tan</td><td>0</td><td>√3/3</td><td>1</td><td>√3</td><td>—</td></tr>
        </table>

        <h3>Non-right triangles</h3>
        <h4>Sine rule</h4>
        <p class="eq">a/sin A = b/sin B = c/sin C</p>
        <h4>Cosine rule</h4>
        <p class="eq">a² = b² + c² − 2bc·cos A</p>
        <h4>Area of a triangle</h4>
        <p class="eq">Area = ½ ab sin C&nbsp;&nbsp;(two sides and the angle between them)</p>
        <div class="callout tip">Use the <b>cosine rule</b> when you know two sides and the angle between, or all three sides. Otherwise use the <b>sine rule</b>.</div>

        <h3>Bearings</h3>
        <p>A bearing is an angle measured <strong>clockwise from North</strong>, always written with <span class="key">three figures</span> (e.g. 045°, 120°, 290°).</p>

        <h3>Angles of elevation & depression</h3>
        <p>The <span class="key">angle of elevation</span> is measured up from the horizontal; the <span class="key">angle of depression</span> is measured down from the horizontal. They are equal between two points (alternate angles).</p>

        <h3>Trig graphs (0° to 360°)</h3>
        <ul>
          <li><span class="key">y = sin x</span> — wave, range −1 to 1, starts at 0, max at 90°, min at 270°.</li>
          <li><span class="key">y = cos x</span> — same wave shifted, starts at 1, min at 180°.</li>
          <li><span class="key">y = tan x</span> — repeats every 180°, with asymptotes at 90° and 270°.</li>
        </ul>

        <h3>Trig identities</h3>
        <p class="eq">tan θ = sin θ / cos θ<br>sin²θ + cos²θ = 1</p>
        <h4>Solving simple trig equations</h4>
        <p class="eq">Solve sin x = 0.5 for 0° ≤ x ≤ 360°<br>x = 30° (first solution)<br>and x = 180 − 30 = 150°</p>
        <div class="callout warn">Trig equations usually have <span class="key">more than one solution</span> in 0°–360°. Use the symmetry of the graph (or CAST) to find them all.</div>
      `,
      diagram: [
        {
          caption: 'SOHCAHTOA — labelling sides relative to the angle θ',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <polygon points="80,250 380,250 380,70" fill="#fdeedd" stroke="#e67e22" stroke-width="3"/>
            <rect x="358" y="228" width="22" height="22" fill="none" stroke="#5b6275" stroke-width="2"/>
            <path d="M120 250 A40 40 0 0 0 112 222" fill="none" stroke="#c0392b" stroke-width="2"/>
            <text x="128" y="238" font-family="sans-serif" font-size="16" fill="#c0392b">θ</text>
            <text x="230" y="272" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#5b6275">adjacent</text>
            <text x="398" y="165" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#5b6275" transform="rotate(90 398 165)">opposite</text>
            <text x="210" y="150" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#e67e22" transform="rotate(-31 210 150)">hypotenuse</text>
            <text x="230" y="40" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#c0392b">sin=O/H  cos=A/H  tan=O/A</text>
          </svg>`
        },
        {
          caption: 'The sine and cosine waves from 0° to 360°',
          svg: `<svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg">
            <line x1="40" y1="120" x2="430" y2="120" stroke="#5b6275" stroke-width="1.5"/>
            <line x1="40" y1="40" x2="40" y2="200" stroke="#5b6275" stroke-width="1.5"/>
            <path d="M40 120 C 90 40, 150 40, 200 120 C 250 200, 310 200, 360 120 C 380 90, 400 80, 420 75" fill="none" stroke="#e67e22" stroke-width="2.5"/>
            <path d="M40 50 C 90 50, 150 130, 200 190 C 250 130, 310 50, 360 50 C 385 50, 405 55, 420 60" fill="none" stroke="#16a085" stroke-width="2.5"/>
            <text x="60" y="35" font-family="sans-serif" font-size="13" fill="#e67e22">sin x</text>
            <text x="120" y="35" font-family="sans-serif" font-size="13" fill="#16a085">cos x</text>
            <text x="200" y="138" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">180°</text>
            <text x="415" y="138" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">360°</text>
            <text x="30" y="55" text-anchor="end" font-family="sans-serif" font-size="11" fill="#5b6275">1</text>
            <text x="30" y="195" text-anchor="end" font-family="sans-serif" font-size="11" fill="#5b6275">−1</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'SOHCAHTOA', text: '<b>S</b>in = <b>O</b>pp/<b>H</b>yp, <b>C</b>os = <b>A</b>dj/<b>H</b>yp, <b>T</b>an = <b>O</b>pp/<b>A</b>dj. "Some Old Hippy Caught Another Hippy Tripping On Acid."' },
        { title: 'Which rule? "two-and-between → cosine"', text: 'Two sides and the angle <b>between</b> them, or all three sides → <b>cosine</b> rule. Anything with a matching side-angle pair → <b>sine</b> rule.' },
        { title: 'Bearings — "clockwise from North, three figures"', text: 'Always measure <b>clockwise from North</b>, and always write <b>three digits</b> (e.g. 070°, not 70°).' }
      ],
      realWorld: [
        { title: 'Navigation & GPS', text: 'Ships, planes and satnavs use bearings and trigonometry to fix position and plot courses. GPS triangulates your location from satellite distances.' },
        { title: 'Surveying & construction', text: 'Surveyors measure heights of buildings and mountains using angles of elevation and trig — you cannot put a tape measure up a skyscraper.' },
        { title: 'Engineering & forces', text: 'Resolving forces into components (the cos and sin parts) is fundamental to bridges, cranes and aircraft staying up.' },
        { title: 'Computer graphics & games', text: 'Every rotation, camera angle and 3D projection on a screen is computed with sine and cosine — trig powers the games industry.' }
      ],
      mistakes: [
        'Using Pythagoras on a triangle that is <b>not right-angled</b> — then you need the sine or cosine rule instead.',
        'Mislabelling the hypotenuse: it is always the longest side, <b>opposite the right angle</b>.',
        'Forgetting to use <b>inverse</b> trig (sin⁻¹, cos⁻¹, tan⁻¹) when finding an <b>angle</b> rather than a side.',
        'Giving only one solution to a trig equation in 0°–360° when the <b>graph has two</b> (e.g. sin x = 0.5 gives 30° and 150°).',
        'Writing a bearing with fewer than three figures, or measuring it anticlockwise instead of clockwise from North.'
      ],
      flashcards: [
        { q: 'State Pythagoras\' theorem.', a: 'a² + b² = c², where c is the hypotenuse (opposite the right angle).' },
        { q: 'What does SOHCAHTOA stand for?', a: 'sin = Opp/Hyp, cos = Adj/Hyp, tan = Opp/Adj.' },
        { q: 'A right triangle has opposite 5 and hypotenuse 13. Find the angle.', a: 'sin θ = 5/13, so θ = sin⁻¹(5/13) ≈ 22.6°.' },
        { q: 'What is the exact value of cos 60°?', a: '½.' },
        { q: 'What is the exact value of tan 45°?', a: '1.' },
        { q: 'Write the cosine rule.', a: 'a² = b² + c² − 2bc·cos A.' },
        { q: 'Area of a triangle using two sides and the included angle?', a: 'Area = ½ ab sin C.' },
        { q: 'What are the two trig identities to remember?', a: 'tan θ = sin θ / cos θ, and sin²θ + cos²θ = 1.' },
        { q: 'Solve sin x = 0.5 for 0° ≤ x ≤ 360°.', a: 'x = 30° and x = 150°.' }
      ]
    }
  ]
};
