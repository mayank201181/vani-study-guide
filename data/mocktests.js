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
            },
            {
              n: 7, marks: 1, type: 'mcq',
              stem: 'A lamp transfers 600 J of energy in 20 s. What is its power?',
              options: [ { l: 'A', t: '12 W' }, { l: 'B', t: '30 W' }, { l: 'C', t: '120 W' }, { l: 'D', t: '12 000 W' } ],
              answer: 'B',
              explain: 'Power = energy ÷ time = 600 ÷ 20 = 30 W. Power is the rate of energy transfer, measured in watts (joules per second).'
            },
            {
              n: 8, marks: 1, type: 'mcq',
              stem: 'An object has a mass of 200 g and a volume of 50 cm³. What is its density?',
              options: [ { l: 'A', t: '0.25 g/cm³' }, { l: 'B', t: '4 g/cm³' }, { l: 'C', t: '250 g/cm³' }, { l: 'D', t: '10 000 g/cm³' } ],
              answer: 'B',
              explain: 'Density = mass ÷ volume = 200 ÷ 50 = 4 g/cm³. Take care to divide mass by volume, not the other way round.'
            },
            {
              n: 9, marks: 4, type: 'struct',
              stem: 'A 2.0 kg ball is lifted onto a shelf 1.5 m high. Take g = 10 N/kg.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking change in gravitational potential energy, mass, gravitational field strength and height.', scheme: ['ΔGPE = m × g × h (1)'] },
                { l: '(b)', marks: 2, prompt: 'Calculate the gravitational potential energy gained by the ball.', calc: true, scheme: ['ΔGPE = 2.0 × 10 × 1.5 (1)', '= 30 J (1)'] },
                { l: '(c)', marks: 1, prompt: 'Name the energy store that increases as the ball is lifted.', scheme: ['gravitational potential energy store (1)'] }
              ]
            },
            {
              n: 10, marks: 4, type: 'struct',
              stem: 'A student measures the density of a metal block.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking density, mass and volume.', scheme: ['density = mass ÷ volume (1)'] },
                { l: '(b)', marks: 3, prompt: 'The block has a mass of 240 g and a volume of 30 cm³. Calculate its density. Give the unit.', calc: true, scheme: ['240 ÷ 30 (1)', '= 8 (1)', 'g/cm³ (1)'] }
              ]
            },
            {
              n: 11, marks: 4, type: 'struct',
              stem: 'A kettle is connected to the 230 V mains supply and draws a current of 8 A.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking electrical power, current and voltage.', scheme: ['electrical power = current × voltage (P = I V) (1)'] },
                { l: '(b)', marks: 2, prompt: 'Calculate the power of the kettle.', calc: true, scheme: ['P = 8 × 230 (1)', '= 1840 W (1)'] },
                { l: '(c)', marks: 1, prompt: 'State the equation linking energy transferred, power and time.', scheme: ['energy transferred = power × time (E = P t) (1)'] }
              ]
            },
            {
              n: 12, marks: 5, type: 'struct',
              stem: 'A student hangs masses on a steel spring and measures its extension.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State Hooke’s law.', scheme: ['the extension of a spring is directly proportional to the force applied (provided the limit of proportionality is not exceeded) (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the point beyond which a spring no longer obeys Hooke’s law.', scheme: ['the limit of proportionality (elastic limit) (1)'] },
                { l: '(c)', marks: 1, prompt: 'State the equation linking force, spring constant and extension.', scheme: ['force = spring constant × extension (F = k x) (1)'] },
                { l: '(d)', marks: 2, prompt: 'A force of 2.0 N produces an extension of 0.04 m. Calculate the spring constant.', calc: true, scheme: ['k = F ÷ x = 2.0 ÷ 0.04 (1)', '= 50 N/m (1)'] }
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
            },
            {
              n: 7, marks: 1, type: 'mcq',
              stem: 'Which of these quantities is a vector?',
              options: [ { l: 'A', t: 'mass' }, { l: 'B', t: 'temperature' }, { l: 'C', t: 'force' }, { l: 'D', t: 'energy' } ],
              answer: 'C',
              explain: 'A vector has both magnitude and direction. Force is a vector. Mass, temperature and energy are scalars — they have size only.'
            },
            {
              n: 8, marks: 1, type: 'mcq',
              stem: 'A step-up transformer is used in the National Grid to:',
              options: [ { l: 'A', t: 'increase the current' }, { l: 'B', t: 'increase the voltage' }, { l: 'C', t: 'decrease the voltage' }, { l: 'D', t: 'change AC into DC' } ],
              answer: 'B',
              explain: 'A step-up transformer increases the voltage for transmission. A higher voltage means a lower current, which reduces energy lost as heat in the cables.'
            },
            {
              n: 9, marks: 4, type: 'struct',
              stem: 'A filament lamp is connected in a circuit.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name the component used to vary the current in a circuit.', scheme: ['variable resistor (rheostat) (1)'] },
                { l: '(b)', marks: 1, prompt: 'State what happens to the resistance of a filament lamp as it gets hotter.', scheme: ['the resistance increases (1)'] },
                { l: '(c)', marks: 2, prompt: 'The lamp has a potential difference of 12 V across it and a current of 2 A. Calculate its power.', calc: true, scheme: ['P = I V = 2 × 12 (1)', '= 24 W (1)'] }
              ]
            },
            {
              n: 10, marks: 5, type: 'struct',
              stem: 'A car accelerates from rest to 20 m/s in 8 s, then travels at a constant 20 m/s.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking acceleration, change in velocity and time.', scheme: ['acceleration = change in velocity ÷ time taken (1)'] },
                { l: '(b)', marks: 2, prompt: 'Calculate the acceleration of the car.', calc: true, scheme: ['a = (20 − 0) ÷ 8 (1)', '= 2.5 m/s² (1)'] },
                { l: '(c)', marks: 2, prompt: 'While travelling at the constant 20 m/s, describe the shape of the line on a velocity–time graph, and calculate the distance travelled in 5 s.', scheme: ['horizontal/flat line (1)', 'distance = 20 × 5 = 100 m (1)'] }
              ]
            },
            {
              n: 11, marks: 4, type: 'struct',
              stem: 'A mains appliance is connected using a three-pin plug containing a fuse.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the purpose of the fuse.', scheme: ['it melts/breaks the circuit if the current gets too high (protecting the appliance/cable) (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the wire to which the fuse and switch should be connected.', scheme: ['the live wire (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain why the metal case of the appliance is connected to the earth wire.', scheme: ['if a fault makes the case live, current flows safely to earth (1)', 'this large current blows the fuse, preventing electric shock (1)'] }
              ]
            },
            {
              n: 12, marks: 4, type: 'struct',
              stem: 'A radio station broadcasts at a frequency of 1 × 10⁸ Hz. The speed of electromagnetic waves is 3 × 10⁸ m/s.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking wave speed, frequency and wavelength.', scheme: ['wave speed = frequency × wavelength (v = f λ) (1)'] },
                { l: '(b)', marks: 3, prompt: 'Calculate the wavelength of the radio waves. Give the unit.', calc: true, scheme: ['λ = v ÷ f = (3 × 10⁸) ÷ (1 × 10⁸) (1)', '= 3 (1)', 'm (1)'] }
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
            },
            {
              n: 6, marks: 1, type: 'mcq',
              stem: 'Which type of nuclear radiation is the most ionising?',
              options: [ { l: 'A', t: 'alpha' }, { l: 'B', t: 'beta' }, { l: 'C', t: 'gamma' }, { l: 'D', t: 'they are all equal' } ],
              answer: 'A',
              explain: 'Alpha particles are the most ionising but the least penetrating (stopped by paper). Gamma is the most penetrating but least ionising.'
            },
            {
              n: 7, marks: 5, type: 'struct',
              stem: 'A radioactive isotope has a half-life of 6 hours. A fresh sample has an activity of 800 Bq.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define the term half-life.', scheme: ['the time taken for half the (undecayed) nuclei to decay / for the activity to halve (1)'] },
                { l: '(b)', marks: 2, prompt: 'Calculate the activity of the sample after 12 hours.', calc: true, scheme: ['12 hours = 2 half-lives (1)', '800 → 400 → 200, so 200 Bq (1)'] },
                { l: '(c)', marks: 2, prompt: 'State what an alpha particle and a beta particle are.', scheme: ['alpha: 2 protons and 2 neutrons / a helium nucleus (1)', 'beta: a fast-moving electron (emitted from the nucleus) (1)'] }
              ]
            },
            {
              n: 8, marks: 5, type: 'struct',
              stem: 'A car of mass 800 kg travels along a road at 20 m/s.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking kinetic energy, mass and speed.', scheme: ['kinetic energy = ½ × mass × speed² (KE = ½ m v²) (1)'] },
                { l: '(b)', marks: 2, prompt: 'Calculate the kinetic energy of the car.', calc: true, scheme: ['KE = ½ × 800 × 20² (1)', '= 160 000 J (160 kJ) (1)'] },
                { l: '(c)', marks: 2, prompt: 'The car’s speed doubles. Explain the effect this has on the braking distance.', scheme: ['kinetic energy is proportional to speed², so doubling the speed gives 4× the KE (1)', 'the brakes must do 4× the work, so the braking distance increases by a factor of 4 (1)'] }
              ]
            },
            {
              n: 9, marks: 5, type: 'struct',
              stem: 'A transformer has 200 turns on its primary coil and 50 turns on its secondary coil. The primary voltage is 230 V.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the transformer equation linking the voltages and the numbers of turns.', scheme: ['Vp ÷ Vs = Np ÷ Ns (1)'] },
                { l: '(b)', marks: 2, prompt: 'Calculate the secondary (output) voltage.', calc: true, scheme: ['230 ÷ Vs = 200 ÷ 50 (1)', 'Vs = 57.5 V (1)'] },
                { l: '(c)', marks: 1, prompt: 'State whether this is a step-up or a step-down transformer.', scheme: ['step-down (1)'] },
                { l: '(d)', marks: 1, prompt: 'State the assumption made about the transformer in this calculation.', scheme: ['that the transformer is 100% efficient (1)'] }
              ]
            },
            {
              n: 10, marks: 5, type: 'struct',
              stem: 'A fixed mass of gas is sealed in a rigid container and then heated.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State what the temperature of a gas measures, in terms of its particles.', scheme: ['the average kinetic energy of the particles (1)'] },
                { l: '(b)', marks: 3, prompt: 'Explain, in terms of particles, why the pressure of the gas increases as it is heated at constant volume.', scheme: ['the particles gain kinetic energy and move faster (1)', 'they collide with the container walls more often and with greater force (1)', 'so the force per unit area (pressure) increases (1)'] },
                { l: '(c)', marks: 1, prompt: 'State the SI unit of pressure.', scheme: ['pascal (Pa) (1)'] }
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
            },
            {
              n: 7, marks: 1, type: 'mcq',
              stem: 'An appliance has a power input of 500 W and is 80% efficient. What is its useful power output?',
              options: [ { l: 'A', t: '100 W' }, { l: 'B', t: '400 W' }, { l: 'C', t: '580 W' }, { l: 'D', t: '625 W' } ],
              answer: 'B',
              explain: 'Useful output = efficiency × input = 0.80 × 500 = 400 W. The remaining 100 W is wasted, usually as heat.'
            },
            {
              n: 8, marks: 1, type: 'mcq',
              stem: 'Which type of nuclear radiation has the greatest penetrating power?',
              options: [ { l: 'A', t: 'alpha' }, { l: 'B', t: 'beta' }, { l: 'C', t: 'gamma' }, { l: 'D', t: 'they are all equal' } ],
              answer: 'C',
              explain: 'Gamma rays are the most penetrating (only reduced by thick lead or concrete). Alpha is stopped by paper and beta by a few mm of aluminium.'
            },
            {
              n: 9, marks: 5, type: 'struct',
              stem: 'A uniform beam is balanced on a pivot.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking the moment of a force, the force and the distance.', scheme: ['moment = force × perpendicular distance from the pivot (1)'] },
                { l: '(b)', marks: 1, prompt: 'State the principle of moments for a balanced object.', scheme: ['total clockwise moment = total anticlockwise moment (about the pivot) (1)'] },
                { l: '(c)', marks: 3, prompt: 'A 30 N force acts 2.0 m from the pivot on one side. A second force acts 1.5 m from the pivot on the other side to keep the beam balanced. Calculate this second force.', calc: true, scheme: ['for balance: 30 × 2.0 = F × 1.5 (1)', 'F = 60 ÷ 1.5 (1)', '= 40 N (1)'] }
              ]
            },
            {
              n: 10, marks: 4, type: 'struct',
              stem: 'A box rests on the floor.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking pressure, force and area.', scheme: ['pressure = force ÷ area (1)'] },
                { l: '(b)', marks: 3, prompt: 'The box has a weight of 600 N and its base has an area of 1.5 m². Calculate the pressure it exerts on the floor. Give the unit.', calc: true, scheme: ['600 ÷ 1.5 (1)', '= 400 (1)', 'Pa (N/m²) (1)'] }
              ]
            },
            {
              n: 11, marks: 4, type: 'struct',
              stem: 'A bar magnet is moved into a coil of wire connected to a sensitive voltmeter.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name the effect that causes a voltage to be induced in the coil.', scheme: ['electromagnetic induction (1)'] },
                { l: '(b)', marks: 2, prompt: 'State two ways the size of the induced voltage could be increased.', scheme: ['move the magnet faster (1)', 'use more turns on the coil / use a stronger magnet (1)'] },
                { l: '(c)', marks: 1, prompt: 'Name one device that makes use of this effect.', scheme: ['generator / dynamo / microphone (1)'] }
              ]
            },
            {
              n: 12, marks: 6, type: 'struct',
              stem: 'Electricity can be generated by burning fossil fuels or by using wind turbines.',
              parts: [
                { l: '*', marks: 6, prompt: 'Compare generating electricity using fossil fuels with using wind power. In your answer refer to reliability and environmental impact.', scheme: [
                  'fossil fuels are reliable / can supply electricity on demand (1)',
                  'burning fossil fuels releases carbon dioxide → enhanced greenhouse effect / global warming (1)',
                  'fossil fuels are non-renewable / will run out (1)',
                  'wind is renewable and produces no carbon dioxide while generating (1)',
                  'wind is unreliable / intermittent — only generates when it is windy (1)',
                  'balanced conclusion, e.g. wind has low running cost but visual/noise impact (1)'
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
            },
            {
              n: 7, marks: 1, type: 'mcq',
              stem: 'What is the maximum number of electrons that can occupy the first (innermost) electron shell?',
              options: [ { l: 'A', t: '1' }, { l: 'B', t: '2' }, { l: 'C', t: '8' }, { l: 'D', t: '18' } ],
              answer: 'B',
              explain: 'The first shell holds a maximum of 2 electrons; the second and third shells hold up to 8 (at IGCSE). This gives configurations like 2,8,8.'
            },
            {
              n: 8, marks: 1, type: 'mcq',
              stem: 'Which separation technique relies on the different solubilities of coloured substances?',
              options: [ { l: 'A', t: 'filtration' }, { l: 'B', t: 'simple distillation' }, { l: 'C', t: 'chromatography' }, { l: 'D', t: 'crystallisation' } ],
              answer: 'C',
              explain: 'In chromatography, more soluble substances are carried further up the paper by the solvent, separating a mixture into spots.'
            },
            {
              n: 9, marks: 5, type: 'struct',
              stem: 'An atom of sodium can be written as ²³₁₁Na.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the number of protons in this atom.', scheme: ['11 (1)'] },
                { l: '(b)', marks: 1, prompt: 'State the number of neutrons in this atom.', scheme: ['23 − 11 = 12 (1)'] },
                { l: '(c)', marks: 1, prompt: 'State the number of electrons in this neutral atom.', scheme: ['11 (1)'] },
                { l: '(d)', marks: 2, prompt: 'Define the terms atomic number and mass number.', scheme: ['atomic number = number of protons (1)', 'mass number = number of protons + neutrons (1)'] }
              ]
            },
            {
              n: 10, marks: 4, type: 'struct',
              stem: 'Methane (CH₄) is a simple molecular substance held together by covalent bonds.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define a covalent bond.', scheme: ['a shared pair of electrons (between two atoms) (1)'] },
                { l: '(b)', marks: 1, prompt: 'State the number of covalent bonds in one molecule of methane.', scheme: ['4 (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain why methane has a low boiling point.', scheme: ['there are weak intermolecular forces between the molecules (1)', 'only a little energy is needed to overcome them (1)'] }
              ]
            },
            {
              n: 11, marks: 5, type: 'struct',
              stem: 'Crude oil is a mixture of hydrocarbons, most of which are alkanes.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name the fraction from crude oil used as fuel for cars.', scheme: ['petrol (gasoline) (1)'] },
                { l: '(b)', marks: 1, prompt: 'State the general formula of the alkanes.', scheme: ['CₙH₂ₙ₊₂ (1)'] },
                { l: '(c)', marks: 1, prompt: 'Name the alkane that contains three carbon atoms.', scheme: ['propane (1)'] },
                { l: '(d)', marks: 2, prompt: 'Write the word equation for the complete combustion of methane.', scheme: ['methane + oxygen → carbon dioxide + water (1 for correct reactants/products, 1 for fully correct equation) (2)'] }
              ]
            },
            {
              n: 12, marks: 4, type: 'struct',
              stem: 'A student has a mixture of sand and salt and wants to obtain pure, dry samples of each.',
              parts: [
                { l: '(a)', marks: 3, prompt: 'Describe a method to separate the mixture into pure, dry sand and pure, dry salt.', scheme: ['add water and stir to dissolve the salt (1)', 'filter to obtain the sand as the residue (1)', 'evaporate/crystallise the filtrate to obtain the salt (1)'] },
                { l: '(b)', marks: 1, prompt: 'Explain why the sand can be removed by filtration.', scheme: ['sand is insoluble in water (so is trapped by the filter paper) (1)'] }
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
            },
            {
              n: 7, marks: 1, type: 'mcq',
              stem: 'What is the test for hydrogen gas, and the positive result?',
              options: [ { l: 'A', t: 'turns limewater milky' }, { l: 'B', t: 'relights a glowing splint' }, { l: 'C', t: 'a lighted splint gives a squeaky pop' }, { l: 'D', t: 'bleaches damp litmus paper' } ],
              answer: 'C',
              explain: 'Hydrogen gives a squeaky pop with a lighted splint. Limewater milky = CO₂; relighting a glowing splint = oxygen; bleaching damp litmus = chlorine.'
            },
            {
              n: 8, marks: 1, type: 'mcq',
              stem: 'What is the pH of a neutral solution?',
              options: [ { l: 'A', t: '0' }, { l: 'B', t: '1' }, { l: 'C', t: '7' }, { l: 'D', t: '14' } ],
              answer: 'C',
              explain: 'A neutral solution has pH 7. Below 7 is acidic, above 7 is alkaline.'
            },
            {
              n: 9, marks: 5, type: 'struct',
              stem: 'Acids and alkalis react together in neutralisation reactions.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name the ion that all acids produce when dissolved in water.', scheme: ['hydrogen ion, H⁺ (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the ion responsible for a solution being alkaline.', scheme: ['hydroxide ion, OH⁻ (1)'] },
                { l: '(c)', marks: 1, prompt: 'Name the salt formed when hydrochloric acid reacts with sodium hydroxide.', scheme: ['sodium chloride (1)'] },
                { l: '(d)', marks: 2, prompt: 'Write the general word equation for an acid reacting with an alkali, and name this type of reaction.', scheme: ['acid + alkali → salt + water (1)', 'neutralisation (1)'] }
              ]
            },
            {
              n: 10, marks: 5, type: 'struct',
              stem: 'Magnesium burns in oxygen: 2Mg + O₂ → 2MgO. (Ar: Mg = 24, O = 16)',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Calculate the relative formula mass (Mr) of magnesium oxide, MgO.', calc: true, scheme: ['24 + 16 = 40 (1)'] },
                { l: '(b)', marks: 2, prompt: 'Calculate the number of moles in 48 g of magnesium.', calc: true, scheme: ['moles = mass ÷ Ar = 48 ÷ 24 (1)', '= 2 mol (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain what a balanced symbol equation tells you about the mass of reactants and products.', scheme: ['atoms are not created or destroyed in a reaction (1)', 'so the total mass of reactants equals the total mass of products (1)'] }
              ]
            },
            {
              n: 11, marks: 4, type: 'struct',
              stem: 'A small piece of sodium is added to a trough of water.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Describe one thing you would observe.', scheme: ['fizzing/effervescence / it moves around the surface / melts into a ball (any 1) (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the gas produced in this reaction.', scheme: ['hydrogen (1)'] },
                { l: '(c)', marks: 2, prompt: 'State the trend in melting point going down Group 1, and give one other physical property of Group 1 metals.', scheme: ['melting point decreases down the group (1)', 'soft / low density / good conductors of heat and electricity (any 1) (1)'] }
              ]
            },
            {
              n: 12, marks: 4, type: 'struct',
              stem: 'A student investigates the rate of reaction between marble chips (calcium carbonate) and hydrochloric acid.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'State two changes the student could make to increase the rate of this reaction.', scheme: ['increase the temperature (1)', 'increase the acid concentration / use smaller chips (larger surface area) (1)'] },
                { l: '(b)', marks: 2, prompt: 'Using collision theory, explain why increasing the temperature increases the rate of reaction.', scheme: ['the particles move faster / have more kinetic energy (1)', 'so they collide more frequently and more collisions have enough energy to react (more successful collisions) (1)'] }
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
            },
            {
              n: 6, marks: 1, type: 'mcq',
              stem: 'Which of these is an example of a giant covalent structure?',
              options: [ { l: 'A', t: 'sodium chloride' }, { l: 'B', t: 'carbon dioxide' }, { l: 'C', t: 'silicon dioxide' }, { l: 'D', t: 'oxygen' } ],
              answer: 'C',
              explain: 'Silicon dioxide (like diamond) is a giant covalent (macromolecular) structure with a very high melting point. Sodium chloride is giant ionic; CO₂ and O₂ are simple molecular.'
            },
            {
              n: 7, marks: 5, type: 'struct',
              stem: 'Molten lead(II) bromide (PbBr₂) is electrolysed using inert electrodes.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define electrolysis.', scheme: ['the breaking down of an ionic compound (molten or in solution) using electricity (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the product formed at the negative electrode (cathode).', scheme: ['lead (1)'] },
                { l: '(c)', marks: 1, prompt: 'Name the product formed at the positive electrode (anode).', scheme: ['bromine (1)'] },
                { l: '(d)', marks: 2, prompt: 'Explain why the lead bromide must be molten for electrolysis to occur.', scheme: ['the ions must be free to move (1)', 'so they can travel to the electrodes and carry the charge (1)'] }
              ]
            },
            {
              n: 8, marks: 5, type: 'struct',
              stem: 'The decomposition of hydrogen peroxide into water and oxygen is sped up by manganese(IV) oxide.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the role of the manganese(IV) oxide in this reaction.', scheme: ['it is a catalyst — it speeds up the reaction without being used up (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain, in terms of activation energy, how a catalyst speeds up a reaction.', scheme: ['it provides an alternative reaction pathway (1)', 'with a lower activation energy (1)'] },
                { l: '(c)', marks: 2, prompt: 'Describe a method to measure the rate of this reaction.', scheme: ['collect the oxygen gas produced in a gas syringe (1)', 'record the volume at regular time intervals (or measure the loss in mass) (1)'] }
              ]
            },
            {
              n: 9, marks: 5, type: 'struct',
              stem: 'A solution contains 0.5 mol of solute dissolved in 250 cm³ of water.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State the equation linking number of moles, concentration and volume.', scheme: ['moles = concentration × volume (in dm³) (1)'] },
                { l: '(b)', marks: 2, prompt: 'Calculate the concentration of the solution in mol/dm³.', calc: true, scheme: ['250 cm³ = 0.25 dm³ (1)', '0.5 ÷ 0.25 = 2 mol/dm³ (1)'] },
                { l: '(c)', marks: 2, prompt: 'Define percentage yield and give one reason why it is often less than 100%.', scheme: ['percentage yield = (actual yield ÷ theoretical yield) × 100 (1)', 'some product is lost during transfer / the reaction is incomplete / side reactions occur (any 1) (1)'] }
              ]
            },
            {
              n: 10, marks: 6, type: 'struct',
              stem: 'Long-chain alkanes from crude oil are often cracked.',
              parts: [
                { l: '*', marks: 6, prompt: 'Explain what cracking is, the conditions used, why it is carried out, and give a balanced word equation as an example.', scheme: [
                  'cracking breaks long-chain hydrocarbons/alkanes into shorter molecules (1)',
                  'it requires a high temperature (1)',
                  'and a catalyst (it is a form of thermal decomposition) (1)',
                  'it is done because shorter-chain hydrocarbons are more useful / in greater demand as fuels (1)',
                  'it also produces alkenes, which are used to make polymers (1)',
                  'example: decane → octane + ethene (or any correct long alkane → shorter alkane + alkene) (1)'
                ] }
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
            },
            {
              n: 6, marks: 1, type: 'mcq',
              stem: 'Which type of reaction transfers heat energy to the surroundings, causing a temperature rise?',
              options: [ { l: 'A', t: 'endothermic' }, { l: 'B', t: 'exothermic' }, { l: 'C', t: 'reversible' }, { l: 'D', t: 'decomposition' } ],
              answer: 'B',
              explain: 'Exothermic reactions release heat to the surroundings, so the temperature rises (e.g. combustion, neutralisation). Endothermic reactions take heat in, so the temperature falls.'
            },
            {
              n: 7, marks: 5, type: 'struct',
              stem: 'The modern Periodic Table arranges all the known elements.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State how the elements are ordered in the modern Periodic Table.', scheme: ['in order of increasing atomic (proton) number (1)'] },
                { l: '(b)', marks: 1, prompt: 'State what all elements in the same group have in common.', scheme: ['the same number of electrons in their outer shell (1)'] },
                { l: '(c)', marks: 1, prompt: 'State what the period number tells you about an atom.', scheme: ['the number of occupied electron shells (1)'] },
                { l: '(d)', marks: 2, prompt: 'Explain why the Group 0 elements (noble gases) are unreactive.', scheme: ['they have a full (stable) outer shell of electrons (1)', 'so they have no tendency to gain, lose or share electrons (1)'] }
              ]
            },
            {
              n: 8, marks: 5, type: 'struct',
              stem: 'Chemical reactions involve energy changes.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define an exothermic reaction.', scheme: ['a reaction that transfers heat energy to the surroundings (temperature rises) (1)'] },
                { l: '(b)', marks: 1, prompt: 'Give one example of an exothermic reaction.', scheme: ['combustion / neutralisation / oxidation (any 1) (1)'] },
                { l: '(c)', marks: 1, prompt: 'Define an endothermic reaction.', scheme: ['a reaction that takes in heat energy from the surroundings (temperature falls) (1)'] },
                { l: '(d)', marks: 2, prompt: 'In terms of bonds breaking and forming, explain why a reaction is exothermic overall.', scheme: ['energy is taken in to break bonds and released when new bonds form (1)', 'in an exothermic reaction, more energy is released forming bonds than is taken in breaking them (1)'] }
              ]
            },
            {
              n: 9, marks: 5, type: 'struct',
              stem: 'Calcium carbonate decomposes when heated: CaCO₃ → CaO + CO₂. (Ar: Ca = 40, C = 12, O = 16)',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Calculate the relative formula mass (Mr) of calcium carbonate, CaCO₃.', calc: true, scheme: ['40 + 12 + (3 × 16) = 100 (1)'] },
                { l: '(b)', marks: 1, prompt: 'Calculate the relative formula mass (Mr) of carbon dioxide, CO₂.', calc: true, scheme: ['12 + (2 × 16) = 44 (1)'] },
                { l: '(c)', marks: 3, prompt: 'Calculate the mass of carbon dioxide produced when 50 g of calcium carbonate fully decomposes.', calc: true, scheme: ['moles of CaCO₃ = 50 ÷ 100 = 0.5 (1)', 'moles of CO₂ = 0.5 (1 : 1 ratio) (1)', 'mass of CO₂ = 0.5 × 44 = 22 g (1)'] }
              ]
            },
            {
              n: 10, marks: 4, type: 'struct',
              stem: 'Different metals are extracted from their ores in different ways.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Explain why iron is extracted using carbon, but aluminium must be extracted by electrolysis.', scheme: ['iron is less reactive than carbon, so carbon can displace/reduce it (1)', 'aluminium is more reactive than carbon, so electrolysis must be used (1)'] },
                { l: '(b)', marks: 1, prompt: 'State what is meant by reduction in terms of oxygen.', scheme: ['loss of oxygen (1)'] },
                { l: '(c)', marks: 1, prompt: 'State why metals low in the reactivity series, such as gold, are found native (uncombined) in the Earth.', scheme: ['they are unreactive, so they do not easily react with other elements / form compounds (1)'] }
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
            },
            {
              n: 7, marks: 1, type: 'mcq',
              stem: 'Which food test is used to detect protein, and what is a positive result?',
              options: [ { l: 'A', t: 'iodine — turns blue-black' }, { l: 'B', t: 'Benedict’s — turns brick red' }, { l: 'C', t: 'biuret — turns purple' }, { l: 'D', t: 'ethanol — turns cloudy' } ],
              answer: 'C',
              explain: 'Biuret solution turns from blue to purple/lilac with protein. Iodine tests for starch, Benedict’s for reducing sugars, the ethanol emulsion test for lipids.'
            },
            {
              n: 8, marks: 1, type: 'mcq',
              stem: 'Which part of a cell controls which substances enter and leave it?',
              options: [ { l: 'A', t: 'cell wall' }, { l: 'B', t: 'cell membrane' }, { l: 'C', t: 'cytoplasm' }, { l: 'D', t: 'nucleus' } ],
              answer: 'B',
              explain: 'The cell membrane is partially permeable and controls what enters and leaves the cell. The cell wall (in plants) gives support, not selective control.'
            },
            {
              n: 9, marks: 5, type: 'struct',
              stem: 'Cells contain organelles, and some cells are specialised for their job.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'State the function of (i) the ribosomes and (ii) the cell membrane.', scheme: ['(i) site of protein synthesis (1)', '(ii) controls what enters and leaves the cell / is partially permeable (1)'] },
                { l: '(b)', marks: 3, prompt: 'A root hair cell is adapted to absorb water and minerals. Describe three ways it is adapted.', scheme: ['a long, thin projection giving a large surface area (1)', 'a thin cell wall/membrane for a short diffusion distance (1)', 'many mitochondria to release energy for active transport (1)'] }
              ]
            },
            {
              n: 10, marks: 4, type: 'struct',
              stem: 'Pepsin is an enzyme that works in the stomach.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State what is meant by the optimum pH of an enzyme.', scheme: ['the pH at which the enzyme works fastest / is most active (1)'] },
                { l: '(b)', marks: 3, prompt: 'Pepsin has an optimum pH of about 2. Explain how this suits its location in the body and what would happen at a high pH.', scheme: ['the stomach is acidic (low pH) so pepsin works fastest there (1)', 'at a high pH the active site changes shape (1)', 'so the enzyme is denatured and the substrate no longer fits (1)'] }
              ]
            },
            {
              n: 11, marks: 5, type: 'struct',
              stem: 'A student investigates photosynthesis by counting oxygen bubbles released by pondweed at different distances from a lamp.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name three factors that affect the rate of photosynthesis.', scheme: ['light intensity, carbon dioxide concentration and temperature (all three for 1) (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain why the number of bubbles increases as the lamp is moved closer to the pondweed.', scheme: ['moving the lamp closer increases the light intensity (1)', 'so the rate of photosynthesis increases, releasing more oxygen (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain what is meant by a limiting factor.', scheme: ['a factor that is in short supply (1)', 'that limits/slows the rate of the reaction, even if other factors increase (1)'] }
              ]
            },
            {
              n: 12, marks: 4, type: 'struct',
              stem: 'Substances are transported within plants and across membranes.',
              parts: [
                { l: '(a)', marks: 2, prompt: 'Name the tissue that transports (i) water and (ii) dissolved sugars in a plant.', scheme: ['(i) xylem (1)', '(ii) phloem (1)'] },
                { l: '(b)', marks: 2, prompt: 'State two differences between diffusion and active transport.', scheme: ['diffusion moves substances from high to low concentration; active transport moves them from low to high (against the gradient) (1)', 'active transport requires energy (from respiration); diffusion does not (1)'] }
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
            },
            {
              n: 7, marks: 1, type: 'mcq',
              stem: 'Which gas is taken into the body and used in aerobic respiration?',
              options: [ { l: 'A', t: 'carbon dioxide' }, { l: 'B', t: 'oxygen' }, { l: 'C', t: 'nitrogen' }, { l: 'D', t: 'hydrogen' } ],
              answer: 'B',
              explain: 'Aerobic respiration uses oxygen to release energy from glucose, producing carbon dioxide and water. Carbon dioxide is a product, not a reactant.'
            },
            {
              n: 8, marks: 1, type: 'mcq',
              stem: 'In which organ is bile produced?',
              options: [ { l: 'A', t: 'gall bladder' }, { l: 'B', t: 'liver' }, { l: 'C', t: 'pancreas' }, { l: 'D', t: 'stomach' } ],
              answer: 'B',
              explain: 'Bile is made in the liver and stored in the gall bladder before being released into the small intestine.'
            },
            {
              n: 9, marks: 5, type: 'struct',
              stem: 'The heart pumps blood around the body through blood vessels.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name the type of blood vessel that carries blood away from the heart.', scheme: ['arteries (1)'] },
                { l: '(b)', marks: 1, prompt: 'State one feature of arteries that suits their function.', scheme: ['thick, muscular/elastic walls to withstand high pressure (1)'] },
                { l: '(c)', marks: 1, prompt: 'Name the smallest blood vessels, where exchange of substances with cells occurs.', scheme: ['capillaries (1)'] },
                { l: '(d)', marks: 2, prompt: 'Explain how red blood cells are adapted to carry oxygen.', scheme: ['they contain haemoglobin, which binds to oxygen (1)', 'they have a biconcave shape / no nucleus, giving a large surface area / more room for haemoglobin (1)'] }
              ]
            },
            {
              n: 10, marks: 4, type: 'struct',
              stem: 'During hard exercise, muscle cells may respire anaerobically.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Write the word equation for anaerobic respiration in human muscle.', scheme: ['glucose → lactic acid (1)'] },
                { l: '(b)', marks: 1, prompt: 'State when anaerobic respiration occurs in muscle.', scheme: ['during vigorous exercise / when oxygen supply cannot meet demand (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain why anaerobic respiration releases less energy than aerobic respiration.', scheme: ['the glucose is not completely broken down (1)', 'lactic acid still contains energy, so less energy is released per glucose molecule (1)'] }
              ]
            },
            {
              n: 11, marks: 5, type: 'struct',
              stem: 'Food is digested and then absorbed in the small intestine.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'State what is meant by digestion.', scheme: ['the breakdown of large, insoluble food molecules into small, soluble ones (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the part of the gut where most absorption of digested food occurs.', scheme: ['the small intestine (1)'] },
                { l: '(c)', marks: 1, prompt: 'Name the process by which most soluble food molecules are absorbed into the blood.', scheme: ['diffusion (1)'] },
                { l: '(d)', marks: 2, prompt: 'Describe two ways the small intestine is adapted for efficient absorption.', scheme: ['it has villi, giving a large surface area (1)', 'it has thin walls and a good blood supply, giving a short diffusion distance / maintaining the concentration gradient (1)'] }
              ]
            },
            {
              n: 12, marks: 4, type: 'struct',
              stem: 'A food chain in a woodland is: oak tree → caterpillar → blue tit → sparrowhawk.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name the producer in this food chain.', scheme: ['oak tree (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the secondary consumer in this food chain.', scheme: ['blue tit (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain why food chains rarely contain more than five trophic levels.', scheme: ['energy is lost at each trophic level (as heat from respiration, in waste, etc.) (1)', 'so eventually too little energy remains to support another level (1)'] }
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
            },
            {
              n: 6, marks: 1, type: 'mcq',
              stem: 'Which hormone lowers blood glucose concentration when it is too high?',
              options: [ { l: 'A', t: 'glucagon' }, { l: 'B', t: 'insulin' }, { l: 'C', t: 'adrenaline' }, { l: 'D', t: 'oestrogen' } ],
              answer: 'B',
              explain: 'Insulin (from the pancreas) lowers blood glucose by causing the liver and cells to take up glucose and store it as glycogen. Glucagon does the opposite.'
            },
            {
              n: 7, marks: 5, type: 'struct',
              stem: 'The nervous system allows the body to respond to its surroundings.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name the two parts that make up the central nervous system (CNS).', scheme: ['the brain and the spinal cord (1)'] },
                { l: '(b)', marks: 1, prompt: 'State the job of a receptor.', scheme: ['it detects a stimulus (a change in the environment) (1)'] },
                { l: '(c)', marks: 3, prompt: 'Describe the pathway of a reflex arc, from stimulus to response.', scheme: ['stimulus is detected by a receptor (1)', 'an impulse passes along a sensory neurone → relay neurone (in the spinal cord) → motor neurone (1)', 'the motor neurone carries the impulse to an effector (muscle/gland), producing a response (1)'] }
              ]
            },
            {
              n: 8, marks: 5, type: 'struct',
              stem: 'In pea plants, the allele for tall (T) is dominant to the allele for short (t). Two heterozygous tall plants (Tt) are crossed.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define the term allele.', scheme: ['a different version/form of a gene (1)'] },
                { l: '(b)', marks: 1, prompt: 'State what is meant by the term heterozygous.', scheme: ['having two different alleles for a gene (e.g. Tt) (1)'] },
                { l: '(c)', marks: 3, prompt: 'Draw a genetic (Punnett) diagram for the cross Tt × Tt and state the expected ratio of tall to short offspring.', scheme: ['offspring genotypes: TT, Tt, Tt, tt (1)', 'genotype ratio 1 TT : 2 Tt : 1 tt (1)', 'phenotype ratio 3 tall : 1 short (1)'] }
              ]
            },
            {
              n: 9, marks: 5, type: 'struct',
              stem: 'The body keeps its internal conditions steady, including the level of glucose in the blood.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define the term homeostasis.', scheme: ['the maintenance of a constant internal environment (1)'] },
                { l: '(b)', marks: 1, prompt: 'Name the organ that removes urea from the blood.', scheme: ['the kidney (1)'] },
                { l: '(c)', marks: 1, prompt: 'Name the process by which useful substances such as glucose are taken back into the blood in the kidney.', scheme: ['(selective) reabsorption (1)'] },
                { l: '(d)', marks: 2, prompt: 'Explain how the body responds when blood glucose concentration rises too high.', scheme: ['the pancreas releases insulin (1)', 'this causes the liver/cells to take up glucose and store it as glycogen, lowering the blood glucose (1)'] }
              ]
            },
            {
              n: 10, marks: 6, type: 'struct',
              stem: 'Some bacteria have become resistant to antibiotics.',
              parts: [
                { l: '*', marks: 6, prompt: 'Explain how a population of bacteria becomes resistant to an antibiotic by natural selection.', scheme: [
                  'there is genetic variation within the bacterial population (caused by mutation) (1)',
                  'by chance, some bacteria have an allele that makes them resistant to the antibiotic (1)',
                  'when the antibiotic is used, the non-resistant bacteria are killed (1)',
                  'the resistant bacteria survive and reproduce (1)',
                  'they pass on the resistance allele to their offspring (1)',
                  'over many generations the proportion of resistant bacteria increases (1)'
                ] }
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
            },
            {
              n: 6, marks: 1, type: 'mcq',
              stem: 'Which piece of apparatus is used to estimate the population of plants in a field?',
              options: [ { l: 'A', t: 'a quadrat' }, { l: 'B', t: 'a pooter' }, { l: 'C', t: 'a pitfall trap' }, { l: 'D', t: 'a sweep net' } ],
              answer: 'A',
              explain: 'A quadrat (a square frame of known area) is placed randomly to sample slow-moving or non-moving organisms such as plants. Pooters, pitfall traps and nets are used for animals.'
            },
            {
              n: 7, marks: 5, type: 'struct',
              stem: 'A student uses a 0.5 m × 0.5 m quadrat to estimate the number of daisies in a field of area 200 m².',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Calculate the area of the quadrat.', calc: true, scheme: ['0.5 × 0.5 = 0.25 m² (1)'] },
                { l: '(b)', marks: 1, prompt: 'State why the quadrat should be placed at random positions.', scheme: ['to avoid bias / make the results representative of the whole field (1)'] },
                { l: '(c)', marks: 3, prompt: 'The student records a mean of 4 daisies per quadrat. Estimate the total number of daisies in the field.', calc: true, scheme: ['daisies per m² = 4 ÷ 0.25 = 16 (1)', 'total = 16 × 200 (1)', '= 3200 daisies (1)'] }
              ]
            },
            {
              n: 8, marks: 4, type: 'struct',
              stem: 'Dead organisms are broken down by decomposition.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Name the two main groups of organisms responsible for decomposition.', scheme: ['bacteria and fungi (decomposers) (1)'] },
                { l: '(b)', marks: 3, prompt: 'State three conditions that increase the rate of decomposition.', scheme: ['warmth / a warmer temperature (1)', 'moisture / water (1)', 'oxygen (for aerobic decomposers) (1)'] }
              ]
            },
            {
              n: 9, marks: 5, type: 'struct',
              stem: 'Human activity such as deforestation can reduce the biodiversity of an area.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Define the term biodiversity.', scheme: ['the variety/range of different species in an ecosystem (1)'] },
                { l: '(b)', marks: 2, prompt: 'Explain two ways in which deforestation reduces biodiversity.', scheme: ['it destroys habitats (1)', 'species lose their food/shelter and may die out or become extinct (1)'] },
                { l: '(c)', marks: 2, prompt: 'Give two reasons why maintaining biodiversity is important.', scheme: ['species may have medical or economic uses / be a future food source (1)', 'greater biodiversity makes ecosystems/food webs more stable (1)'] }
              ]
            },
            {
              n: 10, marks: 4, type: 'struct',
              stem: 'The level of pollution in rivers can be monitored using living organisms.',
              parts: [
                { l: '(a)', marks: 1, prompt: 'Give one example of an indicator species used to monitor water pollution.', scheme: ['mayfly larva / freshwater shrimp / sludgeworm / bloodworm (any 1) (1)'] },
                { l: '(b)', marks: 1, prompt: 'State what indicator species are used to measure.', scheme: ['the level of pollution / water (or air) quality (1)'] },
                { l: '(c)', marks: 2, prompt: 'Explain how raw sewage entering a river lowers the level of dissolved oxygen.', scheme: ['bacteria feed on / decompose the sewage and multiply (1)', 'these bacteria respire and use up the dissolved oxygen (1)'] }
              ]
            }
          ]
        }
      ]
    }
  ]
};
