// Escape Velocity question bank. GCSE AQA Physics (8463 Separate, 8464 Combined Science: Trilogy).
// Format, parsed at load:
//   @<topic> <tracks> <prompt>        tracks: S = Separate (triple), H = Combined Higher, F = Combined Foundation
//   # <key fact for the whole question> (optional)
//   [tracks] Label = alt1|alt2|~regex ; weight ; fact
//       One accepted answer per line. "[S]" or "[SH]" at the start limits that one answer to those tracks
//       (it is hidden and not accepted on other tracks). "Label =" is optional. weight = seeded estimate of
//       how many players give it (relative). "~" starts a regex tested on the typed text.
// Topics 1-4 are Paper 1, topics 5-8 are Paper 2. Topic 8 (Space physics) is Separate only.
// Paper 1 follows the uploaded knowledge organisers (ch1-7). Paper 2 is written from the AQA specification.
// Content outside the spec is accepted as rare answers where it is correct.
window.PH_TOPICS = [
  null,
  { id: 1, name: "Energy", short: "Energy", paper: 1 },
  { id: 2, name: "Electricity", short: "Electricity", paper: 1 },
  { id: 3, name: "Particle model of matter", short: "Particle model", paper: 1 },
  { id: 4, name: "Atomic structure", short: "Atomic structure", paper: 1 },
  { id: 5, name: "Forces", short: "Forces", paper: 2 },
  { id: 6, name: "Waves", short: "Waves", paper: 2 },
  { id: 7, name: "Magnetism & electromagnetism", short: "Magnetism & EM", paper: 2 },
  { id: 8, name: "Space physics", short: "Space physics", paper: 2, separateOnly: true },
];

window.PH_BANK = String.raw`
@1 SHF Name an energy store
Kinetic = kinetic|movement|motion|kinetic energy|kinetic store ; 30 ; Energy an object has because it is moving. Ek = ½mv²
Gravitational potential = gravitational potential|gravitational|gpe|gravity|potential|gravitational potential energy|gravitational store ; 24 ; Energy stored because of position in a gravitational field. Ep = mgh
Thermal = thermal|heat|internal|thermal energy|internal energy|thermal store ; 18 ; Energy a substance has because of its temperature
Chemical = chemical|chemical energy|chemical store ; 14 ; Fuels, food and the chemicals in batteries
Elastic potential = elastic potential|elastic|elastic potential energy|strain|elastic store ; 8 ; Stored in a stretched or squashed springy object. Ee = ½ke²
Nuclear = nuclear|nuclear energy|nuclear store ; 3 ; Released by nuclear fission and fusion
Magnetic = magnetic|magnetic store ; 2 ; Two magnets attracting or repelling have energy in a magnetic store
Electrostatic = electrostatic|electrostatic store|electric potential ; 1 ; Charges attracting or repelling

@1 SHF Name a way that energy can be transferred
Heating = heating|heat|by heating|thermal|conduction|convection ; 30 ; From a hotter object to a cooler one
By waves = waves|by waves|light|sound|radiation|radiating|infrared|electromagnetic radiation|em waves ; 26 ; Light and sound both carry energy
Electrically = electrically|electricity|electric current|current|electrical|electrical work ; 22 ; An electric current transfers energy
Mechanically = mechanically|mechanical|forces|by forces|a force|work|work done|mechanical work ; 20 ; A force moving an object does work on it

@1 SHF Name a quantity measured in joules
Energy = energy|energy transferred ; 30 ; Any amount of energy, whatever the store
Work done = work done|work ; 24 ; W = Fs. 1 J is the work done by 1 N moving 1 m
Kinetic energy = kinetic energy|kinetic|ke|ek ; 12 ; Ek = ½mv²
Gravitational potential energy = gravitational potential energy|gpe|gravitational potential|potential energy|ep ; 10 ; Ep = mgh
Thermal energy = thermal energy|heat|heat energy|thermal ; 8 ; ΔE = mcΔθ
Elastic potential energy = elastic potential energy|elastic potential|epe|ee|elastic energy ; 5 ; Ee = ½ke²
Internal energy = internal energy ; 3 ; Total kinetic and potential energy of all the particles
Latent heat = latent heat|specific latent heat ; 2 ; Energy to change state, E = mL. Specific latent heat itself is in J/kg

@1 SHF Name a unit of energy
Joule = joule|joules|j ; 46 ; The SI unit. 1 J = 1 N × 1 m
Kilojoule = kilojoule|kilojoules|kj ; 18 ; 1000 J. Food labels use it
Kilowatt-hour = kilowatt hour|kilowatt-hour|kilowatt hours|kwh|kw h|unit ; 14 ; Used on electricity bills. 1 kWh = 3.6 MJ
Calorie = calorie|calories|kilocalorie|kilocalories|kcal|cal ; 8 ; Used for food. 1 kcal ≈ 4.2 kJ
Megajoule = megajoule|megajoules|mj ; 5 ; A million joules
Electronvolt = electronvolt|electron volt|electronvolts|ev ; 3 ; Tiny unit used in particle physics. Beyond GCSE
Newton metre = newton metre|nm|newton meter|newton metres ; 2 ; Work done = force × distance, so N m = J
Erg = erg|ergs|btu|british thermal unit|therm|therms ; 1 ; Older units. Beyond GCSE

@1 SHF Name a renewable energy resource
Wind = wind|wind power|wind turbines|wind energy|wind farm ; 26 ; Turbines turned by the wind. No fuel costs, but depends on the weather
Solar = solar|solar power|solar cells|solar panels|sun|sunlight|solar energy|photovoltaic ; 26 ; Solar cells make electricity. Solar panels heat water
Hydroelectric = hydroelectric|hydro|hydroelectricity|hydroelectric power|dam|dams|hep ; 14 ; Water flowing downhill turns generators. Reliable but floods valleys
Tidal = tidal|tides|tidal power|tidal barrage|tidal energy ; 10 ; Predictable because there are always tides
Wave = wave|waves|wave power|wave energy ; 8 ; Floating generators move up and down
Geothermal = geothermal|geothermal power|geothermal energy ; 7 ; Heat from radioactive substances deep in the Earth. Only in a few places
Biofuel = biofuel|biofuels|biomass|bioethanol|biogas|biodiesel|wood ; 6 ; Can be carbon neutral

@1 SHF Name a non-renewable energy resource
Coal = coal ; 30 ; Releases CO₂ and sulfur dioxide, which causes acid rain
Oil = oil|crude oil|petrol|diesel|petroleum ; 26 ; Used for transport and heating. Oil spills harm marine life
Natural gas = natural gas|gas|methane ; 22 ; Used for heating and generating electricity
Nuclear fuel = nuclear|uranium|plutonium|nuclear fuel|nuclear fission|nuclear power ; 18 ; A lot of energy from a small mass, but makes radioactive waste
Peat = peat ; 2 ; Partly rotted plant matter. A very slow-forming fuel
Oil shale = oil shale|tar sands|oil sands|shale gas|fracking ; 1 ; Unconventional fossil fuels

@1 SHF Name a fossil fuel
Coal = coal ; 38 ; Formed from plants that lived millions of years ago
Oil = oil|crude oil|petroleum ; 32 ; Formed from tiny sea creatures
Natural gas = natural gas|gas|methane ; 26 ; Mostly methane
Petrol, diesel or kerosene = petrol|diesel|kerosene|paraffin|lpg|propane|butane|jet fuel ; 3 ; All made from crude oil
Peat = peat ; 1 ; Partly formed coal

@1 SHF Name a way to reduce unwanted energy transfers
Thermal insulation = insulation|insulate|thermal insulation|insulating|lagging ; 30 ; Lowers the rate of energy transfer by heating
Lubrication = lubrication|lubricate|oil|grease|lubricant ; 24 ; Reduces friction between moving parts
Streamlining = streamlining|streamline|streamlined|aerodynamic ; 18 ; Reduces air resistance or drag
Double glazing = double glazing|triple glazing|double glazed windows ; 8 ; Air or a vacuum between panes
Loft insulation = loft insulation|fibreglass|roof insulation ; 6 ; Fibreglass traps air in the loft
Cavity wall insulation = cavity wall insulation|cavity wall|cavity walls|foam ; 5 ; Foam traps air in the wall cavity
Draught excluders = draught excluder|draught excluders|draught proofing|draft excluder ; 3 ; Stop convection currents of cold air
Thicker walls = thicker walls|thick walls ; 2 ; Thicker walls slow conduction
Reflective foil = foil|reflective foil|radiator foil|aluminium foil ; 1 ; Behind radiators, it reflects infrared back into the room

@1 SHF Name a factor that affects the rate of heat loss from a building
Thickness of walls = ~thick|~thin ; 26 ; Thicker walls and roofs slow the energy transfer
Thermal conductivity = ~conductiv|~material ; 26 ; Lower thermal conductivity means a lower rate of heat loss
Temperature difference = ~temp|~difference|~weather|~cold outside ; 24 ; A bigger difference inside to outside means faster heat loss
Insulation = ~insulat|~loft|~cavity ; 10 ; Insulators have a low thermal conductivity
Surface area = ~surface|~area|~size ; 8 ; Bigger walls and roofs lose more energy
Windows = ~window|~glaz ; 4 ; Single glazed windows lose a lot of energy
Draughts = ~draught|~draft|~gap|~door ; 2 ; Warm air escapes through gaps

@1 SHF Name a thermal insulator
air ; 18 ; Trapped air is the secret of most insulators
Wool = wool|cotton wool|felt ; 14 ; Traps pockets of air
Polystyrene = polystyrene|styrofoam|expanded polystyrene ; 14 ; Foam full of trapped air
Fibreglass = fibreglass|fiberglass|glass wool|rock wool|mineral wool ; 10 ; Used in lofts
Plastic = plastic|plastics ; 10 ; Pan handles are made of plastic
Wood = wood|wooden ; 8 ; A poor conductor of heat
Foam = foam|insulating foam|polyurethane foam ; 8 ; Used in cavity walls
Rubber = rubber ; 4 ; A poor conductor
Vacuum = vacuum ; 4 ; No particles, so no conduction or convection
Glass = glass ; 3 ; A fairly poor conductor
Feathers = feathers|feather|down ; 3 ; Trap air. Why duvets are warm
Fur = fur|fleece ; 2 ; Traps a layer of air
Cork = cork ; 2 ; Full of tiny air pockets
Aerogel = aerogel ; 1 ; One of the best insulators known

@1 SHF Name a good thermal conductor
copper ; 30 ; Used for pan bases
Metal = metal|metals ; 20 ; Delocalised electrons carry energy quickly
aluminium|aluminum ; 18 ; Light and a good conductor
iron ; 10 ; Used for frying pans
steel|stainless steel ; 8 ; Saucepans and cutlery
silver ; 5 ; The best conducting metal
gold ; 3 ; A very good conductor
brass ; 2 ; An alloy of copper and zinc
diamond ; 1 ; A non-metal that conducts heat very well
graphene ; 1 ; Conducts heat even better than diamond. Beyond GCSE

@1 SHF Name a piece of equipment used in the specific heat capacity required practical
Thermometer = thermometer|temperature probe|digital thermometer ; 24 ; Measure the temperature rise
Immersion heater = heater|immersion heater|electric heater|heating element ; 18 ; Supplies energy to the block
Joulemeter = joulemeter|joule meter|energy meter ; 14 ; Measures the energy transferred directly
Metal block = block|metal block|aluminium block|copper block ; 12 ; The block has holes for the heater and thermometer
Balance = balance|scales|mass balance|top pan balance ; 12 ; Measure the mass of the block
Stopwatch = stopwatch|stop clock|timer|clock ; 10 ; Time the heating
Ammeter or voltmeter = ammeter|voltmeter ; 6 ; Work out power from P = IV, then E = Pt
Power supply = power supply|low voltage supply|battery ; 6 ; Runs the heater
Insulation = insulation|lagging|insulating layer|bubble wrap ; 6 ; Reduces energy lost to the surroundings
Oil or water = oil|water|drop of oil|drop of water ; 2 ; A drop in the thermometer hole improves thermal contact

@1 SHF Name a way that a car wastes (dissipates) energy
Heating = ~heat|~thermal|~engine|~hot ; 30 ; Most of the wasted energy heats the engine and surroundings
Sound = ~sound|~noise ; 24 ; Engine and tyre noise
Friction = ~friction|~tyre|~tire|~moving parts ; 20 ; Between moving parts and against the road
Air resistance = ~air resist|~drag|~air ; 14 ; Work done against air resistance
Exhaust = ~exhaust ; 6 ; Hot gases carry energy away
Brakes = ~brak ; 4 ; Braking turns kinetic energy into heat
Light = ~light|~lamp ; 2 ; Headlights. Useful at night, but still energy

@1 SHF Name an advantage of using wind power
Renewable = ~renewable|~not run out|~won.?t run out|~never run out|~infinite ; 30 ; The wind will not run out
No greenhouse gases = ~greenhouse|~co2|~carbon|~climate|~global warming ; 26 ; No CO₂ produced while running
No fuel costs = ~fuel|~free ; 14 ; The wind is free
Low running costs = ~cheap|~running|~low cost ; 10 ; Cheap once it's built
No polluting gases = ~pollut|~clean|~acid ; 10 ; No sulfur dioxide or soot
Can go offshore = ~offshore|~sea ; 4 ; Out at sea it's windier and away from homes
Land can still be used = ~farm|~land ; 3 ; Animals can graze under turbines
Quick to set up = ~quick|~fast ; 3 ; Much faster to build than a power station

@1 SHF Name a disadvantage of using fossil fuels
Carbon monoxide = ~carbon monoxide|~co$ ; 3 ; From incomplete combustion. Toxic
Release carbon dioxide = ~carbon|~co2|~greenhouse|~global warming|~climate ; 30 ; CO₂ is one of the main causes of climate change
Will run out = ~run out|~non.?renewable|~finite|~limited|~running out ; 26 ; Not replaced as fast as they are used
Acid rain = ~acid|~sulfur|~sulphur|~so2 ; 14 ; Sulfur dioxide from coal and oil
Air pollution = ~pollut|~smog|~soot|~particulate|~smoke|~asthma ; 12 ; Soot and other particles harm health
Oil spills = ~spill ; 6 ; Kill marine life
Mining damage = ~mining|~mine|~habitat|~landscape ; 3 ; Mines and quarries destroy habitats
Price rises = ~price|~expensive|~cost ; 3 ; Prices rise as supplies run low

@1 SHF Name a disadvantage of nuclear power
Radioactive waste = ~waste ; 34 ; Dangerous, and must be stored for centuries
Risk of accidents = ~accident|~meltdown|~explo|~chernobyl|~fukushima|~disaster|~leak ; 22 ; Rare, but very serious
Expensive to decommission = ~decommission|~shut|~dismantl ; 12 ; Taking a plant apart safely takes decades
Expensive to build = ~build|~set ?up|~initial|~expensive ; 12 ; Power stations cost billions
Non-renewable = ~non.?renewable|~run out|~finite ; 8 ; Uranium will eventually run out
Security risks = ~terror|~weapon|~bomb|~security ; 4 ; Fuel could be stolen or targeted
Slow to start up = ~slow|~start up|~start-up|~flexib ; 3 ; Takes a long time to start and stop

@1 SHF Name a renewable energy resource whose supply depends on the weather
Wind = wind|wind power|wind turbines ; 40 ; No wind, no electricity
Solar = solar|solar power|solar cells|solar panels|sun|sunlight ; 36 ; Clouds and night time cut the output
Wave = wave|waves|wave power ; 18 ; Calm seas mean small waves
Hydroelectric = hydroelectric|hydro|hydroelectricity|dam ; 5 ; Depends on rainfall to fill the reservoir, but the flow can be controlled
Biofuel = biofuel|biofuels|biomass ; 1 ; Crops need the right weather to grow

@1 SHF Name a unit of power
Watt = watt|watts|w ; 50 ; 1 W = 1 J/s
Kilowatt = kilowatt|kilowatts|kw ; 22 ; 1000 W. A kettle is about 2 to 3 kW
Megawatt = megawatt|megawatts|mw ; 10 ; Wind turbines are a few MW
Horsepower = horsepower|horse power|hp|bhp ; 8 ; About 746 W. Used for car engines
Joules per second = joules per second|j/s|joule per second|js-1 ; 4 ; The definition of a watt
Gigawatt = gigawatt|gigawatts|gw ; 4 ; A large power station is about 1 GW
Milliwatt = milliwatt|milliwatts ; 2 ; A laser pointer is a few mW

@2 SHF Name a component you could draw in a circuit diagram
Resistor = resistor|fixed resistor|resistors ; 18 ; A rectangle
Cell or battery = cell|battery|batteries|cells ; 16 ; Long line is positive
Lamp = lamp|bulb|light bulb|filament lamp|light ; 16 ; A circle with a cross
switch ; 12 ; Open or closed
ammeter ; 8 ; Connected in series
voltmeter ; 8 ; Connected in parallel
diode ; 6 ; Current flows one way only
LED = led|light emitting diode|light-emitting diode ; 5 ; A diode that gives out light
Variable resistor = variable resistor|rheostat|potentiometer ; 4 ; Resistance can be changed
thermistor ; 3 ; Resistance falls as temperature rises
LDR = ldr|light dependent resistor|light-dependent resistor ; 3 ; Resistance falls as light gets brighter
fuse ; 3 ; Melts if the current is too high
motor ; 3 ; A circle with an M
Buzzer = buzzer|bell ; 2 ; Makes a sound
Capacitor = capacitor ; 1 ; Stores charge. Beyond GCSE
Power supply = power supply|ac supply|dc supply ; 1 ; Circle with a wave or + and -

@2 SHF Name a component whose resistance can change
thermistor ; 30 ; Resistance falls as temperature rises
LDR = ldr|light dependent resistor|light-dependent resistor ; 30 ; Resistance falls as light intensity rises
Filament lamp = filament lamp|lamp|bulb|light bulb|filament ; 18 ; Resistance rises as the filament heats up
Variable resistor = variable resistor|rheostat|potentiometer ; 12 ; You change it by sliding a contact
Diode = diode|led ; 8 ; Very high resistance in the reverse direction
Wire = wire|metal wire ; 2 ; Resistance of a wire rises with temperature

@2 SHF Name a factor that affects the resistance of a wire
Length = ~length|~long|~short ; 32 ; Longer wire, more collisions, more resistance
Thickness = ~thick|~thin|~cross.?section|~diameter|~area|~width|~gauge ; 28 ; Thinner wire, more resistance
Temperature = ~temp|~heat|~hot|~cold ; 20 ; Hotter metal ions vibrate more, so more resistance
Material = ~material|~metal|~type|~resistivity|~copper ; 18 ; Copper has low resistance, nichrome is high

@2 SHF Name a unit used in electricity
Volt = volt|volts|v ; 22 ; Potential difference
Amp = amp|amps|ampere|amperes|a ; 22 ; Current
Ohm = ohm|ohms|Ω ; 18 ; Resistance
Watt = watt|watts|w ; 10 ; Power
Coulomb = coulomb|coulombs|c ; 8 ; Charge. 1 C = 1 A for 1 s
Joule = joule|joules|j ; 6 ; Energy. E = QV
Kilowatt-hour = kilowatt hour|kilowatt-hour|kwh ; 4 ; Electricity bills
Hertz = hertz|hz ; 4 ; Mains frequency is 50 Hz
Milliamp = milliamp|milliamps|ma|milliampere ; 3 ; 0.001 A
Kilohm = kilohm|kilohms|kilo ohm|megohm ; 2 ; 1000 Ω
Siemens = siemens|farad|henry ; 1 ; Conductance, capacitance, inductance. Beyond GCSE

@2 SHF Name a rule for a series circuit
Same current everywhere = ~current.*same|~same current|~current.*(equal|constant)|~same amp ; 30 ; There's only one path, so the current is the same at every point
Potential difference is shared = ~(p\.?d|potential|voltage).*(shared|split|add|divid|total)|~(share|split).*(voltage|p\.?d|potential) ; 26 ; V total = V1 + V2
Resistances add up = ~resistance.*(add|sum|total|increase)|~(add|sum).*resistance|~r ?= ?r1 ?\+ ?r2|~rtotal ; 24 ; R total = R1 + R2
One break stops everything = ~break|~broken|~one (goes|fails|stops)|~all (go|stop|turn) off|~whole circuit ; 12 ; If one bulb blows, they all go out
One loop = ~one (loop|path|route)|~single (loop|path) ; 6 ; Components connected one after another
Bulbs get dimmer = ~dim ; 2 ; Adding bulbs adds resistance

@2 SHF Name a rule for a parallel circuit
Same p.d. across each branch = ~(p\.?d|potential|voltage).*(same|equal)|~same (p\.?d|potential|voltage) ; 26 ; Each branch gets the full supply p.d.
Current splits between branches = ~current.*(split|add|share|divid|sum|total)|~(split|sum|add).*current|~junction ; 26 ; I total = I1 + I2
Branches work independently = ~independ|~break|~other.*(work|stay|on)|~still work|~turn.*off ; 22 ; One bulb blowing doesn't affect the others
Total resistance is less = ~resistance.*(less|lower|smaller|decreas)|~(less|lower).*resistance ; 18 ; Less than the smallest single resistor
More than one loop = ~(more than one|several|multiple|two or more) (loop|path|branch)|~branch ; 6 ; Charges have more than one route
Bulbs stay bright = ~bright ; 2 ; Each bulb gets the full p.d.

@2 SHF Name a part of a three-pin plug
Live wire = live|live wire|brown|brown wire ; 22 ; Brown. 230 V. Connected to the fuse
Neutral wire = neutral|neutral wire|blue|blue wire ; 20 ; Blue. Completes the circuit at about 0 V
Earth wire = earth|earth wire|ground|green and yellow|yellow and green|green/yellow|earth pin ; 20 ; Green and yellow. Safety wire, only carries current in a fault
fuse|cartridge fuse ; 16 ; Melts if the current is too high
Cable grip = cable grip|cord grip|clamp|grip ; 8 ; Holds the cable firmly
Plastic case = case|plastic case|casing|plastic casing|plastic|insulation ; 6 ; Plastic is a good electrical insulator
Brass pins = pins|pin|brass pins|brass|prongs ; 6 ; Brass is a good conductor and hard
Copper wires = copper|copper wire|copper core|cores|wires|cable ; 2 ; Copper conducts well and bends easily

@2 SHF Name an electrical safety feature
Fuse = fuse|fuses ; 30 ; Melts and breaks the circuit if the current is too high
Earth wire = earth|earth wire|earthing ; 26 ; Stops a metal case becoming live
Circuit breaker = circuit breaker|rcd|rccb|trip switch|residual current device|mcb ; 14 ; Switches off fast. Can be reset
Double insulation = double insulation|double insulated|square symbol ; 10 ; Plastic case, so no earth wire needed
Insulation = insulation|plastic coating|plastic casing|plastic|rubber ; 10 ; Covers the wires so you can't touch them
Switch in the live wire = switch|switches ; 4 ; Turning off disconnects the live wire
Cable grip = cable grip|cord grip ; 3 ; Stops wires being pulled out
Shuttered sockets = shutters|shuttered sockets|socket covers ; 1 ; Only open when the earth pin goes in

@2 SHF Name a part of the National Grid
Power station = power station|power stations|power plant|generator|generators ; 26 ; Generates at about 25 000 V
Step-up transformer = step-up transformer|step up transformer|step up|step-up ; 22 ; Increases p.d. to about 400 000 V
Transmission cables = cables|transmission cables|power lines|pylons|overhead cables|wires|transmission lines|pylon ; 22 ; Carry power across the country
Step-down transformer = step-down transformer|step down transformer|step down|step-down ; 20 ; Drops the p.d. to 230 V for homes
Homes and consumers = homes|houses|consumers|factories|offices|buildings|customers|users ; 6 ; Supplied at 230 V
Substation = substation|substations|sub station ; 4 ; Where step-down transformers are found
Transformer = transformer|transformers ; 2 ; Changes the p.d. of an alternating current

@2 SHF Name a reason the National Grid transmits electricity at very high potential difference
Lower current = ~(low|small|less|reduce|decrease).*current|~current.*(low|small|less|reduc|decreas) ; 34 ; P = IV, so the same power needs a smaller current
Less heating in the cables = ~heat|~thermal|~hot|~warm|~loss|~lost|~wast ; 34 ; P = I²R, so power lost heating the wires is much smaller
More efficient = ~efficien ; 22 ; Less energy is wasted
Thinner, cheaper cables = ~thin|~cheap|~cost ; 6 ; A smaller current needs thinner wires
Safer to step down = ~transform ; 2 ; Transformers let us step it back down for homes

@2 SHF Name a household appliance that transfers energy to a kinetic store
Fan = fan|electric fan|desk fan ; 24 ; An electric motor turns the blades
Washing machine = washing machine|washer|tumble dryer|dryer ; 14 ; The motor spins the drum
Hairdryer = hairdryer|hair dryer|hairdrier ; 12 ; A fan and a heating element
Drill = drill|electric drill|power drill|screwdriver ; 12 ; A motor turns the bit
Vacuum cleaner = vacuum cleaner|vacuum|hoover|hoover ; 12 ; A motor turns the fan
Blender = blender|food mixer|mixer|food processor|whisk ; 10 ; Blades spin fast
Electric toothbrush = electric toothbrush|toothbrush ; 4 ; A tiny motor
Electric car = electric car|electric scooter|e-bike|ebike ; 4 ; Motors turn the wheels
Lawnmower = lawnmower|lawn mower|strimmer ; 4 ; Motor-driven blades
Dishwasher = dishwasher ; 2 ; A motor pumps the water
Fridge = fridge|freezer|refrigerator ; 2 ; A motor drives the compressor

@2 SHF Name a household appliance with a high power rating
Kettle = kettle|electric kettle ; 28 ; About 2 to 3 kW
Electric shower = electric shower|shower ; 14 ; Up to about 10 kW
Oven = oven|cooker|hob|electric oven ; 12 ; A few kW
Heater = heater|electric heater|fan heater|storage heater|radiator ; 10 ; Typically 2 to 3 kW
Hairdryer = hairdryer|hair dryer ; 10 ; About 1 to 2 kW
Washing machine = washing machine ; 8 ; The heater uses most of the power
Tumble dryer = tumble dryer|dryer ; 6 ; About 2 to 3 kW
Iron = iron|steam iron ; 4 ; About 2 kW
Dishwasher = dishwasher ; 4 ; Heats water
Microwave = microwave|microwave oven ; 4 ; About 1 kW
Toaster = toaster ; 4 ; About 1 kW
Electric car charger = car charger|ev charger|electric car ; 1 ; Home chargers are about 7 kW

@2 SHF Name a use of a thermistor or LDR
Thermostat = ~thermostat|~heating|~boiler|~central ; 22 ; Switches the heating on when it's cold
Street lights = ~street|~lamp post ; 24 ; Turn on automatically at dusk
Thermometer = ~thermometer|~temperature (probe|sensor|gauge) ; 8 ; Digital thermometers use thermistors
Night light = ~night|~security light|~garden light|~outdoor light|~automatic light ; 10 ; Turns on when it gets dark
Fridge or freezer = ~fridge|~freezer ; 8 ; Monitors the temperature
Car engine = ~engine|~car ; 6 ; Checks engine temperature
Fire alarm = ~fire|~smoke ; 6 ; Detects heat
Screen brightness = ~screen|~phone|~brightness ; 4 ; Phones dim the screen in the dark
Camera light meter = ~camera|~exposure|~light meter ; 4 ; Sets the exposure
Burglar alarm = ~burglar|~alarm ; 4 ; Detects a beam being broken
Kettle = ~kettle|~oven|~toaster ; 2 ; Switches off at the right temperature

@2 SHF Name a piece of equipment used in the resistance required practical
Ammeter = ammeter|multimeter ; 22 ; Measures current, in series
Voltmeter = voltmeter ; 22 ; Measures p.d., in parallel
Metre ruler = ruler|metre ruler|meter ruler|metre rule|tape measure ; 12 ; Measure the length of wire
Power supply = power supply|battery|cell|low voltage supply|dc supply ; 14 ; Drives the current
Test wire = wire|test wire|resistance wire|nichrome|constantan ; 10 ; Thin wire with a high resistance
Crocodile clips = crocodile clips|crocodile clip|croc clips|clips|flying lead|jockey ; 8 ; Move one to change the length
Variable resistor = variable resistor|rheostat|potentiometer ; 6 ; Varies the current in the I-V practical
switch ; 4 ; Switch off between readings so the wire doesn't heat up
Micrometer = micrometer|vernier|callipers|calipers ; 2 ; Measures the wire's diameter

@2 SHF Name a metal used in electrical wiring or plugs
copper ; 60 ; Low resistance and bends easily
brass ; 20 ; Plug pins: hard and conducts well
aluminium|aluminum ; 10 ; Light, used in overhead power cables
gold ; 4 ; Used on connectors because it doesn't corrode
silver ; 3 ; The best conductor, but expensive
tungsten ; 2 ; Filament lamps, because it has a very high melting point
steel ; 1 ; Gives strength to overhead cables

@2 S Name an example of static electricity
Lightning = lightning|thunder|lightning strike ; 30 ; A huge spark between cloud and ground
Rubbing a balloon = ~balloon ; 26 ; Electrons move from your hair or jumper to the balloon
Shock from a car or door handle = ~shock|~car door|~door handle|~trolley|~zap ; 14 ; Charge builds up as you move, then sparks to metal
Hair standing on end = ~hair|~van de graaff ; 8 ; Like charges on each hair repel
Clothes clinging = ~cling|~cloth|~jumper|~sock|~crackl ; 8 ; Clothes rubbing in the dryer get charged
Dust on screens = ~dust|~screen|~tv ; 4 ; Charged screens attract dust
Sparks when refuelling = ~fuel|~petrol|~aircraft ; 4 ; Fuel lines are earthed to stop sparks
Photocopiers and printers = ~photocop|~printer|~inkjet|~spray paint|~precipitator ; 6 ; Useful applications of static

@2 S Name a material that becomes charged when rubbed with a cloth
Balloon = balloon|rubber balloon|rubber ; 20 ; Gains electrons and becomes negative
Polythene = polythene|polyethylene ; 18 ; Gains electrons and becomes negative
Acetate = acetate|cellulose acetate|perspex|acrylic ; 14 ; Loses electrons and becomes positive
Plastic = plastic|plastic comb|comb|ruler|plastic ruler ; 12 ; Most plastics charge easily
Wool or cloth = wool|cloth|duster|fur|silk|nylon|jumper ; 12 ; The cloth gains the opposite charge
Hair = hair ; 10 ; Often loses electrons
Glass = glass|glass rod ; 4 ; Becomes positive when rubbed with silk
Amber = amber|ebonite ; 2 ; Amber gave electricity its name (Greek "elektron")

@2 S Name a fact about electric fields
Stronger closer to the charge = ~(stronger|strong).*(close|near)|~(weaker|weak).*(far|distance)|~distance ; 24 ; The field weakens with distance
Lines point away from positive = ~away from (the )?positive|~(towards|to) (the )?negative|~positive to negative|~direction ; 22 ; Field lines show the force on a small positive charge
Like charges repel = ~like.*repel|~same.*repel|~repel ; 14 ; Two positives or two negatives push apart
Opposite charges attract = ~opposite|~unlike|~attract ; 12 ; Positive and negative pull together
Strong fields cause sparks = ~spark ; 2 ; Electrons are pulled off air molecules
Around charged objects = ~around|~charged object|~region|~space ; 26 ; A region where a charge feels a force

@3 SHF Name a state of matter
solid ; 32 ; Particles vibrate in fixed positions
liquid ; 32 ; Particles touch but can move past each other
gas ; 32 ; Particles are far apart and move fast and randomly
Plasma = plasma ; 3 ; An ionised gas, like the Sun. Beyond GCSE
Bose-Einstein condensate = bose einstein condensate|bose-einstein condensate|bec|superfluid ; 1 ; Exists close to absolute zero. Beyond GCSE

@3 SHF Name a change of state
Melting = melting|melt|fusion ; 22 ; Solid to liquid
Freezing = freezing|freeze|solidifying|solidification ; 14 ; Liquid to solid
Boiling = boiling|boil ; 16 ; Liquid to gas, throughout the liquid
Condensing = condensing|condensation|condense ; 14 ; Gas to liquid
Evaporating = evaporating|evaporation|evaporate|vaporisation|vaporization|vaporising ; 14 ; Liquid to gas, from the surface
Sublimation = sublimation|subliming|sublime ; 8 ; Solid straight to gas
Deposition = deposition|desublimation ; 2 ; Gas straight to solid, like frost

@3 SHF Name a property of the particles in a solid
Vibrate in fixed positions = ~vibrat|~fixed (position|place|point)|~can.?t move|~don.?t move ; 26 ; They vibrate but can't move around
Close together = ~close|~packed|~tight|~touch|~dense ; 26 ; Very little space between them
Regular arrangement = ~regular|~pattern|~lattice|~rows|~order|~arrange ; 20 ; Arranged in a regular pattern
Strong forces between them = ~strong|~force|~bond|~attract ; 18 ; Strong forces of attraction hold them in place
Low kinetic energy = ~low (kinetic )?energy|~less energy|~slow ; 6 ; Less kinetic energy than in a liquid or gas
Fixed shape = ~shape|~volume|~compress ; 4 ; A solid keeps its shape and can't be squashed

@3 SHF Name a property of the particles in a gas
Far apart = ~far|~spread|~space|~gap|~apart ; 26 ; Lots of space between them
Move randomly = ~random|~every direction|~all direction|~any direction ; 26 ; Random directions and random speeds
Move fast = ~fast|~quick|~high speed|~rapid ; 18 ; More kinetic energy than in a solid or liquid
Very weak forces = ~weak|~no force|~negligible|~insignificant|~little force|~no attract ; 16 ; The forces between them are so weak they hardly matter
Fill the container = ~fill|~container|~expand ; 6 ; A gas spreads out to fill its container
Can be compressed = ~compress|~squash ; 6 ; There is space to push them closer
Hit the walls = ~collid|~hit|~pressure|~bounce ; 2 ; Collisions with the walls cause pressure

@3 SHF Name a piece of equipment used to find the density of an object
Balance = balance|scales|top pan balance|electronic balance|mass balance ; 30 ; Measure the mass
Ruler = ruler|metre ruler|tape measure|vernier|callipers|calipers|micrometer ; 22 ; For regular shapes, measure the sides and work out volume
Measuring cylinder = measuring cylinder|graduated cylinder|cylinder ; 22 ; Read the volume of a liquid, or the rise when an object goes in
Eureka can = eureka can|displacement can|overflow can|eureka|displacement ; 18 ; Collects the water an irregular object displaces
water ; 6 ; Displaced water gives the volume
Beaker = beaker ; 2 ; Catches the displaced water

@3 SHF Name a unit of density
kg/m³ = kgm3|kg/m3|kg per m3|kilograms per metre cubed|kilograms per cubic metre|kg m-3|kilogram per metre cubed|kilogram per cubic metre ; 60 ; The SI unit. Water is 1000 kg/m³
g/cm³ = gcm3|g/cm3|g per cm3|grams per centimetre cubed|grams per cubic centimetre|g cm-3|gram per cubic centimetre ; 34 ; Water is 1 g/cm³
g/ml = g/ml|gml|grams per millilitre|g per ml ; 4 ; Same as g/cm³
kg/l = kg/l|kgl|kilograms per litre|g/l ; 2 ; Kilograms per litre

@3 SHF Name something that stays the same during a change of state
Mass = mass|weight ; 40 ; Mass is conserved because the number of particles doesn't change
Temperature = temperature|temp ; 30 ; The flat part of a heating curve
Kinetic energy of particles = ~kinetic ; 4 ; Temperature is steady, so average kinetic energy is too
Number of particles = ~number of (particles|atoms|molecules)|~particles|~atoms|~molecules ; 14 ; No particles are made or destroyed
Type of substance = ~substance|~chemical|~element|~compound|~identity|~properties ; 8 ; It's a physical change, so no new substances form
Total energy (closed system) = ~energy|~conserv ; 2 ; Energy is transferred, never destroyed

@3 SHF Name a unit of temperature
Degrees Celsius = celsius|degrees celsius|°c|degrees c|c|centigrade|degrees ; 44 ; Water freezes at 0 °C
Kelvin = kelvin|kelvins|k ; 30 ; 0 K is absolute zero, −273 °C
Fahrenheit = fahrenheit|°f|degrees fahrenheit|f ; 24 ; Water freezes at 32 °F
Rankine = rankine|reaumur ; 1 ; Rare historic scales

@3 SHF Name a way to increase the pressure of a gas in a container
Heat it = ~heat|~temp|~warm|~hot ; 34 ; Particles move faster and hit the walls harder and more often
Decrease the volume = ~volume|~compress|~squash|~smaller|~squeez|~piston|~push ; 34 ; Particles hit the walls more often
Add more gas = ~more (gas|particles|air|molecules)|~add|~pump|~inflat ; 26 ; More particles, more collisions
Shake it = ~shak ; 1 ; Adding energy warms it slightly

@3 SHF Name a unit of pressure
Pascal = pascal|pascals|pa ; 40 ; 1 Pa = 1 N/m²
N/m² = n/m2|nm2|newtons per metre squared|newtons per square metre|n per m2|nm-2|newton per square metre ; 18 ; The same as a pascal
Kilopascal = kilopascal|kilopascals|kpa ; 10 ; Atmospheric pressure is about 100 kPa
Atmosphere = atmosphere|atmospheres|atm ; 8 ; 1 atm ≈ 101 kPa
Bar = bar|bars|millibar|millibars|mbar ; 8 ; Weather maps use millibars
PSI = psi|pounds per square inch ; 6 ; Tyre pressures
mmHg = mmhg|millimetres of mercury|torr|inches of mercury ; 4 ; Blood pressure

@3 SHF Name a change of state where the substance takes in energy
Melting = melting|melt|fusion ; 34 ; The energy breaks bonds, so temperature doesn't change
Boiling = boiling|boil ; 28 ; Needs the specific latent heat of vaporisation
Evaporating = evaporating|evaporation|evaporate|vaporisation|vaporization ; 22 ; Why sweating cools you down
Sublimation = sublimation|subliming|sublime ; 16 ; Solid straight to gas

@3 SHF Name a change of state where the substance gives out energy
Freezing = freezing|freeze|solidifying|solidification ; 44 ; Bonds form and energy is released
Condensing = condensing|condensation|condense ; 44 ; Steam burns are bad because of this extra energy
Deposition = deposition|desublimation ; 6 ; Gas to solid, like frost forming

@3 SHF Name a word that describes how gas particles move
Random = random|randomly|random motion|random directions ; 40 ; Random directions and random speeds
Fast = fast|quickly|high speed|rapidly|quick ; 20 ; At room temperature, air molecules move at about 500 m/s
Constantly = constant|constantly|continuously|always ; 14 ; They never stop
Straight lines = straight lines|straight line|straight ; 10 ; Between collisions they travel in straight lines
Brownian = brownian|brownian motion ; 8 ; Smoke particles jiggle because air molecules hit them
Colliding = colliding|collide|collisions|bouncing|bounce|elastic collisions ; 6 ; They bounce off each other and the walls
Zigzag = zigzag|zig zag|zig-zag|erratic ; 2 ; A path of many random collisions

@3 SHF Name a material that is less dense than water
Wood = wood|balsa|oak|pine ; 24 ; Most woods float
Ice = ice ; 20 ; About 920 kg/m³. That's why icebergs float
Oil = oil|cooking oil|vegetable oil|olive oil|petrol ; 18 ; Oil floats on water
Cork = cork ; 10 ; Very low density
Polystyrene = polystyrene|styrofoam|foam ; 10 ; Mostly air
Plastic = plastic|polythene|polypropylene ; 6 ; Some plastics float
Air = air|helium|gas|hydrogen ; 6 ; Gases are about 1000 times less dense
Alcohol = alcohol|ethanol ; 2 ; About 790 kg/m³
Lithium = lithium|sodium|potassium ; 2 ; Metals that float on water

@3 SHF Name a very dense material
lead ; 30 ; About 11 300 kg/m³
gold ; 20 ; About 19 300 kg/m³
Iron or steel = iron|steel ; 14 ; About 7900 kg/m³
Mercury = mercury ; 6 ; A liquid metal at 13 500 kg/m³
Tungsten = tungsten ; 6 ; Almost as dense as gold
Platinum = platinum ; 4 ; About 21 400 kg/m³
Uranium = uranium ; 4 ; About 19 000 kg/m³
Osmium = osmium|iridium ; 4 ; The densest elements, about 22 600 kg/m³
Neutron star = neutron star|neutron star material|black hole ; 1 ; A teaspoon would weigh billions of tonnes

@3 S Name a law or rule about gases
Boyle's law = boyles law|boyle's law|boyle|pv constant|pv = constant|p1v1 = p2v2|pressure times volume is constant ; 60 ; pV = constant for a fixed mass of gas at constant temperature
Charles's law = charles law|charles's law|charles ; 16 ; Volume is proportional to absolute temperature. Beyond GCSE
Pressure law = pressure law|gay-lussac|gay lussacs law|gay lussac ; 14 ; Pressure is proportional to absolute temperature. Beyond GCSE
Ideal gas law = ideal gas law|ideal gas equation|pv = nrt|pv=nrt|general gas law ; 6 ; Combines all three. A Level

@3 SHF Name a substance that can sublime
Dry ice = dry ice|carbon dioxide|co2|solid carbon dioxide|solid co2 ; 50 ; Used for stage fog
Iodine = iodine ; 20 ; Turns straight into a purple vapour
Snow or ice = snow|ice|frost ; 6 ; In cold, dry, windy weather
Naphthalene = naphthalene|mothballs|moth balls ; 8 ; Mothballs slowly disappear
Ammonium chloride = ammonium chloride ; 6 ; Sublimes when heated
Air freshener = air freshener|solid air freshener ; 2 ; Solid gel air fresheners sublime
Arsenic = arsenic ; 1 ; Sublimes at 615 °C

@4 SHF Name a particle found in an atom
proton|protons ; 34 ; Positive, in the nucleus. Relative mass 1
neutron|neutrons ; 32 ; No charge, in the nucleus. Relative mass 1
electron|electrons ; 32 ; Negative, orbits in energy levels. Tiny mass
Quark = quark|quarks|up quark|down quark ; 2 ; Protons and neutrons are made of quarks. Beyond GCSE

@4 SHF Name a scientist who helped develop the model of the atom
Rutherford = rutherford|ernest rutherford ; 26 ; The alpha scattering experiment showed a tiny positive nucleus
Dalton = dalton|john dalton ; 20 ; Atoms as tiny spheres that can't be divided
Thomson = thomson|jj thomson|j j thomson|j.j. thomson|thompson ; 20 ; Discovered the electron and proposed the plum pudding model
Bohr = bohr|niels bohr|neils bohr ; 18 ; Electrons orbit at fixed distances (energy levels)
Chadwick = chadwick|james chadwick ; 10 ; Discovered the neutron in 1932
Geiger or Marsden = geiger|marsden|hans geiger|ernest marsden ; 4 ; Carried out the alpha scattering experiment
Democritus = democritus|leucippus ; 2 ; The ancient Greek idea of the atom
Schrödinger = schrodinger|schroedinger|heisenberg|de broglie ; 1 ; Quantum models. Beyond GCSE

@4 SHF Name a type of nuclear radiation
Alpha = alpha|alpha particle|alpha particles|α|alpha radiation ; 32 ; A helium nucleus: 2 protons and 2 neutrons
Beta = beta|beta particle|beta particles|β|beta radiation|beta minus ; 30 ; A fast electron from the nucleus
Gamma = gamma|gamma rays|gamma ray|γ|gamma radiation ; 30 ; An electromagnetic wave from the nucleus
Neutron = neutron|neutrons|neutron radiation ; 6 ; Neutrons can also be emitted
Positron = positron|beta plus|positron emission ; 1 ; Beta-plus decay. Beyond GCSE

@4 SHF Name something that absorbs alpha radiation
Paper = paper|sheet of paper|a sheet of paper|card|cardboard ; 50 ; A single sheet stops alpha
Skin = skin|dead skin ; 20 ; Alpha can't get past the outer layer of skin
A few cm of air = air|a few cm of air|few centimetres of air|5cm of air ; 18 ; Alpha only travels a few centimetres
Clothing = clothing|clothes|cloth|fabric ; 6 ; Thin materials stop alpha
Aluminium = aluminium|lead|metal|concrete|wood|plastic|glass ; 6 ; Anything that stops beta or gamma stops alpha too

@4 SHF Name something that absorbs beta radiation
Aluminium = aluminium|aluminum|aluminium sheet|a few mm of aluminium|thin aluminium|aluminium foil ; 50 ; A few millimetres of aluminium
Metal = metal|thin metal|metal sheet ; 10 ; Thin metal sheets work
Lead = lead ; 12 ; Thick lead stops beta easily
Concrete = concrete ; 8 ; Thick concrete stops beta
Perspex or plastic = perspex|plastic|acrylic|thick plastic ; 8 ; Perspex is often used to shield beta sources
Wood = wood|wooden ; 4 ; A few cm of wood
Water = water ; 4 ; A few cm of water
Air = air|1m of air|a metre of air ; 4 ; Beta travels about a metre in air

@4 S Name a source of background radiation
Radon gas = radon|radon gas ; 26 ; Seeps from rocks like granite. The biggest UK source
Rocks = rocks|rock|granite|ground|soil|earth ; 18 ; Contain uranium and thorium
Cosmic rays = cosmic rays|cosmic radiation|cosmic|space|the sun|sun|stars ; 22 ; Particles from space
Medical X-rays = medical|x-rays|x rays|xrays|medical x rays|ct scans|hospitals|scans ; 10 ; The biggest artificial source
Food and drink = food|food and drink|bananas|banana|water|drink ; 8 ; Contain potassium-40 and carbon-14
Nuclear weapons testing = nuclear weapons|weapons testing|fallout|nuclear bombs|bomb tests ; 6 ; Fallout from tests in the 1950s and 60s
Nuclear accidents = nuclear accidents|chernobyl|fukushima|accidents ; 4 ; Released radioactive material
Building materials = buildings|building materials|bricks|concrete ; 3 ; Bricks and stone contain radioactive isotopes
Your own body = body|our bodies|human body|potassium-40|potassium|carbon-14 ; 2 ; You're slightly radioactive
Flying = flights|flying|planes|aeroplanes|air travel ; 1 ; Less atmosphere shields you from cosmic rays

@4 SHF Name a unit used when measuring radioactivity
Becquerel = becquerel|becquerels|bq ; 34 ; Activity: 1 Bq = 1 decay per second
[S] Sievert = sievert|sieverts|sv|millisievert|millisieverts|msv ; 22 ; Radiation dose: a measure of health risk
Counts per second = counts per second|counts per minute|cps|cpm|count rate|counts|counts per min ; 14 ; Count rate from a Geiger-Müller tube
Years = years|year|seconds|days|hours ; 6 ; Half-lives can be given in any unit of time
Gray = gray|grays|gy ; 3 ; Absorbed dose. Beyond GCSE
Curie = curie|curies|rem|rad|roentgen ; 2 ; Older units

@4 SHF Name a way to protect yourself from radiation
Shielding = shielding|shield|lead|lead shielding|lead apron|lead screen|concrete|barrier ; 24 ; Absorbs the radiation
Keep your distance = ~distance|~far|~tongs|~away|~forceps ; 22 ; Use tongs and stand back
Limit the time = ~time|~short|~quick|~less exposure ; 18 ; Less time means a smaller dose
Gloves = gloves|rubber gloves ; 12 ; Prevents contamination of your hands
Protective clothing = protective clothing|hazmat|suit|protective suit|lab coat|apron|ppe ; 10 ; Stops radioactive material getting on you
Film badge = film badge|dosimeter|badge|monitor ; 6 ; Measures your dose
Mask = mask|respirator|face mask ; 4 ; Stops you breathing in radioactive dust
Wash = wash|washing|wash hands|shower|decontaminate ; 4 ; Removes contamination
Store sources safely = ~store|~box|~lead.?lined|~locked ; 2 ; Lead-lined boxes

@4 SHF Name a property of alpha particles
Strongly ionising = ~ionis|~ioniz ; 26 ; The most ionising type of radiation
Short range = ~range|~few cm|~centimetre|~cm|~short|~not far|~travel ; 20 ; Only a few centimetres in air
Stopped by paper = ~paper|~skin|~card ; 20 ; Low penetrating power
Positive charge = ~positive|~\+2|~2\+|~charge ; 14 ; Charge of +2
Helium nucleus = ~helium|~2 protons|~two protons|~neutrons ; 12 ; 2 protons and 2 neutrons
Heavy = ~heavy|~mass|~massive|~big|~large ; 4 ; Mass number 4, much heavier than beta
Slow = ~slow ; 2 ; About 5% of the speed of light
Dangerous inside the body = ~inside|~swallow|~inhal|~body ; 2 ; Very damaging if swallowed or breathed in

@4 SHF Name a property of gamma radiation
Very penetrating = ~penetrat|~range|~far|~unlimited|~through ; 26 ; Only reduced by thick lead or concrete
Electromagnetic wave = ~electromagnetic|~^em\b|~wave|~ray ; 22 ; Short wavelength, high frequency
Weakly ionising = ~ionis|~ioniz ; 22 ; The least ionising of the three
No charge = ~charge|~neutral ; 12 ; Not deflected by electric or magnetic fields
No mass = ~mass ; 10 ; Doesn't change the mass number
Stopped by lead = ~lead|~concrete ; 6 ; Several cm of lead or metres of concrete
Speed of light = ~speed of light|~fast|~3 ?x ?10 ; 2 ; Travels at 3 × 10⁸ m/s

@4 SHF Name a change that happens during beta decay
Neutron turns into a proton = ~neutron.*proton|~neutron (turns|changes|becomes|decays) ; 30 ; A neutron becomes a proton and an electron
Atomic number goes up by 1 = ~(atomic|proton) number.*(1|one|up|increase|rise)|~one more proton|~gains a proton|~extra proton|~proton number|~atomic number ; 30 ; Z goes up by one
New element = ~new element|~different element|~element changes|~changes element ; 20 ; A different number of protons means a different element
Mass number stays the same = ~mass number|~mass (stays|is) (the )?same|~same mass ; 12 ; A proton replaces a neutron
Electron is emitted = ~electron|~beta particle ; 8 ; The fast electron is the beta particle

@4 SHF Name a radioactive isotope
Uranium = uranium|uranium-235|uranium-238|u-235|u235|u-238|uranium 235|uranium 238 ; 22 ; Fuel for nuclear reactors
Carbon-14 = carbon-14|carbon 14|c-14|c14|carbon ; 18 ; Used for carbon dating. Half-life about 5700 years
Radon = radon|radon-222|radon 222 ; 8 ; A gas from rocks
Plutonium = plutonium|plutonium-239|pu-239 ; 8 ; Made in reactors
Iodine-131 = iodine|iodine-131|iodine 131|i-131|iodine-123 ; 6 ; Medical tracer for the thyroid
Cobalt-60 = cobalt|cobalt-60|cobalt 60|co-60 ; 6 ; Gamma source for sterilising and radiotherapy
Radium = radium|radium-226 ; 4 ; Discovered by Marie Curie
Americium-241 = americium|americium-241|am-241 ; 4 ; Alpha source in smoke alarms
Technetium-99m = technetium|technetium-99m|tc-99m ; 4 ; The most used medical tracer
Strontium-90 = strontium|strontium-90|sr-90 ; 4 ; A beta source
Potassium-40 = potassium|potassium-40|k-40 ; 3 ; Found in bananas
Caesium-137 = caesium|cesium|caesium-137|cs-137 ; 3 ; Released by Chernobyl
Tritium = tritium|hydrogen-3|h-3 ; 2 ; Radioactive hydrogen
Polonium = polonium|polonium-210|thorium|thorium-232 ; 2 ; Both are alpha emitters

@4 SHF Name an observation or conclusion from the alpha scattering experiment
Most went straight through = ~most|~straight through|~went through|~passed through|~mostly empty|~empty space ; 34 ; So most of the atom is empty space
Some were deflected = ~deflect|~some|~small angle|~change direction ; 26 ; Repelled by something positive
A few bounced back = ~bounce|~back|~reflect|~large angle|~few|~1 in ; 24 ; About 1 in 10 000 deflected through large angles
Tiny nucleus = ~(tiny|small) nucleus|~nucleus is (tiny|small)|~small|~tiny ; 6 ; The nucleus is 10 000 times smaller than the atom
Positive nucleus = ~positive ; 6 ; Alpha particles are positive, so like charges repel
Mass in the nucleus = ~mass ; 4 ; Most of the mass is concentrated at the centre
Plum pudding model was wrong = ~plum|~pudding|~disprov|~wrong ; 2 ; It led to the nuclear model

@4 SHF Name a way that ionising radiation can harm the body
Cancer = cancer|cancers|tumour|tumours|leukaemia|leukemia ; 34 ; Damaged cells can divide uncontrollably
Kills cells = ~kill|~death|~destroy|~cell damage|~damag ; 22 ; High doses kill cells outright
Mutations = ~mutat|~dna|~gene|~genetic ; 20 ; Damages DNA in the nucleus
Radiation sickness = ~sickness|~poison|~vomit|~nausea ; 8 ; Caused by a large dose all at once
Burns = ~burn ; 8 ; Damages the skin
Hair loss = ~hair ; 4 ; Hair follicle cells are damaged
Sterility = ~steril|~infertil|~birth defect ; 2 ; Damages reproductive cells
Cataracts = ~cataract|~eye|~blind ; 2 ; Damages the lens of the eye

@4 SHF Name a device used to detect radiation
Geiger-Müller tube = geiger muller tube|geiger-muller tube|geiger counter|geiger|gm tube|geiger-mueller|geiger mueller|gm counter|geiger tube ; 60 ; Clicks every time it detects a decay
Photographic film = photographic film|film|film badge|photographic plate ; 16 ; Darkens when exposed to radiation
Cloud chamber = cloud chamber|bubble chamber ; 10 ; Shows the tracks of particles
Dosimeter = dosimeter|personal dosimeter ; 6 ; Worn by workers to measure dose
Scintillation counter = scintillation counter|scintillator|gamma camera ; 6 ; Flashes of light when hit by radiation
Spark counter = spark counter|spark chamber|ionisation chamber|ionization chamber ; 2 ; Sparks show ionisation

@4 S Name a use of nuclear radiation
Treating cancer = ~cancer|~tumour|~tumor|~radiotherapy ; 24 ; Gamma beams or implants destroy cancer cells
Medical tracers = ~tracer|~imaging|~gamma camera|~diagnos|~scan|~organ ; 20 ; Gamma emitters with a short half-life are injected
Sterilising = ~sterili|~bacteria|~equipment|~surgical ; 12 ; Gamma rays kill microbes on medical equipment
Smoke alarms = ~smoke|~fire alarm|~smoke detector ; 12 ; Alpha particles ionise the air
Thickness monitoring = ~thick|~paper|~aluminium foil|~foil ; 10 ; Beta sources control the thickness of sheets
Carbon dating = ~dating|~carbon|~\bage\b ; 8 ; Uses carbon-14 to find the age of old remains
Food irradiation = ~food ; 6 ; Kills bacteria so food lasts longer
Nuclear power = ~power|~electricity|~energy|~reactor ; 4 ; Fission of uranium
Leak detection = ~leak|~pipe ; 4 ; Tracers show where a pipe is leaking

@4 S Name something produced when uranium-235 undergoes fission
Neutrons = ~neutron ; 40 ; Two or three neutrons, which can cause more fission
Smaller nuclei = ~(smaller|daughter|two) (nuclei|nucleus|atoms|elements)|~fission products|~daughter ; 24 ; Two nuclei of roughly equal size
Gamma rays = ~gamma ; 22 ; Energy is released as gamma radiation
Energy = ~energy|~heat|~kinetic|~thermal ; 6 ; The products fly apart with kinetic energy
Barium = ~barium ; 4 ; A common fission product
Krypton = ~krypton ; 4 ; A common fission product
Chain reaction = ~chain ; 1 ; The neutrons go on to split more nuclei

@4 S Name a part of a nuclear reactor
Fuel rods = fuel rods|fuel rod|fuel|uranium|uranium rods|uranium fuel ; 26 ; Uranium fuel where fission happens
Control rods = control rods|control rod|boron|boron rods|cadmium ; 26 ; Absorb neutrons to control the chain reaction
Moderator = moderator|graphite|water moderator ; 16 ; Slows neutrons down so they cause more fission
Coolant = coolant|water|carbon dioxide|cooling water|gas coolant ; 12 ; Carries heat away from the core
Reactor core = core|reactor core|reactor ; 6 ; Where the chain reaction happens
Concrete shield = concrete|shield|shielding|concrete shield|containment ; 6 ; Absorbs radiation
Heat exchanger = heat exchanger|boiler|steam generator ; 4 ; Heats water to make steam
Turbine = turbine|turbines|generator ; 3 ; Steam turns turbines and generators
Pressure vessel = pressure vessel|steel vessel ; 1 ; A thick steel container

@4 S Name something needed for nuclear fusion to happen
Very high temperature = ~temp|~hot|~heat|~million ; 34 ; Nuclei must move fast enough to overcome repulsion
Hydrogen = ~hydrogen|~deuterium|~tritium|~fuel ; 26 ; Isotopes of hydrogen fuse into helium
High pressure or density = ~pressure|~dens|~squeez|~compress|~close ; 24 ; Nuclei need to be close together
Overcome repulsion = ~repuls|~repel|~electrostatic|~overcome ; 10 ; Both nuclei are positive and repel each other
Magnetic fields = ~magnet|~tokamak|~plasma ; 4 ; Reactors hold the plasma with magnets
Gravity = ~gravit|~star|~sun ; 2 ; In stars, gravity provides the pressure

@5 SHF Name a vector quantity
velocity ; 26 ; Speed in a given direction
force|forces ; 24 ; Has size and direction, measured in newtons
displacement ; 14 ; Distance in a given direction
acceleration|deceleration ; 14 ; Rate of change of velocity
weight ; 10 ; The force of gravity on a mass
[SH] Momentum = momentum ; 6 ; p = mv. Direction matters in collisions
A named force = friction|drag|air resistance|tension|thrust|lift|upthrust|normal contact force|reaction force|gravity ; 4 ; Every force is a vector
Gravitational field strength = gravitational field strength|g|field strength|magnetic field|electric field|magnetic flux density ; 2 ; Fields have a direction too

@5 SHF Name a scalar quantity
speed ; 26 ; How fast, with no direction
distance ; 22 ; How far, with no direction
mass ; 16 ; Measured in kg. Not the same as weight
time ; 14 ; Measured in seconds
energy|work done|work|kinetic energy ; 10 ; Measured in joules
temperature ; 6 ; Measured in °C or K
power ; 3 ; Measured in watts
density ; 2 ; Measured in kg/m³
volume ; 2 ; Measured in m³
Other scalars = charge|resistance|current|potential difference|voltage|pressure|area|frequency|wavelength|half-life|length|amplitude ; 1 ; All size, no direction

@5 SHF Name a contact force
friction ; 30 ; Opposes motion between surfaces
Air resistance = air resistance|drag|water resistance ; 30 ; Friction from moving through a fluid
tension ; 14 ; In a stretched rope or string
Normal contact force = normal contact force|normal force|reaction force|normal reaction|reaction|contact force|support force ; 12 ; Pushes up from a surface
upthrust|buoyancy ; 8 ; Why things float
thrust ; 4 ; Pushes a rocket or plane forward
lift ; 2 ; Air pushing up on a wing
Push or pull = push|pull|pushing|pulling|kick|hit ; 1 ; Any push needs contact

@5 SHF Name a non-contact force
Gravity = gravity|gravitational|weight|gravitational force ; 36 ; Acts between any two masses
Magnetic = magnetic|magnetism|magnetic force|magnet ; 30 ; Between magnets and magnetic materials
Electrostatic = electrostatic|electric|static|electrostatic force|electrical|electromagnetic ; 24 ; Between electric charges
Strong nuclear = strong nuclear|strong force|strong nuclear force|nuclear ; 2 ; Holds the nucleus together. Beyond GCSE
Weak nuclear = weak nuclear|weak force|weak nuclear force ; 1 ; Causes beta decay. Beyond GCSE

@5 SHF Name a unit used in forces and motion
Newton = newton|newtons|n ; 24 ; Force
m/s = m/s|ms-1|ms|metres per second|meters per second|metre per second ; 18 ; Speed and velocity
m/s² = m/s2|ms-2|m/s/s|metres per second squared|metres per second per second|meters per second squared ; 12 ; Acceleration
Kilogram = kilogram|kilograms|kg ; 12 ; Mass
Metre = metre|metres|meter|meters|m ; 8 ; Distance and displacement
N/kg = n/kg|nkg|newtons per kilogram|newton per kilogram|nkg-1 ; 6 ; Gravitational field strength
Joule = joule|joules|j ; 6 ; Work done
Second = second|seconds|s ; 4 ; Time
[S] Newton metre = newton metre|newton metres|newton meter ; 4 ; Moment of a force
N/m = n/m|newtons per metre|newton per metre|nm-1 ; 3 ; Spring constant
[SH] kg m/s = kgm/s|kg m/s|kgms-1|kilogram metres per second|kg m s-1|kilogram metre per second ; 3 ; Momentum
Mph or km/h = mph|km/h|kmh|miles per hour|kilometres per hour ; 2 ; Everyday speed units

@5 SHF Name a factor that increases a driver's thinking distance
Speed = ~speed|~fast|~quick|~velocity ; 28 ; Double the speed, double the thinking distance
Tiredness = ~tired|~fatigue|~sleep ; 18 ; Slows reactions
Alcohol = ~alcohol|~drink|~drunk|~beer|~wine ; 20 ; Slows reactions
Drugs = ~drug|~medic|~cannabis|~high ; 14 ; Some medicines and illegal drugs slow reactions
Distractions = ~distract|~phone|~mobile|~text|~radio|~music|~talking|~passenger|~eat ; 16 ; Using a phone or chatting delays your response
Age = ~age|~old ; 2 ; Reactions slow with age
Poor visibility = ~fog|~dark|~visib|~night ; 2 ; Hazards are noticed later

@5 SHF Name a factor that increases a car's braking distance
Speed = ~speed|~fast|~quick|~velocity ; 26 ; Braking distance rises with the square of speed
Wet or icy road = ~wet|~ic(e|y)|~rain|~snow|~weather|~slippery|~frost ; 26 ; Less friction between tyres and road
Worn brakes = ~brake ; 16 ; Less braking force
Worn tyres = ~tyre|~tire|~tread ; 16 ; Less grip
Heavier car = ~mass|~heav|~weight|~load|~passenger ; 12 ; More kinetic energy to transfer
Road surface = ~surface|~gravel|~oil|~leaves|~road ; 4 ; Loose surfaces give less grip
Downhill = ~downhill|~slope|~hill ; 1 ; Gravity works against the brakes

@5 SHF Name something you can find from a velocity-time graph
Acceleration = ~accel|~gradient|~slope|~deceleration ; 40 ; The gradient
Distance travelled = ~distance|~displacement|~area|~how far ; 40 ; The area under the graph
Velocity = ~velocity|~speed ; 14 ; Read it off the y-axis
Time = ~time|~how long ; 4 ; Read it off the x-axis
When it's at rest or steady = ~rest|~stationary|~constant|~steady|~stop ; 2 ; A flat line means constant velocity

@5 SHF Name a force acting on a car driving along a road
Driving force = driving force|thrust|engine force|forward force|driving|engine|push ; 22 ; From the engine through the wheels
Air resistance = air resistance|drag|wind resistance ; 22 ; Increases with speed
Friction = friction|rolling resistance ; 18 ; Between tyres and road
Weight = weight|gravity|gravitational force ; 16 ; Pulls down
Normal contact force = normal contact force|normal force|reaction force|reaction|contact force|support force|upward force ; 12 ; The road pushes up
Braking force = braking force|brakes|braking ; 4 ; Only when braking
Lift or downforce = lift|downforce ; 1 ; Racing cars use wings for downforce

@5 SHF Name a force acting on an aeroplane in flight
Thrust = thrust|engine|engine force|driving force|forward force ; 26 ; From the engines
Drag = drag|air resistance|friction ; 26 ; Opposes motion
Lift = lift|upthrust ; 24 ; From air flowing over the wings
Weight = weight|gravity|gravitational force ; 24 ; Pulls down

@5 SHF Name an object that stores elastic potential energy when stretched or squashed
Spring = spring|springs|coiled spring|slinky ; 30 ; Ee = ½ke²
Rubber band = rubber band|elastic band|rubber bands|elastic bands|band|elastic|hair tie ; 26 ; Stretches a lot
Trampoline = trampoline ; 10 ; Springs around the edge
Bow = bow|bow and arrow|longbow ; 8 ; Energy goes to the arrow's kinetic store
Bungee cord = bungee|bungee cord|bungee rope|bungee jump ; 6 ; Stretches as you fall
Catapult = catapult|slingshot ; 6 ; Elastic store to kinetic store
Ball = ball|tennis ball|football|bouncy ball|balloon ; 4 ; Squashes on impact
Diving board = diving board|springboard ; 3 ; Bends then springs back
Pole vault = pole vault|pole ; 2 ; The bent pole launches the athlete
Muscles and tendons = muscle|muscles|tendon|tendons|achilles ; 1 ; Your tendons store energy when you run

@5 SHF Name a way to change the shape of an object
Stretching = stretching|stretch|pulling|tension|pull ; 30 ; Needs forces pulling in opposite directions
Compressing = compressing|compress|squashing|squash|squeezing|squeeze|compression|pushing|crushing ; 30 ; Forces pushing inwards
Bending = bending|bend|flexing ; 26 ; Forces at different points
Twisting = twisting|twist|torsion ; 10 ; Opposite turning forces
Shearing = shearing|shear|tearing|cutting ; 2 ; Forces sliding layers past each other

@5 SHF Name a measuring instrument used in a forces required practical
Newtonmeter = newtonmeter|newton meter|force meter|spring balance|forcemeter ; 22 ; Measures force
Ruler = ruler|metre ruler|metre rule|meter ruler|tape measure ; 20 ; Measures extension or distance
Light gate = light gate|light gates ; 14 ; Measures speed or acceleration
Stopwatch = stopwatch|stop watch|stop clock|timer ; 14 ; Times the motion
Balance = balance|scales|top pan balance|electronic balance ; 10 ; Measures mass
Masses = masses|weights|mass hanger|slotted masses|hanging masses ; 6 ; Apply known forces
Ticker timer = ticker timer|ticker tape ; 6 ; Dots every 0.02 s
Data logger = data logger|datalogger|motion sensor|computer ; 4 ; Records results automatically
Pointer = pointer|fiducial marker|marker ; 2 ; Helps read the ruler accurately

@5 SHF Name a situation where friction is useful
Brakes = ~brak|~stop ; 26 ; Brake pads rub on the disc
Walking = ~walk|~run|~shoe|~slip|~grip|~foot|~feet ; 26 ; Stops your feet slipping
Tyres on the road = ~tyre|~tire|~road|~car|~drive|~bike|~wheel ; 14 ; Without it the wheels would spin
Holding things = ~hold|~grip|~pick|~hand ; 8 ; Stops things sliding out of your hand
Writing = ~writ|~pencil|~pen|~chalk ; 8 ; A pencil leaves graphite on paper
Striking a match = ~match|~fire|~lighter ; 6 ; Friction heats the match head
Climbing = ~climb|~rope ; 4 ; Ropes and hands grip
Nuts, bolts and knots = ~nut|~bolt|~screw|~knot|~nail ; 4 ; Friction holds them in place
Sports = ~ball|~spin|~violin|~bow ; 2 ; Spin on a ball, or a bow on a violin string

@5 S Name a device that uses a lever or moments
Seesaw = seesaw|see-saw|see saw|teeter totter ; 22 ; Balanced when clockwise and anticlockwise moments are equal
Spanner = spanner|wrench ; 14 ; A longer handle gives a bigger moment
Crowbar = crowbar|pry bar|jemmy ; 12 ; A small force lifts a big load
Door = door|door handle|doorknob|door hinge ; 10 ; Push far from the hinge
Wheelbarrow = wheelbarrow|wheel barrow ; 10 ; The load is near the pivot
Scissors = scissors|shears ; 8 ; Two levers joined at a pivot
Bottle opener = bottle opener|can opener|tin opener ; 8 ; A small force at the end
Pliers = pliers|pincers|nutcracker ; 6 ; Multiply your grip force
Crane = crane|tower crane ; 6 ; Uses a counterweight to balance moments
Gears = gears|gear|bicycle|bike ; 4 ; Gears transmit the rotational effect of forces
Tongs or tweezers = tongs|tweezers|chopsticks ; 2 ; The effort is between pivot and load
Your arm = arm|forearm|elbow|jaw|foot ; 2 ; Your bones and muscles are levers

@5 S Name a factor that affects the pressure in a liquid
Depth = depth|deep|height|height of liquid|deeper|how deep ; 40 ; p = hρg
Density = density|dense|type of liquid ; 34 ; Denser liquids give more pressure
Gravitational field strength = gravitational field strength|g|gravity ; 22 ; Pressure would be smaller on the Moon
Atmospheric pressure = atmospheric pressure|air pressure|atmosphere ; 4 ; Air presses on the surface too

@5 S Name a safety feature that reduces the force of an impact
Airbag = airbag|airbags|air bag|air bags ; 26 ; Increases the time it takes to stop
Seat belt = seat belt|seatbelt|seat belts|seatbelts ; 26 ; Stretches slightly, so you slow down over a longer time
Crumple zones = crumple zone|crumple zones|crumple ; 24 ; The car crumples so the change in momentum takes longer
Helmet = helmet|cycle helmet|bike helmet|crash helmet ; 10 ; Foam crushes on impact
Crash mat = crash mat|gym mat|crash mats|mat|mats ; 6 ; Soft landing takes longer to stop you
Padding = padding|shin pads|knee pads|gloves|boxing gloves|cushioning ; 4 ; Spreads the impact over a longer time
Side impact bars = side impact bars|roll cage|collapsible steering column|headrest|head restraint ; 2 ; Other car safety features
Running shoes = trainers|running shoes|shoes ; 2 ; Cushioned soles

@6 SHF Name a type of electromagnetic wave
Radio waves = radio|radio waves|radio wave ; 16 ; Longest wavelength, lowest frequency
Microwaves = microwave|microwaves ; 14 ; Cooking and satellite communication
Infrared = infrared|infra-red|ir|infra red ; 14 ; Felt as heat
Visible light = visible light|visible|light ; 14 ; The only part we can see
Ultraviolet = ultraviolet|uv|ultra violet|ultra-violet ; 14 ; Causes sunburn
X-rays = x-rays|x-ray|xray|xrays|x rays|x ray ; 14 ; Pass through soft tissue but not bone
Gamma rays = gamma|gamma rays|gamma ray|gamma radiation ; 14 ; Shortest wavelength, highest frequency

@6 SHF Name a use of microwaves
Cooking = ~cook|~heat(ing)? food|~microwave oven|~oven|~food ; 40 ; Water molecules in food absorb microwaves
Satellite communication = ~satellite|~sat nav ; 22 ; They pass through the atmosphere
Mobile phones = ~phone|~mobile|~cell ; 18 ; Phone signals are microwaves
Wi-Fi = ~wi.?fi|~internet|~router|~bluetooth ; 10 ; Wireless networks
Radar = ~radar|~speed camera ; 6 ; Detects aircraft and ships
Satellite TV = ~tv|~television ; 4 ; Signals beamed from satellites

@6 SHF Name a use of infrared
Remote controls = ~remote|~tv control ; 26 ; Pulses of infrared carry the signal
Thermal imaging = ~thermal|~imag|~camera|~heat seek|~heat vision ; 24 ; Shows hot objects
Cooking = ~cook|~grill|~toast|~oven|~food ; 14 ; Grills and toasters
Electric heaters = ~heater|~heating|~radiator|~warm ; 12 ; Transfer energy by infrared radiation
Night vision = ~night ; 8 ; Detects warm bodies in the dark
Optical fibres = ~fibre|~fiber|~optic|~broadband ; 6 ; Carry data as pulses of infrared
Security sensors = ~security|~burglar|~alarm|~sensor|~motion|~pir|~automatic door ; 6 ; Detect body heat
Ear thermometers = ~thermometer|~temperature ; 2 ; Measure infrared from your eardrum

@6 SHF Name a use of ultraviolet
Security marking = ~security|~mark|~bank ?note|~forg|~counterfeit|~fake|~invisible ink|~pen ; 24 ; Invisible ink glows under UV
Sun beds = ~sun ?bed|~tan|~sunbed ; 20 ; Darkens the skin
Black lights = ~black ?light|~glow|~disco|~club ; 6 ; Make some materials glow
Energy-efficient lamps = ~lamp|~bulb|~light|~fluorescent ; 14 ; UV makes the coating glow
Sterilising water = ~steril|~water|~kill|~bacteria|~disinfect|~germ ; 14 ; Kills microbes
Curing nail polish = ~nail|~gel|~cur(e|ing)|~dental|~fill ; 4 ; UV sets resins and gels
Vitamin D = ~vitamin ; 4 ; Your skin makes vitamin D in sunlight
Detecting forged art or crime scenes = ~crime|~forensic|~art ; 2 ; Reveals hidden stains and repairs

@6 SHF Name a use of X-rays or gamma rays
Medical imaging = ~bone|~imag|~x.?ray|~scan|~ct|~fracture|~break|~broken|~teeth|~dentist ; 40 ; X-rays pass through soft tissue but not bone
Treating cancer = ~cancer|~tumour|~tumor|~radiotherapy ; 18 ; Kill cancer cells
Airport security = ~airport|~security|~luggage|~baggage|~bag ; 18 ; Scan bags for hidden objects
Sterilising = ~steril|~bacteria|~equipment|~kill|~surgical ; 12 ; Gamma rays kill microbes on equipment
Food irradiation = ~food ; 4 ; Keeps food fresh for longer
Tracers = ~tracer|~gamma camera ; 4 ; Gamma emitters show where substances go
Checking welds = ~weld|~crack|~flaw|~pipe ; 2 ; Shows faults inside metal
Astronomy = ~astronom|~telescope|~space ; 2 ; X-ray telescopes see black holes

@6 SHF Name a danger of ultraviolet, X-rays or gamma rays
Cancer = ~cancer|~tumour|~leukaemia|~leukemia ; 34 ; Ionising radiation can damage DNA
Sunburn = ~burn ; 18 ; UV burns the skin
Mutations = ~mutat|~dna|~gene ; 16 ; Changes in genes
Premature ageing = ~\bage(ing)?\b|~aging|~wrinkle|~old ; 14 ; UV ages skin faster
Eye damage = ~eye|~blind|~cataract ; 10 ; UV can damage the eyes
Kills cells = ~kill|~cell|~death|~damage ; 8 ; Large doses kill cells
Radiation sickness = ~sick|~poison ; 2 ; From very large doses

@6 SHF Name a property that all electromagnetic waves share
Transverse = ~transverse ; 30 ; Oscillations are at right angles to the direction of travel
Same speed in a vacuum = ~speed|~fast|~3 ?x ?10|~300 ?000 ; 30 ; All travel at 3 × 10⁸ m/s in a vacuum
Can travel through a vacuum = ~vacuum|~space|~no medium|~without a medium ; 24 ; Unlike sound
Transfer energy = ~energy ; 14 ; From source to absorber
Can be reflected or refracted = ~reflect|~refract|~absorb|~transmit ; 2 ; At a boundary

@6 SHF Name a transverse wave
Light = light|visible light|light waves ; 26 ; All electromagnetic waves are transverse
Water waves = water|water waves|ripples|ripple|ocean waves|sea waves|waves on water ; 22 ; The surface moves up and down
Any electromagnetic wave = electromagnetic|em waves|em wave|electromagnetic waves|radio|microwaves|infrared|ultraviolet|x-rays|gamma|radio waves|uv|x-ray|gamma rays ; 20 ; All EM waves are transverse
Wave on a string = string|rope|waves on a string|guitar string|slinky shaken sideways|skipping rope ; 10 ; Shake one end side to side
[S] S waves = s waves|s wave|secondary waves|seismic s waves|s-waves|s-wave ; 8 ; Seismic waves that can't travel through liquids
Mexican wave = mexican wave|stadium wave ; 2 ; People stand up and sit down as it passes

@6 SHF Name a longitudinal wave
Sound = sound|sound waves|sound wave ; 60 ; Vibrations parallel to the direction of travel
Ultrasound = ultrasound|ultrasonic|ultrasound waves ; 12 ; Sound too high for humans to hear
[S] P waves = p waves|p wave|primary waves|seismic p waves|p-waves|p-wave ; 14 ; Seismic waves that travel through solids and liquids
Slinky pushed = slinky|spring|compression waves|pushed slinky ; 8 ; Push and pull one end
Shock waves = shock waves|shock wave|sonic boom|infrasound|pressure waves ; 2 ; Very loud pressure waves

@6 SHF Name a property of a wave that you can measure
Wavelength = wavelength|λ|lambda ; 22 ; Distance from one point to the same point on the next wave
Frequency = frequency|hertz|f ; 22 ; Number of waves passing a point per second
Amplitude = amplitude|height ; 20 ; Maximum displacement from rest
Wave speed = speed|wave speed|velocity|v ; 18 ; v = fλ
Period = period|time period|t ; 12 ; T = 1/f
Intensity = intensity|loudness|brightness|pitch|volume ; 4 ; Linked to amplitude or frequency
Direction = direction ; 2 ; Waves are vectors in a sense

@6 SHF Name a unit used with waves
Hertz = hertz|hz ; 30 ; Frequency. 1 Hz = 1 wave per second
Metres = metres|metre|meter|meters|m ; 22 ; Wavelength and amplitude
m/s = m/s|ms-1|ms|metres per second|meters per second ; 22 ; Wave speed
Seconds = seconds|second|s ; 10 ; Period
Kilohertz = kilohertz|khz|megahertz|mhz|gigahertz|ghz ; 6 ; Radio and Wi-Fi frequencies
Nanometres = nanometres|nanometers|nm ; 4 ; Visible light is 400 to 700 nm
Decibels = decibels|decibel|db ; 4 ; Loudness. Not on the spec

@6 SHF Name something that can happen when a wave meets a boundary between materials
Reflection = reflection|reflected|reflect|bounce|reflects ; 34 ; Bounces back off the surface
Refraction = refraction|refracted|refract|bend|bends|changes direction ; 26 ; Changes direction as it changes speed
Absorption = absorption|absorbed|absorb|absorbs ; 20 ; The energy is taken in
Transmission = transmission|transmitted|transmit|passes through|go through|travel through ; 16 ; Carries on through the material
Diffraction = diffraction|diffracts|diffract ; 3 ; Spreading through a gap. Not on the spec
Scattering = scattering|scattered|scatter ; 1 ; Why the sky is blue

@6 SHF Name something that refracts light
Glass block = glass|glass block|glass prism ; 26 ; Light slows down in glass
Water = water ; 26 ; Pools look shallower than they are
Lens = lens|lenses|convex lens|concave lens|glasses|spectacles|magnifying glass|camera ; 18 ; Lenses use refraction to form images
Prism = prism|triangular prism ; 14 ; Splits white light into a spectrum
Raindrops = raindrops|rain|rainbow|water droplets ; 6 ; Make rainbows
Perspex = perspex|plastic|acrylic ; 6 ; Like glass
Diamond = diamond|crystal|ice ; 4 ; Diamond refracts strongly
Air = air|hot air|atmosphere ; 2 ; Causes mirages and twinkling stars
Your eye = eye|cornea|eye lens ; 2 ; The cornea does most of the bending

@6 SHF Name a piece of equipment used in the waves required practical
Ripple tank = ripple tank ; 22 ; Water waves you can measure
Ruler = ruler|metre ruler|metre rule|meter ruler ; 14 ; Measure wavelength
Stroboscope = stroboscope|strobe|strobe light ; 12 ; Makes the waves look still
Lamp = lamp|light|light source ; 10 ; Projects the waves onto paper
Vibration generator = vibration generator|vibrator|vibrating motor|motor|dipper|wooden bar ; 8 ; Makes the waves
Signal generator = signal generator|frequency generator|oscillator ; 8 ; Sets the frequency
String and masses = string|elastic string|masses|pulley|hanging mass|slotted masses ; 8 ; Waves on a string
Paper or screen = paper|screen|white paper|white card ; 8 ; Shows the shadows of the waves
Camera = camera|phone|video ; 4 ; Freeze the image to measure it
Stopwatch = stopwatch|timer|stop clock ; 4 ; Count waves in 10 seconds

@6 S Name a use of ultrasound
Pregnancy scans = ~baby|~pregnan|~fetus|~foetus|~prenatal|~antenatal|~womb ; 40 ; Partly reflected at each boundary between tissues
Bat echolocation = ~bat|~dolphin|~whale|~echoloc ; 6 ; Animals use ultrasound to navigate
Sonar = ~sonar|~echo|~depth|~submarine|~fish|~sea ; 16 ; Measures depth using echoes
Medical imaging = ~medical|~imag|~scan|~organ|~doctor ; 10 ; Safe because it isn't ionising
Finding flaws in materials = ~flaw|~crack|~defect|~industr|~metal|~weld ; 12 ; Echoes from inside show faults
Cleaning = ~clean|~jewel ; 4 ; Ultrasonic baths shake dirt off
Breaking kidney stones = ~kidney|~stone|~gallstone ; 4 ; Shatters stones without surgery
Physiotherapy = ~physio|~muscle|~therap ; 2 ; Speeds up healing
Dog whistle = ~dog|~whistle|~pest|~repel ; 2 ; Humans can't hear it

@6 S Name a word that describes an image formed by a lens
Real = real ; 22 ; Light rays actually meet, so it can be shown on a screen
Virtual = virtual ; 22 ; Rays only appear to come from it
Inverted = inverted|upside down|upside-down ; 16 ; Upside down
Upright = upright|right way up|the right way up|erect ; 14 ; The right way up
Magnified = magnified|enlarged|bigger|larger ; 12 ; Bigger than the object
Diminished = diminished|smaller|reduced ; 10 ; Smaller than the object
Same size = same size ; 4 ; At 2F for a convex lens
Blurred = blurred|blurry|out of focus|focused|sharp ; 1 ; Depends where the screen is

@6 S Name a colour of the visible spectrum
red ; 18 ; Longest wavelength of visible light, about 700 nm
orange ; 12 ; Between red and yellow
yellow ; 12 ; Our eyes are most sensitive near yellow-green
green ; 14 ; The middle of the spectrum
blue ; 14 ; Short wavelength
indigo ; 10 ; Newton added it to make seven colours
violet|purple ; 14 ; Shortest wavelength of visible light, about 400 nm
Cyan = cyan|turquoise ; 2 ; Between green and blue

@6 S Name a type of seismic wave
P waves = p waves|p wave|primary|primary waves|p-waves|p-wave|p ; 44 ; Longitudinal. Travel through solids and liquids
S waves = s waves|s wave|secondary|secondary waves|s-waves|s-wave|s ; 44 ; Transverse. Can't travel through the liquid outer core
Surface waves = surface waves|surface|love waves|rayleigh waves|l waves|love|rayleigh ; 10 ; Travel along the surface. Most damaging. Beyond GCSE

@6 S Name a type of surface that is a good absorber and emitter of infrared
Black = black ; 40 ; Black surfaces absorb and emit the most infrared
Matt = matt|matte|dull|non-shiny ; 30 ; Matt surfaces are better than shiny ones
Dark = dark|dark coloured|dark colored ; 20 ; Darker colours absorb more
Rough = rough|textured ; 8 ; More surface area helps
Matt black = matt black|matte black|dull black ; 2 ; The best of all

@7 SHF Name a magnetic material
iron ; 34 ; Easily magnetised. Used in electromagnets
nickel ; 24 ; A magnetic element
cobalt ; 22 ; A magnetic element
steel ; 18 ; Mostly iron. Keeps its magnetism
Neodymium = neodymium|neodymium magnet ; 1 ; Used in super-strong magnets
Gadolinium = gadolinium|magnetite|lodestone ; 1 ; Gadolinium is magnetic when cold. Magnetite is a natural magnet

@7 SHF Name a device that uses an electromagnet
Scrapyard crane = ~crane|~scrap|~junk ; 20 ; Can be switched off to drop the metal
Electric bell = ~bell|~doorbell|~buzzer ; 14 ; The electromagnet pulls the hammer
Electric motor = ~motor ; 12 ; Coils create magnetic fields
MRI scanner = ~mri|~scanner ; 10 ; Huge magnetic fields image the body
Loudspeaker = ~speaker|~headphone ; 10 ; A coil moves the cone
Relay = ~relay ; 8 ; A small current switches a large one
Maglev train = ~maglev|~train ; 8 ; Floats above the track
Door lock = ~lock|~door ; 6 ; Electromagnetic locks
Circuit breaker = ~circuit breaker|~trip ; 6 ; Cuts the current if it's too large
Particle accelerator = ~particle|~accelerator|~cern|~hadron ; 2 ; Steers particles

@7 SHF Name a way to make an electromagnet stronger
Turns closer together = ~closer|~tight|~compact ; 4 ; Packing the coils more closely
More turns = ~turn|~coil|~loop|~wrap|~wind ; 34 ; More turns on the solenoid
More current = ~current|~voltage|~battery|~batteries|~cell|~power|~p\.?d ; 34 ; A bigger current gives a stronger field
Iron core = ~iron|~core|~nail ; 28 ; An iron core becomes an induced magnet

@7 SHF Name a way to show the shape of a magnetic field
Plotting compass = compass|compasses|plotting compass|plotting compasses ; 46 ; The needle points along the field line
Iron filings = iron filings|filings|iron dust|iron powder ; 40 ; They line up with the field
Magnetometer = magnetometer|hall probe|magnetic field sensor|sensor|phone ; 6 ; Measures field strength
Ferrofluid = ferrofluid|magnetic fluid ; 4 ; A liquid that spikes along field lines
Viewing film = magnetic viewing film|viewing film|magnetic paper ; 2 ; Shows the poles

@7 SHF Name a property of a permanent magnet
Like poles repel = ~like.*repel|~same.*repel|~repel ; 24 ; North-north or south-south push apart
Unlike poles attract = ~unlike|~opposite|~attract.*pole|~pole.*attract ; 24 ; North and south pull together
Strongest at the poles = ~strong ; 6 ; Field lines are closest at the poles
Two poles = ~pole|~north|~south ; 26 ; A north and a south pole
Attracts magnetic materials = ~attract|~iron|~steel|~nickel|~cobalt|~magnetic material ; 18 ; Always attracts, never repels a magnetic material
Has its own field = ~own|~field|~always|~permanent ; 2 ; Doesn't need a current

@7 SHF Name a type of magnet
Permanent magnet = permanent|permanent magnet ; 30 ; Produces its own field all the time
Electromagnet = electromagnet|electro magnet|solenoid ; 30 ; Only magnetic when current flows
Induced magnet = induced|induced magnet|temporary|temporary magnet ; 20 ; Becomes magnetic in a field, loses it when removed
Bar magnet = bar|bar magnet ; 10 ; The classic shape
Horseshoe magnet = horseshoe|horseshoe magnet|u-shaped|u shaped|u magnet ; 8 ; Poles close together
Neodymium magnet = neodymium|rare earth|ferrite|fridge magnet ; 2 ; Very strong permanent magnets

@7 SHF Name a use of a permanent magnet
Fridge magnets = ~fridge|~freezer ; 26 ; Also in the fridge door seal
Compass = ~compass|~navigat ; 20 ; The needle is a small magnet
Electric motors = ~motor ; 12 ; Provide the magnetic field
Speakers and headphones = ~speaker|~headphone|~earphone|~microphone ; 10 ; A magnet and a coil
Door catches = ~door|~catch|~cupboard|~lock ; 8 ; Hold doors shut
Credit cards = ~card|~stripe ; 4 ; Data stored on a magnetic strip
Hard drives = ~hard drive|~disk|~computer ; 4 ; Data stored magnetically
Toys = ~toy|~game|~magnetic letters ; 4 ; Magnetic building toys
Generators = ~generator|~dynamo|~turbine ; 2 ; Magnets spinning in coils

@7 SHF Name a factor that affects the strength of the magnetic field around a wire carrying a current
Size of the current = ~current|~amp|~voltage|~p\.?d|~power ; 46 ; Bigger current, stronger field
Distance from the wire = ~distance|~close|~near|~far|~away ; 46 ; Field weakens further from the wire
Coiling the wire = ~coil|~solenoid|~turn|~loop ; 6 ; A coil concentrates the field
Iron core = ~iron|~core ; 2 ; Strengthens a solenoid's field

@7 SH Name something shown by Fleming's left-hand rule
Force or movement = force|motion|movement|thrust|direction of force|direction of motion|thumb ; 34 ; Thumb
Magnetic field = magnetic field|field|first finger|direction of field|b|magnetic flux|flux ; 33 ; First finger, north to south
Current = current|second finger|middle finger|direction of current|i|conventional current ; 33 ; Second finger, positive to negative

@7 SH Name a part of a simple electric motor
Coil = coil|coil of wire|wire|loop|armature|wire loop ; 26 ; Carries the current and feels the force
Magnets = magnet|magnets|permanent magnet|permanent magnets|magnetic field|poles ; 26 ; Provide a magnetic field
Split-ring commutator = split ring commutator|split-ring commutator|commutator|split ring ; 16 ; Reverses the current every half turn
Brushes = brushes|brush|carbon brushes|contacts ; 14 ; Connect the coil to the circuit
Power supply = battery|power supply|cell|dc supply ; 8 ; Provides the current
Axle = axle|shaft|spindle|rotor ; 8 ; The part that turns
Bearings = bearings|bearing ; 2 ; Reduce friction

@7 SH Name a way to make an electric motor spin faster
More current = ~current|~voltage|~battery|~batteries|~p\.?d|~power|~cell ; 30 ; Bigger force on the coil
Stronger magnet = ~magnet|~field ; 26 ; Bigger force on the coil. F = BIL
More turns = ~turn|~coil|~loop ; 26 ; More wire feels the force
Iron core = ~iron|~core|~armature ; 10 ; Concentrates the field
Less friction = ~friction|~lubric|~oil|~lighter|~bearing ; 8 ; Less energy wasted

@7 SH Name a device that uses the motor effect
Electric motor = ~motor|~fan|~drill|~electric car|~washing machine|~blender ; 50 ; Force on a current-carrying coil
[S] Loudspeaker = ~speaker|~headphone|~earphone ; 30 ; Changing current makes the cone vibrate
Moving-coil meter = ~meter|~galvanometer|~ammeter|~voltmeter ; 10 ; Old analogue meters
Railgun = ~rail ?gun ; 2 ; Fires projectiles using the motor effect
Hard disk = ~hard|~disk|~drive ; 2 ; Moves the read head

@7 S Name a device that uses the generator effect
Generator = ~generator|~power station|~turbine ; 30 ; Spinning coils in a magnetic field
Dynamo = ~dynamo|~bike light|~bicycle|~wind.?up|~shake torch ; 20 ; A d.c. generator
Microphone = ~microphone|~mic ; 20 ; Sound waves move a coil in a magnetic field
Alternator = ~alternator ; 10 ; An a.c. generator
Transformer = ~transformer ; 10 ; A changing field in one coil induces a p.d. in the other
Induction hob = ~induction|~wireless charg|~electric guitar|~guitar pickup ; 4 ; Changing magnetic fields induce currents
Regenerative braking = ~regen|~braking|~electric car ; 2 ; The motor acts as a generator

@7 S Name a way to increase the potential difference induced in a coil
Bigger coil area = ~area|~bigger coil|~larger coil ; 2 ; More field passes through
Move faster = ~fast|~speed|~quick|~rapid|~rate ; 30 ; A faster change in the field
Stronger magnet = ~magnet|~field ; 30 ; More field lines cut
More turns = ~turn|~coil|~loop ; 30 ; Each turn adds to the p.d.
Iron core = ~iron|~core ; 6 ; Concentrates the field

@7 S Name a part of a transformer
Primary coil = primary coil|primary|input coil|primary winding ; 30 ; Connected to the a.c. input
Secondary coil = secondary coil|secondary|output coil|secondary winding ; 30 ; Where the output p.d. is induced
Iron core = iron core|core|iron|laminated core|soft iron core ; 34 ; Carries the changing magnetic field between coils
Coils = coil|coils|wire|turns|windings ; 4 ; Insulated copper wire
Laminations = laminations|laminated ; 2 ; Thin layers reduce wasted energy. Beyond GCSE

@8 S Name a planet in our solar system
Earth = earth|the earth ; 20 ; The only planet known to have life
Mars = mars ; 18 ; The red planet. Iron oxide dust
Jupiter = jupiter ; 14 ; The largest planet
Saturn = saturn ; 12 ; Famous for its rings
Venus = venus ; 10 ; The hottest planet
Mercury = mercury ; 10 ; Closest to the Sun
Neptune = neptune ; 8 ; Furthest from the Sun
Uranus = uranus ; 8 ; Spins on its side

@8 S Name a stage in the life cycle of a star the same size as the Sun
Nebula = nebula|nebulae|cloud of dust and gas|dust and gas ; 18 ; A cloud of dust and gas pulled together by gravity
Protostar = protostar|proto star|proto-star ; 16 ; Heats up as it collapses
Main sequence = main sequence|main sequence star|main-sequence ; 18 ; Fusion of hydrogen into helium. Stable for billions of years
Red giant = red giant ; 18 ; Expands when the hydrogen runs out
White dwarf = white dwarf ; 16 ; A hot, dense core left behind
Black dwarf = black dwarf ; 10 ; A white dwarf that has cooled. None exist yet
Planetary nebula = planetary nebula ; 2 ; Outer layers drift away. Beyond GCSE

@8 S Name a stage in the life cycle of a star much bigger than the Sun
Nebula = nebula|nebulae|cloud of dust and gas|dust and gas ; 14 ; Where all stars begin
Protostar = protostar|proto star|proto-star ; 12 ; Collapses until fusion starts
Main sequence = main sequence|main sequence star|main-sequence ; 14 ; Big stars burn fast
Red supergiant = red supergiant|red super giant|supergiant|super giant ; 18 ; Fuses heavier elements up to iron
Supernova = supernova|supernovae|supernovas ; 20 ; Explodes and makes elements heavier than iron
Neutron star = neutron star ; 12 ; Incredibly dense core
Black hole = black hole ; 10 ; Gravity so strong that light can't escape
Red giant = red giant ; 1 ; Big stars become supergiants rather than giants

@8 S Name an object in the solar system that is not a planet
The Sun = sun|the sun|star ; 22 ; Our star
Moons = moon|moons|the moon|natural satellite|natural satellites ; 22 ; Orbit planets
Asteroids = asteroid|asteroids|asteroid belt ; 14 ; Rocky objects, mostly between Mars and Jupiter
Comets = comet|comets|halley's comet ; 12 ; Icy objects with very elliptical orbits
Dwarf planets = dwarf planet|dwarf planets|pluto|ceres|eris ; 14 ; Pluto was reclassified in 2006
Artificial satellites = artificial satellite|satellite|satellites|iss|space station|international space station ; 6 ; Human-made objects in orbit
Meteoroids = meteor|meteors|meteoroid|meteorite|shooting star ; 4 ; Small rocks
Kuiper belt = kuiper belt|oort cloud ; 2 ; Icy bodies beyond Neptune

@8 S Name a use of artificial satellites
Communications = ~communicat|~phone|~tv|~television|~broadcast|~internet|~signal ; 26 ; Usually in geostationary orbit
GPS = ~gps|~sat ?nav|~navigat|~maps|~location ; 18 ; Pinpoints your location
Weather = ~weather|~forecast|~climate|~storm ; 16 ; Watches clouds and storms
Spying = ~spy|~military|~surveil ; 8 ; Military observation
Monitoring Earth = ~monitor|~observ|~map|~imag|~photo|~deforest ; 8 ; Tracking forests, ice and crops
Space telescope = ~telescope|~hubble|~webb|~astronom ; 6 ; Clear view above the atmosphere
Research = ~research|~experiment|~science|~space station|~iss ; 4 ; Experiments in microgravity

@8 S Name a piece of evidence for the Big Bang
Red-shift = ~red.?shift|~redshift|~moving away|~expand|~receding ; 50 ; Distant galaxies are moving away faster
CMBR = ~cmb|~cosmic microwave|~microwave background|~background radiation|~cosmic background ; 44 ; Leftover radiation from the early universe
Abundance of light elements = ~hydrogen|~helium|~light elements|~abundance ; 4 ; About 3:1 hydrogen to helium by mass. Beyond GCSE
Hubble's law = ~hubble ; 2 ; Speed of recession is proportional to distance

@8 S Name an element made by fusion inside stars
Helium = helium|he ; 40 ; Made from hydrogen on the main sequence
Carbon = carbon|c ; 14 ; Made in red giants
Iron = iron|fe ; 16 ; The heaviest element made by fusion in normal stars
Oxygen = oxygen|o ; 10 ; Made in red giants
Neon = neon ; 4 ; Made in massive stars
Silicon = silicon ; 4 ; Fuses to iron in massive stars
Nitrogen = nitrogen ; 4 ; Made in the CNO cycle
Magnesium = magnesium|sulfur|sulphur ; 2 ; Made in massive stars
Gold or uranium = gold|uranium|platinum|lead|silver ; 6 ; Elements heavier than iron are made in supernovae, not ordinary fusion

@8 S Name a moon in our solar system
The Moon = the moon|moon|luna|earth's moon ; 40 ; Earth's only natural satellite
Titan = titan ; 12 ; Saturn's biggest moon, with a thick atmosphere
Europa = europa ; 10 ; Jupiter. An ocean under its ice
Ganymede = ganymede ; 10 ; Jupiter. The largest moon in the solar system
Io = io ; 10 ; Jupiter. Covered in volcanoes
Callisto = callisto ; 6 ; Jupiter. Heavily cratered
Phobos = phobos|deimos ; 6 ; The two small moons of Mars
Enceladus = enceladus ; 4 ; Saturn. Shoots water into space
Triton = triton|charon|miranda|mimas ; 3 ; Other famous moons

@8 S Name a galaxy
Milky Way = milky way|the milky way|our galaxy ; 70 ; Our home galaxy. About 100 000 light years across
Andromeda = andromeda|m31 ; 26 ; Our nearest big neighbour, 2.5 million light years away
Magellanic Clouds = magellanic|magellanic cloud|large magellanic cloud|small magellanic cloud|lmc|smc ; 2 ; Small galaxies orbiting the Milky Way
Triangulum = triangulum|m33|sombrero|whirlpool|pinwheel ; 2 ; Other named galaxies

@8 S Name a type of star
Red giant = red giant ; 18 ; A dying Sun-like star
White dwarf = white dwarf ; 16 ; A Sun-like star's hot core
Main sequence = main sequence|main sequence star|yellow dwarf ; 14 ; Like the Sun
Neutron star = neutron star|pulsar ; 10 ; Left after a supernova
Red supergiant = red supergiant|supergiant|betelgeuse ; 8 ; A dying massive star
Protostar = protostar ; 6 ; A star still forming
Red dwarf = red dwarf ; 6 ; Small, cool and very common
Black dwarf = black dwarf ; 4 ; A cold dead white dwarf
Brown dwarf = brown dwarf ; 4 ; Too small for hydrogen fusion
Blue giant = blue giant|blue supergiant ; 4 ; Huge and very hot

@8 S Name a planet that has rings
Saturn = saturn ; 70 ; The most famous rings, made of ice and rock
Jupiter = jupiter ; 10 ; Faint dusty rings
Uranus = uranus ; 10 ; Thin dark rings
Neptune = neptune ; 10 ; Faint, clumpy rings

@8 S Name something about the universe that scientists don't yet understand
Dark matter = dark matter ; 40 ; Extra mass we can't see holds galaxies together
Dark energy = dark energy|accelerating expansion|why the expansion is accelerating ; 36 ; Something is speeding up the expansion
Before the Big Bang = ~before the big bang|~what caused the big bang|~start|~begin ; 16 ; We don't know what, if anything, came before
Black holes = ~black hole ; 4 ; What happens inside is unknown
Life elsewhere = ~alien|~life|~extraterrestrial ; 4 ; Nobody knows yet
`;
