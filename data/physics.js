/* Physics — Edexcel IGCSE (9-1) Higher / Triple
   Topics: Heat Transfers, Waves, Forces & Motion, Circuit Electricity */
window.PHYSICS = {
  id: 'physics',
  name: 'Physics',
  color: '#8e44ad',
  soft: '#f0e6f7',
  note: 'Triple',
  blurb: 'Heat, waves, forces and electricity — the rules that govern how the universe moves and works.',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4.5"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/></svg>',

  topics: [
    /* ============================ 1. HEAT TRANSFERS ============================ */
    {
      id: 'heat-transfers',
      name: 'Heat Transfers',
      blurb: 'Conduction, convection and radiation — and how to keep heat in or let it out.',
      learn: `
        <h3>Thermal energy always flows hot → cold</h3>
        <p>Thermal (heat) energy moves from a <strong>hotter</strong> region to a <strong>colder</strong> one. The bigger the temperature difference, the faster the transfer. It can travel in three ways: <span class="key">conduction</span>, <span class="key">convection</span> and <span class="key">radiation</span>.</p>
        <div class="callout tip"><strong>Temperature vs heat:</strong> <span class="key">temperature</span> measures how hot something is (°C); <span class="key">thermal energy</span> (heat) is the total kinetic energy of all its particles. A bath at 40 °C holds more thermal energy than a cup of coffee at 80 °C, because it has far more particles.</div>

        <h3>Conduction — passing energy particle to particle</h3>
        <p>Conduction is how heat travels through <strong>solids</strong>. The hot end's particles <strong>vibrate faster</strong>, bump into their neighbours and pass the energy along. The particles themselves don't move position — they just vibrate harder.</p>
        <h4>Why metals are the best conductors</h4>
        <p>Metals have <span class="key">free (delocalised) electrons</span>. These move quickly and carry energy across the metal much faster than vibration alone. That's why a metal spoon in hot soup heats up fast, while a wooden one stays cool.</p>
        <ul>
          <li><strong>Good conductors:</strong> metals (copper, aluminium).</li>
          <li><strong>Poor conductors (insulators):</strong> wood, plastic, air, water. Gases are the worst because their particles are far apart.</li>
        </ul>

        <h3>Convection — currents in fluids</h3>
        <p>Convection happens in <strong>liquids and gases</strong> (fluids), because the particles are free to move. When a fluid is heated:</p>
        <ul>
          <li>The warm fluid <strong>expands</strong>, so it becomes <strong>less dense</strong>, and <strong>rises</strong>.</li>
          <li>Cooler, denser fluid sinks to take its place.</li>
          <li>This sets up a circulating <span class="key">convection current</span> that transfers heat through the whole fluid.</li>
        </ul>
        <div class="callout"><strong>Everyday convection:</strong> a radiator warms a whole room — hot air rises off it, cools at the ceiling, sinks, and circulates. This is why radiators are placed low on walls.</div>

        <h3>Radiation — heat as infrared waves</h3>
        <p><span class="key">Thermal radiation</span> is energy carried by <strong>infrared</strong> electromagnetic waves. Crucially, it needs <strong>no particles</strong> — it travels through a vacuum, which is how the Sun's energy reaches Earth across empty space.</p>
        <p>All objects emit and absorb infrared. The hotter an object, the more it radiates.</p>
        <table>
          <tr><th>Surface</th><th>Emitting & absorbing</th><th>Reflecting</th></tr>
          <tr><td>Dark, matt (dull black)</td><td>Best emitter and best absorber</td><td>Poor reflector</td></tr>
          <tr><td>Light, shiny (silver)</td><td>Poor emitter and poor absorber</td><td>Best reflector</td></tr>
        </table>

        <h3>Reducing heat loss in a home</h3>
        <ul>
          <li><strong>Loft insulation & cavity wall insulation</strong> — trap air (a poor conductor) to reduce conduction and convection.</li>
          <li><strong>Double glazing</strong> — a layer of trapped air or vacuum between two panes cuts conduction.</li>
          <li><strong>Draught excluders</strong> — stop convection currents carrying warm air out.</li>
          <li><strong>Shiny foil behind radiators</strong> — reflects infrared back into the room.</li>
        </ul>

        <h3>Specific heat capacity</h3>
        <p>Different materials need different amounts of energy to heat up. The <span class="key">specific heat capacity</span> (c) is the energy needed to raise the temperature of <strong>1 kg by 1 °C</strong>. Water has a very high value (4200 J/kg°C), which is why it heats and cools slowly.</p>
        <p class="eq">ΔQ = m × c × ΔT</p>
        <p>change in thermal energy (J) = mass (kg) × specific heat capacity (J/kg°C) × change in temperature (°C)</p>
        <h4>Worked example</h4>
        <p>How much energy is needed to heat 2 kg of water from 20 °C to 70 °C? (c = 4200 J/kg°C)</p>
        <p class="eq">ΔT = 70 − 20 = 50 °C</p>
        <p class="eq">ΔQ = 2 × 4200 × 50 = 420 000 J (420 kJ)</p>
        <div class="callout tip"><strong>Exam tip:</strong> always work out <strong>ΔT</strong> (the <em>change</em>, not the final temperature) first. A common slip is to plug in 70 instead of 50.</div>
      `,
      diagram: [
        {
          caption: 'The three ways heat travels — conduction, convection and radiation',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <text x="230" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#8e44ad">Three heat transfers</text>
            <rect x="30" y="60" width="110" height="26" rx="4" fill="#cfa8e0"/>
            <rect x="30" y="60" width="30" height="26" rx="4" fill="#e74c3c"/>
            <circle cx="50" cy="73" r="3" fill="#fff"/><circle cx="80" cy="73" r="3" fill="#7d3c98"/><circle cx="110" cy="73" r="3" fill="#7d3c98"/>
            <text x="85" y="50" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#8e44ad">Conduction</text>
            <text x="85" y="104" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">solid: particles vibrate</text>
            <rect x="180" y="60" width="100" height="60" rx="4" fill="#d6eaf8" stroke="#2980b9" stroke-width="1.5"/>
            <rect x="200" y="116" width="60" height="6" fill="#e74c3c"/>
            <path d="M210 112 C 195 90, 195 75, 215 70" fill="none" stroke="#e74c3c" stroke-width="2" marker-end="url(#h1)"/>
            <path d="M250 70 C 268 78, 268 100, 250 112" fill="none" stroke="#2980b9" stroke-width="2" marker-end="url(#h2)"/>
            <text x="230" y="50" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#8e44ad">Convection</text>
            <text x="230" y="138" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">fluid: warm rises</text>
            <circle cx="380" cy="88" r="22" fill="#f1c40f"/>
            <line x1="380" y1="56" x2="380" y2="44" stroke="#e67e22" stroke-width="2"/>
            <line x1="380" y1="120" x2="380" y2="132" stroke="#e67e22" stroke-width="2"/>
            <line x1="348" y1="88" x2="336" y2="88" stroke="#e67e22" stroke-width="2"/>
            <line x1="412" y1="88" x2="424" y2="88" stroke="#e67e22" stroke-width="2"/>
            <text x="380" y="50" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#8e44ad">Radiation</text>
            <text x="380" y="150" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">IR waves, no particles</text>
            <rect x="40" y="190" width="170" height="80" rx="8" fill="#2c2c2c"/>
            <text x="125" y="214" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#fff">Dark matt = best</text>
            <text x="125" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#fff">emitter + absorber</text>
            <rect x="250" y="190" width="170" height="80" rx="8" fill="#ecf0f1" stroke="#bdc3c7" stroke-width="2"/>
            <text x="335" y="214" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">Shiny light = best</text>
            <text x="335" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">reflector</text>
            <defs>
              <marker id="h1" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#e74c3c"/></marker>
              <marker id="h2" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#2980b9"/></marker>
            </defs>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'The three transfers', text: '<b>C</b>onduction (solids, by contact), <b>C</b>onvection (fluids, currents), <b>R</b>adiation (waves, no particles). "Cold Coffee Radiates."' },
        { title: 'Dark vs shiny surfaces', text: '<b>D</b>ark = <b>D</b>rinks it in (best absorber AND best emitter). Shiny silver bounces it back. Think of a black car baking in the sun.' },
        { title: 'Warm fluid rises', text: 'Warm = "<b>less dense, ascends</b>". Hot air balloons rise because the heated air inside is less dense than the cool air outside.' }
      ],
      realWorld: [
        { title: 'Spacecraft & satellites', text: 'Probes are wrapped in shiny gold foil to reflect the Sun\'s infrared and stop them overheating, while radiators on the shaded side dump waste heat into the vacuum of space.' },
        { title: 'Vacuum flasks (Thermos)', text: 'A flask defeats all three transfers at once: a vacuum stops conduction and convection, and silvered walls reflect radiation — keeping coffee hot for hours.' },
        { title: 'Climate & oceans', text: 'Water\'s huge specific heat capacity lets oceans store enormous amounts of heat, smoothing out the climate and driving weather systems.' },
        { title: 'Home energy bills', text: 'Loft and cavity-wall insulation, double glazing and foil reflectors cut heating costs and carbon emissions in millions of homes.' }
      ],
      mistakes: [
        '<b>Confusing temperature and heat.</b> Temperature (°C) is how hot something is; thermal energy (J) is the total kinetic energy of all its particles.',
        'Saying convection happens in solids — it can\'t. Particles in a solid can\'t move past each other, so solids only conduct.',
        'Claiming radiation needs a medium. It does <b>not</b> — infrared travels through a vacuum, which is how sunlight reaches us.',
        'Saying warm fluid rises "because it is lighter". Say it becomes <b>less dense</b> when it expands, so it rises.',
        'In ΔQ = mcΔT, using the final temperature instead of the <b>change</b> in temperature (ΔT).'
      ],
      flashcards: [
        { q: 'In which direction does thermal energy always flow?', a: 'From a hotter region to a colder one.' },
        { q: 'Why are metals good thermal conductors?', a: 'They contain free (delocalised) electrons that carry energy quickly through the metal.' },
        { q: 'Explain why warm fluid rises in convection.', a: 'It expands and becomes less dense, so it floats up; cooler denser fluid sinks to take its place.' },
        { q: 'What type of wave carries thermal radiation, and does it need particles?', a: 'Infrared (EM) waves; no particles needed — it travels through a vacuum.' },
        { q: 'Which surface is the best emitter and absorber of radiation?', a: 'A dark, matt (dull black) surface.' },
        { q: 'State the specific heat capacity equation in words.', a: 'Change in thermal energy = mass × specific heat capacity × change in temperature (ΔQ = m c ΔT).' },
        { q: 'Energy to heat 2 kg of water by 50 °C (c = 4200 J/kg°C)?', a: '2 × 4200 × 50 = 420 000 J (420 kJ).' },
        { q: 'Name two ways to reduce heat loss from a house.', a: 'Loft/cavity insulation, double glazing, draught excluders, or shiny foil behind radiators (any two).' }
      ]
    },

    /* ============================ 2. WAVES ============================ */
    {
      id: 'waves',
      name: 'Waves',
      blurb: 'Transverse vs longitudinal, the EM spectrum, reflection, refraction and sound.',
      badge: 'Doppler = Triple only',
      learn: `
        <h3>What a wave does</h3>
        <p>A wave transfers <strong>energy and information</strong> from place to place <strong>without transferring matter</strong>. The particles (or fields) oscillate about a fixed point — they don't travel along with the wave.</p>

        <h3>Transverse vs longitudinal</h3>
        <table>
          <tr><th></th><th>Transverse</th><th>Longitudinal</th></tr>
          <tr><td>Vibration direction</td><td><strong>Perpendicular</strong> to travel</td><td><strong>Parallel</strong> to travel</td></tr>
          <tr><td>Features</td><td>Crests and troughs</td><td>Compressions and rarefactions</td></tr>
          <tr><td>Examples</td><td>Light, all EM waves, water waves</td><td>Sound, ultrasound</td></tr>
        </table>

        <h3>Describing waves</h3>
        <ul>
          <li><span class="key">Amplitude</span> — maximum displacement from rest (linked to energy/loudness/brightness).</li>
          <li><span class="key">Wavelength (λ)</span> — distance for one complete cycle (metres).</li>
          <li><span class="key">Frequency (f)</span> — waves passing a point per second (hertz, Hz).</li>
          <li><span class="key">Period (T)</span> — time for one complete wave (seconds).</li>
        </ul>
        <p class="eq">v = f × λ</p>
        <p>wave speed (m/s) = frequency (Hz) × wavelength (m)</p>
        <p class="eq">f = 1 / T</p>
        <p>frequency (Hz) = 1 ÷ time period (s)</p>

        <h3>The electromagnetic (EM) spectrum</h3>
        <p>All EM waves are transverse, travel at the <strong>speed of light</strong> in a vacuum (3 × 10⁸ m/s), and form a continuous family. In order of <strong>increasing frequency</strong> (and <strong>decreasing wavelength</strong>):</p>
        <p class="eq">Radio → Microwave → Infrared → Visible → Ultraviolet → X-ray → Gamma</p>
        <table>
          <tr><th>Wave</th><th>Use</th><th>Danger</th></tr>
          <tr><td>Radio</td><td>TV & radio broadcasting</td><td>Generally safe</td></tr>
          <tr><td>Microwave</td><td>Cooking, satellite & phone signals</td><td>Internal heating of tissue</td></tr>
          <tr><td>Infrared</td><td>Remote controls, heaters, thermal imaging</td><td>Skin burns</td></tr>
          <tr><td>Visible</td><td>Sight, fibre-optic communication</td><td>Safe</td></tr>
          <tr><td>Ultraviolet</td><td>Security marking, sterilising, tanning</td><td>Skin cancer, eye damage</td></tr>
          <tr><td>X-ray</td><td>Medical imaging of bones</td><td>Mutation / cancer (ionising)</td></tr>
          <tr><td>Gamma</td><td>Sterilising, killing cancer cells</td><td>Mutation / cancer (ionising)</td></tr>
        </table>

        <h3>Reflection</h3>
        <p>When a wave bounces off a surface, the <span class="key">angle of incidence = angle of reflection</span> (both measured from the <strong>normal</strong>, the line at 90° to the surface).</p>

        <h3>Refraction</h3>
        <p>When a wave crosses into a different material it changes <strong>speed</strong>, which makes it change direction (bend). Going into a denser medium (e.g. air → glass), it slows and bends <strong>towards</strong> the normal; coming out it speeds up and bends <strong>away</strong>.</p>
        <p class="eq">n = sin i / sin r</p>
        <p>refractive index = sine of angle of incidence ÷ sine of angle of refraction (Snell's law)</p>

        <h3>Total internal reflection (TIR)</h3>
        <p>When light travels from a dense to a less-dense medium and the angle of incidence is greater than the <span class="key">critical angle</span>, it is <strong>completely reflected</strong> back inside — none escapes.</p>
        <p class="eq">sin c = 1 / n</p>
        <div class="callout"><strong>Optical fibres</strong> use TIR to bounce light or infrared signals along thin glass threads, carrying internet and phone data and letting surgeons see inside the body (endoscopes).</div>

        <h3>Sound & the oscilloscope</h3>
        <p>Sound is a <strong>longitudinal</strong> wave made of compressions and rarefactions; it needs a medium so it <strong>cannot travel through a vacuum</strong>. In air it travels at about <strong>330–340 m/s</strong>. A microphone and <span class="key">oscilloscope</span> turn sound into a trace: a <strong>taller</strong> trace = louder (bigger amplitude); waves <strong>closer together</strong> = higher pitch (higher frequency).</p>

        <h3>The Doppler effect <span class="key">[Triple]</span></h3>
        <p>When a wave source <strong>moves relative to an observer</strong>, the observed frequency and wavelength change:</p>
        <ul>
          <li><strong>Approaching:</strong> waves bunch up → shorter wavelength, <strong>higher</strong> frequency/pitch.</li>
          <li><strong>Moving away:</strong> waves stretch out → longer wavelength, <strong>lower</strong> frequency/pitch.</li>
        </ul>
        <p>You hear it as a passing ambulance siren drops in pitch. Astronomers see it as <span class="key">red-shift</span>: light from distant galaxies is stretched to longer (redder) wavelengths, evidence the Universe is expanding.</p>
      `,
      diagram: [
        {
          caption: 'Transverse vs longitudinal waves',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <text x="230" y="22" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#8e44ad">Two types of wave</text>
            <path d="M30 90 Q 65 40, 100 90 T 170 90 T 240 90 T 310 90 T 380 90" fill="none" stroke="#8e44ad" stroke-width="3"/>
            <line x1="30" y1="90" x2="400" y2="90" stroke="#bdc3c7" stroke-width="1" stroke-dasharray="4 4"/>
            <line x1="65" y1="90" x2="65" y2="55" stroke="#e67e22" stroke-width="1.5"/>
            <text x="78" y="58" font-family="sans-serif" font-size="10" fill="#e67e22">amplitude</text>
            <line x1="100" y1="118" x2="240" y2="118" stroke="#2980b9" stroke-width="1.5" marker-start="url(#w1)" marker-end="url(#w1)"/>
            <text x="170" y="134" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#2980b9">wavelength λ</text>
            <text x="40" y="48" font-family="sans-serif" font-size="12" fill="#8e44ad">Transverse: vibration ⟂ travel</text>
            <text x="40" y="180" font-family="sans-serif" font-size="12" fill="#8e44ad">Longitudinal: vibration ∥ travel</text>
            <g fill="#8e44ad">
              <rect x="40" y="200" width="3" height="40"/><rect x="46" y="200" width="3" height="40"/><rect x="53" y="200" width="3" height="40"/>
              <rect x="74" y="200" width="3" height="40"/><rect x="90" y="200" width="3" height="40"/>
              <rect x="118" y="200" width="3" height="40"/><rect x="124" y="200" width="3" height="40"/><rect x="131" y="200" width="3" height="40"/>
              <rect x="152" y="200" width="3" height="40"/><rect x="168" y="200" width="3" height="40"/>
              <rect x="196" y="200" width="3" height="40"/><rect x="202" y="200" width="3" height="40"/><rect x="209" y="200" width="3" height="40"/>
              <rect x="230" y="200" width="3" height="40"/><rect x="246" y="200" width="3" height="40"/>
              <rect x="274" y="200" width="3" height="40"/><rect x="280" y="200" width="3" height="40"/><rect x="287" y="200" width="3" height="40"/>
            </g>
            <text x="48" y="262" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#e74c3c">compression</text>
            <text x="170" y="262" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#2980b9">rarefaction</text>
            <line x1="320" y1="220" x2="400" y2="220" stroke="#5b6275" stroke-width="2" marker-end="url(#w2)"/>
            <text x="360" y="212" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">travel</text>
            <defs>
              <marker id="w1" markerWidth="8" markerHeight="8" refX="4" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#2980b9"/></marker>
              <marker id="w2" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#5b6275"/></marker>
            </defs>
          </svg>`
        },
        {
          caption: 'The EM spectrum — frequency rises and wavelength falls left to right',
          svg: `<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
            <text x="230" y="22" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#8e44ad">Electromagnetic spectrum</text>
            <rect x="20" y="60" width="60" height="40" fill="#34495e"/>
            <rect x="80" y="60" width="60" height="40" fill="#2980b9"/>
            <rect x="140" y="60" width="60" height="40" fill="#c0392b"/>
            <rect x="200" y="60" width="60" height="40" fill="#27ae60"/>
            <rect x="260" y="60" width="60" height="40" fill="#8e44ad"/>
            <rect x="320" y="60" width="60" height="40" fill="#e67e22"/>
            <rect x="380" y="60" width="60" height="40" fill="#f1c40f"/>
            <text x="50" y="84" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#fff">Radio</text>
            <text x="110" y="84" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#fff">Micro</text>
            <text x="170" y="84" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#fff">IR</text>
            <text x="230" y="84" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#fff">Visible</text>
            <text x="290" y="84" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#fff">UV</text>
            <text x="350" y="84" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#fff">X-ray</text>
            <text x="410" y="84" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#000">Gamma</text>
            <line x1="20" y1="130" x2="440" y2="130" stroke="#5b6275" stroke-width="2" marker-end="url(#e1)"/>
            <text x="60" y="150" font-family="sans-serif" font-size="11" fill="#5b6275">long λ</text>
            <text x="375" y="150" font-family="sans-serif" font-size="11" fill="#5b6275">short λ</text>
            <text x="230" y="180" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#8e44ad">frequency increases →</text>
            <text x="230" y="200" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">"Raging Martians Invade Venus Using X-ray Guns"</text>
            <defs><marker id="e1" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="#5b6275"/></marker></defs>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'EM spectrum order', text: '"<b>R</b>aging <b>M</b>artians <b>I</b>nvade <b>V</b>enus <b>U</b>sing <b>X</b>-ray <b>G</b>uns" → Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma. Left = long λ/low f; right = short λ/high f.' },
        { title: 'Transverse vs longitudinal', text: '<b>Trans</b>verse vibrations go a<b>cross</b> (perpendicular). <b>Long</b>itudinal vibrate a<b>long</b> the direction of travel (parallel).' },
        { title: 'Doppler pitch', text: 'Coming towards you = waves squashed = <b>higher</b> pitch. Going away = waves stretched = <b>lower</b> pitch. Picture an ambulance "neeee-noooow" as it passes.' }
      ],
      realWorld: [
        { title: 'Mobiles, WiFi & GPS', text: 'Every phone call, text and map relies on radio and microwave EM waves — and on the equation v = f λ to fit signals into frequency bands.' },
        { title: 'Medicine', text: 'X-rays image broken bones, ultrasound (longitudinal) scans babies safely, and gamma rays sterilise equipment and target tumours.' },
        { title: 'The expanding Universe', text: 'The Doppler red-shift of distant galaxies is the headline evidence for the Big Bang — the whole of cosmology rests on it.' },
        { title: 'Fibre-optic internet', text: 'Total internal reflection sends pulses of light down glass fibres under the oceans, carrying almost all of the world\'s internet traffic.' }
      ],
      mistakes: [
        'Saying waves "transfer matter". They transfer <b>energy and information only</b> — the particles just oscillate in place.',
        'Mixing up transverse and longitudinal. Sound is <b>longitudinal</b>; light and all EM waves are <b>transverse</b>.',
        'Getting the EM spectrum the wrong way round — frequency <b>increases</b> from radio to gamma, while wavelength <b>decreases</b>.',
        'Measuring angles from the surface instead of from the <b>normal</b> (the 90° line). Always measure i and r from the normal.',
        'Thinking sound can travel through a vacuum — it can\'t; it needs a medium. (Only EM waves cross a vacuum.)',
        'Saying refraction happens because the wave "wants to bend" — it bends because its <b>speed changes</b> as it enters a new medium.'
      ],
      flashcards: [
        { q: 'What does a wave transfer, and what does it NOT transfer?', a: 'It transfers energy and information, but not matter.' },
        { q: 'Difference between transverse and longitudinal waves?', a: 'Transverse vibrate perpendicular to travel (crests/troughs); longitudinal vibrate parallel (compressions/rarefactions).' },
        { q: 'State the wave speed equation.', a: 'v = f × λ  (wave speed = frequency × wavelength).' },
        { q: 'How are frequency and time period related?', a: 'f = 1 / T  (frequency = 1 ÷ period).' },
        { q: 'List the EM spectrum in order of increasing frequency.', a: 'Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.' },
        { q: 'State the law of reflection.', a: 'Angle of incidence = angle of reflection (both measured from the normal).' },
        { q: 'Why does light refract when it enters glass?', a: 'It changes speed (slows down), which makes it change direction (bend towards the normal).' },
        { q: 'What is total internal reflection used for?', a: 'Optical fibres / endoscopes — light is fully reflected when the angle exceeds the critical angle.' },
        { q: 'What happens to pitch when a siren moves towards you (Doppler)?', a: 'Waves bunch up → shorter wavelength, higher frequency, so a higher pitch.' }
      ]
    },

    /* ============================ 3. FORCES & MOTION ============================ */
    {
      id: 'forces-motion',
      name: 'Forces & Motion',
      blurb: 'Motion graphs, Newton\'s laws, weight, momentum and stopping distances.',
      learn: `
        <h3>Describing motion</h3>
        <ul>
          <li><span class="key">Speed</span> — how fast (a scalar: size only), m/s.</li>
          <li><span class="key">Velocity</span> — speed <strong>in a stated direction</strong> (a vector).</li>
          <li><span class="key">Acceleration</span> — rate of change of velocity, m/s².</li>
        </ul>
        <p class="eq">acceleration = change in velocity ÷ time taken</p>
        <p class="eq">a = (v − u) / t</p>
        <p>The equation linking speed and distance (no time needed):</p>
        <p class="eq">v² = u² + 2 a s</p>
        <p>(final speed)² = (initial speed)² + (2 × acceleration × distance)</p>

        <h3>Motion graphs</h3>
        <table>
          <tr><th>Graph</th><th>Gradient (slope)</th><th>Area under line</th></tr>
          <tr><td>Distance–time</td><td>= speed</td><td>(not used)</td></tr>
          <tr><td>Velocity–time</td><td>= acceleration</td><td>= distance travelled</td></tr>
        </table>
        <ul>
          <li>On a <strong>distance–time</strong> graph: flat line = stationary; straight slope = steady speed; curve = changing speed.</li>
          <li>On a <strong>velocity–time</strong> graph: flat line = steady speed; sloping up = accelerating; sloping down = decelerating.</li>
        </ul>

        <h3>Forces</h3>
        <p>A force is a push or pull (newtons, N). When several forces act, add them (with direction) to get the <span class="key">resultant force</span>. A <span class="key">free body diagram</span> shows all forces on one object as arrows.</p>
        <ul>
          <li><strong>Balanced</strong> forces → resultant = 0 → no change in motion.</li>
          <li><strong>Unbalanced</strong> forces → resultant ≠ 0 → object accelerates.</li>
        </ul>

        <h3>Newton's three laws</h3>
        <ul>
          <li><span class="key">1st law:</span> if forces are balanced, an object stays at rest or keeps moving at <strong>constant velocity</strong>. (Inertia.)</li>
          <li><span class="key">2nd law:</span> a resultant force makes a mass accelerate:</li>
        </ul>
        <p class="eq">F = m × a</p>
        <p>resultant force (N) = mass (kg) × acceleration (m/s²)</p>
        <ul>
          <li><span class="key">3rd law:</span> every action has an <strong>equal and opposite reaction</strong> — forces come in pairs acting on <strong>different</strong> objects.</li>
        </ul>

        <h3>Weight, mass and gravity</h3>
        <p><span class="key">Mass</span> (kg) is the amount of matter — it never changes. <span class="key">Weight</span> (N) is the force of gravity on that mass — it changes with location.</p>
        <p class="eq">W = m × g</p>
        <p>weight (N) = mass (kg) × gravitational field strength (≈10 N/kg on Earth)</p>

        <h3>Hooke's law</h3>
        <p>The extension of a spring is proportional to the force applied (up to its limit of proportionality):</p>
        <p class="eq">F = k × x</p>
        <p>force (N) = spring constant (N/m) × extension (m)</p>

        <h3>Momentum <span class="key">[Higher]</span></h3>
        <p><span class="key">Momentum</span> is "mass in motion" — a vector:</p>
        <p class="eq">p = m × v</p>
        <p>In any collision or explosion (with no external force), <strong>momentum is conserved</strong>: total before = total after. Force is the rate of change of momentum:</p>
        <p class="eq">F = (m v − m u) / t  =  change in momentum ÷ time</p>
        <div class="callout tip"><strong>Why crumple zones save lives:</strong> they make the collision take <strong>longer</strong>, so the same change in momentum gives a <strong>smaller force</strong> on the passengers.</div>

        <h3>Stopping distance</h3>
        <p class="eq">stopping distance = thinking distance + braking distance</p>
        <ul>
          <li><strong>Thinking distance</strong> (during reaction time) increases with speed, tiredness, alcohol, drugs and distractions.</li>
          <li><strong>Braking distance</strong> increases with speed, wet/icy roads, worn tyres or brakes, and a heavier vehicle.</li>
        </ul>

        <h3>Terminal velocity</h3>
        <p>A falling object speeds up until air resistance (drag) grows to <strong>balance</strong> its weight. The resultant force is then zero, so it falls at a steady <span class="key">terminal velocity</span>. A parachute increases drag, lowering the terminal velocity to a safe value.</p>
      `,
      diagram: [
        {
          caption: 'A velocity–time graph: gradient = acceleration, area = distance',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <line x1="60" y1="240" x2="430" y2="240" stroke="#5b6275" stroke-width="2"/>
            <line x1="60" y1="240" x2="60" y2="30" stroke="#5b6275" stroke-width="2"/>
            <polygon points="60,240 180,90 320,90 320,240" fill="#f0e6f7"/>
            <line x1="60" y1="240" x2="180" y2="90" stroke="#8e44ad" stroke-width="3"/>
            <line x1="180" y1="90" x2="320" y2="90" stroke="#8e44ad" stroke-width="3"/>
            <line x1="320" y1="90" x2="400" y2="240" stroke="#8e44ad" stroke-width="3"/>
            <text x="118" y="160" font-family="sans-serif" font-size="11" fill="#8e44ad" transform="rotate(-50 118 160)">accelerating</text>
            <text x="250" y="82" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#8e44ad">constant velocity</text>
            <text x="372" y="165" font-family="sans-serif" font-size="11" fill="#8e44ad" transform="rotate(62 372 165)">decelerating</text>
            <text x="190" y="185" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#6c3483">area = distance</text>
            <text x="245" y="284" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">Time →</text>
            <text x="30" y="140" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275" transform="rotate(-90 30 140)">Velocity →</text>
          </svg>`
        },
        {
          caption: 'Terminal velocity: weight down, drag up — they balance',
          svg: `<svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="110" r="26" fill="#8e44ad"/>
            <line x1="200" y1="136" x2="200" y2="205" stroke="#c0392b" stroke-width="4" marker-end="url(#f1)"/>
            <text x="215" y="185" font-family="sans-serif" font-size="13" fill="#c0392b">weight (W = m g)</text>
            <line x1="200" y1="84" x2="200" y2="22" stroke="#2980b9" stroke-width="4" marker-end="url(#f2)"/>
            <text x="215" y="50" font-family="sans-serif" font-size="13" fill="#2980b9">air resistance (drag)</text>
            <text x="230" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#5b6275">When drag = weight, resultant = 0 → steady terminal velocity</text>
            <defs>
              <marker id="f1" markerWidth="9" markerHeight="9" refX="4" refY="6" orient="auto"><path d="M0 0 L4 6 L8 0 z" fill="#c0392b"/></marker>
              <marker id="f2" markerWidth="9" markerHeight="9" refX="4" refY="0" orient="auto"><path d="M0 6 L4 0 L8 6 z" fill="#2980b9"/></marker>
            </defs>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Mass vs weight', text: '<b>Mass</b> = <b>matter</b> (kg), the same everywhere. <b>Weight</b> = the pull of gravity (N), changes on the Moon. "Weight needs g; mass does not."' },
        { title: 'Newton\'s 2nd law', text: '<b>F = ma</b>: "<b>F</b>orce <b>m</b>akes <b>a</b>cceleration." More force = more acceleration; more mass = less acceleration.' },
        { title: 'Velocity–time graph', text: '<b>Gradient = acceleration, Area = distance.</b> Slope tells you how fast it speeds up; the area underneath tells you how far it went.' }
      ],
      realWorld: [
        { title: 'Rockets & spaceflight', text: 'Rockets work by Newton\'s 3rd law — push gas down, the gas pushes the rocket up. Engineers use F = ma and momentum to plan every launch.' },
        { title: 'Car safety', text: 'Crumple zones, airbags and seatbelts all extend collision time so the force on you (F = Δp/t) is smaller — momentum physics saving lives.' },
        { title: 'Skydiving', text: 'A skydiver reaches terminal velocity (~55 m/s) when drag balances weight, then opens a parachute to multiply drag and land safely.' },
        { title: 'Sport & engineering', text: 'From the spring constant of a diving board to the stopping distance of a Formula 1 car, these equations design real performance.' }
      ],
      mistakes: [
        '<b>Confusing mass and weight.</b> Mass (kg) is constant; weight (N) is the gravity force and changes with location (less on the Moon).',
        '<b>Confusing speed and velocity.</b> Velocity is a vector — it must include direction. Two cars at 30 m/s in opposite directions have different velocities.',
        'On a distance–time graph, calling a <b>flat</b> line "fast" — a horizontal line means stationary; it\'s the <b>gradient</b> that gives speed.',
        'For Newton\'s 3rd law, pairing two forces on the <b>same</b> object. The action–reaction pair acts on <b>different</b> objects.',
        'Forgetting that at terminal velocity acceleration is <b>zero</b> (forces balanced) — the object is still moving, just not speeding up.',
        'Using g = 10 N/kg but writing the unit of weight as kg — weight is a force, measured in newtons (N).'
      ],
      flashcards: [
        { q: 'Difference between speed and velocity?', a: 'Speed is a scalar (size only); velocity is a vector (speed in a stated direction).' },
        { q: 'What does the gradient of a velocity–time graph represent?', a: 'The acceleration.' },
        { q: 'What does the area under a velocity–time graph represent?', a: 'The distance travelled.' },
        { q: 'State Newton\'s second law as an equation.', a: 'F = m × a (resultant force = mass × acceleration).' },
        { q: 'State Newton\'s third law.', a: 'Every action has an equal and opposite reaction; the forces act on different objects.' },
        { q: 'Equation for weight?', a: 'W = m × g (weight = mass × gravitational field strength, g ≈ 10 N/kg).' },
        { q: 'Define momentum and give its equation.', a: 'Momentum is mass in motion: p = m × v.' },
        { q: 'What two parts make up stopping distance?', a: 'Thinking distance + braking distance.' },
        { q: 'What is terminal velocity?', a: 'The steady maximum speed reached when drag (air resistance) balances weight, so the resultant force is zero.' }
      ]
    },

    /* ============================ 4. CIRCUIT ELECTRICITY ============================ */
    {
      id: 'circuit-electricity',
      name: 'Circuit Electricity',
      blurb: 'Static charge, current, voltage, resistance and the components in a circuit.',
      learn: `
        <h3>Static electricity</h3>
        <p>When two <strong>insulators</strong> are rubbed together, <span class="key">electrons</span> (negative) are transferred from one to the other by friction. The material that gains electrons becomes <strong>negatively</strong> charged; the one that loses them becomes <strong>positively</strong> charged. (Protons never move — only electrons do.)</p>
        <ul>
          <li><strong>Like charges repel</strong> (− and −, or + and +).</li>
          <li><strong>Unlike charges attract</strong> (+ and −).</li>
        </ul>
        <div class="callout warn"><strong>Dangers:</strong> charge can build up and discharge as a <strong>spark</strong>. Refuelling an aircraft or tanker can ignite fuel vapour, so they are <strong>earthed</strong> with a metal strap to let charge flow safely away.</div>
        <div class="callout tip"><strong>Uses:</strong> inkjet printers give ink drops a charge to steer them onto the paper; photocopiers use a charged drum to attract toner powder.</div>

        <h3>Current — the flow of charge</h3>
        <p><span class="key">Current</span> (I, amperes) is the <strong>rate of flow of electric charge</strong>. Charge (Q) is measured in coulombs.</p>
        <p class="eq">Q = I × t</p>
        <p>charge (C) = current (A) × time (s)</p>

        <h3>Series vs parallel circuits</h3>
        <table>
          <tr><th></th><th>Series</th><th>Parallel</th></tr>
          <tr><td>Current</td><td>Same everywhere</td><td>Splits between branches (adds back up)</td></tr>
          <tr><td>Potential difference</td><td>Shared (adds up to supply)</td><td>Same across each branch</td></tr>
          <tr><td>If one bulb breaks</td><td>All go out</td><td>Others stay on</td></tr>
        </table>

        <h3>Potential difference (voltage)</h3>
        <p><span class="key">Potential difference</span> (V, volts) is the energy transferred per unit charge — it "pushes" the current round. In <strong>series</strong> the supply p.d. is shared between components; in <strong>parallel</strong> each branch gets the full supply p.d.</p>

        <h3>Resistance & Ohm's law</h3>
        <p><span class="key">Resistance</span> (R, ohms Ω) opposes the flow of current. Ohm's law links the three:</p>
        <p class="eq">V = I × R</p>
        <p>potential difference (V) = current (A) × resistance (Ω)</p>
        <div class="callout"><strong>Rearranging:</strong> I = V / R  and  R = V / I. More resistance → less current for the same voltage.</div>

        <h3>I–V characteristics</h3>
        <table>
          <tr><th>Component</th><th>I–V graph</th><th>What it tells you</th></tr>
          <tr><td>Fixed resistor (constant temp)</td><td>Straight line through origin</td><td>Resistance is constant (ohmic)</td></tr>
          <tr><td>Filament lamp</td><td>S-shaped curve</td><td>Resistance <strong>rises</strong> as it heats up</td></tr>
          <tr><td>Diode</td><td>Current one way only</td><td>Very high resistance in reverse — conducts one direction</td></tr>
        </table>
        <p>The filament curve flattens because, as current heats the wire, the metal ions vibrate more and obstruct the electrons — so resistance increases.</p>

        <h3>Sensors: LDRs and thermistors</h3>
        <ul>
          <li><span class="key">LDR</span> (light-dependent resistor) — resistance <strong>falls as light gets brighter</strong>. Used in automatic streetlights and camera light meters.</li>
          <li><span class="key">Thermistor</span> — resistance <strong>falls as temperature rises</strong>. Used in thermostats and fire alarms.</li>
        </ul>
        <div class="callout tip"><strong>Memory hook:</strong> both sensors say "more of my thing → less resistance". More light → less R (LDR); more heat → less R (thermistor).</div>
      `,
      diagram: [
        {
          caption: 'Series vs parallel — current is shared in series, splits in parallel',
          svg: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg">
            <text x="120" y="24" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#8e44ad">Series</text>
            <rect x="40" y="50" width="160" height="120" fill="none" stroke="#5b6275" stroke-width="2"/>
            <line x1="34" y1="100" x2="46" y2="100" stroke="#5b6275" stroke-width="2"/>
            <line x1="36" y1="120" x2="44" y2="120" stroke="#5b6275" stroke-width="4"/>
            <circle cx="100" cy="50" r="11" fill="none" stroke="#e67e22" stroke-width="2"/>
            <path d="M93 43 L107 57 M107 43 L93 57" stroke="#e67e22" stroke-width="1.5"/>
            <circle cx="120" cy="170" r="11" fill="none" stroke="#e67e22" stroke-width="2"/>
            <path d="M113 163 L127 177 M127 163 L113 177" stroke="#e67e22" stroke-width="1.5"/>
            <text x="120" y="200" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">same current everywhere</text>
            <text x="340" y="24" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#8e44ad">Parallel</text>
            <rect x="260" y="50" width="160" height="120" fill="none" stroke="#5b6275" stroke-width="2"/>
            <line x1="254" y1="100" x2="266" y2="100" stroke="#5b6275" stroke-width="2"/>
            <line x1="256" y1="120" x2="264" y2="120" stroke="#5b6275" stroke-width="4"/>
            <line x1="320" y1="50" x2="320" y2="170" stroke="#5b6275" stroke-width="2"/>
            <line x1="370" y1="50" x2="370" y2="170" stroke="#5b6275" stroke-width="2"/>
            <circle cx="320" cy="110" r="11" fill="none" stroke="#e67e22" stroke-width="2"/>
            <path d="M313 103 L327 117 M327 103 L313 117" stroke="#e67e22" stroke-width="1.5"/>
            <circle cx="370" cy="110" r="11" fill="none" stroke="#e67e22" stroke-width="2"/>
            <path d="M363 103 L377 117 M377 103 L363 117" stroke="#e67e22" stroke-width="1.5"/>
            <text x="340" y="200" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#5b6275">current splits; same voltage</text>
            <text x="230" y="250" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#8e44ad">V = I × R   (Ohm's law)</text>
            <text x="230" y="275" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5b6275">Q = I × t   (charge = current × time)</text>
          </svg>`
        },
        {
          caption: 'I–V characteristics: resistor, filament lamp and diode',
          svg: `<svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg">
            <line x1="40" y1="120" x2="430" y2="120" stroke="#5b6275" stroke-width="1.5"/>
            <line x1="230" y1="20" x2="230" y2="220" stroke="#5b6275" stroke-width="1.5"/>
            <text x="418" y="138" font-family="sans-serif" font-size="11" fill="#5b6275">V</text>
            <text x="240" y="32" font-family="sans-serif" font-size="11" fill="#5b6275">I</text>
            <line x1="60" y1="190" x2="400" y2="50" stroke="#2980b9" stroke-width="2.5"/>
            <text x="360" y="48" font-family="sans-serif" font-size="11" fill="#2980b9">resistor</text>
            <path d="M70 175 C 160 150, 200 130, 230 120 C 260 110, 300 90, 390 65" fill="none" stroke="#e67e22" stroke-width="2.5"/>
            <text x="300" y="100" font-family="sans-serif" font-size="11" fill="#e67e22">filament lamp</text>
            <path d="M232 120 C 232 90, 250 60, 320 55" fill="none" stroke="#8e44ad" stroke-width="2.5"/>
            <line x1="60" y1="120" x2="228" y2="120" stroke="#8e44ad" stroke-width="2.5"/>
            <text x="118" y="138" font-family="sans-serif" font-size="11" fill="#8e44ad">diode (one way)</text>
          </svg>`
        }
      ],
      mnemonics: [
        { title: 'Ohm\'s triangle', text: 'Cover what you want in <b>V over I × R</b>: V = IR, I = V/R, R = V/I. "<b>V</b>ery <b>I</b>mportant <b>R</b>ule."' },
        { title: 'Series vs parallel', text: '<b>S</b>eries = <b>S</b>ame current, voltage <b>S</b>hared. <b>P</b>arallel = current <b>P</b>arts (splits), voltage stays the same on each branch.' },
        { title: 'Sensors lose resistance', text: 'LDR + thermistor both <b>drop</b> resistance when their input rises: more <b>L</b>ight → less R (LDR); more heat → less R (thermistor). "More in, less resistance."' }
      ],
      realWorld: [
        { title: 'Automatic streetlights', text: 'An LDR in a circuit senses darkness — its resistance soars at night — and switches the lights on without anyone touching a switch.' },
        { title: 'Fire alarms & thermostats', text: 'Thermistors detect rising temperature (resistance drops), triggering alarms or controlling heating and fridges.' },
        { title: 'Fuel safety', text: 'Aircraft and petrol tankers are earthed during refuelling so static charge can\'t build up and spark — preventing explosions.' },
        { title: 'Phones & laptops', text: 'Diodes (one-way valves for current) protect and rectify circuits in every charger and gadget you own.' }
      ],
      mistakes: [
        'Saying protons move during charging by friction. Only <b>electrons</b> transfer — the object that <b>gains</b> electrons becomes negative.',
        'Mixing up series and parallel rules: in <b>series</b> current is the same and voltage is shared; in <b>parallel</b> voltage is the same and current splits.',
        'Thinking a filament lamp is ohmic. Its resistance <b>increases</b> as it heats, so its I–V graph is a <b>curve</b>, not a straight line.',
        'Forgetting the diode only conducts <b>one way</b> — its graph stays flat (near-zero current) in the reverse direction.',
        'Getting sensors backwards: brighter light <b>lowers</b> LDR resistance; higher temperature <b>lowers</b> thermistor resistance.',
        'Confusing current and voltage. Current (A) is the flow of charge; voltage (V) is the energy per unit charge that drives it.'
      ],
      flashcards: [
        { q: 'How are insulators charged by friction?', a: 'Electrons are transferred — one gains them (becomes negative), the other loses them (becomes positive).' },
        { q: 'What happens between like charges? Unlike charges?', a: 'Like charges repel; unlike charges attract.' },
        { q: 'Define electric current and give its equation.', a: 'Current is the rate of flow of charge: Q = I × t (charge = current × time).' },
        { q: 'In a series circuit, what is true of the current and the voltage?', a: 'Current is the same everywhere; voltage (p.d.) is shared between components.' },
        { q: 'In a parallel circuit, what is true of the current and the voltage?', a: 'Current splits between branches; voltage is the same across each branch.' },
        { q: 'State Ohm\'s law.', a: 'V = I × R (potential difference = current × resistance).' },
        { q: 'Why does a filament lamp\'s resistance rise?', a: 'As current heats the wire, the metal ions vibrate more and obstruct the electrons, increasing resistance.' },
        { q: 'How does a diode behave?', a: 'It only lets current flow in one direction (very high resistance the other way).' },
        { q: 'What happens to an LDR\'s resistance in bright light, and a thermistor\'s when it gets hotter?', a: 'Both decrease — LDR resistance falls in bright light; thermistor resistance falls as temperature rises.' }
      ]
    }
  ]
};
