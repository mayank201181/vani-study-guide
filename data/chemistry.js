/* Chemistry — Edexcel IGCSE (9-1) Higher / Triple
   Topics: Atomic Structure, Periodic Table, Groups 1 & 7, States & Diffusion,
           Separation & Chromatography, Bonding, Organic Chemistry, Quantitative Chemistry */
window.CHEMISTRY = {
  id: 'chemistry',
  name: 'Chemistry',
  color: '#2980b9',
  soft: '#e4f0fa',
  note: 'Triple',
  blurb: 'Atoms, the periodic table, bonding, organic chemistry and the maths of moles.',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6.5L4.6 18.3A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.7-2.7L14 9.5V3"/><path d="M7.2 14h9.6"/></svg>',

  topics: [
    /* ============================ 1. ATOMIC STRUCTURE ============================ */
    {
      id: 'atomic-structure',
      name: 'Atomic Structure',
      blurb: 'Protons, neutrons, electrons, isotopes and calculating relative atomic mass.',
      learn: `
        <h3>Inside the atom</h3>
        <p>Every atom is built from three <span class="key">subatomic particles</span>. The <strong>protons</strong> and <strong>neutrons</strong> sit together in a tiny central <span class="key">nucleus</span>; the <strong>electrons</strong> whizz around it in <span class="key">shells</span> (energy levels). Almost all the mass is in the nucleus, but almost all the volume is empty space.</p>
        <table>
          <tr><th>Particle</th><th>Where</th><th>Relative mass</th><th>Relative charge</th></tr>
          <tr><td>Proton</td><td>Nucleus</td><td>1</td><td>+1</td></tr>
          <tr><td>Neutron</td><td>Nucleus</td><td>1</td><td>0</td></tr>
          <tr><td>Electron</td><td>Shells</td><td>1/1836 (≈ 0)</td><td>−1</td></tr>
        </table>
        <div class="callout tip"><strong>Why is an atom neutral?</strong> It has equal numbers of protons (+1) and electrons (−1), so the charges cancel out.</div>

        <h3>Atomic number and mass number</h3>
        <ul>
          <li><span class="key">Atomic number</span> (Z) = number of <strong>protons</strong>. This is what makes an element that element — it never changes. (In a neutral atom it also equals the number of electrons.)</li>
          <li><span class="key">Mass number</span> (A) = number of <strong>protons + neutrons</strong>.</li>
          <li>So: <strong>number of neutrons = mass number − atomic number</strong>.</li>
        </ul>
        <p class="eq">neutrons = mass number (A) − atomic number (Z)</p>
        <p>We write nuclide symbols with the mass number on top and the atomic number underneath, e.g. for sodium the mass number is 23 and the atomic number is 11, so it has 11 protons, 11 electrons and 23 − 11 = 12 neutrons.</p>

        <h3>Isotopes</h3>
        <p><span class="key">Isotopes</span> are atoms of the <strong>same element</strong> (same number of protons) but with <strong>different numbers of neutrons</strong> (so different mass numbers).</p>
        <ul>
          <li>Because they have the same number of electrons in the same arrangement, isotopes have <strong>identical chemical reactions</strong>.</li>
          <li>They have slightly different <strong>physical</strong> properties (e.g. density) because their masses differ.</li>
          <li>Example: chlorine-35 (17p, 18n) and chlorine-37 (17p, 20n).</li>
        </ul>

        <h3>Relative atomic mass (Ar)</h3>
        <p>The <span class="key">relative atomic mass</span> is the <strong>average</strong> mass of an element's atoms, taking into account how common each isotope is (its <span class="key">abundance</span>). It is a weighted average — that's why values in the periodic table aren't whole numbers.</p>
        <p class="eq">Ar = Σ(isotope mass × % abundance) ÷ 100</p>
        <div class="callout"><strong>Worked example — chlorine.</strong> Chlorine is 75% chlorine-35 and 25% chlorine-37.<br>
        Ar = (35 × 75) + (37 × 25) all ÷ 100<br>
        Ar = (2625 + 925) ÷ 100 = 3550 ÷ 100 = <strong>35.5</strong>.<br>
        That's exactly the value you see for Cl in the periodic table.</div>
        <div class="callout warn"><strong>Watch the units:</strong> you divide by 100 because the abundances are percentages. If abundances are given as a ratio (e.g. 3:1), turn them into percentages first (75% and 25%).</div>
      `,
      diagram: [
        {
          caption: 'A lithium atom (3 protons, 4 neutrons, 3 electrons in shells 2,1)',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <circle cx="230" cy="150" r="120" fill="none" stroke="#9aa6b8" stroke-width="1.5"/>
            <circle cx="230" cy="150" r="70" fill="none" stroke="#9aa6b8" stroke-width="1.5"/>
            <circle cx="230" cy="150" r="30" fill="#2980b9"/>
            <text x="230" y="146" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#fff">3p</text>
            <text x="230" y="160" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#fff">4n</text>
            <circle cx="160" cy="150" r="7" fill="#e74c3c"/>
            <circle cx="300" cy="150" r="7" fill="#e74c3c"/>
            <circle cx="230" cy="30" r="7" fill="#e74c3c"/>
            <text x="230" y="285" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#2980b9">nucleus = protons + neutrons</text>
            <text x="80" y="155" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#e74c3c">electrons</text>
            <text x="370" y="80" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">shells</text>
            <line x1="350" y1="85" x2="330" y2="105" stroke="#9aa6b8" stroke-width="1"/>
          </svg>`
        },
        {
          caption: 'Two isotopes of chlorine — same protons, different neutrons',
          svg: `<svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg">
            <circle cx="130" cy="120" r="55" fill="#e4f0fa" stroke="#2980b9" stroke-width="3"/>
            <text x="130" y="112" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#2980b9" font-weight="bold">Cl-35</text>
            <text x="130" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">17p, 18n</text>
            <text x="130" y="150" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">17 electrons</text>
            <circle cx="330" cy="120" r="62" fill="#e4f0fa" stroke="#2980b9" stroke-width="3"/>
            <text x="330" y="112" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#2980b9" font-weight="bold">Cl-37</text>
            <text x="330" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">17p, 20n</text>
            <text x="330" y="150" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">17 electrons</text>
            <text x="230" y="35" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#2980b9">Same element, different mass</text>
            <text x="230" y="220" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">75% abundant + 25% abundant → Ar = 35.5</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Particle charges — "Positive Protons"', text: '<b>P</b>rotons are <b>P</b>ositive. Electrons are negative. Neutrons are <b>N</b>eutral (no charge). The two "n" words go together: <b>n</b>eutron, <b>n</b>o charge.' },
        { title: 'Mass vs atomic number', text: 'The <b>bigger</b> number is the <b>mass</b> number (it counts more particles: protons AND neutrons). The smaller number is the atomic number (protons only).' },
        { title: 'Isotopes', text: '"<b>I</b>sotopes have <b>I</b>dentical chemistry" — same electrons, so they react the same. Only the neutrons (and mass) differ.' }
      ],
      realWorld: [
        { title: 'Carbon dating', text: 'Archaeologists use the radioactive isotope carbon-14 to date ancient bones, wood and the Turin Shroud — measuring how much has decayed tells you the age.' },
        { title: 'Medical imaging', text: 'Doctors inject tiny amounts of radioactive isotopes (like technetium-99) so scanners can see inside the body and find tumours or blocked arteries.' },
        { title: 'Nuclear power & weapons', text: 'It is one specific isotope — uranium-235 — that splits to release energy in reactors and bombs. Separating it from uranium-238 is one of the hardest jobs in engineering.' },
        { title: 'Smoke detectors', text: 'The smoke alarm in your home contains a speck of americium-241, an isotope that ionises the air so the alarm can sense smoke.' }
      ],
      mistakes: [
        'Saying the mass number is the number of protons — it is protons <b>plus</b> neutrons.',
        'Forgetting that neutrons = mass number <b>minus</b> atomic number, not the other way round.',
        'Thinking isotopes are different elements — they are the <b>same element</b> (same protons), just with different neutrons.',
        'Rounding Ar to a whole number. Relative atomic mass is a <b>weighted average</b> and is usually a decimal (e.g. Cl = 35.5).',
        'In an Ar calculation, forgetting to <b>divide by 100</b> (or by the total of the abundances) at the end.'
      ],
      flashcards: [
        { q: 'Give the relative mass and charge of a proton, neutron and electron.', a: 'Proton: mass 1, charge +1. Neutron: mass 1, charge 0. Electron: mass ≈0 (1/1836), charge −1.' },
        { q: 'What does the atomic number tell you?', a: 'The number of protons (and, in a neutral atom, the number of electrons).' },
        { q: 'How do you find the number of neutrons?', a: 'Mass number − atomic number.' },
        { q: 'Define an isotope.', a: 'Atoms of the same element (same number of protons) with different numbers of neutrons.' },
        { q: 'Why do isotopes react in the same way?', a: 'They have the same number and arrangement of electrons, and chemistry is determined by electrons.' },
        { q: 'What is relative atomic mass (Ar)?', a: 'The weighted average mass of an element\'s atoms, accounting for the abundance of each isotope.' },
        { q: 'Chlorine is 75% Cl-35 and 25% Cl-37. Calculate its Ar.', a: '(35×75 + 37×25) ÷ 100 = (2625 + 925) ÷ 100 = 35.5.' },
        { q: 'Why are most relative atomic masses not whole numbers?', a: 'Because they are an average of isotopes of different masses, weighted by abundance.' }
      ]
    },

    /* ============================ 2. THE PERIODIC TABLE ============================ */
    {
      id: 'periodic-table',
      name: 'The Periodic Table',
      blurb: 'How elements are arranged, electronic configuration and why groups behave alike.',
      learn: `
        <h3>How the table is arranged</h3>
        <p>The modern periodic table lists all the elements in order of increasing <span class="key">atomic number</span> (number of protons). It is laid out so that elements with similar properties line up.</p>
        <ul>
          <li><span class="key">Groups</span> are the <strong>vertical</strong> columns (numbered 1–7, then 0). Elements in the same group have similar chemical properties.</li>
          <li><span class="key">Periods</span> are the <strong>horizontal</strong> rows.</li>
          <li><strong>Metals</strong> are on the <strong>left and centre</strong>; <strong>non-metals</strong> are on the <strong>right</strong>. A "staircase" line separates them.</li>
        </ul>
        <div class="callout tip"><strong>Memory hook:</strong> Groups go down (think of "group photo — everyone stands in a column"); Periods go across (a period is a stretch of time, read left to right).</div>

        <h3>Electronic configuration</h3>
        <p>Electrons fill <span class="key">shells</span> starting from the one nearest the nucleus. For the first 20 elements the shells fill like this:</p>
        <p class="eq">1st shell: holds 2 → 2nd shell: holds 8 → 3rd shell: holds 8</p>
        <p>We write the configuration as numbers separated by commas, from inner to outer shell. For example:</p>
        <table>
          <tr><th>Element</th><th>Protons</th><th>Configuration</th></tr>
          <tr><td>Hydrogen (H)</td><td>1</td><td>1</td></tr>
          <tr><td>Carbon (C)</td><td>6</td><td>2,4</td></tr>
          <tr><td>Sodium (Na)</td><td>11</td><td>2,8,1</td></tr>
          <tr><td>Chlorine (Cl)</td><td>17</td><td>2,8,7</td></tr>
          <tr><td>Calcium (Ca)</td><td>20</td><td>2,8,8,2</td></tr>
        </table>
        <div class="callout"><strong>Two big rules from the configuration:</strong><br>
        • The <strong>group number = number of electrons in the outer shell</strong> (e.g. sodium 2,8,<b>1</b> is in Group 1).<br>
        • The <strong>period number = number of shells</strong> used (e.g. sodium uses 3 shells, so it's in Period 3).</div>

        <h3>Why a group behaves the same way</h3>
        <p>Chemical reactions are all about the <strong>outer-shell electrons</strong>. Because every element in a group has the <strong>same number of outer electrons</strong>, they gain, lose or share electrons in the same way — so they react similarly. This is the whole point of arranging the table by groups.</p>

        <h3>Group 0 — the noble gases</h3>
        <p>The Group 0 elements (helium, neon, argon…) are <strong>unreactive</strong> (inert). Their outer shell is <span class="key">full</span> (He has 2; the rest have 8). A full outer shell is very stable, so they have no tendency to gain, lose or share electrons.</p>
        <div class="callout warn"><strong>Helium is the exception:</strong> it has only 2 electrons (configuration "2") — but that fills the first shell, so it is still full and unreactive.</div>
      `,
      diagram: [
        {
          caption: 'Electron shells of sodium (2,8,1) — one electron in the outer shell puts it in Group 1',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="150" r="115" fill="none" stroke="#9aa6b8" stroke-width="1.5"/>
            <circle cx="200" cy="150" r="75" fill="none" stroke="#9aa6b8" stroke-width="1.5"/>
            <circle cx="200" cy="150" r="35" fill="#2980b9"/>
            <text x="200" y="145" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#fff">Na</text>
            <text x="200" y="160" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#fff">11p</text>
            <circle cx="165" cy="150" r="6" fill="#e74c3c"/>
            <circle cx="235" cy="150" r="6" fill="#e74c3c"/>
            <circle cx="200" cy="75" r="6" fill="#16a085"/>
            <circle cx="200" cy="225" r="6" fill="#16a085"/>
            <circle cx="147" cy="97" r="6" fill="#16a085"/>
            <circle cx="253" cy="97" r="6" fill="#16a085"/>
            <circle cx="147" cy="203" r="6" fill="#16a085"/>
            <circle cx="253" cy="203" r="6" fill="#16a085"/>
            <circle cx="125" cy="150" r="6" fill="#16a085"/>
            <circle cx="275" cy="150" r="6" fill="#16a085"/>
            <circle cx="200" cy="35" r="7" fill="#e67e22"/>
            <text x="335" y="40" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#e67e22">1 outer electron</text>
            <text x="335" y="58" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">→ Group 1</text>
            <text x="230" y="290" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#2980b9">configuration 2, 8, 1 — uses 3 shells → Period 3</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Groups vs Periods', text: '<b>G</b>roups <b>G</b>o down (columns). <b>P</b>eriods are like reading a sentence — left to right across the rows.' },
        { title: 'Shell capacities', text: '"<b>2, 8, 8</b>" — the first shell takes 2, then 8, then 8 for the first 20 elements. Say it like a phone code: two-eight-eight.' },
        { title: 'Reading config from the table', text: 'Outer electrons = <b>group number</b>; number of shells = <b>period number</b>. So Group 2, Period 3 → 2,8,2.' }
      ],
      realWorld: [
        { title: 'Predicting new elements', text: 'When Mendeleev built his table he left gaps and predicted the properties of elements not yet discovered — like gallium and germanium. He was right, which is why the table is so trusted.' },
        { title: 'Neon signs and lasers', text: 'Noble gases glow in different colours when electricity passes through them — neon (red-orange), argon (blue), helium (pink) — the basis of advertising signs and gas lasers.' },
        { title: 'Choosing the right metal', text: 'Engineers use group trends to pick materials: an aircraft needs light, strong aluminium; a wire needs conductive copper. Group position predicts behaviour.' },
        { title: 'Airships and balloons', text: 'Helium is used in balloons and weather airships precisely because it is unreactive (won\'t burn) and lighter than air — unlike the hydrogen that doomed the Hindenburg.' }
      ],
      mistakes: [
        'Mixing up groups and periods — <b>groups are columns (vertical), periods are rows (horizontal)</b>.',
        'Saying the table is arranged by relative atomic mass. It is arranged by <b>atomic number</b> (number of protons).',
        'Writing the electron configuration the wrong way round — start from the <b>inner</b> shell (e.g. 2,8,1 not 1,8,2).',
        'Forgetting helium is in Group 0 even though it has only 2 outer electrons — 2 fills the first shell, so it counts as full.',
        'Saying noble gases are unreactive "because they are gases". They are unreactive because their outer shell is <b>full</b>.'
      ],
      flashcards: [
        { q: 'In what order are elements arranged in the periodic table?', a: 'In order of increasing atomic number (number of protons).' },
        { q: 'What is a group, and what does it tell you?', a: 'A vertical column. The group number equals the number of outer-shell electrons.' },
        { q: 'What does the period number tell you?', a: 'The number of electron shells the atom uses.' },
        { q: 'Write the electronic configuration of calcium (20 electrons).', a: '2,8,8,2.' },
        { q: 'Why do elements in the same group react similarly?', a: 'They have the same number of outer-shell electrons.' },
        { q: 'Where are metals and non-metals found?', a: 'Metals on the left and centre; non-metals on the right.' },
        { q: 'Why are Group 0 noble gases unreactive?', a: 'They have a full outer shell, which is very stable, so they don\'t need to gain, lose or share electrons.' },
        { q: 'Which group has a full outer shell of electrons?', a: 'Group 0 (the noble gases).' },
        { q: 'Sodium is 2,8,1. Which group and period is it in?', a: 'Group 1 (1 outer electron), Period 3 (3 shells).' }
      ]
    },

    /* ============================ 3. GROUPS 1 & 7 — TRENDS ============================ */
    {
      id: 'groups-1-7',
      name: 'Groups 1 & 7 — Trends',
      blurb: 'Alkali metals reacting with water, halogen displacement, and the reactivity trends explained.',
      learn: `
        <h3>Group 1 — the alkali metals</h3>
        <p>Lithium, sodium and potassium are soft, shiny metals (cut with a knife) with low densities. Each has <strong>1 electron in its outer shell</strong>, which it loses easily to form a <strong>+1 ion</strong>.</p>
        <h4>Reaction with water</h4>
        <p>They react vigorously with water to give a <span class="key">metal hydroxide</span> (an alkali — hence "alkali metals") plus <strong>hydrogen gas</strong>.</p>
        <p class="eq">sodium + water → sodium hydroxide + hydrogen</p>
        <p class="eq">2Na + 2H₂O → 2NaOH + H₂</p>
        <p>Observations: the metal floats, fizzes, whizzes around the surface and (for potassium) the hydrogen ignites with a <strong>lilac flame</strong>. The solution becomes <strong>alkaline</strong> (turns universal indicator purple).</p>
        <h4>The trend — MORE reactive down the group</h4>
        <p>Reactivity <strong>increases</strong> from Li → Na → K. Going down the group:</p>
        <ul>
          <li>The outer electron is in a shell <strong>further from the nucleus</strong>.</li>
          <li>There are more inner shells <strong>shielding</strong> it from the positive nucleus.</li>
          <li>So the outer electron is held <strong>less strongly</strong> and is <strong>lost more easily</strong> → more reactive.</li>
        </ul>
        <div class="callout tip"><strong>Predicting:</strong> rubidium (below potassium) would be even more reactive — it would explode with water. Caesium more still.</div>

        <h3>Group 7 — the halogens</h3>
        <p>Fluorine, chlorine, bromine and iodine. Each has <strong>7 outer electrons</strong> and needs to <strong>gain 1 electron</strong> to fill its shell, forming a <strong>−1 ion</strong>. They exist as diatomic molecules (Cl₂, Br₂, I₂).</p>
        <table>
          <tr><th>Halogen</th><th>State at room temp</th><th>Colour</th></tr>
          <tr><td>Chlorine</td><td>Gas</td><td>Pale green</td></tr>
          <tr><td>Bromine</td><td>Liquid</td><td>Orange-brown</td></tr>
          <tr><td>Iodine</td><td>Solid</td><td>Grey solid / purple vapour</td></tr>
        </table>
        <h4>Displacement reactions</h4>
        <p>A <strong>more reactive</strong> halogen will <span class="key">displace</span> a less reactive one from a solution of its salt.</p>
        <p class="eq">chlorine + potassium bromide → potassium chloride + bromine</p>
        <p class="eq">Cl₂ + 2KBr → 2KCl + Br₂</p>
        <p>Here chlorine (more reactive) pushes bromine out, and the solution turns orange as bromine forms. Iodine would <strong>not</strong> displace chlorine — it is less reactive.</p>
        <h4>The trend — LESS reactive down the group</h4>
        <p>Reactivity <strong>decreases</strong> from F → Cl → Br → I. Going down the group, the outer shell is <strong>further from the nucleus</strong> and more <strong>shielded</strong>, so it is <strong>harder to attract and gain</strong> an extra electron → less reactive.</p>
        <div class="callout warn"><strong>Opposite trends!</strong> Group 1 metals get MORE reactive going down (they <em>lose</em> an electron). Group 7 non-metals get LESS reactive going down (they <em>gain</em> an electron). Same cause — distance and shielding — but opposite effect.</div>
      `,
      diagram: [
        {
          caption: 'Halogen displacement — a more reactive halogen displaces a less reactive one',
          svg: `<svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg">
            <rect x="60" y="90" width="120" height="120" rx="6" fill="#eafff0" stroke="#9aa6b8" stroke-width="2"/>
            <rect x="62" y="140" width="116" height="68" fill="#d4f3df"/>
            <text x="120" y="80" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">add Cl₂ to KBr</text>
            <text x="120" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#16a085">colourless KBr</text>
            <path d="M195 150 H 265" stroke="#2980b9" stroke-width="2.5" marker-end="url(#cl1)"/>
            <text x="230" y="140" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#2980b9">reacts</text>
            <rect x="280" y="90" width="120" height="120" rx="6" fill="#fff" stroke="#9aa6b8" stroke-width="2"/>
            <rect x="282" y="140" width="116" height="68" fill="#f0a347"/>
            <text x="340" y="80" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">bromine displaced</text>
            <text x="340" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#7a4a10">orange Br₂</text>
            <text x="230" y="240" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#2980b9">Cl₂ + 2KBr → 2KCl + Br₂</text>
            <defs><marker id="cl1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#2980b9"/></marker></defs>
          </svg>`
        },
        {
          caption: 'Why reactivity trends differ between Group 1 and Group 7',
          svg: `<svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg">
            <text x="115" y="30" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#e67e22">Group 1 (lose e⁻)</text>
            <line x1="115" y1="50" x2="115" y2="200" stroke="#9aa6b8" stroke-width="2" marker-end="url(#dn)"/>
            <text x="200" y="80" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">Li</text>
            <text x="200" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">Na</text>
            <text x="200" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">K</text>
            <text x="115" y="225" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#e67e22">MORE reactive ↓</text>
            <text x="345" y="30" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#2980b9">Group 7 (gain e⁻)</text>
            <line x1="345" y1="50" x2="345" y2="200" stroke="#9aa6b8" stroke-width="2" marker-end="url(#dn)"/>
            <text x="280" y="80" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">F</text>
            <text x="280" y="130" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">Cl</text>
            <text x="280" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">I</text>
            <text x="345" y="225" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#2980b9">LESS reactive ↓</text>
            <defs><marker id="dn" markerWidth="9" markerHeight="9" refX="3" refY="7" orient="auto"><path d="M0 0 L3 7 L6 0 z" fill="#9aa6b8"/></marker></defs>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Alkali metals get reactive', text: 'Going down Group 1, the electron is <b>further and lazier</b> — easier to lose. "Lithium tickles, sodium pops, potassium roars." Down = louder = more reactive.' },
        { title: 'Halogens calm down', text: 'Group 7 goes the <b>opposite</b> way — "Fluorine fierce, iodine idle." Harder to grab an electron when it\'s far away, so less reactive down.' },
        { title: 'Displacement rule', text: '"<b>Big bully beats small</b>" — a more reactive halogen kicks out a less reactive one. Chlorine can displace bromine and iodine, but not the reverse.' }
      ],
      realWorld: [
        { title: 'Swimming pools & clean water', text: 'Chlorine kills bacteria in drinking water and swimming pools — it has saved more lives than almost any chemical, by stopping cholera and typhoid.' },
        { title: 'Table salt and beyond', text: 'Sodium (Group 1) and chlorine (Group 7) combine to make sodium chloride — table salt — essential for life and for making chemicals like chlorine and sodium hydroxide.' },
        { title: 'Lithium batteries', text: 'Lithium\'s eagerness to lose an electron makes it perfect for the batteries in your phone, laptop and electric cars — the heart of the green-energy revolution.' },
        { title: 'Iodine in medicine', text: 'Iodine solution is a powerful antiseptic, and your thyroid gland needs iodine to work — which is why table salt is often "iodised".' }
      ],
      mistakes: [
        'Getting the two trends backwards: Group 1 is <b>more</b> reactive down, Group 7 is <b>less</b> reactive down.',
        'Explaining the trend by "more shells" alone — you must mention the outer electron being <b>further from the nucleus and more shielded</b>, so held less strongly.',
        'Forgetting that Group 1 metals react with water to give a <b>hydroxide + hydrogen</b> (not an oxide, and the gas is hydrogen, not oxygen).',
        'Saying a less reactive halogen can displace a more reactive one — only the <b>more</b> reactive halogen displaces the less reactive.',
        'Forgetting halogens are <b>diatomic</b> (Cl₂, Br₂, I₂) when writing balanced equations.'
      ],
      flashcards: [
        { q: 'How many electrons do Group 1 elements have in their outer shell?', a: 'One — which they lose to form a +1 ion.' },
        { q: 'Write the balanced equation for sodium reacting with water.', a: '2Na + 2H₂O → 2NaOH + H₂.' },
        { q: 'What is made when an alkali metal reacts with water?', a: 'A metal hydroxide (an alkaline solution) and hydrogen gas.' },
        { q: 'How does Group 1 reactivity change going down, and why?', a: 'It increases. The outer electron is further from the nucleus and more shielded, so it is lost more easily.' },
        { q: 'How does Group 7 reactivity change going down, and why?', a: 'It decreases. The outer shell is further from the nucleus and more shielded, so an electron is harder to gain.' },
        { q: 'What is a displacement reaction in Group 7?', a: 'A more reactive halogen displaces a less reactive halogen from a solution of its salt.' },
        { q: 'Will chlorine displace iodine from potassium iodide? Write the equation.', a: 'Yes — chlorine is more reactive: Cl₂ + 2KI → 2KCl + I₂.' },
        { q: 'Give the colour and state of chlorine, bromine and iodine at room temperature.', a: 'Chlorine: pale green gas. Bromine: orange-brown liquid. Iodine: grey solid (purple vapour).' }
      ]
    },

    /* ============================ 4. STATES OF MATTER & DIFFUSION ============================ */
    {
      id: 'states-diffusion',
      name: 'States of Matter & Diffusion',
      blurb: 'Particles in solids, liquids and gases, the changes of state, and diffusion.',
      learn: `
        <h3>The three states of matter</h3>
        <p>The <span class="key">particle model</span> explains everything by how particles are arranged, how they move and how much energy they have.</p>
        <table>
          <tr><th>Property</th><th>Solid</th><th>Liquid</th><th>Gas</th></tr>
          <tr><td>Arrangement</td><td>Regular, packed close</td><td>Close, random</td><td>Far apart, random</td></tr>
          <tr><td>Movement</td><td>Vibrate in place</td><td>Move past each other</td><td>Move fast, freely</td></tr>
          <tr><td>Energy</td><td>Lowest</td><td>Medium</td><td>Highest</td></tr>
          <tr><td>Shape & volume</td><td>Fixed shape & volume</td><td>Fixed volume, takes shape of container</td><td>Fills container</td></tr>
        </table>

        <h3>Changing state</h3>
        <p>Adding or removing energy (heat) moves a substance between states. The particles themselves don't change — only their arrangement and energy.</p>
        <p class="eq">solid ⇄ liquid ⇄ gas    (melt/freeze, boil/condense)</p>
        <ul>
          <li><span class="key">Melting</span> (solid → liquid) and <span class="key">boiling/evaporating</span> (liquid → gas) need energy to <strong>overcome the forces</strong> between particles.</li>
          <li><span class="key">Freezing</span> (liquid → solid) and <span class="key">condensing</span> (gas → liquid) release energy.</li>
          <li><span class="key">Sublimation</span> is solid → gas directly, with no liquid in between (e.g. solid carbon dioxide / "dry ice", iodine).</li>
        </ul>
        <div class="callout tip"><strong>During a change of state the temperature stays constant.</strong> All the energy goes into breaking forces between particles, not into making them hotter — so a heating curve has flat sections at the melting and boiling points.</div>

        <h3>Diffusion</h3>
        <p><span class="key">Diffusion</span> is the net movement of particles from a region of <strong>high concentration</strong> to a region of <strong>low concentration</strong>, because the particles are moving randomly. It happens in liquids and gases (where particles can move freely) but not in solids.</p>
        <h4>Classic demonstrations</h4>
        <ul>
          <li><strong>Bromine gas:</strong> brown bromine vapour spreads to fill a jar of air, even with no stirring.</li>
          <li><strong>Smell of perfume / cooking:</strong> molecules diffuse across a room.</li>
          <li><strong>Potassium manganate(VII):</strong> a purple crystal colours a whole beaker of still water.</li>
        </ul>
        <h4>What affects the rate of diffusion?</h4>
        <ul>
          <li><strong>Temperature</strong> — higher temperature = more energy = particles move faster = faster diffusion.</li>
          <li><strong>Mass of the particles</strong> — lighter particles diffuse faster (e.g. ammonia diffuses faster than hydrogen chloride; in the classic "white ring" experiment the ring forms nearer the heavier HCl end).</li>
        </ul>
        <div class="callout warn"><strong>Key idea:</strong> diffusion does not need stirring or a current. It happens because particles are <strong>always moving randomly</strong> on their own.</div>
      `,
      diagram: [
        {
          caption: 'Particle arrangement in the three states of matter',
          svg: `<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="40" width="120" height="120" rx="6" fill="#e4f0fa" stroke="#2980b9" stroke-width="2"/>
            <rect x="180" y="40" width="120" height="120" rx="6" fill="#e4f0fa" stroke="#2980b9" stroke-width="2"/>
            <rect x="340" y="40" width="100" height="120" rx="6" fill="#e4f0fa" stroke="#2980b9" stroke-width="2"/>
            <g fill="#2980b9">
              <circle cx="45" cy="65" r="9"/><circle cx="73" cy="65" r="9"/><circle cx="101" cy="65" r="9"/>
              <circle cx="45" cy="95" r="9"/><circle cx="73" cy="95" r="9"/><circle cx="101" cy="95" r="9"/>
              <circle cx="45" cy="125" r="9"/><circle cx="73" cy="125" r="9"/><circle cx="101" cy="125" r="9"/>
            </g>
            <g fill="#16a085">
              <circle cx="205" cy="120" r="9"/><circle cx="232" cy="130" r="9"/><circle cx="260" cy="118" r="9"/>
              <circle cx="218" cy="98" r="9"/><circle cx="248" cy="100" r="9"/><circle cx="278" cy="125" r="9"/>
              <circle cx="232" cy="78" r="9"/><circle cx="262" cy="80" r="9"/>
            </g>
            <g fill="#e67e22">
              <circle cx="360" cy="65" r="9"/><circle cx="415" cy="80" r="9"/>
              <circle cx="385" cy="120" r="9"/><circle cx="420" cy="135" r="9"/>
              <circle cx="358" cy="140" r="9"/>
            </g>
            <text x="80" y="185" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#2980b9">SOLID</text>
            <text x="240" y="185" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#16a085">LIQUID</text>
            <text x="390" y="185" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#e67e22">GAS</text>
            <text x="80" y="205" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">packed, vibrate</text>
            <text x="240" y="205" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">close, flow</text>
            <text x="390" y="205" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">far, fast</text>
          </svg>`
        },
        {
          caption: 'Changes of state — energy in (right) or out (left)',
          svg: `<svg viewBox="0 0 460 180" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="65" width="90" height="50" rx="8" fill="#e4f0fa" stroke="#2980b9" stroke-width="2"/>
            <rect x="185" y="65" width="90" height="50" rx="8" fill="#e3f5f0" stroke="#16a085" stroke-width="2"/>
            <rect x="350" y="65" width="90" height="50" rx="8" fill="#fff3e0" stroke="#e67e22" stroke-width="2"/>
            <text x="65" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#2980b9">SOLID</text>
            <text x="230" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#16a085">LIQUID</text>
            <text x="395" y="95" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#e67e22">GAS</text>
            <path d="M112 80 H 183" stroke="#e67e22" stroke-width="2" marker-end="url(#r)"/>
            <path d="M183 102 H 112" stroke="#2980b9" stroke-width="2" marker-end="url(#l)"/>
            <text x="147" y="72" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#e67e22">melt</text>
            <text x="147" y="118" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#2980b9">freeze</text>
            <path d="M277 80 H 348" stroke="#e67e22" stroke-width="2" marker-end="url(#r)"/>
            <path d="M348 102 H 277" stroke="#2980b9" stroke-width="2" marker-end="url(#l)"/>
            <text x="312" y="72" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#e67e22">boil</text>
            <text x="312" y="118" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#2980b9">condense</text>
            <text x="230" y="155" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">sublimation: solid → gas directly (e.g. dry ice)</text>
            <defs>
              <marker id="r" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#e67e22"/></marker>
              <marker id="l" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#2980b9"/></marker>
            </defs>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Energy order', text: 'Particles get <b>more energetic</b> going Solid → Liquid → Gas. Think "<b>S</b>low, <b>L</b>ively, <b>G</b>oing crazy."' },
        { title: 'Changes of state', text: 'Heating moves you <b>right</b> (melt → boil); cooling moves you <b>left</b> (condense → freeze). "Right is heat, left is cool."' },
        { title: 'Diffusion direction', text: 'Particles always spread from <b>HIgh to LOw</b> concentration — "they leave the crowded party for the empty room."' }
      ],
      realWorld: [
        { title: 'Smelling danger', text: 'Natural gas is odourless, so a smelly chemical is added that diffuses through a room to warn you of a leak — diffusion could save your life.' },
        { title: 'Dry ice effects', text: 'Solid carbon dioxide sublimes straight to gas, creating the dramatic "fog" at concerts and in theatre — and keeping ice cream frozen with no messy melt.' },
        { title: 'Lungs and blood', text: 'Oxygen diffuses from your lungs into your blood, and CO₂ diffuses out — the same physics as bromine spreading in a jar keeps you alive every second.' },
        { title: 'Tea and cooking', text: 'Watching a tea bag colour a cup of hot water, or smelling dinner from another room, is diffusion in action — and it\'s faster when things are hot.' }
      ],
      mistakes: [
        'Saying particles "expand" or "get bigger" when something is heated. The <b>particles stay the same size</b> — they just move further apart and faster.',
        'Thinking the temperature rises during melting or boiling. It stays <b>constant</b> while the state changes (energy breaks forces, not raises temperature).',
        'Saying gases have "no volume" — they have no <b>fixed</b> volume; they expand to fill their container.',
        'Claiming diffusion needs stirring or wind. It happens by itself because particles <b>move randomly</b>.',
        'Forgetting that heavier (more massive) particles diffuse <b>more slowly</b> at the same temperature.'
      ],
      flashcards: [
        { q: 'Describe the arrangement and movement of particles in a solid.', a: 'Packed close in a regular pattern; they vibrate about fixed positions.' },
        { q: 'Why does a liquid take the shape of its container but keep a fixed volume?', a: 'Particles are close but can move past each other (so they flow), yet stay touching (so volume is fixed).' },
        { q: 'What is sublimation?', a: 'When a solid turns directly into a gas without becoming a liquid (e.g. dry ice, iodine).' },
        { q: 'Why does temperature stay constant during boiling?', a: 'The energy supplied is used to overcome the forces between particles, not to raise the temperature.' },
        { q: 'Define diffusion.', a: 'The net movement of particles from a high concentration to a low concentration, due to their random motion.' },
        { q: 'Name two factors that affect the rate of diffusion.', a: 'Temperature (higher = faster) and the mass of the particles (lighter = faster).' },
        { q: 'In which states can diffusion occur, and why not in solids?', a: 'In liquids and gases, because the particles can move freely; in solids the particles only vibrate in fixed positions.' },
        { q: 'What does bromine diffusing through air demonstrate?', a: 'That gas particles move randomly and spread out to fill the available space without being stirred.' }
      ]
    },

    /* ============================ 5. SEPARATION & CHROMATOGRAPHY ============================ */
    {
      id: 'separation',
      name: 'Separation & Chromatography',
      blurb: 'Elements, compounds and mixtures, purity, and how to separate substances.',
      learn: `
        <h3>Elements, compounds and mixtures</h3>
        <table>
          <tr><th>Type</th><th>What it is</th><th>Example</th></tr>
          <tr><td>Element</td><td>One type of atom only</td><td>Oxygen (O₂), copper (Cu)</td></tr>
          <tr><td>Compound</td><td>Two or more elements <strong>chemically bonded</strong> in fixed proportions</td><td>Water (H₂O), CO₂</td></tr>
          <tr><td>Mixture</td><td>Substances physically mixed, <strong>not bonded</strong>, easily separated</td><td>Air, salt water, crude oil</td></tr>
        </table>
        <div class="callout"><strong>Key difference:</strong> a compound can only be split by a <em>chemical</em> reaction; a mixture can be separated by <em>physical</em> methods because nothing is bonded.</div>

        <h3>Pure substances and melting points</h3>
        <ul>
          <li>A <span class="key">pure substance</span> (a single element or compound) melts and boils at a <strong>fixed, sharp temperature</strong>.</li>
          <li>A <span class="key">mixture</span> melts or boils over a <strong>range</strong> of temperatures.</li>
        </ul>
        <p>So checking that a melting point is sharp is a good test of purity.</p>

        <h3>Solubility words</h3>
        <ul>
          <li><span class="key">Solvent</span> — the liquid that does the dissolving (e.g. water).</li>
          <li><span class="key">Solute</span> — the substance that dissolves (e.g. salt).</li>
          <li><span class="key">Solution</span> — solute + solvent mixed together.</li>
          <li><span class="key">Saturated</span> — a solution that can dissolve no more solute at that temperature.</li>
        </ul>

        <h3>Separation techniques — choosing the right one</h3>
        <table>
          <tr><th>Method</th><th>Use it to separate…</th></tr>
          <tr><td>Filtration</td><td>An insoluble solid from a liquid (e.g. sand from water)</td></tr>
          <tr><td>Crystallisation</td><td>A soluble solid from its solution (evaporate solvent, let crystals form)</td></tr>
          <tr><td>Simple distillation</td><td>A solvent from a solution (e.g. pure water from salt water)</td></tr>
          <tr><td>Fractional distillation</td><td>Two or more liquids with different boiling points (e.g. ethanol from water)</td></tr>
          <tr><td>Chromatography</td><td>Different soluble, coloured substances (e.g. dyes in ink)</td></tr>
        </table>
        <div class="callout tip"><strong>Distillation logic:</strong> in <em>simple</em> distillation you keep the liquid that evaporates and condenses. In <em>fractional</em> distillation a fractionating column separates liquids by their different boiling points — the lower-boiling liquid comes off first.</div>

        <h3>Paper chromatography</h3>
        <p>A spot of mixture is placed on paper near the bottom; the bottom edge sits in solvent. As the solvent rises, each substance travels a different distance depending on how soluble it is and how strongly it sticks to the paper. The result is a <span class="key">chromatogram</span>.</p>
        <h4>Calculating Rf</h4>
        <p class="eq">Rf = distance moved by substance ÷ distance moved by solvent</p>
        <div class="callout"><strong>Worked example.</strong> A dye moves 4.0 cm. The solvent front moves 8.0 cm.<br>
        Rf = 4.0 ÷ 8.0 = <strong>0.5</strong>.<br>
        Rf has <strong>no units</strong> and is always between 0 and 1 (the substance can never move further than the solvent). The same substance always gives the same Rf in the same solvent, so Rf values can identify substances.</div>
        <div class="callout warn"><strong>Reading a chromatogram:</strong> a pure substance gives <strong>one spot</strong>; a mixture gives <strong>several spots</strong>. If two inks share a spot at the same height, they contain the same dye.</div>
      `,
      diagram: [
        {
          caption: 'Simple distillation — separating pure water from salt solution',
          svg: `<svg viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg">
            <rect x="50" y="150" width="90" height="70" rx="6" fill="#e4f0fa" stroke="#2980b9" stroke-width="2"/>
            <rect x="52" y="185" width="86" height="33" fill="#bcdcf5"/>
            <text x="95" y="240" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#2980b9">salt water</text>
            <path d="M70 235 q 0 12 8 12 q 8 0 8 -12" fill="none" stroke="#e67e22" stroke-width="2"/>
            <text x="95" y="262" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#e67e22">heat</text>
            <path d="M120 150 q 30 -40 60 -30 l 130 70" fill="none" stroke="#5b6275" stroke-width="2"/>
            <path d="M150 110 l 150 80" fill="none" stroke="#9aa6b8" stroke-width="10" stroke-linecap="round" opacity="0.4"/>
            <text x="225" y="100" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">condenser (cold)</text>
            <rect x="320" y="195" width="60" height="55" rx="4" fill="#fff" stroke="#2980b9" stroke-width="2"/>
            <rect x="322" y="225" width="56" height="23" fill="#bcdcf5"/>
            <text x="350" y="270" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#2980b9">pure water</text>
            <text x="230" y="30" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#2980b9">water boils, vapour cools and condenses; salt stays behind</text>
          </svg>`
        },
        {
          caption: 'Chromatogram and the Rf calculation',
          svg: `<svg viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg">
            <rect x="150" y="30" width="160" height="210" fill="#fffdf5" stroke="#9aa6b8" stroke-width="2"/>
            <line x1="150" y1="210" x2="310" y2="210" stroke="#5b6275" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="140" y="214" text-anchor="end" font-family="sans-serif" font-size="10" fill="#5b6275">start line</text>
            <line x1="150" y1="55" x2="310" y2="55" stroke="#5b6275" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="140" y="59" text-anchor="end" font-family="sans-serif" font-size="10" fill="#5b6275">solvent front</text>
            <circle cx="230" cy="130" r="9" fill="#2980b9"/>
            <circle cx="230" cy="90" r="9" fill="#16a085"/>
            <line x1="335" y1="55" x2="335" y2="210" stroke="#e67e22" stroke-width="1.5"/>
            <text x="355" y="135" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#e67e22" transform="rotate(90 355 135)">solvent = 8.0 cm</text>
            <line x1="408" y1="130" x2="408" y2="210" stroke="#2980b9" stroke-width="1.5"/>
            <text x="428" y="170" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#2980b9" transform="rotate(90 428 170)">spot = 4.0 cm</text>
            <text x="230" y="268" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#2980b9">Rf = 4.0 ÷ 8.0 = 0.5</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Solute vs solvent', text: 'The <b>solute</b> is the <b>smaller</b> amount that dissolves; the solvent is the liquid. "Salt is the solute, the sea is the solvent."' },
        { title: 'Filtration vs crystallisation', text: '<b>F</b>iltration catches the <b>F</b>loaty insoluble bits. <b>Crystal</b>lisation grows crystals from a <b>dissolved</b> solid.' },
        { title: 'Rf formula', text: '"<b>Rf = run / front</b>" — distance the substance <b>r</b>an over distance to the solvent <b>front</b>. The number is always less than 1 because the spot can\'t overtake the solvent.' }
      ],
      realWorld: [
        { title: 'Forensic science', text: 'Crime labs use chromatography to match ink on a ransom note, identify drugs in blood, or analyse paint chips from a hit-and-run car.' },
        { title: 'Drinking water from the sea', text: 'Desalination plants in Singapore and the Gulf use distillation and filtration to turn seawater into fresh drinking water for millions of people.' },
        { title: 'Making spirits', text: 'Whisky, gin and vodka are made by fractional distillation — separating alcohol (lower boiling point) from water in fermented liquid.' },
        { title: 'Sugar and salt production', text: 'Crystallisation produces the sugar and salt crystals in your kitchen, by evaporating water from a saturated solution.' }
      ],
      mistakes: [
        'Confusing a <b>compound</b> with a <b>mixture</b>: a compound\'s elements are chemically bonded in fixed ratios; a mixture is not bonded and is easily separated.',
        'Saying a mixture has a fixed melting point — only <b>pure substances</b> melt at a sharp temperature; mixtures melt over a range.',
        'Mixing up solute and solvent — the <b>solute dissolves</b> in the solvent.',
        'Using filtration to separate a <b>dissolved</b> (soluble) solid — it would pass straight through. Use crystallisation or distillation instead.',
        'Drawing the chromatography start line in <b>pen/ink</b> — it must be in <b>pencil</b>, or it would dissolve and run too. Also, the start line must sit <b>above</b> the solvent level.'
      ],
      flashcards: [
        { q: 'What is the difference between a compound and a mixture?', a: 'A compound has elements chemically bonded in fixed ratios (split only by reaction); a mixture is not bonded and is separated physically.' },
        { q: 'How can you tell a pure substance from a mixture using melting point?', a: 'A pure substance melts at a sharp, fixed temperature; a mixture melts over a range.' },
        { q: 'Define solute, solvent and solution.', a: 'Solute = substance that dissolves; solvent = liquid it dissolves in; solution = the two mixed together.' },
        { q: 'Which method separates an insoluble solid from a liquid?', a: 'Filtration.' },
        { q: 'Which method separates two liquids with different boiling points?', a: 'Fractional distillation.' },
        { q: 'Give the formula for Rf.', a: 'Rf = distance moved by the substance ÷ distance moved by the solvent.' },
        { q: 'A spot moves 3 cm and the solvent moves 6 cm. What is the Rf?', a: '3 ÷ 6 = 0.5.' },
        { q: 'On a chromatogram, how can you tell a substance is pure?', a: 'It produces only one spot.' },
        { q: 'Why must the start line on chromatography paper be drawn in pencil?', a: 'Pencil (graphite) is insoluble, so it won\'t dissolve and travel up the paper like ink would.' }
      ]
    },

    /* ============================ 6. BONDING ============================ */
    {
      id: 'bonding',
      name: 'Bonding',
      blurb: 'Ionic, covalent and metallic bonding — and how structure explains properties.',
      learn: `
        <h3>Why atoms bond</h3>
        <p>Atoms bond to get a <strong>full outer shell</strong> of electrons (like the stable noble gases). There are three ways to do it.</p>

        <h3>Ionic bonding (metal + non-metal)</h3>
        <p><span class="key">Ionic bonding</span> happens when electrons are <strong>transferred</strong> from a metal to a non-metal. The metal loses electrons to become a <strong>positive ion</strong>; the non-metal gains them to become a <strong>negative ion</strong>. The oppositely charged ions are held by strong <span class="key">electrostatic attraction</span>.</p>
        <p class="eq">Na → Na⁺ + e⁻      Cl + e⁻ → Cl⁻      → Na⁺Cl⁻</p>
        <p>Millions of ions arrange into a <span class="key">giant ionic lattice</span>. Properties:</p>
        <ul>
          <li><strong>High melting and boiling points</strong> — lots of strong bonds need lots of energy to break.</li>
          <li><strong>Conduct electricity when molten or dissolved</strong> (ions are free to move) but <strong>not when solid</strong> (ions are locked in place).</li>
          <li>Usually soluble in water; often brittle.</li>
        </ul>

        <h3>Covalent bonding (non-metal + non-metal)</h3>
        <p><span class="key">Covalent bonding</span> is the <strong>sharing</strong> of a pair of electrons between two non-metal atoms. There are two structures:</p>
        <h4>Simple molecular (e.g. H₂, Cl₂, H₂O, CO₂, CH₄)</h4>
        <ul>
          <li>Strong covalent bonds <em>within</em> each molecule, but <strong>weak forces between molecules</strong>.</li>
          <li><strong>Low melting/boiling points</strong> — only the weak forces between molecules break (the strong bonds inside stay intact). Many are gases or liquids.</li>
          <li><strong>Do not conduct electricity</strong> — no free electrons or ions.</li>
        </ul>
        <h4>Giant covalent (macromolecular)</h4>
        <table>
          <tr><th>Substance</th><th>Structure</th><th>Properties</th></tr>
          <tr><td>Diamond</td><td>Each carbon bonded to 4 others</td><td>Very hard, very high mp, doesn't conduct</td></tr>
          <tr><td>Graphite</td><td>Each carbon bonded to 3 others, in layers; 1 free (delocalised) electron each</td><td>Soft/slippery (layers slide), <strong>conducts electricity</strong></td></tr>
          <tr><td>Silicon dioxide</td><td>Giant lattice like diamond</td><td>Hard, very high mp</td></tr>
        </table>
        <div class="callout tip"><strong>Graphite is special:</strong> it conducts because each carbon uses only 3 of its 4 outer electrons for bonding, leaving 1 <strong>delocalised electron</strong> free to move.</div>

        <h3>Metallic bonding (metal atoms)</h3>
        <p>In a metal, the atoms lose their outer electrons to form a <strong>lattice of positive ions</strong> sitting in a <span class="key">"sea" of delocalised electrons</span>. The attraction between the positive ions and this sea is the metallic bond.</p>
        <ul>
          <li><strong>Conduct electricity and heat</strong> — the delocalised electrons are free to move and carry charge/energy.</li>
          <li><strong>Malleable and ductile</strong> — layers of ions can slide over each other without breaking the bonding.</li>
          <li><strong>High melting points</strong> — strong metallic bonds.</li>
        </ul>
        <div class="callout warn"><strong>The golden rule:</strong> a substance conducts electricity only if it has <strong>charged particles free to move</strong> — delocalised electrons (metals, graphite) or free ions (molten/dissolved ionic compounds).</div>
      `,
      diagram: [
        {
          caption: 'Ionic vs covalent — sodium transfers an electron; chlorine atoms share one',
          svg: `<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg">
            <text x="120" y="28" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#2980b9">Ionic (transfer)</text>
            <circle cx="70" cy="110" r="38" fill="none" stroke="#9aa6b8" stroke-width="1.5"/>
            <text x="70" y="115" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">Na</text>
            <circle cx="70" cy="72" r="4" fill="#e67e22"/>
            <path d="M108 90 q 25 -10 40 10" fill="none" stroke="#e67e22" stroke-width="1.5" marker-end="url(#tr)"/>
            <text x="128" y="78" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#e67e22">e⁻</text>
            <circle cx="175" cy="110" r="38" fill="none" stroke="#9aa6b8" stroke-width="1.5"/>
            <text x="175" y="115" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">Cl</text>
            <text x="120" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#2980b9">Na⁺   Cl⁻  (ions)</text>
            <text x="120" y="200" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">metal + non-metal</text>
            <text x="350" y="28" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#16a085">Covalent (share)</text>
            <circle cx="310" cy="110" r="38" fill="none" stroke="#9aa6b8" stroke-width="1.5"/>
            <circle cx="390" cy="110" r="38" fill="none" stroke="#9aa6b8" stroke-width="1.5"/>
            <text x="305" y="100" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">Cl</text>
            <text x="395" y="100" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">Cl</text>
            <circle cx="343" cy="110" r="4" fill="#16a085"/>
            <circle cx="357" cy="110" r="4" fill="#16a085"/>
            <text x="350" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#16a085">shared pair = bond</text>
            <text x="350" y="200" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">non-metal + non-metal</text>
            <defs><marker id="tr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#e67e22"/></marker></defs>
          </svg>`
        },
        {
          caption: 'Metallic bonding — positive ions in a sea of delocalised electrons',
          svg: `<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
            <rect x="60" y="40" width="340" height="140" rx="8" fill="#e4f0fa" stroke="#2980b9" stroke-width="2"/>
            <g fill="#2980b9">
              <circle cx="110" cy="80" r="16"/><circle cx="180" cy="80" r="16"/><circle cx="250" cy="80" r="16"/><circle cx="320" cy="80" r="16"/>
              <circle cx="110" cy="140" r="16"/><circle cx="180" cy="140" r="16"/><circle cx="250" cy="140" r="16"/><circle cx="320" cy="140" r="16"/>
            </g>
            <g fill="#fff" font-family="sans-serif" font-size="10" text-anchor="middle">
              <text x="110" y="84">+</text><text x="180" y="84">+</text><text x="250" y="84">+</text><text x="320" y="84">+</text>
              <text x="110" y="144">+</text><text x="180" y="144">+</text><text x="250" y="144">+</text><text x="320" y="144">+</text>
            </g>
            <g fill="#e67e22">
              <circle cx="145" cy="110" r="5"/><circle cx="215" cy="110" r="5"/><circle cx="285" cy="110" r="5"/><circle cx="355" cy="110" r="5"/>
              <circle cx="145" cy="65" r="5"/><circle cx="215" cy="155" r="5"/><circle cx="80" cy="110" r="5"/>
            </g>
            <text x="230" y="205" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#2980b9">orange = delocalised electrons (free to move → conduct)</text>
            <text x="230" y="28" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">blue = positive metal ions in a regular lattice</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Ionic vs covalent', text: '<b>Ionic = "I owe you" an electron</b> (metal gives, non-metal takes). <b>Covalent = "co-operate"</b> and share (two non-metals).' },
        { title: 'When ionic conducts', text: 'Ionic conducts only when ions can <b>move</b> — "<b>molten or dissolved, never solid</b>." Solid = ions locked, no conduction.' },
        { title: 'Graphite the conductor', text: 'Graphite is the <b>"3-bond rebel"</b>: only 3 bonds per carbon, so 1 spare electron is free to move and carry current — unlike diamond\'s 4 bonds.' }
      ],
      realWorld: [
        { title: 'Pencils and lubricants', text: 'Graphite\'s sliding layers make it a great pencil "lead" and a dry lubricant for locks and machines — and its free electrons make it an electrode in batteries.' },
        { title: 'Diamond drills and jewellery', text: 'Diamond\'s rigid giant structure makes it the hardest natural material — used to tip drills and saws that cut rock, as well as in rings.' },
        { title: 'Why metals make wires', text: 'Copper\'s sea of delocalised electrons lets it carry electricity through every wire in your home and phone, and be drawn into thin, flexible cables.' },
        { title: 'Extracting metals by electrolysis', text: 'Molten ionic compounds conduct, which is how aluminium is extracted from its ore by electrolysis — the basis of a huge global industry.' }
      ],
      mistakes: [
        'Saying ionic compounds conduct when solid — they only conduct when <b>molten or dissolved</b>, when the ions are free to move.',
        'Explaining low melting points of simple molecular substances by "weak covalent bonds". The covalent bonds are <b>strong</b>; it is the <b>forces between molecules</b> that are weak and break easily.',
        'Saying diamond conducts electricity — it does <b>not</b> (all 4 outer electrons are bonded). Only graphite (and graphene) conducts.',
        'Confusing what is shared/transferred: ionic = electrons <b>transferred</b>; covalent = electrons <b>shared</b>.',
        'Forgetting that metals are malleable because <b>layers of ions slide</b> over each other while the sea of electrons holds them together.'
      ],
      flashcards: [
        { q: 'What type of bonding forms between a metal and a non-metal?', a: 'Ionic bonding — electrons are transferred.' },
        { q: 'Why do ionic compounds have high melting points?', a: 'There are many strong electrostatic forces between the oppositely charged ions, which need a lot of energy to break.' },
        { q: 'When do ionic compounds conduct electricity?', a: 'When molten or dissolved in water, because the ions are then free to move.' },
        { q: 'What is a covalent bond?', a: 'A shared pair of electrons between two non-metal atoms.' },
        { q: 'Why do simple molecular substances have low melting points?', a: 'The forces between the molecules (not the covalent bonds inside) are weak and need little energy to overcome.' },
        { q: 'Why does graphite conduct electricity but diamond does not?', a: 'In graphite each carbon bonds to only 3 others, leaving one delocalised electron free to move; in diamond all 4 outer electrons are bonded.' },
        { q: 'Describe metallic bonding.', a: 'A lattice of positive metal ions surrounded by a sea of delocalised electrons.' },
        { q: 'Why are metals good conductors and malleable?', a: 'Delocalised electrons are free to move (conduction), and layers of ions can slide over each other (malleable).' },
        { q: 'What is the general rule for whether a substance conducts electricity?', a: 'It must have charged particles free to move — delocalised electrons or free-moving ions.' }
      ]
    },

    /* ============================ 7. ORGANIC CHEMISTRY ============================ */
    {
      id: 'organic',
      name: 'Organic Chemistry',
      blurb: 'Crude oil, alkanes and alkenes, cracking, and addition polymers.',
      learn: `
        <h3>Crude oil and hydrocarbons</h3>
        <p><span class="key">Crude oil</span> is a finite, non-renewable <strong>mixture of hydrocarbons</strong> — compounds containing <strong>only hydrogen and carbon</strong>. Because it is a mixture, it can be separated by physical means.</p>
        <h4>Fractional distillation of crude oil</h4>
        <p>The oil is vaporised and fed into a tall <span class="key">fractionating column</span> that is <strong>hot at the bottom, cool at the top</strong>. Hydrocarbons rise and condense at their boiling points, collecting as <span class="key">fractions</span>.</p>
        <ul>
          <li><strong>Short</strong> hydrocarbons → <strong>low</strong> boiling points → condense near the <strong>top</strong> (e.g. gases, petrol).</li>
          <li><strong>Long</strong> hydrocarbons → <strong>high</strong> boiling points → condense near the <strong>bottom</strong> (e.g. diesel, bitumen).</li>
        </ul>
        <p>The longer the chain: the higher the boiling point, the more viscous (thick), and the less easily it flows and ignites.</p>

        <h3>Homologous series</h3>
        <p>A <span class="key">homologous series</span> is a family of compounds with the <strong>same general formula</strong> and similar chemical properties, where each member differs by CH₂.</p>

        <h3>Alkanes</h3>
        <p><span class="key">Alkanes</span> are <strong>saturated</strong> hydrocarbons (only single C–C bonds). General formula:</p>
        <p class="eq">CₙH₂ₙ₊₂   (e.g. methane CH₄, ethane C₂H₆, propane C₃H₈)</p>
        <h4>Combustion</h4>
        <ul>
          <li><strong>Complete</strong> (plenty of oxygen): hydrocarbon → carbon dioxide + water.</li>
          <li><strong>Incomplete</strong> (limited oxygen): produces <strong>carbon monoxide</strong> (a toxic gas) and/or <strong>soot</strong> (carbon).</li>
        </ul>
        <p class="eq">CH₄ + 2O₂ → CO₂ + 2H₂O   (complete combustion)</p>
        <h4>Substitution with halogens</h4>
        <p>Alkanes react with halogens (e.g. chlorine) in the presence of <strong>UV light</strong>, in a <span class="key">substitution</span> reaction (one H is swapped for a halogen):</p>
        <p class="eq">CH₄ + Cl₂ → CH₃Cl + HCl   (UV light)</p>

        <h3>Alkenes</h3>
        <p><span class="key">Alkenes</span> are <strong>unsaturated</strong> hydrocarbons — they contain a <strong>C=C double bond</strong>. General formula:</p>
        <p class="eq">CₙH₂ₙ   (e.g. ethene C₂H₄, propene C₃H₆)</p>
        <h4>Test for an alkene — bromine water</h4>
        <div class="callout tip"><strong>Bromine water test:</strong> shake the substance with orange bromine water.<br>
        • <strong>Alkene</strong>: turns from <strong>orange to colourless</strong> (the double bond adds the bromine).<br>
        • <strong>Alkane</strong>: stays orange (no reaction).</div>
        <p>Because of the C=C bond, alkenes undergo <strong>addition reactions</strong> — atoms add across the double bond, e.g. with bromine, hydrogen or steam.</p>

        <h3>Cracking</h3>
        <p>There is too much of the long fractions and not enough petrol. <span class="key">Cracking</span> breaks long alkanes into <strong>shorter, more useful alkanes + alkenes</strong>, using heat and a catalyst.</p>
        <p class="eq">long alkane → shorter alkane + alkene</p>
        <p class="eq">C₁₀H₂₂ → C₈H₁₈ + C₂H₄</p>
        <p>Conditions: high temperature with a catalyst (catalytic cracking), or high temperature and steam.</p>

        <h3>Addition polymerisation</h3>
        <p>Small alkene molecules (<span class="key">monomers</span>) join together to form a long <span class="key">polymer</span> chain — their double bonds open up to link. For example many ethene molecules → poly(ethene):</p>
        <p class="eq">n(C₂H₄) → ―(C₂H₄)ₙ―   (ethene → poly(ethene))</p>
        <div class="callout warn"><strong>Disposal problem:</strong> most addition polymers are <strong>non-biodegradable</strong> — microbes can't break them down, so they last for centuries in landfill and oceans. Burning them releases CO₂ (and toxic gases), and recycling needs sorting. This is a major environmental challenge.</div>
      `,
      diagram: [
        {
          caption: 'Fractional distillation of crude oil — hot at the bottom, cool at the top',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <polygon points="150,30 310,30 290,270 170,270" fill="#e4f0fa" stroke="#2980b9" stroke-width="2"/>
            <line x1="160" y1="80" x2="300" y2="80" stroke="#9aa6b8" stroke-width="1"/>
            <line x1="165" y1="130" x2="295" y2="130" stroke="#9aa6b8" stroke-width="1"/>
            <line x1="168" y1="180" x2="292" y2="180" stroke="#9aa6b8" stroke-width="1"/>
            <line x1="172" y1="220" x2="288" y2="220" stroke="#9aa6b8" stroke-width="1"/>
            <text x="330" y="55" font-family="sans-serif" font-size="11" fill="#5b6275">gases</text>
            <text x="330" y="105" font-family="sans-serif" font-size="11" fill="#5b6275">petrol</text>
            <text x="330" y="155" font-family="sans-serif" font-size="11" fill="#5b6275">kerosene</text>
            <text x="330" y="200" font-family="sans-serif" font-size="11" fill="#5b6275">diesel</text>
            <text x="330" y="248" font-family="sans-serif" font-size="11" fill="#5b6275">bitumen</text>
            <text x="100" y="50" font-family="sans-serif" font-size="11" fill="#2980b9">cool</text>
            <text x="100" y="258" font-family="sans-serif" font-size="11" fill="#e67e22">hot</text>
            <path d="M115 55 V 250" stroke="#9aa6b8" stroke-width="1.5" marker-end="url(#dn2)"/>
            <text x="230" y="290" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#2980b9">short chains rise to the top; long chains stay at the bottom</text>
            <defs><marker id="dn2" markerWidth="9" markerHeight="9" refX="3" refY="7" orient="auto"><path d="M0 0 L3 7 L6 0 z" fill="#9aa6b8"/></marker></defs>
          </svg>`
        },
        {
          caption: 'Alkane (saturated) vs alkene (unsaturated C=C double bond)',
          svg: `<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
            <text x="115" y="30" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#2980b9">Ethane C₂H₆ (alkane)</text>
            <circle cx="80" cy="110" r="20" fill="#2980b9"/><circle cx="150" cy="110" r="20" fill="#2980b9"/>
            <text x="80" y="115" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#fff">C</text>
            <text x="150" y="115" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#fff">C</text>
            <line x1="100" y1="110" x2="130" y2="110" stroke="#5b6275" stroke-width="2.5"/>
            <text x="115" y="160" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">single bond = saturated</text>
            <text x="345" y="30" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#16a085">Ethene C₂H₄ (alkene)</text>
            <circle cx="310" cy="110" r="20" fill="#16a085"/><circle cx="380" cy="110" r="20" fill="#16a085"/>
            <text x="310" y="115" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#fff">C</text>
            <text x="380" y="115" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#fff">C</text>
            <line x1="330" y1="104" x2="360" y2="104" stroke="#5b6275" stroke-width="2.5"/>
            <line x1="330" y1="116" x2="360" y2="116" stroke="#5b6275" stroke-width="2.5"/>
            <text x="345" y="160" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#16a085">double bond = unsaturated</text>
            <text x="230" y="200" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">alkene decolourises bromine water; alkane does not</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Alkane vs alkene formulas', text: 'Alk<b>a</b>ne is s<b>a</b>turated, formula CₙH₂ₙ₊₂ (the "+2" gives it those two extra H). Alk<b>e</b>ne has a doubl<b>e</b> bond, formula CₙH₂ₙ.' },
        { title: 'Bromine water test', text: 'Alk<b>E</b>ne <b>E</b>rases the colour (orange → colourless). Alkane keeps it orange. "Double bond = decolourise."' },
        { title: 'Fractional column', text: 'Think of a chimney: <b>hot at the bottom</b>, cool at the top. <b>L</b>ong chains stay <b>L</b>ow; short chains float up.' }
      ],
      realWorld: [
        { title: 'Fuelling the world', text: 'Fractional distillation of crude oil gives petrol, diesel, jet fuel and the gas for your cooker — the products that power almost all transport on Earth.' },
        { title: 'The plastics in everything', text: 'Addition polymers like poly(ethene) and PVC make up your water bottle, carrier bags, pipes and packaging — cheap, light and durable, but a pollution headache.' },
        { title: 'The danger of carbon monoxide', text: 'Faulty boilers and heaters cause incomplete combustion, producing the silent, deadly gas carbon monoxide — which is why homes have CO alarms.' },
        { title: 'Cracking for profit', text: 'Refineries crack surplus heavy oil into petrol and ethene — turning a low-value product into the fuel and plastic feedstock the market actually wants.' }
      ],
      mistakes: [
        'Getting the general formulas backwards: alkanes are CₙH₂ₙ₊₂, alkenes are CₙH₂ₙ.',
        'Saying incomplete combustion produces carbon <b>dioxide</b> — it produces carbon <b>monoxide</b> (CO) and/or soot (carbon).',
        'Describing the bromine water result the wrong way — an alkene turns it <b>orange to colourless</b>; an alkane leaves it orange.',
        'Saying cracking makes "shorter alkanes only" — it makes shorter alkanes <b>and alkenes</b>. The double bond comes from cracking.',
        'Forgetting why polymers are an environmental problem: most are <b>non-biodegradable</b>, so they don\'t rot away.'
      ],
      flashcards: [
        { q: 'What is a hydrocarbon?', a: 'A compound containing only hydrogen and carbon atoms.' },
        { q: 'In a fractionating column, where do short-chain hydrocarbons condense and why?', a: 'Near the top, because they have low boiling points and the top is cooler.' },
        { q: 'Give the general formula of an alkane and an alkene.', a: 'Alkane: CₙH₂ₙ₊₂ (saturated). Alkene: CₙH₂ₙ (unsaturated, C=C).' },
        { q: 'What does incomplete combustion of a hydrocarbon produce?', a: 'Carbon monoxide (toxic) and/or soot (carbon), plus water.' },
        { q: 'What conditions are needed for an alkane to react with chlorine?', a: 'UV light — it is a substitution reaction (e.g. CH₄ + Cl₂ → CH₃Cl + HCl).' },
        { q: 'Describe the bromine water test and its results.', a: 'Shake with orange bromine water: alkene turns it colourless; alkane leaves it orange.' },
        { q: 'What is cracking and why is it done?', a: 'Breaking long-chain alkanes into shorter alkanes and alkenes using heat and a catalyst, to make more useful, in-demand products.' },
        { q: 'What is addition polymerisation?', a: 'Many small alkene monomers joining together (their double bonds opening) to form a long polymer chain.' },
        { q: 'Why are addition polymers an environmental problem?', a: 'They are non-biodegradable, so they persist for a very long time in landfill and the environment.' }
      ]
    },

    /* ============================ 8. QUANTITATIVE CHEMISTRY ============================ */
    {
      id: 'quantitative',
      name: 'Quantitative Chemistry',
      blurb: 'Relative formula mass, moles, percentage composition, empirical formulae and gas tests.',
      badge: 'Triple only',
      learn: `
        <h3>Relative formula mass (Mᵣ)</h3>
        <p>The <span class="key">relative formula mass</span> (Mᵣ) of a compound is the sum of the relative atomic masses (Ar) of all its atoms.</p>
        <div class="callout"><strong>Worked example — water (H₂O).</strong> Ar(H) = 1, Ar(O) = 16.<br>
        Mᵣ = (2 × 1) + 16 = <strong>18</strong>.<br>
        <strong>Carbon dioxide (CO₂):</strong> Mᵣ = 12 + (2 × 16) = <strong>44</strong>.</div>

        <h3>The mole and Avogadro's constant</h3>
        <p>A <span class="key">mole</span> is simply an amount — a counting unit, like "a dozen" means 12. One mole of any substance contains <span class="key">Avogadro's constant</span> of particles:</p>
        <p class="eq">1 mole = 6.02 × 10²³ particles</p>
        <p>The mass of one mole, in grams, equals the Mᵣ (or Ar). So 1 mole of water weighs 18 g; 1 mole of CO₂ weighs 44 g.</p>
        <p class="eq">moles = mass (g) ÷ Mᵣ</p>

        <h3>Percentage by mass</h3>
        <p>To find the percentage of an element in a compound:</p>
        <p class="eq">% mass = (mass of that element in the formula ÷ Mᵣ) × 100</p>
        <div class="callout"><strong>Worked example — % of oxygen in water (H₂O).</strong> Mᵣ = 18; oxygen contributes 16.<br>
        % O = (16 ÷ 18) × 100 = <strong>88.9%</strong>.</div>

        <h3>Empirical vs molecular formula</h3>
        <ul>
          <li><span class="key">Empirical formula</span> = the <strong>simplest whole-number ratio</strong> of atoms (e.g. CH₂).</li>
          <li><span class="key">Molecular formula</span> = the <strong>actual</strong> number of each atom (e.g. C₂H₄, C₃H₆).</li>
        </ul>
        <h4>Finding an empirical formula from masses</h4>
        <p>Steps: (1) divide each element's mass (or %) by its Ar to get moles; (2) divide all by the smallest answer; (3) round to whole numbers — that's the ratio.</p>
        <div class="callout"><strong>Worked example.</strong> A compound is 48 g carbon and 16 g hydrogen.<br>
        C: 48 ÷ 12 = 4 mol. &nbsp; H: 16 ÷ 1 = 16 mol.<br>
        Divide by the smallest (4): C = 1, H = 4.<br>
        Empirical formula = <strong>CH₄</strong>.</div>
        <div class="callout tip"><strong>From percentages:</strong> treat the % as grams (assume 100 g of compound) and follow exactly the same steps.</div>

        <h3>Balancing equations</h3>
        <p>The law of <span class="key">conservation of mass</span> says atoms can't be created or destroyed — so there must be the <strong>same number of each atom on both sides</strong>. Balance by changing the big numbers (coefficients) in front, never the small subscripts inside a formula.</p>
        <p class="eq">N₂ + 3H₂ → 2NH₃   (balanced: 2 N and 6 H each side)</p>

        <h3>Tests for common gases</h3>
        <table>
          <tr><th>Gas</th><th>Test</th><th>Positive result</th></tr>
          <tr><td>Hydrogen (H₂)</td><td>Lit splint</td><td>Burns with a <strong>squeaky pop</strong></td></tr>
          <tr><td>Oxygen (O₂)</td><td>Glowing splint</td><td><strong>Relights</strong> the glowing splint</td></tr>
          <tr><td>Carbon dioxide (CO₂)</td><td>Bubble through limewater</td><td>Limewater turns <strong>milky / cloudy</strong></td></tr>
          <tr><td>Chlorine (Cl₂)</td><td>Damp litmus paper</td><td><strong>Bleaches</strong> it white (may turn red first)</td></tr>
          <tr><td>Ammonia (NH₃)</td><td>Damp red litmus paper</td><td>Turns <strong>blue</strong> (it's alkaline)</td></tr>
        </table>
        <div class="callout warn"><strong>Don't confuse the splints:</strong> a <em>lit</em> splint and a <strong>squeaky pop</strong> = hydrogen; a <em>glowing</em> splint that <strong>relights</strong> = oxygen.</div>
      `,
      diagram: [
        {
          caption: 'Calculating relative formula mass and percentage by mass of CO₂',
          svg: `<svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg">
            <circle cx="160" cy="100" r="34" fill="#2980b9"/>
            <text x="160" y="105" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#fff">C</text>
            <text x="160" y="148" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">12</text>
            <circle cx="90" cy="100" r="26" fill="#e74c3c"/>
            <text x="90" y="105" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#fff">O</text>
            <text x="90" y="142" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">16</text>
            <circle cx="230" cy="100" r="26" fill="#e74c3c"/>
            <text x="230" y="105" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#fff">O</text>
            <text x="230" y="142" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">16</text>
            <line x1="116" y1="100" x2="126" y2="100" stroke="#5b6275" stroke-width="2"/>
            <line x1="194" y1="100" x2="204" y2="100" stroke="#5b6275" stroke-width="2"/>
            <text x="160" y="40" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#2980b9">CO₂</text>
            <text x="160" y="185" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#2980b9">Mᵣ = 12 + 16 + 16 = 44</text>
            <text x="160" y="210" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#16a085">% O = (32 ÷ 44) × 100 = 72.7%</text>
          </svg>`
        },
        {
          caption: 'Gas tests at a glance',
          svg: `<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="30" width="200" height="44" rx="6" fill="#e4f0fa" stroke="#2980b9" stroke-width="1.5"/>
            <text x="32" y="58" font-family="sans-serif" font-size="12" fill="#2980b9">H₂ → lit splint → squeaky pop</text>
            <rect x="20" y="84" width="200" height="44" rx="6" fill="#e4f0fa" stroke="#2980b9" stroke-width="1.5"/>
            <text x="32" y="112" font-family="sans-serif" font-size="12" fill="#2980b9">O₂ → glowing splint relights</text>
            <rect x="20" y="138" width="200" height="44" rx="6" fill="#e4f0fa" stroke="#2980b9" stroke-width="1.5"/>
            <text x="32" y="166" font-family="sans-serif" font-size="12" fill="#2980b9">CO₂ → limewater milky</text>
            <rect x="240" y="30" width="200" height="44" rx="6" fill="#e3f5f0" stroke="#16a085" stroke-width="1.5"/>
            <text x="252" y="58" font-family="sans-serif" font-size="12" fill="#16a085">Cl₂ → bleaches damp litmus</text>
            <rect x="240" y="84" width="200" height="44" rx="6" fill="#e3f5f0" stroke="#16a085" stroke-width="1.5"/>
            <text x="252" y="105" font-family="sans-serif" font-size="11" fill="#16a085">NH₃ → damp red litmus</text>
            <text x="252" y="120" font-family="sans-serif" font-size="11" fill="#16a085">turns blue</text>
            <text x="340" y="165" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">lit = pop (H₂)</text>
            <text x="340" y="185" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">glowing = relight (O₂)</text>
            <text x="230" y="225" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#2980b9">memorise the splint difference!</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Moles triangle', text: 'Cover what you want: <b>moles = mass ÷ Mᵣ</b>; <b>mass = moles × Mᵣ</b>. "Mass on top, moles and Mᵣ below" — like speed = distance ÷ time.' },
        { title: 'Empirical formula steps — "Divide, Divide, Round"', text: '<b>1) Divide</b> each mass by its Ar (→ moles). <b>2) Divide</b> all by the smallest. <b>3) Round</b> to whole numbers.' },
        { title: 'Splint tests', text: '<b>L</b>it splint + <b>P</b>op = hydrogen ("Lit Pop"). <b>G</b>lowing splint that re-lights = oxygen ("Glow grows"). CO₂ makes limewater <b>milky</b>.' }
      ],
      realWorld: [
        { title: 'Scaling up reactions', text: 'Chemical engineers use moles and Mᵣ to scale a lab reaction up to a factory making thousands of tonnes — getting the amounts wrong wastes millions or causes explosions.' },
        { title: 'Drug dosages', text: 'Pharmacists calculate the exact moles of active ingredient per tablet so a medicine is effective but not toxic — the same percentage-by-mass maths you learn here.' },
        { title: 'Fertiliser quality', text: 'Farmers and manufacturers compare fertilisers by their percentage of nitrogen by mass — higher %N means more value for crops.' },
        { title: 'Forensic and safety gas tests', text: 'Limewater, splint and litmus tests are the quick checks fire investigators and labs use to identify unknown gases at a scene.' }
      ],
      mistakes: [
        'When balancing, changing the <b>small subscripts</b> inside a formula. You may only change the <b>big numbers in front</b> (coefficients).',
        'Confusing empirical and molecular formula — empirical is the <b>simplest ratio</b>; molecular is the <b>actual</b> number of atoms.',
        'Forgetting to multiply by 100 (or to divide by Mᵣ) in a percentage-by-mass calculation.',
        'Mixing up the splint tests: <b>lit splint + pop = hydrogen</b>; <b>glowing splint relights = oxygen</b>.',
        'Writing Avogadro\'s constant wrongly — it is 6.02 × 10²³ (not 10²², not ×10⁻²³).'
      ],
      flashcards: [
        { q: 'How do you calculate the relative formula mass (Mᵣ)?', a: 'Add up the relative atomic masses (Ar) of all the atoms in the formula.' },
        { q: 'What is the Mᵣ of CO₂? (Ar: C=12, O=16)', a: '12 + 16 + 16 = 44.' },
        { q: 'How many particles are in one mole?', a: '6.02 × 10²³ (Avogadro\'s constant).' },
        { q: 'Give the formula linking moles, mass and Mᵣ.', a: 'Moles = mass (g) ÷ Mᵣ.' },
        { q: 'What is the percentage by mass of oxygen in water (H₂O)? (Mᵣ = 18)', a: '(16 ÷ 18) × 100 = 88.9%.' },
        { q: 'What is the difference between empirical and molecular formula?', a: 'Empirical = simplest whole-number ratio of atoms; molecular = the actual number of each atom.' },
        { q: 'A compound has 48 g C and 16 g H. Find its empirical formula.', a: 'C: 48÷12 = 4; H: 16÷1 = 16; divide by 4 → C:1, H:4 → CH₄.' },
        { q: 'When balancing equations, what may you change and what may you not?', a: 'You may change the big numbers (coefficients) in front; you must never change the small subscripts inside a formula.' },
        { q: 'How do you test for hydrogen, oxygen and carbon dioxide?', a: 'Hydrogen: lit splint gives a squeaky pop. Oxygen: relights a glowing splint. CO₂: turns limewater milky.' }
      ]
    }
  ]
};
