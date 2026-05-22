/* ============================================================
   Mock Tests — Vani's Study Guide
   Edexcel IGCSE (9-1) style practice papers: Physics, Chemistry, Biology.
   Brand-new questions written to mirror the format, command words and
   mark allocations of the real Double Award / Triple papers.

   Schema:
   window.MOCKTESTS = {
     subjects: [
       { id, name, color, soft, tests: [
         { id, name, tier:'Double'|'Triple'|'Mixed', timeMin, intro, questions: [
            // MCQ:
            { n, marks:1, type:'mcq', stem, options:[{l,t},...], answer:'B', explain }
            // Structured (one or more parts, self-marked):
            { n, marks, type:'struct', stem?, context?(html), parts:[
                { l:'(a)', marks, prompt, scheme:[...], calc?:true }
            ]}
         ]}
       ]}
     ]
   }
   ============================================================ */
window.MOCKTESTS = {
  subjects: [
    /* ===================================================================
       PHYSICS
       =================================================================== */
    {
      id: 'physics', name: 'Physics', color: '#8e44ad', soft: '#f0e6f7',
      tests: [
        /* ---------------- PHYSICS MOCK 1 — Double ---------------- */
        {
          id: 'p1', name: 'Physics Paper 1', tier: 'Double', timeMin: 60,
          intro: 'A broad Double Award paper across waves, forces, energy and electricity. Mix of multiple-choice, calculation and explanation.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'Which row correctly describes how thermal energy travels through a vacuum?',
              options: [
                { l: 'A', t: 'conduction' },
                { l: 'B', t: 'convection' },
                { l: 'C', t: 'radiation' },
                { l: 'D', t: 'evaporation' }
              ],
              answer: 'C',
              explain: 'Radiation is carried by infrared electromagnetic waves, which need no particles — so it is the only method that works through a vacuum (e.g. the Sun heating the Earth). Conduction and convection both need particles.'
            },
            {
              n: 2, marks: 1, type: 'mcq',
              stem: 'A current of 2 A flows for 30 s. How much charge passes?',
              options: [
                { l: 'A', t: '15 C' },
                { l: 'B', t: '32 C' },
                { l: 'C', t: '60 C' },
                { l: 'D', t: '600 C' }
              ],
              answer: 'C',
              explain: 'Q = I × t = 2 × 30 = 60 C. A common slip is to divide (30 ÷ 2 = 15) — always check the equation Q = It.'
            },
            {
              n: 3, marks: 5, type: 'struct',
              stem: 'A cyclist travels along a straight road.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking average speed, distance and time.', scheme: ['average speed = distance moved ÷ time taken (1)'] },
                { l: '(b)', marks: 2, prompt: 'The cyclist travels 450 m in 30 s. Calculate the average speed. Give the unit.', calc: true, scheme: ['450 ÷ 30 (1)', '= 15 m/s (1) — mark for value + correct unit'] },
                { l: '(c)', marks: 2, prompt: 'Explain the difference between speed and velocity.', scheme: ['speed is how fast an object moves / a scalar (1)', 'velocity is speed in a stated direction / a vector (1)'] }
              ]
            },
            {
              n: 4, marks: 5, type: 'struct',
              stem: 'A sound wave travels through air.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking wave speed, frequency and wavelength.', scheme: ['wave speed = frequency × wavelength (v = f λ) (1)'] },
                { l: '(b)', marks: 2, prompt: 'A sound wave has frequency 170 Hz and wavelength 2.0 m. Calculate its speed.', calc: true, scheme: ['v = f λ = 170 × 2.0 (1)', '= 340 m/s (1)'] },
                { l: '(c)', marks: 2, prompt: 'Sound is a longitudinal wave. Describe the motion of the particles in a longitudinal wave.', scheme: ['the particles vibrate/oscillate (1)', 'parallel to the direction of energy transfer / wave travel (1)'] }
              ]
            },
            {
              n: 5, marks: 4, type: 'struct',
              stem: 'A 2.0 kg block of aluminium is heated. The specific heat capacity of aluminium is 900 J/kg°C.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking change in thermal energy, mass, specific heat capacity and temperature change.', scheme: ['ΔQ = m × c × ΔT (1)'] },
                { l: '(b)', marks: 3, prompt: 'The block is heated from 20°C to 70°C. Calculate the thermal energy supplied.', calc: true, scheme: ['ΔT = 70 − 20 = 50 °C (1)', 'ΔQ = 2.0 × 900 × 50 (1)', '= 90 000 J (90 kJ) (1)'] }
              ]
            },
            {
              n: 6, marks: 6, type: 'struct',
              stem: 'A house loses heat in winter.',
              parts: [
                { l: '*', marks: 6, prompt: 'Explain how loft insulation, double glazing and a shiny foil layer behind a radiator each reduce heat loss from a house. Refer to conduction, convection and radiation in your answer.', scheme: [
                  'Loft insulation traps air; air is a poor conductor → reduces conduction (1); trapped air cannot circulate → reduces convection (1)',
                  'Double glazing has trapped air/vacuum between two panes → reduces conduction through the window (1)',
                  'Shiny foil reflects infrared radiation back into the room (1)',
                  'Reduces energy transferred from hot inside to cold outside (1)',
                  'Clear, logical structure using the three correct terms (1)'
                ] }
              ]
            }
          ]
        },

        /* ---------------- PHYSICS MOCK 2 — Double ---------------- */
        {
          id: 'p2', name: 'Physics Paper 2', tier: 'Double', timeMin: 60,
          intro: 'Double Award paper focused on forces, motion, electricity and the electromagnetic spectrum.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'Which is the correct unit for force?',
              options: [
                { l: 'A', t: 'joule' }, { l: 'B', t: 'watt' }, { l: 'C', t: 'newton' }, { l: 'D', t: 'pascal' }
              ],
              answer: 'C',
              explain: 'Force is measured in newtons (N). Joule = energy, watt = power, pascal = pressure.'
            },
            {
              n: 2, marks: 1, type: 'mcq',
              stem: 'Which electromagnetic wave has the longest wavelength?',
              options: [
                { l: 'A', t: 'gamma rays' }, { l: 'B', t: 'ultraviolet' }, { l: 'C', t: 'visible light' }, { l: 'D', t: 'radio waves' }
              ],
              answer: 'D',
              explain: 'Order of increasing wavelength: gamma → X-ray → UV → visible → infrared → microwave → radio. Radio waves have the longest wavelength (and lowest frequency).'
            },
            {
              n: 3, marks: 6, type: 'struct',
              stem: 'A car of mass 1200 kg accelerates along a flat road.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State Newton’s second law as an equation.', scheme: ['force = mass × acceleration (F = m a) (1)'] },
                { l: '(b)', marks: 2, prompt: 'The resultant force on the car is 3600 N. Calculate its acceleration.', calc: true, scheme: ['a = F ÷ m = 3600 ÷ 1200 (1)', '= 3 m/s² (1)'] },
                { l: '(c)', marks: 3, prompt: 'The driver brakes. Explain, using the idea of forces, why the car slows down and eventually stops.', scheme: ['braking provides a resultant force (1)', 'acting in the opposite direction to motion / backwards (1)', 'this decelerates the car until velocity = 0 (1)'] }
              ]
            },
            {
              n: 4, marks: 4, type: 'struct',
              stem: 'A student investigates how the current through a fixed resistor depends on the voltage across it.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking voltage, current and resistance.', scheme: ['voltage = current × resistance (V = I R) (1)'] },
                { l: '(b)', marks: 2, prompt: 'The voltage is 6 V and the current is 0.5 A. Calculate the resistance.', calc: true, scheme: ['R = V ÷ I = 6 ÷ 0.5 (1)', '= 12 Ω (1)'] },
                { l: '(c)', marks: 1, prompt: 'State what happens to the current if the resistance is increased while the voltage stays the same.', scheme: ['the current decreases (1)'] }
              ]
            },
            {
              n: 5, marks: 4, type: 'struct',
              stem: 'A skydiver jumps from a plane and eventually reaches terminal velocity.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking weight, mass and gravitational field strength.', scheme: ['weight = mass × gravitational field strength (W = m g) (1)'] },
                { l: '(b)', marks: 3, prompt: 'Explain why the skydiver reaches a terminal velocity.', scheme: ['as speed increases, air resistance / drag increases (1)', 'until air resistance equals weight (1)', 'resultant force = 0, so no acceleration → constant (terminal) velocity (1)'] }
              ]
            },
            {
              n: 6, marks: 3, type: 'struct',
              stem: 'Electromagnetic waves have many uses.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Give one use of microwaves.', scheme: ['cooking food / mobile phone or satellite communication (1)'] },
                { l: '(b)', marks: 1, prompt: 'Give one use of infrared radiation.', scheme: ['thermal imaging / remote controls / grills/heaters / optical fibres (1)'] },
                { l: '(c)', marks: 1, prompt: 'State one harmful effect of over-exposure to ultraviolet radiation.', scheme: ['skin cancer / damage to skin cells / eye damage (1)'] }
              ]
            }
          ]
        },

        /* ---------------- PHYSICS MOCK 3 — Triple ---------------- */
        {
          id: 'p3', name: 'Physics Paper 3', tier: 'Triple', timeMin: 70,
          intro: 'Triple-tier paper. Includes momentum, the oscilloscope, total internal reflection and harder calculations.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'The momentum of an object is calculated using:',
              options: [
                { l: 'A', t: 'mass × acceleration' }, { l: 'B', t: 'mass × velocity' }, { l: 'C', t: 'force × time' }, { l: 'D', t: 'mass ÷ velocity' }
              ],
              answer: 'B',
              explain: 'Momentum p = mass × velocity (kg m/s). Note force × time gives the change in momentum (impulse), not momentum itself.'
            },
            {
              n: 2, marks: 5, type: 'struct',
              stem: 'Two trolleys collide and stick together. Trolley A (mass 2 kg) moves at 3 m/s toward stationary trolley B (mass 1 kg).',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the principle of conservation of momentum.', scheme: ['(in a closed system) total momentum before = total momentum after (a collision) (1)'] },
                { l: '(b)', marks: 3, prompt: 'Calculate the velocity of the combined trolleys immediately after the collision.', calc: true, scheme: ['momentum before = 2 × 3 + 1 × 0 = 6 kg m/s (1)', 'after: (2 + 1) × v = 6 (1)', 'v = 6 ÷ 3 = 2 m/s (1)'] },
                { l: '(c)', marks: 1, prompt: 'State Newton’s third law.', scheme: ['for every action there is an equal and opposite reaction / forces act in pairs, equal in size, opposite in direction (1)'] }
              ]
            },
            {
              n: 3, marks: 6, type: 'struct',
              stem: 'A student uses an oscilloscope to display a sound wave. The trace shows 2 complete waves across a screen, and the time base is set so each complete wave takes 0.005 s.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define the time period of a wave.', scheme: ['the time taken for one complete wave/oscillation (to pass a point) (1)'] },
                { l: '(b)', marks: 3, prompt: 'Calculate the frequency of the sound wave.', calc: true, scheme: ['f = 1 ÷ T (1)', 'f = 1 ÷ 0.005 (1)', '= 200 Hz (1)'] },
                { l: '(c)', marks: 2, prompt: 'The student now produces a sound of the same loudness but lower pitch. Describe how the trace would change.', scheme: ['same amplitude (same loudness) (1)', 'fewer waves on screen / longer wavelength / lower frequency (lower pitch) (1)'] }
              ]
            },
            {
              n: 4, marks: 6, type: 'struct',
              stem: 'Light travels from glass into air. The refractive index of the glass is 1.5.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking critical angle and refractive index.', scheme: ['sin c = 1 ÷ n (1)'] },
                { l: '(b)', marks: 2, prompt: 'Calculate the critical angle for the glass.', calc: true, scheme: ['sin c = 1 ÷ 1.5 = 0.667 (1)', 'c = 41.8° ≈ 42° (1)'] },
                { l: '(c)', marks: 3, prompt: 'Explain what happens to a ray of light that hits the glass-air boundary at an angle greater than the critical angle, and name one use of this effect.', scheme: ['total internal reflection occurs (1)', 'the ray is reflected back into the glass (no light refracts out) (1)', 'use: optical fibres / endoscopes / reflecting prisms in binoculars (1)'] }
              ]
            },
            {
              n: 5, marks: 4, type: 'struct',
              stem: 'A car and a lorry travelling at the same speed brake to a stop.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State what is meant by the stopping distance of a vehicle.', scheme: ['thinking distance + braking distance (1)'] },
                { l: '(b)', marks: 2, prompt: 'Give two factors that increase the braking distance.', scheme: ['higher speed (1)', 'wet/icy road, worn tyres/brakes, greater mass (any 1 more) (1)'] },
                { l: '(c)', marks: 1, prompt: 'Explain how a crumple zone uses the idea of momentum to reduce injury.', scheme: ['it increases the time of the collision, reducing the force (F = Δp ÷ t) (1)'] }
              ]
            }
          ]
        },

        /* ---------------- PHYSICS MOCK 4 — Mixed ---------------- */
        {
          id: 'p4', name: 'Physics Paper 4', tier: 'Mixed', timeMin: 70,
          intro: 'Mixed Double + Triple challenge paper spanning the whole course.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'Which surface is the best emitter of infrared radiation?',
              options: [
                { l: 'A', t: 'shiny silver' }, { l: 'B', t: 'shiny white' }, { l: 'C', t: 'dull black' }, { l: 'D', t: 'shiny black' }
              ],
              answer: 'C',
              explain: 'Dull (matt) black surfaces are the best emitters AND the best absorbers of infrared. Shiny silver surfaces are the best reflectors and poorest emitters.'
            },
            {
              n: 2, marks: 1, type: 'mcq',
              stem: 'Two resistors of 4 Ω and 6 Ω are connected in series. What is the total resistance?',
              options: [
                { l: 'A', t: '2.4 Ω' }, { l: 'B', t: '5 Ω' }, { l: 'C', t: '10 Ω' }, { l: 'D', t: '24 Ω' }
              ],
              answer: 'C',
              explain: 'In series, resistances simply add: 4 + 6 = 10 Ω. (The 2.4 Ω answer would be for the same resistors in parallel.)'
            },
            {
              n: 3, marks: 5, type: 'struct',
              stem: 'A ball is dropped and falls freely. Take g = 10 m/s².',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking final speed, initial speed, acceleration and distance: v² = u² + 2as. Identify what u is.', scheme: ['u is the initial speed/velocity (1)'] },
                { l: '(b)', marks: 3, prompt: 'The ball is dropped from rest and falls 5 m. Calculate its speed just before it hits the ground.', calc: true, scheme: ['v² = u² + 2as = 0 + 2 × 10 × 5 (1)', 'v² = 100 (1)', 'v = 10 m/s (1)'] },
                { l: '(c)', marks: 1, prompt: 'State the energy transfer that takes place as the ball falls.', scheme: ['gravitational potential energy → kinetic energy (1)'] }
              ]
            },
            {
              n: 4, marks: 4, type: 'struct',
              stem: 'A student charges a balloon by rubbing it on a jumper. The balloon then sticks to a wall.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Explain, in terms of electrons, how the balloon becomes negatively charged.', scheme: ['electrons are transferred from the jumper to the balloon (1)', 'the balloon gains electrons so becomes negatively charged (1)'] },
                { l: '(b)', marks: 1, prompt: 'State the rule about the forces between like and unlike charges.', scheme: ['like charges repel, unlike charges attract (1)'] },
                { l: '(c)', marks: 1, prompt: 'Give one danger of static electricity.', scheme: ['sparks when refuelling aircraft/tankers can ignite fuel / electric shock (1)'] }
              ]
            },
            {
              n: 5, marks: 4, type: 'struct',
              stem: 'A wave is sent along a rope.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'A rope wave has frequency 4 Hz and wavelength 0.5 m. Calculate the wave speed.', calc: true, scheme: ['v = f λ = 4 × 0.5 (1)', '= 2 m/s (1)'] },
                { l: '(b)', marks: 2, prompt: 'State two differences between a transverse and a longitudinal wave.', scheme: ['transverse: vibrations perpendicular to wave travel; longitudinal: parallel (1)', 'example: light/water waves are transverse; sound is longitudinal (1)'] }
              ]
            },
            {
              n: 6, marks: 6, type: 'struct',
              stem: 'A student designs an experiment to investigate how the rate of cooling of water depends on the colour of the container.',
              parts: [
                { l: '*', marks: 6, prompt: 'Describe a method the student could use, including the variables they must control and how they would make it a fair test.', scheme: [
                  'use identical containers (same size/shape/material) of different colours (1)',
                  'fill each with the same volume of water at the same starting temperature (1)',
                  'measure temperature with a thermometer/data logger at regular time intervals (1)',
                  'control variables: room temperature, volume, starting temperature, surface area (any 1) (1)',
                  'plot temperature against time / compare how fast each cools (1)',
                  'expected result: dull/dark surfaces cool fastest as they emit infrared best (1)'
                ] }
              ]
            }
          ]
        }
      ]
    },

    /* ===================================================================
       CHEMISTRY
       =================================================================== */
    {
      id: 'chemistry', name: 'Chemistry', color: '#16a085', soft: '#dff3ee',
      tests: [
        /* ---------------- CHEMISTRY MOCK 1 — Double ---------------- */
        {
          id: 'c1', name: 'Chemistry Paper 1', tier: 'Double', timeMin: 60,
          intro: 'Double Award paper covering atomic structure, bonding, separation techniques and crude oil.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'What is the relative charge of a neutron?',
              options: [ { l: 'A', t: '−1' }, { l: 'B', t: '0' }, { l: 'C', t: '+1' }, { l: 'D', t: '+2' } ],
              answer: 'B',
              explain: 'Neutrons are neutral (charge 0). Protons are +1, electrons are −1. Relative masses: proton 1, neutron 1, electron ≈ 1/1840 (negligible).'
            },
            {
              n: 2, marks: 1, type: 'mcq',
              stem: 'Which technique would best separate pure water from salty water?',
              options: [ { l: 'A', t: 'filtration' }, { l: 'B', t: 'chromatography' }, { l: 'C', t: 'simple distillation' }, { l: 'D', t: 'crystallisation' } ],
              answer: 'C',
              explain: 'Simple distillation evaporates then condenses the water, leaving the dissolved salt behind. Filtration only removes insoluble solids; crystallisation recovers the salt, not the water.'
            },
            {
              n: 3, marks: 6, type: 'struct',
              stem: 'Chlorine has two isotopes, chlorine-35 and chlorine-37.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Explain, in terms of sub-atomic particles, what is meant by isotopes.', scheme: ['atoms of the same element with the same number of protons (1)', 'but a different number of neutrons (1)'] },
                { l: '(b)', marks: 3, prompt: 'A sample of chlorine is 75% chlorine-35 and 25% chlorine-37. Calculate the relative atomic mass. Give your answer to one decimal place.', calc: true, scheme: ['(75 ÷ 100 × 35) + (25 ÷ 100 × 37) (1)', '= 26.25 + 9.25 (1)', '= 35.5 (1)'] },
                { l: '(c)', marks: 1, prompt: 'Give the electronic configuration of a chlorine atom (17 electrons).', scheme: ['2,8,7 (1)'] }
              ]
            },
            {
              n: 4, marks: 4, type: 'struct',
              stem: 'Sodium chloride (NaCl) is an ionic compound.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define ionic bonding.', scheme: ['the (strong) electrostatic attraction between oppositely charged ions (1)'] },
                { l: '(b)', marks: 2, prompt: 'Describe what happens to electrons when sodium reacts with chlorine to form NaCl.', scheme: ['sodium loses 1 electron (to form Na⁺) (1)', 'chlorine gains 1 electron (to form Cl⁻) (1)'] },
                { l: '(c)', marks: 1, prompt: 'Explain why solid sodium chloride does not conduct electricity, but molten sodium chloride does.', scheme: ['in the solid the ions are fixed in a lattice; when molten the ions are free to move and carry charge (1)'] }
              ]
            },
            {
              n: 5, marks: 4, type: 'struct',
              stem: 'Crude oil is separated into useful fractions.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State what a hydrocarbon is.', scheme: ['a compound containing only hydrogen and carbon (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the process used to separate crude oil into fractions.', scheme: ['fractional distillation (1)'] },
                { l: '(c)', marks: 2, prompt: 'Describe how the boiling point and viscosity of the fractions change as you move down the fractionating column (from top to bottom).', scheme: ['boiling point increases down the column (1)', 'viscosity increases (fractions get thicker / less runny) (1)'] }
              ]
            },
            {
              n: 6, marks: 6, type: 'struct',
              stem: 'Diamond and graphite are both forms (allotropes) of carbon.',
              parts: [
                { l: '*', marks: 6, prompt: 'Explain, in terms of structure and bonding, why diamond is very hard with a high melting point, while graphite is soft and conducts electricity.', scheme: [
                  'both are giant covalent structures with strong covalent bonds (1)',
                  'diamond: each carbon bonded to 4 others (1) → rigid 3D lattice, very hard (1)',
                  'high melting point: many strong covalent bonds need lots of energy to break (1)',
                  'graphite: each carbon bonded to 3 others, arranged in layers that can slide (soft) (1)',
                  'graphite has free/delocalised electrons (one per atom) that carry charge → conducts (1)'
                ] }
              ]
            }
          ]
        },

        /* ---------------- CHEMISTRY MOCK 2 — Double ---------------- */
        {
          id: 'c2', name: 'Chemistry Paper 2', tier: 'Double', timeMin: 60,
          intro: 'Double Award paper on the mole, Group 1 chemistry, chromatography and combustion.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'Which gas relights a glowing splint?',
              options: [ { l: 'A', t: 'hydrogen' }, { l: 'B', t: 'carbon dioxide' }, { l: 'C', t: 'oxygen' }, { l: 'D', t: 'chlorine' } ],
              answer: 'C',
              explain: 'Oxygen relights a glowing splint. Hydrogen gives a squeaky pop with a lighted splint; carbon dioxide turns limewater milky; chlorine bleaches damp litmus.'
            },
            {
              n: 2, marks: 1, type: 'mcq',
              stem: 'A pure substance is heated. How does it melt?',
              options: [ { l: 'A', t: 'over a range of temperatures' }, { l: 'B', t: 'at one sharp temperature' }, { l: 'C', t: 'it does not melt' }, { l: 'D', t: 'only when mixed' } ],
              answer: 'B',
              explain: 'A pure substance has a sharp, fixed melting point. A mixture melts (and boils) over a range of temperatures — a useful test for purity.'
            },
            {
              n: 3, marks: 4, type: 'struct',
              stem: 'The mole is the unit for amount of substance. (Ar: H = 1, O = 16)',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the value of the Avogadro constant.', scheme: ['6.02 × 10²³ (per mole) (1)'] },
                { l: '(b)', marks: 1, prompt: 'Calculate the relative formula mass (Mr) of water, H₂O.', calc: true, scheme: ['(2 × 1) + 16 = 18 (1)'] },
                { l: '(c)', marks: 2, prompt: 'Calculate the number of moles in 36 g of water.', calc: true, scheme: ['moles = mass ÷ Mr = 36 ÷ 18 (1)', '= 2 mol (1)'] }
              ]
            },
            {
              n: 4, marks: 5, type: 'struct',
              stem: 'Lithium, sodium and potassium are Group 1 metals that react with water.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the trend in reactivity going down Group 1.', scheme: ['reactivity increases down the group (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain this trend in terms of electronic configuration.', scheme: ['the outer electron is further from the nucleus / more shielded (1)', 'so it is lost more easily (1)'] },
                { l: '(c)', marks: 2, prompt: 'Write the word equation for the reaction of sodium with water.', scheme: ['sodium + water → sodium hydroxide + hydrogen (1 for products, 1 for fully correct equation) (2)'] }
              ]
            },
            {
              n: 5, marks: 4, type: 'struct',
              stem: 'A student uses paper chromatography to analyse a food colouring. A spot travels 6 cm while the solvent front travels 8 cm.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Calculate the Rf value of the spot.', calc: true, scheme: ['Rf = distance moved by spot ÷ distance moved by solvent = 6 ÷ 8 (1)', '= 0.75 (1)'] },
                { l: '(b)', marks: 2, prompt: 'The food colouring produced three spots. Explain what this tells you about the colouring.', scheme: ['it is a mixture (not pure) (1)', 'it contains (at least) three different substances/dyes (1)'] }
              ]
            },
            {
              n: 6, marks: 4, type: 'struct',
              stem: 'Hydrocarbon fuels burn in air.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name the two products of the complete combustion of a hydrocarbon.', scheme: ['carbon dioxide and water (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the toxic gas produced by incomplete combustion.', scheme: ['carbon monoxide (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain why carbon monoxide is poisonous.', scheme: ['it binds to haemoglobin in red blood cells (1)', 'reducing the blood’s ability to carry oxygen (1)'] }
              ]
            }
          ]
        },

        /* ---------------- CHEMISTRY MOCK 3 — Triple ---------------- */
        {
          id: 'c3', name: 'Chemistry Paper 3', tier: 'Triple', timeMin: 70,
          intro: 'Triple-tier paper: empirical formulae, alkenes, fullerenes and Group 7 displacement.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'Which is the functional group found in all alkenes?',
              options: [ { l: 'A', t: 'C–C single bond' }, { l: 'B', t: 'C=C double bond' }, { l: 'C', t: '–OH' }, { l: 'D', t: '–COOH' } ],
              answer: 'B',
              explain: 'Alkenes contain a C=C double bond, which makes them unsaturated and more reactive than alkanes. This is why they decolourise bromine water.'
            },
            {
              n: 2, marks: 4, type: 'struct',
              stem: 'A 4.0 g sample of magnesium is burned and forms 6.67 g of magnesium oxide. (Ar: Mg = 24, O = 16)',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Calculate the mass of oxygen that combined with the magnesium.', calc: true, scheme: ['6.67 − 4.0 = 2.67 g (1)'] },
                { l: '(b)', marks: 3, prompt: 'Calculate the empirical formula of magnesium oxide.', calc: true, scheme: ['moles Mg = 4.0 ÷ 24 = 0.167; moles O = 2.67 ÷ 16 = 0.167 (1)', 'ratio Mg : O = 0.167 : 0.167 = 1 : 1 (1)', 'empirical formula = MgO (1)'] }
              ]
            },
            {
              n: 3, marks: 5, type: 'struct',
              stem: 'Ethene is an alkene with the formula C₂H₄.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Explain why ethene is described as unsaturated.', scheme: ['it contains a C=C double bond (1)'] },
                { l: '(b)', marks: 2, prompt: 'Describe the test for an alkene and the result.', scheme: ['add bromine water (1)', 'it changes from orange/brown to colourless (decolourises) (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain why long-chain alkanes are cracked.', scheme: ['there is more supply of long-chain than demand (1)', 'cracking produces more useful shorter-chain alkanes and alkenes (e.g. for fuels/polymers) (1)'] }
              ]
            },
            {
              n: 4, marks: 4, type: 'struct',
              stem: 'C₆₀ fullerene is a molecule made of 60 carbon atoms. (Avogadro constant = 6.0 × 10²³)',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Calculate the number of carbon atoms in one mole of C₆₀ fullerene. Give your answer in standard form.', calc: true, scheme: ['60 × 6.0 × 10²³ (1)', '= 3.6 × 10²⁵ atoms (1)'] },
                { l: '(b)', marks: 2, prompt: 'C₆₀ is a simple molecular substance. Explain why it has a low melting point.', scheme: ['it has weak intermolecular forces between molecules (1)', 'only a little energy is needed to overcome them (1)'] }
              ]
            },
            {
              n: 5, marks: 5, type: 'struct',
              stem: 'Chlorine, bromine and iodine are Group 7 elements (halogens).',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the trend in reactivity going down Group 7.', scheme: ['reactivity decreases down the group (1)'] },
                { l: '(b)', marks: 2, prompt: 'Chlorine is added to potassium bromide solution. Predict what you would observe and name the type of reaction.', scheme: ['the solution turns orange/brown as bromine is displaced (1)', 'displacement reaction (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain why chlorine can displace bromine but iodine cannot displace bromine.', scheme: ['chlorine is more reactive than bromine, so it displaces it (1)', 'iodine is less reactive than bromine, so it cannot displace it (1)'] }
              ]
            }
          ]
        },

        /* ---------------- CHEMISTRY MOCK 4 — Mixed ---------------- */
        {
          id: 'c4', name: 'Chemistry Paper 4', tier: 'Mixed', timeMin: 70,
          intro: 'Mixed challenge paper: bonding, polymers, the periodic table and reacting masses.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'An element is in Group 6, Period 3 of the Periodic Table. How many electrons are in its outer shell?',
              options: [ { l: 'A', t: '2' }, { l: 'B', t: '3' }, { l: 'C', t: '6' }, { l: 'D', t: '8' } ],
              answer: 'C',
              explain: 'The group number (for main groups) equals the number of outer-shell electrons — Group 6 means 6 outer electrons. The period number tells you the number of occupied shells (3).'
            },
            {
              n: 2, marks: 1, type: 'mcq',
              stem: 'Why do the noble gases (Group 0) not react easily?',
              options: [ { l: 'A', t: 'they are very heavy' }, { l: 'B', t: 'they have a full outer shell of electrons' }, { l: 'C', t: 'they are metals' }, { l: 'D', t: 'they have no electrons' } ],
              answer: 'B',
              explain: 'Noble gases have a full (stable) outer shell, so they have no tendency to gain, lose or share electrons — making them very unreactive (inert).'
            },
            {
              n: 3, marks: 4, type: 'struct',
              stem: 'Poly(ethene) is made from the monomer ethene (C₂H₄).',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name the type of polymerisation used to make poly(ethene).', scheme: ['addition polymerisation (1)'] },
                { l: '(b)', marks: 1, prompt: 'State what happens to the C=C double bond when many ethene monomers join.', scheme: ['the double bond opens up / becomes a single bond, allowing monomers to join (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain two problems with disposing of addition polymers.', scheme: ['they are inert / do not biodegrade, so fill up landfill (1)', 'burning them releases toxic gases (1)'] }
              ]
            },
            {
              n: 4, marks: 4, type: 'struct',
              stem: 'Copper is a metal used in electrical wiring.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define metallic bonding.', scheme: ['the electrostatic attraction between metal cations (positive ions) and a sea of delocalised electrons (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain why metals conduct electricity.', scheme: ['they have free/delocalised electrons (1)', 'which can move and carry charge through the metal (1)'] },
                { l: '(c)', marks: 1, prompt: 'Explain why metals are malleable (can be hammered into shape).', scheme: ['the layers of (metal) ions can slide over each other (1)'] }
              ]
            },
            {
              n: 5, marks: 5, type: 'struct',
              stem: 'Copper(II) carbonate (CuCO₃) decomposes when heated. (Ar: Cu = 64, C = 12, O = 16)',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Write the word equation for the thermal decomposition of copper(II) carbonate.', scheme: ['copper(II) carbonate → copper(II) oxide + carbon dioxide (1)'] },
                { l: '(b)', marks: 2, prompt: 'Calculate the relative formula mass (Mr) of copper(II) carbonate, CuCO₃.', calc: true, scheme: ['64 + 12 + (3 × 16) (1)', '= 124 (1)'] },
                { l: '(c)', marks: 2, prompt: 'Describe the test for the gas given off and the positive result.', scheme: ['bubble the gas through limewater (1)', 'limewater turns milky/cloudy (1)'] }
              ]
            }
          ]
        }
      ]
    },

    /* ===================================================================
       BIOLOGY
       =================================================================== */
    {
      id: 'biology', name: 'Biology', color: '#27ae60', soft: '#e3f5ea',
      tests: [
        /* ---------------- BIOLOGY MOCK 1 — Double ---------------- */
        {
          id: 'b1', name: 'Biology Paper 1', tier: 'Double', timeMin: 60,
          intro: 'Double Award paper on cells, enzymes, transport and photosynthesis.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'Which organelle is the site of photosynthesis?',
              options: [ { l: 'A', t: 'nucleus' }, { l: 'B', t: 'mitochondrion' }, { l: 'C', t: 'chloroplast' }, { l: 'D', t: 'ribosome' } ],
              answer: 'C',
              explain: 'Chloroplasts contain chlorophyll and are the site of photosynthesis. Mitochondria are for respiration; ribosomes make proteins; the nucleus controls the cell.'
            },
            {
              n: 2, marks: 1, type: 'mcq',
              stem: 'Which solution is used to test for starch, and what is a positive result?',
              options: [ { l: 'A', t: 'Benedict’s — turns brick red' }, { l: 'B', t: 'iodine — turns blue-black' }, { l: 'C', t: 'biuret — turns purple' }, { l: 'D', t: 'ethanol — turns cloudy' } ],
              answer: 'B',
              explain: 'Iodine solution turns from orange-brown to blue-black with starch. Benedict’s tests for reducing sugars (brick red), biuret tests for protein (purple), the ethanol/emulsion test is for lipids.'
            },
            {
              n: 3, marks: 4, type: 'struct',
              stem: 'Plant and animal cells share some features but differ in others.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'State the function of (i) the nucleus and (ii) the mitochondria.', scheme: ['(i) controls the cell / contains genetic material (DNA) (1)', '(ii) site of (aerobic) respiration / releases energy (1)'] },
                { l: '(b)', marks: 2, prompt: 'Give two structures found in a plant cell that are NOT found in an animal cell.', scheme: ['cell wall (1)', 'chloroplast / (large permanent) vacuole (1)'] }
              ]
            },
            {
              n: 4, marks: 5, type: 'struct',
              stem: 'Enzymes are biological catalysts.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State what is meant by a catalyst.', scheme: ['a substance that speeds up a reaction without being used up (1)'] },
                { l: '(b)', marks: 3, prompt: 'Explain why an enzyme stops working when the temperature becomes too high.', scheme: ['high temperature changes the shape of the active site (1)', 'the enzyme becomes denatured (1)', 'the substrate no longer fits, so no enzyme-substrate complex forms (1)'] },
                { l: '(c)', marks: 1, prompt: 'State one other factor (besides temperature) that affects enzyme activity.', scheme: ['pH (or substrate concentration) (1)'] }
              ]
            },
            {
              n: 5, marks: 4, type: 'struct',
              stem: 'A student places potato cylinders into salt solutions of different concentrations.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Define osmosis.', scheme: ['the movement of water molecules (1)', 'from a dilute solution (high water potential) to a concentrated solution (low water potential) through a partially permeable membrane (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain what happens to the mass of a potato cylinder placed in pure water.', scheme: ['water moves into the cells by osmosis (1)', 'so the mass increases (1)'] }
              ]
            },
            {
              n: 6, marks: 6, type: 'struct',
              stem: 'Plants make food by photosynthesis.',
              parts: [
                { l: '*', marks: 6, prompt: 'Describe the process of photosynthesis (including a word equation) and explain two ways the leaf is adapted for it.', scheme: [
                  'word equation: carbon dioxide + water → (light/chlorophyll) → glucose + oxygen (1)',
                  'light energy is converted to chemical energy (in glucose) (1)',
                  'chlorophyll in chloroplasts absorbs light (1)',
                  'adaptation: broad/flat lamina → large surface area for light (1)',
                  'adaptation: thin → short diffusion distance / many stomata for gas exchange (1)',
                  'adaptation: network of veins (xylem/phloem) to transport water and glucose (1)'
                ] }
              ]
            }
          ]
        },

        /* ---------------- BIOLOGY MOCK 2 — Double ---------------- */
        {
          id: 'b2', name: 'Biology Paper 2', tier: 'Double', timeMin: 60,
          intro: 'Double Award paper on respiration, digestion, food chains and transport.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'Which are the products of aerobic respiration?',
              options: [ { l: 'A', t: 'glucose + oxygen' }, { l: 'B', t: 'carbon dioxide + water' }, { l: 'C', t: 'lactic acid only' }, { l: 'D', t: 'ethanol + carbon dioxide' } ],
              answer: 'B',
              explain: 'Aerobic respiration: glucose + oxygen → carbon dioxide + water (+ energy/ATP). Lactic acid is anaerobic respiration in animals; ethanol + CO₂ is anaerobic respiration in yeast/plants.'
            },
            {
              n: 2, marks: 1, type: 'mcq',
              stem: 'In a food chain, what name is given to the first organism (e.g. grass)?',
              options: [ { l: 'A', t: 'primary consumer' }, { l: 'B', t: 'producer' }, { l: 'C', t: 'decomposer' }, { l: 'D', t: 'predator' } ],
              answer: 'B',
              explain: 'Producers (usually green plants) make their own food by photosynthesis and start every food chain. A primary consumer is the herbivore that eats the producer.'
            },
            {
              n: 3, marks: 5, type: 'struct',
              stem: 'Digestive enzymes break down large food molecules.',
              parts: [
                { l: '(a)', marks: 3, prompt: 'Name the enzyme that digests each of: (i) starch, (ii) protein, (iii) lipids.', scheme: ['(i) amylase (1)', '(ii) protease (1)', '(iii) lipase (1)'] },
                { l: '(b)', marks: 2, prompt: 'Bile is released into the small intestine. State two functions of bile.', scheme: ['neutralises stomach acid (1)', 'emulsifies lipids/fats (increases surface area for lipase) (1)'] }
              ]
            },
            {
              n: 4, marks: 4, type: 'struct',
              stem: 'A food chain: grass → rabbit → fox.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the name given to the rabbit in this food chain.', scheme: ['primary consumer (or herbivore) (1)'] },
                { l: '(b)', marks: 3, prompt: 'Explain why only about 10% of energy is passed from one trophic level to the next.', scheme: ['energy is lost as heat from respiration (1)', 'energy lost in waste/faeces/urine (1)', 'not all of the organism is eaten / energy used for movement (1)'] }
              ]
            },
            {
              n: 5, marks: 4, type: 'struct',
              stem: 'Substances move into and out of cells in different ways.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Define diffusion.', scheme: ['the net movement of particles from a region of high concentration to a region of low concentration (1)', 'down a concentration gradient (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain how active transport is different from diffusion.', scheme: ['active transport moves substances against the concentration gradient (low to high) (1)', 'and it requires energy (from respiration) (1)'] }
              ]
            },
            {
              n: 6, marks: 4, type: 'struct',
              stem: 'A teacher uses Benedict’s solution to test four drinks (A, B, C, D) for glucose. Each is heated in a water bath at 80°C for five minutes.',
              context: '<table><tr><th>Drink</th><th>Colour after heating</th></tr><tr><td>A</td><td>blue</td></tr><tr><td>B</td><td>green</td></tr><tr><td>C</td><td>brick red</td></tr><tr><td>D</td><td>yellow</td></tr></table>',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Which drink contains the most glucose? Explain your choice.', scheme: ['C — it turned brick red, showing the most reducing sugar (1)'] },
                { l: '(b)', marks: 1, prompt: 'Which drink contains no glucose?', scheme: ['A — it stayed blue (1)'] },
                { l: '(c)', marks: 1, prompt: 'Give one variable the teacher should control to make this a fair test.', scheme: ['volume of drink / volume of Benedict’s / temperature / time heated (any 1) (1)'] },
                { l: '(d)', marks: 1, prompt: 'State why a water bath is used rather than heating directly with a flame.', scheme: ['to heat gently/evenly and safely / to control the temperature accurately (1)'] }
              ]
            }
          ]
        },

        /* ---------------- BIOLOGY MOCK 3 — Triple ---------------- */
        {
          id: 'b3', name: 'Biology Paper 3', tier: 'Triple', timeMin: 70,
          intro: 'Triple-tier paper: enzyme inhibitors with data, transpiration, the nitrogen cycle and fish farming.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'Which process moves water up the xylem from roots to leaves?',
              options: [ { l: 'A', t: 'transpiration' }, { l: 'B', t: 'translocation' }, { l: 'C', t: 'digestion' }, { l: 'D', t: 'respiration' } ],
              answer: 'A',
              explain: 'The transpiration stream pulls water up the xylem as water evaporates from the leaves. Translocation is the movement of sugars in the phloem.'
            },
            {
              n: 2, marks: 4, type: 'struct',
              stem: 'A drug company tests a lipase inhibitor. They measure the pH of two test tubes containing milk and lipase over 20 minutes — one with the inhibitor and one without.',
              context: '<table><tr><th>Time</th><th>pH (no inhibitor)</th><th>pH (with inhibitor)</th></tr><tr><td>start</td><td>8.0</td><td>8.0</td></tr><tr><td>20 min</td><td>5.5</td><td>7.4</td></tr></table>',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Explain why the pH falls in the tube without the inhibitor.', scheme: ['lipase breaks down fats/lipids into fatty acids (1)', 'the (fatty) acids lower the pH (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain why the pH falls less in the tube with the inhibitor.', scheme: ['the inhibitor blocks/binds to the lipase (1)', 'so fewer fatty acids are produced, pH falls less / stays higher (1)'] }
              ]
            },
            {
              n: 3, marks: 5, type: 'struct',
              stem: 'Water is lost from a plant by transpiration.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define transpiration.', scheme: ['the evaporation (and diffusion) of water from the surface of a plant / leaf (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the cells that control the opening and closing of stomata.', scheme: ['guard cells (1)'] },
                { l: '(c)', marks: 3, prompt: 'Explain how increasing the temperature increases the rate of transpiration.', scheme: ['higher temperature gives water molecules more kinetic energy (1)', 'water evaporates faster from the leaf cells (1)', 'so it diffuses out of the stomata more quickly (1)'] }
              ]
            },
            {
              n: 4, marks: 4, type: 'struct',
              stem: 'Nitrogen is recycled in ecosystems.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'State the role of (i) nitrogen-fixing bacteria and (ii) decomposers in the nitrogen cycle.', scheme: ['(i) convert nitrogen gas into nitrates/ammonia (usable forms) (1)', '(ii) break down dead organisms/waste, releasing ammonia (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain why farmers add nitrate fertiliser to their fields.', scheme: ['nitrates are needed by plants to make proteins/amino acids (for growth) (1)', 'this increases crop yield (1)'] }
              ]
            },
            {
              n: 5, marks: 5, type: 'struct',
              stem: 'Fish are farmed to provide a source of protein.',
              parts: [
                { l: '(a)', marks: 3, prompt: 'Describe three methods used to maximise the growth of farmed fish.', scheme: ['maintain good water quality / remove waste (1)', 'control predation (separate by size / remove predators) and disease (1)', 'control quality and frequency of feeding / use selective breeding (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain why fish are kept in separate tanks according to their size.', scheme: ['to reduce intraspecific predation (larger fish eating smaller ones) (1)', 'and reduce competition, so more survive/grow (1)'] }
              ]
            }
          ]
        },

        /* ---------------- BIOLOGY MOCK 4 — Mixed ---------------- */
        {
          id: 'b4', name: 'Biology Paper 4', tier: 'Mixed', timeMin: 70,
          intro: 'Mixed challenge paper: ecosystems with a data passage, the carbon cycle, the greenhouse effect and eutrophication.',
          questions: [
            {
              n: 1, marks: 1, type: 'mcq',
              stem: 'Which of these is a greenhouse gas?',
              options: [ { l: 'A', t: 'oxygen' }, { l: 'B', t: 'nitrogen' }, { l: 'C', t: 'methane' }, { l: 'D', t: 'hydrogen' } ],
              answer: 'C',
              explain: 'Methane, carbon dioxide, water vapour, nitrous oxide and CFCs are greenhouse gases. Oxygen and nitrogen make up most of the air but are NOT greenhouse gases.'
            },
            {
              n: 2, marks: 5, type: 'struct',
              stem: 'Read the passage: “A coral reef is an ecosystem. Tiny algae live inside the coral animals. The algae make food by photosynthesis and share some with the coral; the coral gives the algae a safe home. This is a mutualistic relationship.”',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State what is meant by the term ecosystem.', scheme: ['a community of organisms interacting with each other and their (non-living) environment (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain how the mutualistic relationship benefits both the algae and the coral.', scheme: ['the algae get a safe place to live / protection (and CO₂) (1)', 'the coral gets food/glucose (and oxygen) from the algae (1)'] },
                { l: '(c)', marks: 2, prompt: 'Suggest why coral grows best in shallow, clear water.', scheme: ['light can reach the algae (1)', 'so they can photosynthesise (faster) (1)'] }
              ]
            },
            {
              n: 3, marks: 4, type: 'struct',
              stem: 'Carbon is recycled through the carbon cycle.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Name the process that (i) removes carbon dioxide from the air and (ii) returns carbon dioxide to the air.', scheme: ['(i) photosynthesis (1)', '(ii) respiration (or combustion) (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain how decomposition returns carbon to the atmosphere.', scheme: ['decomposers/microorganisms break down dead organisms (1)', 'they respire, releasing carbon dioxide (1)'] }
              ]
            },
            {
              n: 4, marks: 4, type: 'struct',
              stem: 'Human activity is increasing the amount of greenhouse gases in the atmosphere.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Explain how an increase in greenhouse gases leads to global warming.', scheme: ['greenhouse gases absorb/trap (infrared) heat radiation (1)', 'less heat escapes to space, so the Earth’s temperature rises (enhanced greenhouse effect) (1)'] },
                { l: '(b)', marks: 2, prompt: 'Give two human activities that increase carbon dioxide in the atmosphere.', scheme: ['burning fossil fuels / combustion (1)', 'deforestation (less photosynthesis) (1)'] }
              ]
            },
            {
              n: 5, marks: 6, type: 'struct',
              stem: 'Fertiliser washed from fields into a river can cause eutrophication.',
              parts: [
                { l: '*', marks: 6, prompt: 'Describe the sequence of events in eutrophication and explain why it kills fish.', scheme: [
                  'nitrates/fertiliser leach/run off into the water (1)',
                  'algae grow rapidly → algal bloom (1)',
                  'the algae block light, so water plants below cannot photosynthesise and die (1)',
                  'decomposers/bacteria break down the dead plants and algae (1)',
                  'the decomposers respire and use up the dissolved oxygen (1)',
                  'fish and other organisms cannot respire and die (1)'
                ] }
              ]
            }
          ]
        }
      ]
    }
  ]
};
