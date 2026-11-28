// Flame Test question bank. GCSE AQA Chemistry (8462 Separate, 8464 Combined).
// Format, parsed at load:
//   @<topic> <tracks> <prompt>        tracks: S = Separate (triple), H = Combined Higher, F = Combined Foundation
//   # <key fact for the whole question> (optional)
//   alt1|alt2|~regex ; weight ; fact  one accepted answer per line. weight = seeded estimate of how
//                                     many players give it (relative). "~" starts a regex tested on the typed text.
// Topics 1-7 are Paper 1, topics 8-14 are Paper 2.
window.FT_TOPICS = [
  null,
  { id: 1, name: "Atomic structure", short: "Atoms", paper: 1 },
  { id: 2, name: "Periodic table", short: "Periodic table", paper: 1 },
  { id: 3, name: "Bonding & structure", short: "Bonding", paper: 1 },
  { id: 4, name: "Quantitative chemistry", short: "Quantitative", paper: 1 },
  { id: 5, name: "Chemical changes", short: "Chemical changes", paper: 1 },
  { id: 6, name: "Electrolysis", short: "Electrolysis", paper: 1 },
  { id: 7, name: "Energy changes", short: "Energy changes", paper: 1 },
  { id: 8, name: "Rates & equilibrium", short: "Rates", paper: 2 },
  { id: 9, name: "Crude oil & fuels", short: "Crude oil", paper: 2 },
  { id: 10, name: "Organic reactions", short: "Organic", paper: 2, separateOnly: true },
  { id: 11, name: "Polymers", short: "Polymers", paper: 2, separateOnly: true },
  { id: 12, name: "Chemical analysis", short: "Analysis", paper: 2 },
  { id: 13, name: "Earth's atmosphere", short: "Atmosphere", paper: 2 },
  { id: 14, name: "Using resources", short: "Resources", paper: 2 },
];

window.FT_BANK = String.raw`
@1 SHF Name a sub-atomic particle
proton|protons|p ; 40 ; Relative mass 1, charge +1. Found in the nucleus
neutron|neutrons|n ; 32 ; Relative mass 1, no charge. Found in the nucleus
electron|electrons|e ; 30 ; Relative mass almost 0, charge −1. Found in shells

@1 SHF Name a scientist who helped develop the model of the atom
dalton|john dalton ; 22 ; Atoms are solid spheres that can't be divided
thomson|jj thomson|j j thomson|joseph thomson ; 18 ; Discovered the electron, giving the plum pudding model
rutherford|ernest rutherford ; 32 ; Alpha scattering showed mass and charge are in a tiny nucleus
bohr|niels bohr ; 15 ; Electrons orbit the nucleus at fixed distances (shells)
chadwick|james chadwick ; 10 ; Found evidence for the neutron
geiger|hans geiger ; 3 ; Fired alpha particles at gold foil with Marsden
marsden|ernest marsden ; 2 ; Fired alpha particles at gold foil with Geiger
democritus ; 2 ; Ancient Greek who first said matter is made of indivisible atoms

@1 SHF Name a method of separating a mixture
filtration|filtering|filter ; 30 ; Insoluble solid from a liquid
crystallisation|crystallization|crystallising ; 15 ; Soluble solid from a solution
simple distillation|distillation|distilling ; 20 ; Solvent from a solution
fractional distillation ; 12 ; Liquids with different boiling points, like crude oil
chromatography|paper chromatography ; 18 ; Separates dissolved substances, like the dyes in ink
evaporation|evaporating ; 8 ; Removes the solvent fast, but some solids decompose when heated
magnet|magnetic separation|magnetism ; 2 ; Pulls out magnetic metals like iron
sieving|sieve ; 2 ; Separates solids by particle size
decanting|decant ; 1 ; Pouring a liquid off a settled solid
centrifuge|centrifugation ; 1 ; Spins out a dense solid from a liquid

@1 SHF Name a mixture
air ; 25 ; Mostly nitrogen and oxygen, not chemically combined
sea water|seawater|salt water|salty water|brine ; 22 ; Water with dissolved salts, separated by distillation
crude oil|petroleum ; 12 ; A mixture of hydrocarbons, separated by fractional distillation
ink ; 10 ; Its dyes can be separated by chromatography
rock salt ; 4 ; Salt mixed with sand and grit
steel ; 5 ; An alloy (mixture) of iron with carbon
brass ; 2 ; An alloy of copper and zinc
bronze ; 2 ; An alloy of copper and tin
milk ; 3 ; A colloid of fats and proteins in water
blood ; 2 ; Cells and dissolved substances in plasma
sand and water|salt and sand|sand and salt ; 4 ; A classic separating practical
petrol|gasoline ; 2 ; A mixture of hydrocarbons with 5 to 10 carbons
soil ; 2 ; Rock particles, water, air and organic matter

@1 SHF Name an element with 2 electrons in its outer shell
magnesium|mg ; 30 ; 2,8,2. Group 2
calcium|ca ; 32 ; 2,8,8,2. Group 2
beryllium|be ; 14 ; 2,2. Group 2
helium|he ; 4 ; Has 2 electrons, but it's a full shell so it sits in group 0
strontium|sr ; 7 ; Group 2, gives a red flame
barium|ba ; 6 ; Group 2. Barium chloride is used in the sulfate test
radium|ra ; 3 ; Radioactive group 2 metal found by Marie Curie

@1 SHF Name an element in period 3
sodium|na ; 18 ; 2,8,1
magnesium|mg ; 15 ; 2,8,2
aluminium|aluminum|al ; 12 ; 2,8,3
silicon|si ; 9 ; 2,8,4
phosphorus|phosphorous|p ; 7 ; 2,8,5
sulfur|sulphur|s ; 10 ; 2,8,6
chlorine|cl ; 16 ; 2,8,7
argon|ar ; 10 ; 2,8,8. Full outer shell

@1 SHF Name an element with a one-letter symbol
hydrogen|h ; 20 ; H, element 1
carbon|c ; 16 ; C
nitrogen|n ; 12 ; N
oxygen|o ; 16 ; O
fluorine|f ; 5 ; F
phosphorus|phosphorous|p ; 5 ; P
sulfur|sulphur|s ; 7 ; S
potassium|k ; 8 ; K, from the Latin kalium
boron|b ; 4 ; B
iodine|i ; 4 ; I
vanadium|v ; 1 ; V
yttrium|y ; 1 ; Y, named after the Swedish village Ytterby
tungsten|w ; 1 ; W, from wolfram
uranium|u ; 2 ; U, the fuel in nuclear power

@1 SHF Name a diatomic element
hydrogen|h2 ; 20 ; H₂
oxygen|o2 ; 24 ; O₂, with a double covalent bond
nitrogen|n2 ; 18 ; N₂, with a triple bond, which is why it's so unreactive
chlorine|cl2 ; 15 ; Cl₂
fluorine|f2 ; 6 ; F₂
bromine|br2 ; 7 ; Br₂
iodine|i2 ; 7 ; I₂
astatine|at2 ; 1 ; At₂, so rare that hardly any has ever been seen

@1 SHF Name an element that has isotopes you could name
carbon|carbon-12|carbon-14|c-14 ; 30 ; Carbon-12 and carbon-14 (used in carbon dating)
hydrogen|deuterium|tritium ; 20 ; Protium, deuterium and tritium
chlorine|chlorine-35|chlorine-37 ; 22 ; Cl-35 (75%) and Cl-37 (25%) give Ar 35.5
uranium|uranium-235|uranium-238 ; 10 ; U-235 is the one used in nuclear fission
oxygen|oxygen-16|oxygen-18 ; 4 ; O-16 and O-18
lithium|lithium-6|lithium-7 ; 3 ; Li-6 and Li-7
boron|boron-10|boron-11 ; 3 ; B-10 and B-11 give Ar 10.8
copper|copper-63|copper-65 ; 3 ; Cu-63 and Cu-65 give Ar 63.5
magnesium ; 2 ; Mg-24, Mg-25 and Mg-26
bromine ; 2 ; Br-79 and Br-81 in almost equal amounts

@2 SHF Name an alkali metal
lithium|li ; 20 ; Fizzes steadily in water. Crimson flame
sodium|na ; 30 ; Melts into a ball and whizzes around. Orange-yellow flame
potassium|k ; 30 ; Ignites with a lilac flame on water
rubidium|rb ; 9 ; Reacts explosively with water
caesium|cesium|cs ; 8 ; Even more reactive, and melts at about 28 °C
francium|fr ; 3 ; Radioactive, and only a few grams exist at any time

@2 SHF Name a halogen
fluorine|f|f2 ; 12 ; Pale yellow gas, the most reactive halogen
chlorine|cl|cl2 ; 45 ; Green gas that bleaches damp litmus paper
bromine|br|br2 ; 20 ; Red-brown liquid at room temperature
iodine|i|i2 ; 18 ; Grey-black solid that forms a purple vapour
astatine|at ; 4 ; Radioactive. Probably a black solid
tennessine|ts ; 1 ; Element 117, made in a lab a few atoms at a time

@2 SHF Name a noble gas
helium|he ; 30 ; Lighter than air, used in balloons and airships
neon|ne ; 25 ; Glows red-orange in advertising signs
argon|ar ; 20 ; Fills light bulbs, about 0.9% of air
krypton|kr ; 10 ; Used in some lasers and photography flashes
xenon|xe ; 8 ; Used in car headlamps and ion thrusters
radon|rn ; 5 ; Radioactive gas that can build up in houses
oganesson|og ; 1 ; Element 118, the heaviest element made so far

@2 SHF Name a scientist linked to the development of the periodic table
mendeleev|dmitri mendeleev|mendeleyev ; 65 ; Left gaps for undiscovered elements and predicted their properties
newlands|john newlands ; 14 ; Law of octaves: every eighth element seemed similar
dobereiner|dobereiner|johann dobereiner ; 5 ; Grouped elements in triads
moseley|henry moseley ; 6 ; Showed elements should be ordered by atomic number
meyer|lothar meyer ; 2 ; Made a table like Mendeleev's at the same time
ramsay|william ramsay ; 2 ; Discovered the noble gases, adding a whole new group

@2 SHF Name a product when an alkali metal reacts with water
hydrogen|h2 ; 50 ; The fizzing. It burns with a squeaky pop
sodium hydroxide|naoh ; 20 ; Makes the water alkaline
potassium hydroxide|koh ; 10 ; 2K + 2H₂O → 2KOH + H₂
lithium hydroxide|lioh ; 10 ; 2Li + 2H₂O → 2LiOH + H₂
Metal hydroxide = ~^(a )?metal hydroxide$|~^hydroxide$|alkali|alkaline solution ; 6 ; The metal hydroxide makes an alkaline solution
heat|energy ; 2 ; The reaction is exothermic
rubidium hydroxide|rboh ; 1 ; Rb reacts the same way, but much faster
caesium hydroxide|cesium hydroxide|csoh ; 1 ; Cs reacts the same way, violently

@2 SHF Name a halogen that chlorine can displace from a solution of its salt
bromine|br2|bromide ; 52 ; Cl₂ + 2KBr → 2KCl + Br₂. Turns orange
iodine|i2|iodide ; 45 ; Cl₂ + 2KI → 2KCl + I₂. Turns brown
astatine|astatide ; 3 ; It's below chlorine, so yes, in theory

@2 SHF Name an element that is a gas at room temperature
oxygen|o2 ; 20 ; About 21% of the air
nitrogen|n2 ; 16 ; About 78% of the air
hydrogen|h2 ; 18 ; The lightest gas
chlorine|cl2 ; 10 ; Green, toxic, used to sterilise water
helium|he ; 10 ; Noble gas
fluorine|f2 ; 4 ; The most reactive non-metal
neon|ne ; 7 ; Noble gas
argon|ar ; 6 ; Noble gas
krypton|kr ; 3 ; Noble gas
xenon|xe ; 3 ; Noble gas
radon|rn ; 2 ; Radioactive noble gas

@2 SHF Name a non-metal that is solid at room temperature
carbon|c ; 35 ; Diamond, graphite and graphene are all carbon
sulfur|sulphur|s ; 28 ; Yellow solid, burns to make sulfur dioxide
phosphorus|phosphorous|p ; 14 ; White phosphorus catches fire in air
iodine|i ; 14 ; Grey-black solid, the only solid halogen you'll meet
silicon|si ; 5 ; A metalloid, the base of computer chips
selenium|se ; 2 ; Used in photocells
boron|b ; 2 ; A metalloid used in borosilicate glass
astatine|at ; 1 ; Probably solid, but too radioactive to collect

@2 SHF Name an element whose symbol doesn't come from its English name
sodium|na ; 25 ; Na from natrium
potassium|k ; 22 ; K from kalium
iron|fe ; 18 ; Fe from ferrum
copper|cu ; 12 ; Cu from cuprum
silver|ag ; 7 ; Ag from argentum
gold|au ; 7 ; Au from aurum
lead|pb ; 6 ; Pb from plumbum, which gave us "plumber"
tin|sn ; 3 ; Sn from stannum
mercury|hg ; 3 ; Hg from hydrargyrum, "liquid silver"
tungsten|w ; 2 ; W from wolfram
antimony|sb ; 1 ; Sb from stibium

@2 S Name a transition metal
iron|fe ; 25 ; Catalyst in the Haber process. Fe²⁺ and Fe³⁺ ions
copper|cu ; 25 ; Forms blue Cu²⁺ compounds. Good conductor for wiring
nickel|ni ; 8 ; Catalyst for hardening vegetable oils
zinc|zn ; 7 ; In the central block, used to galvanise iron
chromium|cr ; 6 ; Used in stainless steel and chrome plating
manganese|mn ; 6 ; Manganese(IV) oxide catalyses hydrogen peroxide breaking down
cobalt|co ; 5 ; Gives deep blue colours to glass
titanium|ti ; 6 ; Strong and light, used in hip joints and aircraft
silver|ag ; 5 ; Best electrical conductor of all
gold|au ; 5 ; So unreactive it's found native
platinum|pt ; 3 ; Catalyst in catalytic converters
vanadium|v ; 2 ; Vanadium(V) oxide catalyses the Contact process
mercury|hg ; 2 ; The only liquid metal
tungsten|w ; 1 ; Highest melting point of any metal
scandium|sc ; 1 ; The first transition metal
palladium|pd ; 1 ; Used in catalytic converters

@2 S Name a property of transition metals compared to group 1 metals
Higher melting point = ~high(er)? melting|~high(er)? boiling|~melting point ; 25 ; Iron melts at 1538 °C, sodium at 98 °C
Higher density = ~dens ; 15 ; Much denser than the alkali metals
Coloured compounds = ~colou?r ; 22 ; They form coloured compounds, like blue copper sulfate
Good catalysts = ~catal ; 18 ; Useful as catalysts, like iron in the Haber process
Ions with different charges = ~(ions?|charges?).*(different|more than one|variable|multiple)|~(different|more than one|variable|multiple).*(ions?|charges?)|~oxidation state ; 10 ; Form ions with different charges, like Fe²⁺ and Fe³⁺
Less reactive = ~(less|not as|un)\s*reactive ; 12 ; React much more slowly with water and oxygen
Stronger and harder = ~strong|~hard ; 8 ; Stronger and harder than the soft alkali metals

@3 SHF Name a type of chemical bond
covalent ; 38 ; Shared pair of electrons between non-metal atoms
ionic ; 36 ; Electrostatic attraction between oppositely charged ions
metallic ; 24 ; Positive ions in a sea of delocalised electrons
hydrogen bond|hydrogen bonding ; 2 ; Not on the GCSE spec, a strong force between molecules
dative|dative covalent|coordinate ; 1 ; A covalent bond where both electrons come from one atom

@3 SHF Name a giant covalent substance
diamond ; 35 ; Each carbon makes 4 covalent bonds. Very hard
graphite ; 30 ; Layers of hexagons. Each carbon makes 3 bonds, so it conducts
silicon dioxide|silica|sand|sio2|quartz ; 20 ; SiO₂, the main compound in sand
graphene ; 10 ; A single layer of graphite
silicon|si ; 3 ; Same structure as diamond
carbon nanotube|nanotube|nanotubes ; 2 ; Cylinders of graphene
silicon carbide|carborundum|sic ; 1 ; Used as an abrasive
boron nitride ; 1 ; Nearly as hard as diamond

@3 SHF Name a form (allotrope) of carbon
diamond ; 30 ; Giant covalent, 4 bonds per carbon, very hard
graphite ; 30 ; Layers that slide, conducts electricity
graphene ; 15 ; One atom thick, strong and conducts
buckminsterfullerene|fullerene|fullerenes|c60|buckyball ; 12 ; C₆₀, the first fullerene found, shaped like a football
carbon nanotube|nanotube|nanotubes ; 10 ; Very high length to diameter ratio, high tensile strength
charcoal|soot|amorphous carbon|coal ; 3 ; Mostly carbon with no regular structure

@3 SHF Name a simple molecular substance
water|h2o ; 25 ; Low boiling point because forces between molecules are weak
carbon dioxide|co2 ; 15 ; Sublimes at −78 °C as dry ice
methane|ch4 ; 12 ; 4 single covalent bonds
oxygen|o2 ; 10 ; Double bond between 2 atoms
ammonia|nh3 ; 8 ; 3 N–H bonds and a lone pair
hydrogen|h2 ; 6 ; Single bond, smallest molecule
chlorine|cl2 ; 5 ; Gas at room temperature
nitrogen|n2 ; 5 ; Triple bond
hydrogen chloride|hcl ; 4 ; Dissolves to make hydrochloric acid
iodine|i2 ; 2 ; A molecular solid that sublimes easily
ethanol|c2h5oh ; 3 ; Liquid at room temperature
sulfur|sulphur|s8 ; 1 ; Exists as rings of 8 atoms
buckminsterfullerene|c60|fullerene ; 2 ; C₆₀ molecules, so it melts far lower than diamond
glucose|sugar|sucrose ; 2 ; Covalent molecules in a crystal

@3 SHF Name a property of ionic compounds
High melting point = ~high (melting|boiling)|~melting point|~boiling point ; 35 ; Lots of energy is needed to break the strong electrostatic forces
Conducts when molten or dissolved = ~(conduct|electricity).*(molten|melted|dissolved|solution|aqueous|liquid)|~(molten|melted|dissolved|solution).*conduct ; 30 ; The ions are free to move
Doesn't conduct when solid = ~(not|don.?t|doesn.?t|can.?t|cannot) conduct|~solid.*(not|insulat)|~insulat ; 12 ; Ions are held in fixed positions in the solid
Soluble in water = ~soluble|~dissolve ; 10 ; Many dissolve in water
Brittle = ~brittle|~shatter ; 5 ; Layers of ions shift and like charges repel
Giant lattice = ~lattice|~giant ; 6 ; Giant lattice of oppositely charged ions
Form crystals = ~crystal ; 3 ; Form regular crystals
Solid at room temperature = ~solid ; 2 ; Solid at room temperature

@3 SHF Name a property or use of graphite
Conducts electricity = ~conduct|~electr ; 30 ; One delocalised electron per carbon atom
Soft and slippery = ~soft|~slippery|~slide|~layers ; 25 ; No covalent bonds between layers, so they slide
High melting point = ~high (melting|boiling)|~melting point ; 12 ; Strong covalent bonds in each layer
Pencils = ~pencil ; 12 ; Layers rub off onto the paper
Lubricant = ~lubricant|~lubricat ; 10 ; Layers slide over each other
Electrodes = ~electrode ; 7 ; Inert and conducts, used in electrolysis
Delocalised electrons = ~delocal ; 4 ; Free electrons carry charge
Grey-black and shiny = ~black|~grey|~gray|~shiny ; 2 ; Grey-black and a bit shiny
Insoluble = ~insoluble ; 1 ; Doesn't dissolve in water

@3 SHF Name a property or use of diamond
Very hard = ~hard ; 40 ; Each carbon is bonded to 4 others in a rigid lattice
High melting point = ~high (melting|boiling)|~melting point ; 18 ; Many strong covalent bonds to break
Doesn't conduct = ~(not|don.?t|doesn.?t|can.?t|cannot) conduct|~insulat ; 15 ; No delocalised electrons
Cutting tools = ~cutting|~drill|~saw|~cutter ; 12 ; Its hardness makes it useful in cutting tools
Jewellery = ~jewel|~ring|~gem|~sparkl ; 8 ; Transparent and lustrous
Transparent = ~transparent|~clear ; 4 ; Lets light through
Insoluble = ~insoluble ; 1 ; Doesn't dissolve in water
Conducts heat = ~conduct.*heat|~thermal ; 2 ; Unusually good at conducting heat, though not electricity

@3 SHF Name an ion with a 2+ charge
magnesium|mg2+|mg ; 25 ; Group 2 atoms lose 2 electrons
calcium|ca2+|ca ; 22 ; Group 2
copper(ii)|copper|cu2+|copper ii|cu ; 15 ; Blue in solution, blue precipitate with NaOH
iron(ii)|iron ii|fe2+|ferrous|iron ; 10 ; Green precipitate with NaOH
zinc|zn2+|zn ; 8 ; Zinc only forms Zn²⁺
barium|ba2+|ba ; 5 ; Group 2
beryllium|be2+|be ; 3 ; Group 2
lead(ii)|lead|pb2+|lead ii|pb ; 4 ; In lead bromide, PbBr₂
strontium|sr2+|sr ; 2 ; Group 2
nickel|ni2+|ni ; 2 ; Green solutions
manganese|mn2+|mn ; 1 ; Pale pink solutions
cobalt|co2+|co ; 1 ; Pink solutions

@3 SHF Name a negative ion
chloride|cl- ; 25 ; Cl⁻, from group 7
oxide|o2- ; 15 ; O²⁻, from group 6
hydroxide|oh- ; 13 ; OH⁻, makes solutions alkaline
sulfate|sulphate|so42-|so4 ; 12 ; SO₄²⁻
nitrate|no3-|no3 ; 8 ; NO₃⁻
carbonate|co32-|co3 ; 8 ; CO₃²⁻, fizzes with acid
bromide|br- ; 5 ; Br⁻
iodide|i- ; 4 ; I⁻
fluoride|f- ; 4 ; F⁻, in toothpaste
sulfide|sulphide|s2- ; 3 ; S²⁻
phosphate|po43- ; 2 ; PO₄³⁻, in fertilisers
hydrogencarbonate|hydrogen carbonate|bicarbonate|hco3- ; 1 ; HCO₃⁻
nitride|n3- ; 1 ; N³⁻

@3 SHF Name a state symbol
solid|(s)|s ; 25 ; (s)
liquid|(l)|l ; 22 ; (l), a pure liquid like water
gas|(g)|g ; 25 ; (g)
aqueous|(aq)|aq ; 28 ; (aq), dissolved in water

@3 SHF Name a change of state
melting|melt ; 28 ; Solid to liquid at the melting point
freezing|solidifying|freeze ; 18 ; Liquid to solid
boiling|evaporating|evaporation|boil|vaporisation ; 25 ; Liquid to gas
condensing|condensation|condense ; 20 ; Gas to liquid
sublimation|subliming|sublime ; 7 ; Solid straight to gas, like dry ice or iodine
deposition|desublimation ; 2 ; Gas straight to solid, like frost

@3 SHF Name an alloy
steel ; 30 ; Iron with carbon. Harder than pure iron
stainless steel ; 10 ; Iron with chromium and nickel, resists rusting
brass ; 20 ; Copper and zinc, used in instruments and fittings
bronze ; 15 ; Copper and tin
solder ; 5 ; Tin with other metals, melts low for joining wires
amalgam ; 3 ; Mercury with other metals, once used in tooth fillings
duralumin ; 2 ; Aluminium with copper, light and strong for aircraft
pewter ; 2 ; Mostly tin
Gold alloys (carat gold) = ~(9|14|18|22).?(ct|carat|karat)|gold alloy|white gold|rose gold ; 4 ; Gold is mixed with copper or silver to make it harder
magnalium ; 1 ; Aluminium and magnesium
nichrome ; 1 ; Nickel and chromium, used in heating wires
cupronickel ; 2 ; Copper and nickel, used in "silver" coins
cast iron ; 3 ; Iron with about 4% carbon, hard but brittle
high carbon steel|low carbon steel|mild steel ; 3 ; More carbon makes steel harder but more brittle

@3 S Name a use of nanoparticles
Sun cream = ~sun ?(cream|screen|block)|~uv ; 30 ; Block UV without leaving a white film
Drug delivery = ~drug|~medicine|~medical|~cancer ; 20 ; Deliver drugs into cells
Electronics = ~electronic|~computer|~chip ; 12 ; Tiny conducting parts
Cosmetics = ~cosmetic|~make ?up|~deodorant|~moisturi ; 12 ; Skin creams and deodorants
Catalysts = ~catal ; 10 ; High surface area to volume ratio makes them good catalysts
Antibacterial (silver) = ~silver|~antibacterial|~antimicrobial|~sock|~dressing|~bandage ; 10 ; Silver nanoparticles kill bacteria in dressings and socks
Self-cleaning glass = ~self.?clean|~glass|~window ; 3 ; Coatings for self-cleaning glass
Sensors = ~sensor ; 2 ; Very sensitive chemical sensors
Batteries = ~battery|~batteries ; 1 ; Electrodes with huge surface areas

@4 SHF Name a substance with a relative formula mass (Mr) of 44
carbon dioxide|co2 ; 75 ; 12 + 16 + 16 = 44
propane|c3h8 ; 18 ; (3 × 12) + (8 × 1) = 44
nitrous oxide|dinitrogen oxide|dinitrogen monoxide|n2o ; 4 ; (2 × 14) + 16 = 44
ethanal|acetaldehyde|ch3cho ; 3 ; (2 × 12) + (4 × 1) + 16 = 44

@4 SHF Name a substance with a relative formula mass (Mr) of 28
nitrogen|n2 ; 45 ; 2 × 14 = 28
carbon monoxide|co ; 30 ; 12 + 16 = 28
ethene|ethylene|c2h4 ; 20 ; (2 × 12) + (4 × 1) = 28
silicon|si ; 5 ; Ar of silicon is 28

@4 SHF Name a substance with a relative formula mass (Mr) of 32
oxygen|o2 ; 60 ; 2 × 16 = 32
methanol|ch3oh|ch4o ; 15 ; 12 + 4 + 16 = 32
sulfur|sulphur|s ; 18 ; Ar of sulfur is 32
hydrazine|n2h4 ; 3 ; (2 × 14) + 4 = 32
silane|sih4 ; 4 ; 28 + 4 = 32

@4 SHF Name a substance with a relative formula mass (Mr) of 16 or 17
methane|ch4 ; 45 ; 12 + 4 = 16
oxygen atom|o ; 15 ; Ar of oxygen is 16
ammonia|nh3 ; 30 ; 14 + 3 = 17
hydroxide|oh|oh- ; 10 ; 16 + 1 = 17

@4 SHF Name a unit used in chemical calculations
mole|moles|mol ; 25 ; The amount of substance
grams|gram|g ; 15 ; Mass
g/mol|gmol-1|grams per mole ; 5 ; Unit of molar mass
dm3|cubic decimetre|cubic decimetres|decimetres cubed|litre|litres|l ; 10 ; 1 dm³ = 1000 cm³
cm3|cubic centimetre|cubic centimetres|centimetres cubed|ml ; 10 ; Used for volumes of solution
g/dm3|grams per dm3|g dm-3|grams per decimetre cubed ; 12 ; Concentration
mol/dm3|moles per dm3|mol dm-3|moles per decimetre cubed|molar ; 10 ; Concentration (Higher)
kg|kilogram|kilograms|tonne|tonnes ; 4 ; Big masses in industry
percent|%|percentage ; 4 ; Percentage yield and atom economy
amu|atomic mass unit ; 1 ; Not used at GCSE, but correct for atomic masses

@4 SHF Name a reason the mass seems to change in a reaction in an open container
A gas escapes = ~gas.*(escape|given off|lost|leaves|released|produced)|~(escape|lose|lost|release|give off).*gas|~carbon dioxide|~co2|~hydrogen ; 55 ; A gas leaves, so the mass goes down
Oxygen from the air reacts = ~oxygen|~(react|gain|added|from).*(air|oxygen)|~oxide ; 35 ; A reactant from the air (oxygen) joins, so mass goes up
Spillage = ~spill|~splash|~lost ; 5 ; Practical losses, not a chemical reason
Water evaporates = ~evaporat|~water vapou?r|~steam ; 5 ; Water evaporates off

@4 S Name a reason the yield of a reaction is less than 100%
Reversible reaction = ~revers|~(doesn.?t|not|never).*(complete|finish)|~incomplete|~equilibrium ; 35 ; The reaction may be reversible and not go to completion
Product lost in separation = ~lost|~loss|~left (behind|in)|~transfer|~filter|~spill|~stuck|~separat ; 35 ; Some product is lost when separating it
Side reactions = ~side reaction|~unexpected|~other (reactions|products)|~different reaction|~by.?product ; 25 ; Some reactants react in unexpected ways
Impure reactants = ~impur ; 5 ; Impure reactants

@4 S Name a piece of equipment used in a titration
burette|buret ; 30 ; Measures the volume of solution added
pipette|pipet|volumetric pipette ; 22 ; Measures exactly 25.0 cm³ into the flask
conical flask|erlenmeyer flask|conical ; 18 ; Swirl the mixture in it
indicator|phenolphthalein|methyl orange ; 12 ; Shows the end point
white tile|tile ; 7 ; Makes the colour change easy to see
funnel ; 4 ; Used to fill the burette, then removed
clamp stand|stand|clamp|retort stand|boss ; 4 ; Holds the burette upright
pipette filler|pipette bulb ; 2 ; Never pipette by mouth
volumetric flask|graduated flask ; 1 ; For making standard solutions

@4 SH Name a quantity you can work out with moles
Mass = ~mass ; 30 ; mass = moles × Mr
Number of particles = ~number of (particles|atoms|molecules)|~avogadro ; 15 ; particles = moles × 6.02 × 10²³
Concentration = ~concentration ; 18 ; concentration = moles ÷ volume in dm³
Gas volume = ~volume ; 12 ; Gas volume = moles × 24 dm³ at room temperature (Separate)
Reacting ratios = ~ratio|~balanc|~equation ; 12 ; The balancing numbers in an equation
Limiting reactant = ~limiting|~excess ; 8 ; Which reactant runs out first
Theoretical yield = ~yield ; 3 ; Theoretical yield
Relative formula mass = ~mr|~molar mass|~relative formula mass ; 2 ; Mr = mass ÷ moles

@5 SHF Name a metal from the reactivity series
potassium|k ; 12 ; Most reactive metal in the usual series
sodium|na ; 10 ; Below potassium
lithium|li ; 6 ; Below sodium
calcium|ca ; 8 ; Reacts with cold water
magnesium|mg ; 14 ; Burns with a bright white flame
aluminium|aluminum|al ; 6 ; Protected by an oxide layer
zinc|zn ; 7 ; Used to galvanise iron
iron|fe ; 12 ; Extracted with carbon in a blast furnace
tin|sn ; 2 ; Below iron
lead|pb ; 3 ; Just above hydrogen
copper|cu ; 10 ; Below hydrogen, so no reaction with dilute acid
silver|ag ; 4 ; Very unreactive
gold|au ; 6 ; Least reactive common metal
platinum|pt ; 2 ; Even less reactive than gold

@5 SHF Name a metal extracted by reducing its oxide with carbon
iron|fe ; 55 ; Iron oxide + carbon → iron + carbon dioxide in the blast furnace
zinc|zn ; 14 ; Zinc oxide + carbon → zinc + carbon monoxide
copper|cu ; 15 ; Copper oxide is easily reduced by carbon
lead|pb ; 10 ; Lead oxide is reduced by carbon
tin|sn ; 6 ; Tin oxide is reduced by carbon
nickel|ni ; 1 ; Below carbon in the series

@5 SHF Name a metal found uncombined (native) in the Earth
gold|au ; 60 ; So unreactive it's found as nuggets
silver|ag ; 18 ; Sometimes found native
platinum|pt ; 15 ; Found native in river gravels
copper|cu ; 7 ; Small amounts of native copper exist

@5 SHF Name an acid
hydrochloric acid|hydrochloric|hcl ; 32 ; HCl, makes chloride salts
sulfuric acid|sulphuric acid|sulfuric|sulphuric|h2so4 ; 28 ; H₂SO₄, makes sulfate salts
nitric acid|nitric|hno3 ; 15 ; HNO₃, makes nitrate salts
ethanoic acid|acetic acid|ethanoic|acetic|vinegar|ch3cooh ; 10 ; A weak acid, in vinegar
citric acid|citric ; 7 ; Weak acid in lemons
carbonic acid|carbonic|h2co3 ; 3 ; Forms when CO₂ dissolves in water
phosphoric acid|phosphoric|h3po4 ; 2 ; Used in cola and fertilisers
methanoic acid|formic acid|methanoic|formic|hcooh ; 1 ; Found in ant stings and nettles
lactic acid|lactic ; 1 ; Made in muscles during anaerobic respiration
hydrofluoric acid|hydrofluoric|hf ; 1 ; Weak, but dissolves glass
hydrobromic acid|hydrobromic|hbr ; 1 ; Strong acid
propanoic acid|propanoic ; 1 ; A carboxylic acid

@5 SH Name a strong acid
hydrochloric acid|hydrochloric|hcl ; 40 ; Fully ionises: HCl → H⁺ + Cl⁻
sulfuric acid|sulphuric acid|sulfuric|sulphuric|h2so4 ; 30 ; Fully ionised in water
nitric acid|nitric|hno3 ; 22 ; Fully ionised in water
hydrobromic acid|hydrobromic|hbr ; 3 ; Fully ionises, like HCl
hydroiodic acid|hydroiodic|hydriodic|hi ; 2 ; Even stronger than HCl
perchloric acid|perchloric|hclo4 ; 1 ; One of the strongest common acids

@5 SH Name a weak acid
ethanoic acid|acetic acid|ethanoic|acetic|vinegar|ch3cooh ; 40 ; Only partly ionises: CH₃COOH ⇌ CH₃COO⁻ + H⁺
citric acid|citric ; 25 ; In citrus fruit
carbonic acid|carbonic|h2co3 ; 15 ; In fizzy drinks
methanoic acid|formic acid|methanoic|formic ; 6 ; Ant stings
lactic acid|lactic ; 4 ; Made in tired muscles
phosphoric acid|phosphoric|h3po4 ; 3 ; Used in cola
hydrofluoric acid|hydrofluoric|hf ; 2 ; The only weak hydrogen halide
propanoic acid|propanoic|butanoic acid|butanoic ; 2 ; Carboxylic acids are all weak
malic acid|tartaric acid|oxalic acid|ascorbic acid|vitamin c ; 3 ; Weak acids found in fruit and veg

@5 SHF Name an alkali
sodium hydroxide|naoh ; 45 ; NaOH, used in oven cleaner
potassium hydroxide|koh ; 18 ; KOH
calcium hydroxide|limewater|lime water|slaked lime|ca(oh)2 ; 14 ; Its solution is limewater
ammonia|ammonia solution|aqueous ammonia|ammonium hydroxide|nh3 ; 10 ; A weak alkali
lithium hydroxide|lioh ; 7 ; Made when lithium reacts with water
barium hydroxide|ba(oh)2 ; 2 ; Soluble group 2 hydroxide
sodium carbonate|washing soda|na2co3 ; 2 ; Soluble carbonates are alkaline
caesium hydroxide|rubidium hydroxide ; 1 ; Group 1 hydroxides are all alkalis
bleach ; 1 ; Household bleach is alkaline

@5 SHF Name a base that is NOT an alkali (it's insoluble)
copper(ii) oxide|copper oxide|copper ii oxide|cuo ; 35 ; Black powder used to make copper sulfate
magnesium oxide|mgo ; 18 ; White powder
zinc oxide|zno ; 12 ; Used in sun cream
iron(iii) oxide|iron oxide|iron iii oxide|fe2o3|rust ; 10 ; Rust is hydrated iron(III) oxide
copper carbonate|cuco3 ; 8 ; Green, fizzes with acid
Metal oxide = ~^(a )?metal oxide|~insoluble (metal )?(oxide|hydroxide) ; 3 ; Most metal oxides are insoluble bases
copper hydroxide|cu(oh)2 ; 4 ; Blue precipitate
magnesium hydroxide|milk of magnesia|mg(oh)2 ; 4 ; Used in antacids
calcium carbonate|limestone|chalk|marble|caco3 ; 4 ; Insoluble, used to neutralise acid soil
aluminium oxide|aluminum oxide|al2o3 ; 1 ; Amphoteric, but it does react with acids
lead oxide|pbo ; 1 ; Insoluble base

@5 SHF Name a salt made from hydrochloric acid
sodium chloride|nacl|table salt|salt ; 40 ; Made with sodium hydroxide
copper chloride|copper ii chloride|copper(ii) chloride|cucl2 ; 12 ; Blue-green solution
magnesium chloride|mgcl2 ; 14 ; Made with magnesium (fizzing hydrogen)
zinc chloride|zncl2 ; 8 ; Made with zinc
potassium chloride|kcl ; 8 ; Used as low-sodium salt
calcium chloride|cacl2 ; 7 ; Made with marble chips
iron chloride|iron ii chloride|iron iii chloride|fecl2|fecl3 ; 4 ; Made with iron
lithium chloride|licl ; 3 ; Crimson flame test
ammonium chloride|nh4cl ; 2 ; Made with ammonia
aluminium chloride|aluminum chloride|alcl3 ; 1 ; Made with aluminium
Any other chloride = ~chloride$ ; 1 ; Every salt of hydrochloric acid is a chloride

@5 SHF Name a salt made from sulfuric acid
copper sulfate|copper sulphate|copper ii sulfate|copper(ii) sulfate|cuso4 ; 38 ; Blue crystals in the salt prep practical
magnesium sulfate|magnesium sulphate|epsom salt|epsom salts|mgso4 ; 15 ; Epsom salts
sodium sulfate|sodium sulphate|na2so4 ; 12 ; From sodium hydroxide
zinc sulfate|zinc sulphate|znso4 ; 10 ; From zinc
iron sulfate|iron sulphate|iron ii sulfate|feso4 ; 6 ; Green crystals
calcium sulfate|calcium sulphate|caso4|gypsum|plaster ; 5 ; Gypsum, used in plaster
potassium sulfate|potassium sulphate|k2so4 ; 5 ; A fertiliser
ammonium sulfate|ammonium sulphate|(nh4)2so4 ; 5 ; A fertiliser
aluminium sulfate|aluminum sulfate|al2(so4)3 ; 1 ; Used in water treatment
barium sulfate|barium sulphate|baso4 ; 2 ; The white precipitate in the sulfate test
Any other sulfate = ~sulph?ate$ ; 1 ; Every salt of sulfuric acid is a sulfate

@5 SHF Name a product when an acid reacts with a metal carbonate
carbon dioxide|co2 ; 40 ; The fizzing. Turns limewater milky
water|h2o ; 30 ; Acid + carbonate → salt + water + carbon dioxide
salt|~^(a )?salt$|~chloride|~sulph?ate|~nitrate ; 30 ; A salt, named after the metal and acid

@5 SHF Name a metal that reacts with dilute acid to make hydrogen
magnesium|mg ; 35 ; Fizzes quickly
zinc|zn ; 25 ; Fizzes steadily. Classic hydrogen prep
iron|fe ; 12 ; Fizzes slowly
aluminium|aluminum|al ; 6 ; Slow at first because of its oxide layer
calcium|ca ; 7 ; Very vigorous
tin|sn ; 2 ; Very slow
lead|pb ; 1 ; Barely reacts
lithium|li ; 4 ; Dangerous with acid
sodium|na ; 4 ; Far too dangerous to try
potassium|k ; 4 ; Explosive with acid

@5 SHF Name a metal that does NOT react with dilute hydrochloric acid
copper|cu ; 50 ; Below hydrogen in the reactivity series
silver|ag ; 18 ; Below hydrogen
gold|au ; 22 ; Below hydrogen
platinum|pt ; 7 ; Below hydrogen
mercury|hg ; 3 ; Below hydrogen

@5 SHF Give a meaning of oxidation
Gain of oxygen = ~gain(s|ing)? (of )?oxygen|~add(s|ing|ition)? (of )?oxygen|~(react|combin)\w* with oxygen ; 55 ; Magnesium is oxidised when it burns
Loss of electrons = ~los(e|s|es|ing|t) (of )?electrons? ; 40 ; OIL RIG: oxidation is loss of electrons (Higher)
Loss of hydrogen = ~los(e|s|es|ing) (of )?hydrogen ; 3 ; Used in organic chemistry
Oxidation number increases = ~oxidation (state|number).*(increase|up)|~increase.*oxidation ; 2 ; Beyond GCSE, but right

@5 SHF Name a soluble salt you can make from copper(II) oxide
copper sulfate|copper sulphate|copper ii sulfate|copper(ii) sulfate|cuso4 ; 60 ; With sulfuric acid. Blue crystals
copper chloride|copper ii chloride|copper(ii) chloride|cucl2 ; 25 ; With hydrochloric acid
copper nitrate|copper ii nitrate|copper(ii) nitrate|cu(no3)2 ; 13 ; With nitric acid
copper ethanoate|copper acetate ; 2 ; With ethanoic acid

@5 SHF Name a step in making a pure, dry salt from an insoluble base and an acid
Warm the acid = ~warm|~heat the acid ; 15 ; Warm the acid to speed things up
Add excess base = ~excess ; 25 ; Add base until no more dissolves, so all the acid is used up
Filter = ~filt ; 25 ; Remove the leftover base
Heat to evaporate = ~evaporat|~heat.*(solution|until)|~crystallisation point|~crystallization point ; 15 ; Heat to concentrate the solution
Leave to crystallise = ~crystal|~cool|~leave ; 12 ; Leave it to crystallise
Dry the crystals = ~dry|~blot|~filter paper|~oven ; 6 ; Pat the crystals dry
Stir = ~stir ; 2 ; Stir as you add the base

@6 SHF Name a product of electrolysing sodium chloride solution (brine)
chlorine|cl2 ; 40 ; At the anode: 2Cl⁻ → Cl₂ + 2e⁻
hydrogen|h2 ; 35 ; At the cathode: sodium is more reactive than hydrogen
sodium hydroxide|naoh ; 25 ; Left in solution

@6 SHF Name a metal that is extracted by electrolysis
aluminium|aluminum|al ; 60 ; From molten aluminium oxide dissolved in cryolite
sodium|na ; 12 ; From molten sodium chloride
potassium|k ; 8 ; More reactive than carbon
magnesium|mg ; 7 ; From molten magnesium chloride
lithium|li ; 6 ; Electrolysis of molten lithium chloride
calcium|ca ; 5 ; Too reactive to extract with carbon
copper|cu ; 2 ; Impure copper is purified by electrolysis

@6 SHF Name a substance involved in extracting aluminium by electrolysis
aluminium oxide|aluminum oxide|alumina|al2o3|bauxite ; 30 ; The ore, Al₂O₃, from bauxite
cryolite ; 22 ; Lowers the melting point, saving energy
carbon|graphite|carbon electrodes|graphite electrodes ; 18 ; The electrodes
aluminium|aluminum|al ; 12 ; Forms at the cathode: Al³⁺ + 3e⁻ → Al
oxygen|o2 ; 10 ; Forms at the anode
carbon dioxide|co2 ; 8 ; Oxygen reacts with the carbon anode, so it must be replaced

@6 SHF Name a halogen produced at the anode in electrolysis of a solution
chlorine|cl2 ; 70 ; From chloride solutions
bromine|br2 ; 18 ; From bromide solutions
iodine|i2 ; 12 ; From iodide solutions

@6 SHF Name a part of an electrolysis set-up
anode ; 22 ; Positive electrode, where negative ions go
cathode ; 22 ; Negative electrode, where positive ions go
electrolyte ; 18 ; Molten or dissolved ionic compound
electrode|electrodes ; 12 ; Conducting rods, often graphite
Power supply = ~power|~battery|~cell|~d\.?c\.?|~supply ; 12 ; Direct current supply
Wires = ~wire ; 6 ; Carries electrons
Beaker = ~beaker ; 4 ; Holds the electrolyte
Test tubes = ~test tube ; 3 ; Collects the gases
Bulb or ammeter = ~bulb|~ammeter|~lamp ; 2 ; Shows current flows

@6 SHF Name a metal deposited at the cathode when its salt solution is electrolysed
copper|cu ; 60 ; Cu²⁺ + 2e⁻ → Cu. Less reactive than hydrogen
silver|ag ; 22 ; Used in silver plating
gold|au ; 12 ; Used in gold plating
platinum|pt ; 6 ; Less reactive than hydrogen

@6 SHF Name a solution whose electrolysis produces oxygen at the anode
Sulfate solution or sulfuric acid = ~sulph?ate|~h2so4|~sulph?uric ; 40 ; No halide, so hydroxide ions are discharged
Water = ~water|~h2o ; 20 ; 4OH⁻ → O₂ + 2H₂O + 4e⁻
Nitrate solution = ~nitrate ; 18 ; No halide present
Hydroxide solution = ~hydroxide ; 12 ; Hydroxide ions are discharged
Carbonate solution = ~carbonate ; 3 ; No halide present
Phosphate solution = ~phosph ; 2 ; No halide present

@7 SHF Name an exothermic reaction
Combustion = ~combust|~burn|~fire ; 40 ; Releases heat and light
Neutralisation = ~neutrali ; 18 ; Acid + alkali warms up
Respiration = ~respiration ; 10 ; Releases energy in cells
Oxidation (rusting) = ~oxidation|~rust ; 6 ; Iron rusting slowly gives out heat
Displacement = ~displacement ; 6 ; Magnesium in copper sulfate warms up
Hand warmers = ~hand ?warmer ; 6 ; Iron powder oxidising
Self-heating cans = ~self.?heating ; 4 ; Calcium oxide + water
Explosions = ~explo ; 6 ; Fast, very exothermic
Metal + acid = ~metal.*acid|~magnesium ; 4 ; Magnesium and acid warms up

@7 SHF Name an endothermic reaction or process
Thermal decomposition = ~thermal decomposition|~decompos ; 30 ; Heating calcium carbonate to make lime
Photosynthesis = ~photosynthesis ; 25 ; Plants take in light energy
Citric acid + sodium hydrogencarbonate = ~citric|~sodium hydrogen ?carbonate|~bicarbonate ; 12 ; Citric acid and sodium hydrogencarbonate get colder
Sports injury packs = ~ice pack|~cold pack|~sports? injur|~instant cold ; 12 ; Sports injury packs
Electrolysis = ~electrolysis ; 6 ; Electricity drives it
Melting or boiling = ~melting|~boiling|~evaporat ; 6 ; Physical changes that take in energy
Dissolving ammonium nitrate = ~ammonium nitrate|~dissolving ; 5 ; Dissolving some salts cools the water
Cracking = ~crack ; 4 ; Breaking big hydrocarbons takes energy

@7 SHF Name a use of an exothermic or endothermic reaction
Hand warmers = ~hand ?warmer ; 30 ; Exothermic oxidation of iron
Self-heating cans = ~self.?heating ; 18 ; Exothermic: cans of coffee or meals
Sports injury packs = ~ice pack|~cold pack|~sports? injur|~instant cold ; 30 ; Endothermic, used on sprains
Fuels and heating = ~fuel|~heating|~cooking|~engine ; 12 ; Burning fuels
Explosives = ~explosive|~firework|~demolition ; 6 ; Fast exothermic reactions
Thermite welding = ~weld|~thermite ; 4 ; Thermite reaction joins railway lines

@7 SHF Name something shown on a reaction profile
activation energy|~activation ; 30 ; Minimum energy for particles to react
reactants|reactant ; 20 ; Starting energy level
products|product ; 20 ; Final energy level
Overall energy change = ~overall energy change|~energy change|~delta h|~enthalpy ; 15 ; Difference between reactants and products
energy|~y.?axis ; 8 ; On the y-axis
Progress of reaction = ~progress|~x.?axis|~time ; 5 ; Progress of reaction on the x-axis
Transition state = ~transition state|~peak|~hump ; 2 ; The top of the curve

@7 S Name a type of cell or battery
Alkaline cell = ~alkaline ; 18 ; Non-rechargeable, the reaction stops when a reactant runs out
Lithium-ion = ~lithium|~li.?ion ; 25 ; Rechargeable, in phones and laptops
Hydrogen fuel cell = ~fuel cell|~hydrogen ; 20 ; Hydrogen + oxygen → water
Rechargeable battery = ~rechargeable ; 10 ; The reaction can be reversed by an external current
Lead–acid = ~lead.?acid|~car battery ; 6 ; In petrol cars
Nickel cells = ~nickel|~nicd|~nimh ; 5 ; Older rechargeables
Zinc–carbon = ~zinc.?carbon ; 4 ; Cheap non-rechargeable
Simple cell (two metals) = ~daniell|~simple cell|~lemon|~potato|~fruit ; 6 ; Two different metals in an electrolyte
Button cell = ~button|~coin ; 4 ; In watches

@7 S Name an advantage of hydrogen fuel cells over rechargeable batteries
Only product is water = ~water|~no (carbon dioxide|co2|pollut|emission)|~clean|~(doesn.?t|don.?t|no).*pollut ; 45 ; The only product is water
No recharging = ~recharg|~refuel|~charg ; 18 ; Refill with hydrogen in minutes instead of charging
Longer range = ~(longer|further|range|last) ; 15 ; Go further between refuels
No toxic metals to dispose of = ~(toxic|metal|dispos|landfill) ; 10 ; No toxic metal compounds to dispose of
Fewer parts = ~(fewer|less) parts|~simpl|~(fewer|less) (moving )?parts ; 6 ; Fewer parts to wear out
More efficient = ~efficien ; 6 ; More efficient than burning fuel

@7 S Name a disadvantage of hydrogen fuel cells
Hard to store hydrogen = ~(store|storage|tank)|~compress ; 30 ; Hydrogen is a gas, so it takes up a lot of space
Explosive = ~(explos|flammab)|~danger ; 30 ; Hydrogen is explosive mixed with air
Hydrogen made from fossil fuels = ~(fossil|natural gas|methane|made using)|~produc ; 20 ; Most hydrogen is made from fossil fuels
Expensive = ~(expens|cost) ; 10 ; Fuel cells are expensive to make
Few refuelling stations = ~(station|infrastructure|refuel) ; 8 ; Few refuelling stations
Costly catalysts = ~poison|~platinum ; 2 ; Platinum catalysts are rare and costly

@8 SHF Name a factor that affects the rate of a reaction
temperature|~temp|~heat ; 30 ; Particles move faster and collide harder and more often
concentration|~concentr ; 25 ; More particles in the same volume, more frequent collisions
surface area|~surface|~particle size|~powder|~smaller pieces ; 20 ; More exposed particles to collide
catalyst|~catal|~enzyme ; 18 ; Gives a route with lower activation energy
pressure|~pressur ; 6 ; Gases only: particles are squeezed closer
light|~light ; 1 ; Some reactions, like photographic film, speed up in light

@8 SHF Name a way of measuring the rate of a reaction
Volume of gas = ~gas syringe|~volume of gas|~gas (collected|produced|given off)|~upturned|~measuring cylinder|~displacement of water ; 35 ; Volume of gas against time
Mass loss = ~mass|~balance ; 25 ; Mass lost as gas escapes
Disappearing cross = ~cross|~cloud|~turbid|~opaque|~precipitate ; 20 ; Time for a cross to disappear (sodium thiosulfate)
Colour change = ~colou?r ; 8 ; Time for a colour change
pH change = ~ph|~indicator ; 4 ; pH change over time
Counting bubbles = ~bubbles|~fizz ; 5 ; Count bubbles (less accurate)
Colorimeter or light sensor = ~colorimeter|~light sensor|~data logger ; 3 ; Measure light passing through

@8 SHF Name a catalyst
Manganese(IV) oxide = ~manganese|~mno2 ; 18 ; Breaks down hydrogen peroxide
Iron = ~^iron$|~iron catalyst|~^fe$ ; 15 ; Haber process
Platinum = ~platinum|~^pt$ ; 12 ; Catalytic converters, fuel cells
Enzymes = ~enzyme|~amylase|~protease|~lipase|~catalase ; 22 ; Biological catalysts
Nickel = ~nickel|~^ni$ ; 8 ; Hydrogenation of vegetable oils
Vanadium(V) oxide = ~vanadium|~v2o5 ; 4 ; Contact process for sulfuric acid
Zeolites = ~zeolite ; 4 ; Catalytic cracking
Aluminium oxide = ~aluminium oxide|~aluminum oxide|~alumina|~broken pot|~porcelain ; 5 ; Cracking in the lab
Copper = ~copper|~^cu$ ; 4 ; Speeds up zinc reacting with acid
Rhodium or palladium = ~rhodium|~palladium ; 3 ; Catalytic converters
Yeast = ~yeast ; 3 ; Contains enzymes for fermentation
Acid catalyst = ~acid catalyst|~phosphoric|~sulph?uric ; 2 ; Making esters and alcohols

@8 SHF Name a reversible reaction
Ammonium chloride = ~ammonium chloride|~nh4cl ; 22 ; NH₄Cl ⇌ NH₃ + HCl
Hydrated copper sulfate = ~copper sulph?ate|~cuso4|~hydrated|~anhydrous ; 22 ; Blue hydrated ⇌ white anhydrous + water
Haber process = ~haber|~ammonia ; 22 ; N₂ + 3H₂ ⇌ 2NH₃
Cobalt chloride = ~cobalt chloride|~cocl2 ; 8 ; Pink when wet, blue when dry
Contact process = ~contact|~sulfur trioxide|~so3 ; 5 ; 2SO₂ + O₂ ⇌ 2SO₃
Esterification = ~ester|~esterification ; 4 ; Acid + alcohol ⇌ ester + water
Indicators = ~indicator|~litmus ; 4 ; Colour changes back and forth with pH
Melting and freezing = ~melting|~freezing|~ice|~water ; 3 ; Physical changes are reversible too
NO₂ ⇌ N₂O₄ = ~nitrogen dioxide|~n2o4|~no2 ; 3 ; 2NO₂ ⇌ N₂O₄
Weak acid ionising = ~weak acid|~ethanoic|~ionis ; 2 ; Weak acids partly ionise reversibly
Hydration of ethene = ~hydration|~ethene.*steam|~steam.*ethene ; 3 ; Ethene + steam ⇌ ethanol
Heating limestone (closed) = ~calcium carbonate|~limestone ; 2 ; In a closed container, CaCO₃ ⇌ CaO + CO₂

@8 SHF Name a feature of a reaction at dynamic equilibrium
Forward and reverse rates equal = ~(rate|speed).*(same|equal)|~(same|equal).*(rate|speed) ; 40 ; Forward and reverse reactions happen at the same rate
Closed system = ~closed|~sealed|~nothing (can )?(escape|enter) ; 25 ; Only happens in a closed system
Concentrations stay constant = ~concentration.*(constant|same|don.?t change|stay)|~(constant|same|don.?t change|stay).*concentration|~amount ; 20 ; Amounts of reactants and products stay constant
Both reactions continue = ~both|~(still|continu|keep).*(react|happen|going) ; 12 ; Both reactions keep going, so it's dynamic
Reversible reaction = ~revers ; 3 ; It must be a reversible reaction

@8 SH Name a condition you can change to shift the position of an equilibrium
temperature|~temp|~heat ; 40 ; Increasing temperature favours the endothermic direction
pressure|~pressur ; 32 ; Increasing pressure favours the side with fewer gas molecules
concentration|~concentr ; 28 ; Adding a reactant makes more product

@8 SHF Name a unit for the rate of a reaction
g/s|grams per second ; 35 ; Mass lost per second
cm3/s|cubic centimetres per second|cm3 per second|ml/s ; 35 ; Volume of gas per second
mol/s|moles per second ; 12 ; Higher tier
g/min|grams per minute ; 8 ; Per minute works too
cm3/min|ml/min|cm3 per minute ; 6 ; Per minute works too
mol/min|moles per minute ; 2 ; Higher tier
1/s|s-1|per second|1/time ; 2 ; Rate is proportional to 1 ÷ time

@9 SHF Name an alkane
methane|ch4 ; 30 ; CH₄. Natural gas
ethane|c2h6 ; 18 ; C₂H₆
propane|c3h8 ; 18 ; C₃H₈. Bottled gas for barbecues
butane|c4h10 ; 15 ; C₄H₁₀. Lighter fuel
pentane|c5h12 ; 6 ; C₅H₁₂
hexane|c6h14 ; 4 ; C₆H₁₄, a common solvent
heptane|c7h16 ; 2 ; C₇H₁₆
octane|c8h18 ; 4 ; C₈H₁₈. In petrol
nonane|c9h20 ; 1 ; C₉H₂₀
decane|c10h22 ; 2 ; C₁₀H₂₂. CₙH₂ₙ₊₂
Long alkane = ~^(un|do|tri|tetra|pent|hex|hept|oct|non)?decane$|icosane|eicosane ; 1 ; A long alkane

@9 SHF Name a fraction from crude oil
refinery gas|refinery gases|lpg|gas|gases|bottled gas ; 14 ; Fewest carbons, used for heating and cooking
petrol|gasoline ; 25 ; Car fuel
kerosene|paraffin|jet fuel|aviation fuel ; 15 ; Aircraft fuel
diesel|diesel oil|gas oil ; 18 ; Lorries and trains
fuel oil|heavy fuel oil ; 10 ; Ships and power stations
bitumen|tar|asphalt ; 12 ; Roads and roofs. Very viscous
naphtha ; 4 ; Feedstock for the petrochemical industry
lubricating oil|lubricant|motor oil ; 2 ; Engine oil

@9 SHF Name a property of hydrocarbons that changes with chain length
Boiling point = ~boiling ; 35 ; Longer chains have higher boiling points
viscosity|~viscous|~thick|~runny|~flow ; 25 ; Longer chains are more viscous
flammability|~flammab|~ignit|~burn ; 25 ; Shorter chains catch fire more easily
volatility|~volatil|~evaporat ; 10 ; Shorter chains evaporate more easily
Colour = ~colou?r|~dark ; 3 ; Longer chains are darker
Smokiness = ~smok|~soot ; 2 ; Longer chains burn with smokier flames

@9 SHF Name a product of incomplete combustion of a hydrocarbon
carbon monoxide|co ; 50 ; Toxic, colourless, odourless gas
carbon|soot|c|particulates ; 25 ; Black specks that cause global dimming
water|h2o ; 20 ; Still made in incomplete combustion
carbon dioxide|co2 ; 5 ; Some is still made

@9 SHF Name a use of a fraction from crude oil
Cars = ~car|~petrol|~vehicle ; 20 ; Petrol for cars
Aircraft = ~plane|~aircraft|~jet|~aviation ; 15 ; Kerosene for aircraft
Lorries and trains = ~lorr|~truck|~train|~bus|~diesel ; 10 ; Diesel engines
Ships and power stations = ~ship|~boat|~power station ; 8 ; Heavy fuel oil
Roads and roofs = ~road|~roof|~tarmac ; 12 ; Bitumen
Heating and cooking = ~heat|~cook|~barbecue|~camping ; 8 ; Refinery gases
Plastics = ~plastic|~polymer ; 12 ; Feedstock for polymers
Lubricants = ~lubric ; 4 ; Lubricating oils
Solvents, detergents, medicines = ~solvent|~detergent|~medicine|~dye|~cosmetic ; 6 ; Feedstock for the petrochemical industry
Fuels = ~fuel ; 5 ; Most crude oil is used as fuel

@9 SHF Name an alkene
ethene|ethylene|c2h4 ; 45 ; C₂H₄. Makes poly(ethene)
propene|propylene|c3h6 ; 28 ; C₃H₆
butene|but-1-ene|but-2-ene|butylene|c4h8 ; 15 ; C₄H₈
pentene|pent-1-ene|c5h10 ; 6 ; C₅H₁₀. CₙH₂ₙ
hexene|hex-1-ene|c6h12 ; 3 ; C₆H₁₂
heptene|octene|c7h14|c8h16 ; 1 ; Longer alkenes
styrene|chloroethene|tetrafluoroethene ; 2 ; Alkene-like monomers with other atoms

@9 SHF Name something used or needed in cracking
Heat = ~heat|~high temp|~hot|~vapo|~temp ; 30 ; Hydrocarbons are vaporised
Catalyst = ~catal ; 25 ; Catalytic cracking
Zeolite = ~zeolite ; 8 ; Industrial catalyst
Steam = ~steam ; 12 ; Steam cracking at very high temperature
Aluminium oxide = ~aluminium oxide|~aluminum oxide|~alumina|~broken pot|~porcelain|~pottery ; 10 ; Lab catalyst
Long-chain alkanes = ~long|~paraffin|~alkane|~large hydrocarbon ; 10 ; The starting material
Mineral wool = ~mineral wool ; 3 ; Soaks up the paraffin in the lab
Silica = ~silica ; 2 ; Another catalyst

@9 SHF Name a product of cracking
Alkenes = ~alkene|~ethene|~propene ; 40 ; Used to make polymers
Shorter alkanes = ~short(er)? (chain )?alkane|~petrol|~fuel|~smaller ; 35 ; More useful fuels
Hydrogen = ~hydrogen ; 8 ; Sometimes made too
Short alkanes = ~methane|~ethane|~propane|~butane|~octane ; 10 ; Short alkanes
Ethanol = ~ethanol ; 2 ; Ethene can then be turned into ethanol
Polymers = ~polymer|~plastic ; 5 ; From the alkenes

@10 S Name an alcohol
methanol|ch3oh ; 18 ; CH₃OH
ethanol|c2h5oh|ch3ch2oh ; 40 ; C₂H₅OH. Made by fermentation
propanol|propan-1-ol|propan-2-ol|c3h7oh ; 22 ; C₃H₇OH
butanol|butan-1-ol|c4h9oh ; 14 ; C₄H₉OH
pentanol|hexanol ; 4 ; Longer alcohols
glycerol|ethylene glycol|ethane-1,2-diol|glycol ; 2 ; Alcohols with more than one -OH

@10 S Name a carboxylic acid
methanoic acid|formic acid|methanoic|formic|hcooh ; 18 ; HCOOH
ethanoic acid|acetic acid|ethanoic|acetic|ch3cooh ; 42 ; CH₃COOH. Vinegar
propanoic acid|propanoic|c2h5cooh ; 22 ; C₂H₅COOH
butanoic acid|butanoic|butyric acid|c3h7cooh ; 12 ; C₃H₇COOH. Smells of sick
citric acid|citric ; 3 ; Has three -COOH groups
Longer carboxylic acids = ~(pentanoic|hexanoic|stearic|palmitic|oleic|benzoic) ; 3 ; Longer acids

@10 S Name an ester
ethyl ethanoate|ethyl acetate ; 60 ; From ethanol and ethanoic acid
methyl ethanoate|methyl acetate ; 12 ; From methanol and ethanoic acid
ethyl methanoate|ethyl formate ; 10 ; Smells of rum
methyl methanoate ; 5 ; The smallest ester
propyl ethanoate|pentyl ethanoate|octyl ethanoate ; 6 ; Fruity smells
methyl butanoate|ethyl butanoate|ethyl propanoate|methyl propanoate ; 5 ; Pineapple and apple smells
Fats and oils = ~(fat|oil|triglyceride|aspirin) ; 2 ; Fats are esters of glycerol

@10 S Name a substance that reacts with ethene in an addition reaction
hydrogen|h2 ; 30 ; Makes ethane, with a nickel catalyst
bromine|bromine water|br2 ; 30 ; Makes dibromoethane, decolourising bromine water
steam|water|h2o ; 25 ; Makes ethanol
chlorine|cl2 ; 6 ; Makes dichloroethane
iodine|i2 ; 3 ; Halogens add across the double bond
hydrogen bromide|hbr|hydrogen chloride|hcl ; 2 ; Makes bromoethane or chloroethane
ethene|itself ; 4 ; Addition polymerisation makes poly(ethene)

@10 S Name a use of an alcohol
Fuel = ~fuel ; 30 ; Ethanol burns cleanly
Solvent = ~solvent|~perfume|~marker ; 22 ; Dissolves many substances
Drinks = ~drink|~beer|~wine ; 25 ; Ethanol is the alcohol in drinks
Hand sanitiser = ~sanitis|~sanitiz|~disinfect|~antiseptic|~hand gel ; 15 ; Kills bacteria
Antifreeze = ~antifreeze ; 3 ; Ethane-1,2-diol
Thermometers = ~thermometer ; 2 ; Coloured ethanol in thermometers
Making esters and vinegar = ~making (esters|vinegar)|~ester|~vinegar ; 3 ; Oxidised to ethanoic acid

@10 S Name a condition or ingredient for making ethanol by fermentation
Yeast = ~yeast ; 30 ; Contains enzymes
Sugar = ~sugar|~glucose|~sucrose ; 25 ; C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂
Anaerobic (no air) = ~anaerobic|~no (air|oxygen)|~without (air|oxygen) ; 20 ; Otherwise the ethanol is oxidised to vinegar
Warm, about 30 °C = ~warm|~(25|30|35|37)|~body temp ; 15 ; About 30 °C. Too hot denatures enzymes
Water = ~water|~solution|~aqueous ; 5 ; Sugar is dissolved
Right pH = ~ph ; 2 ; The right pH for the enzymes
Airlock = ~air ?lock ; 3 ; Lets CO₂ out but keeps air out

@10 S Name a homologous series
alkanes|alkane ; 30 ; CₙH₂ₙ₊₂
alkenes|alkene ; 25 ; CₙH₂ₙ, with a C=C bond
alcohols|alcohol ; 20 ; -OH group
carboxylic acids|carboxylic acid ; 15 ; -COOH group
esters|ester ; 8 ; -COO- group
amines|amine|amino acids ; 1 ; -NH₂ group
alkynes|haloalkanes|aldehydes|ketones ; 1 ; A-level series

@10 S Name a functional group
C=C (alkene) = ~c=c|~double bond ; 25 ; Alkenes
–OH (alcohol) = ~-?oh|~hydroxyl|~hydroxy ; 25 ; Alcohols
–COOH (carboxylic acid) = ~-?cooh|~carboxyl ; 22 ; Carboxylic acids
–COO– (ester) = ~-?coo-?$|~ester ; 15 ; Esters
–NH₂ (amine) = ~-?nh2|~amin ; 8 ; Amines
Halogen = ~halogen|~halide|~c-?cl|~c-?br ; 3 ; Haloalkanes
C=O = ~c=o|~carbonyl ; 2 ; Aldehydes and ketones

@11 S Name an addition polymer
poly(ethene)|polyethene|polythene|polyethylene|pe ; 40 ; Plastic bags
poly(propene)|polypropene|polypropylene|pp ; 18 ; Crates and ropes
pvc|poly(chloroethene)|polychloroethene|polyvinyl chloride ; 15 ; Window frames and pipes
ptfe|teflon|poly(tetrafluoroethene)|polytetrafluoroethene ; 8 ; Non-stick pans
polystyrene|poly(styrene)|ps ; 12 ; Packaging and cups
perspex|acrylic|pmma|plexiglass ; 4 ; Clear sheets
poly(butene)|polybutene ; 1 ; From butene
rubber|synthetic rubber|neoprene ; 2 ; Some rubbers are addition polymers

@11 S Name a naturally occurring polymer
dna ; 25 ; Made of 4 different nucleotide monomers
protein|proteins|enzyme|enzymes ; 22 ; Made of amino acid monomers
starch ; 18 ; Made of glucose monomers
cellulose ; 14 ; Made of glucose. Plant cell walls
rubber|natural rubber|latex ; 5 ; From rubber trees
silk ; 4 ; A protein
wool|hair|keratin ; 4 ; Proteins
glycogen ; 3 ; Glucose store in animals
rna ; 2 ; Nucleotide polymer
chitin ; 1 ; Insect shells
collagen ; 1 ; Protein in skin and bone

@11 S Name a monomer
ethene|ethylene ; 30 ; Makes poly(ethene)
propene|propylene ; 12 ; Makes poly(propene)
chloroethene|vinyl chloride ; 8 ; Makes PVC
tetrafluoroethene ; 4 ; Makes PTFE
styrene|phenylethene ; 4 ; Makes polystyrene
amino acid|amino acids|glycine|alanine ; 15 ; Makes proteins
glucose|sugar|sugars ; 12 ; Makes starch and cellulose
nucleotide|nucleotides ; 8 ; Makes DNA
diol|diols|ethane-1,2-diol ; 4 ; With a dicarboxylic acid makes polyester
dicarboxylic acid|dicarboxylic acids|hexanedioic acid ; 3 ; With a diol makes polyester

@11 S Name a condensation polymer
polyester|polyesters|terylene|pet ; 35 ; Diol + dicarboxylic acid, giving water
nylon|polyamide ; 18 ; A polyamide
protein|proteins|polypeptide ; 18 ; Amino acids, giving water
starch ; 10 ; Glucose, giving water
cellulose ; 8 ; Glucose, giving water
dna ; 6 ; Nucleotides
kevlar ; 3 ; A very strong polyamide
glycogen ; 2 ; Glucose

@11 S Name a small molecule lost in condensation polymerisation
water|h2o ; 85 ; Lost when -COOH meets -OH or -NH₂
hydrogen chloride|hcl ; 15 ; Lost when an acyl chloride is used

@12 SHF Name a gas with a standard lab test
hydrogen|h2 ; 28 ; Lit splint gives a squeaky pop
oxygen|o2 ; 26 ; Relights a glowing splint
carbon dioxide|co2 ; 28 ; Turns limewater milky
chlorine|cl2 ; 15 ; Bleaches damp litmus paper white
ammonia|nh3 ; 3 ; Turns damp red litmus blue

@12 S Name a metal ion identified by a flame test
lithium|li|li+ ; 22 ; Crimson flame
sodium|na|na+ ; 26 ; Yellow (orange) flame
potassium|k|k+ ; 20 ; Lilac flame
calcium|ca|ca2+ ; 14 ; Orange-red flame
copper|cu|cu2+ ; 14 ; Green flame
barium|ba|ba2+ ; 2 ; Pale green flame
strontium|sr|sr2+ ; 2 ; Bright red flame, used in fireworks

@12 S Name a metal ion that forms a precipitate with sodium hydroxide solution
copper(ii)|copper|cu2+|copper ii ; 25 ; Blue precipitate
iron(ii)|iron ii|fe2+|ferrous ; 18 ; Green precipitate
iron(iii)|iron iii|fe3+|ferric ; 18 ; Brown precipitate
aluminium|aluminum|al3+ ; 14 ; White, dissolves in excess NaOH
calcium|ca2+ ; 12 ; White, stays in excess
magnesium|mg2+ ; 11 ; White, stays in excess
zinc|zn2+ ; 2 ; White, dissolves in excess
iron|fe ; 1 ; Which one? Fe²⁺ green, Fe³⁺ brown

@12 S Name a negative ion you can test for
carbonate|co32- ; 25 ; Dilute acid fizzes, CO₂ turns limewater milky
sulfate|sulphate|so42- ; 22 ; HCl then barium chloride: white precipitate
chloride|cl- ; 22 ; Nitric acid then silver nitrate: white precipitate
bromide|br- ; 15 ; Silver nitrate: cream precipitate
iodide|i- ; 14 ; Silver nitrate: yellow precipitate
Halides = ~halide ; 2 ; Cl⁻, Br⁻ and I⁻ all use silver nitrate

@12 S Name a reagent used in a chemical test
limewater|lime water|calcium hydroxide ; 22 ; Tests for CO₂
silver nitrate|agno3 ; 16 ; Tests for halide ions
barium chloride|bacl2 ; 10 ; Tests for sulfate ions
sodium hydroxide|naoh ; 14 ; Tests for metal ions
litmus|litmus paper|damp litmus paper ; 10 ; Tests for chlorine
bromine water ; 10 ; Tests for C=C double bonds
nitric acid|dilute nitric acid ; 4 ; Added first in the halide test
hydrochloric acid|dilute hydrochloric acid ; 4 ; Added first in the sulfate and carbonate tests
splint|glowing splint|lighted splint|lit splint ; 6 ; Tests for O₂ and H₂
universal indicator ; 2 ; Tests pH
anhydrous copper sulfate|anhydrous copper sulphate|cobalt chloride paper|cobalt chloride ; 2 ; Tests for water

@12 SHF Name a formulation
paint|paints ; 18 ; Pigment, binder, solvent
Medicines = ~medicine|~drug|~tablet|~pill|~paracetamol ; 18 ; Active ingredient plus fillers
Fuels = ~fuel|~petrol ; 10 ; Additives improve burning
Alloys = ~alloy|~steel|~brass ; 8 ; Exact metal ratios
Fertilisers = ~fertili ; 8 ; Exact amounts of N, P and K
Cleaning products = ~cleaning|~detergent|~washing ; 10 ; Many ingredients for one job
Cosmetics = ~cosmetic|~make.?up|~shampoo|~toothpaste|~deodorant|~perfume|~sun ?cream|~lotion ; 15 ; Mixed to an exact recipe
Food and drink = ~food|~drink|~squash ; 8 ; Made to a recipe
Inks, glues, cement = ~ink|~glue|~cement|~concrete ; 5 ; Mixtures with a set recipe

@12 SHF Name a term used in paper chromatography
rf|rf value|retention factor ; 25 ; distance moved by spot ÷ distance moved by solvent
solvent front ; 15 ; How far the solvent travelled
baseline|start line|origin|pencil line ; 15 ; Drawn in pencil so it doesn't run
mobile phase ; 12 ; The solvent that moves
stationary phase ; 12 ; The paper
solvent|water|ethanol ; 8 ; Dissolves the substances
chromatogram ; 8 ; The finished paper
spot|spots ; 5 ; One spot means pure

@12 SHF Name a way to tell if a substance is pure
Sharp melting point = ~melting point|~boiling point|~sharp|~specific|~exact|~fixed ; 60 ; Pure substances melt and boil at a fixed temperature
Single spot on chromatogram = ~one spot|~single spot|~chromatograph ; 30 ; One spot in every solvent
Instrumental test = ~test|~spectro ; 5 ; Instrumental analysis
Mass spectrometry = ~mass spec ; 5 ; Shows only one substance

@12 S Name an instrumental method of chemical analysis
Flame emission spectroscopy = ~flame emission|~emission spectro|~spectroscop|~spectromet ; 45 ; Identifies metal ions by their line spectra
Mass spectrometry = ~mass spec ; 18 ; Gives relative molecular mass
Infrared spectroscopy = ~infrared|~ir spec ; 10 ; Identifies bonds
Gas chromatography = ~gas chromatography|~gc ; 10 ; Separates and identifies volatile substances
NMR = ~nmr|~nuclear magnetic ; 5 ; Shows the carbon and hydrogen environments
Colorimetry = ~colorimet|~uv ; 6 ; Measures concentration by light absorbed
pH meter or data logger = ~ph meter|~data logger ; 6 ; Fast and accurate

@13 SHF Name a gas in today's atmosphere
nitrogen|n2 ; 30 ; About 78%
oxygen|o2 ; 30 ; About 21%
carbon dioxide|co2 ; 18 ; About 0.04%
argon|ar ; 9 ; About 0.9%
water vapour|water vapor|water|h2o ; 6 ; Varies with weather
neon|ne ; 2 ; Trace
helium|he ; 1 ; Trace
methane|ch4 ; 2 ; Trace, but a strong greenhouse gas
ozone|o3 ; 1 ; Mostly in the stratosphere
krypton|xenon|hydrogen ; 1 ; Traces

@13 SHF Name a greenhouse gas
carbon dioxide|co2 ; 45 ; From burning fossil fuels and deforestation
methane|ch4 ; 28 ; From cattle, rice paddies and landfill
water vapour|water vapor|water|h2o ; 15 ; The most abundant greenhouse gas
nitrous oxide|dinitrogen oxide|n2o ; 4 ; From fertilisers
CFCs = ~cfc|~chlorofluorocarbon ; 3 ; Banned, but still in the air
ozone|o3 ; 3 ; At ground level
sulfur hexafluoride|sf6 ; 1 ; Thousands of times stronger than CO₂
HFCs = ~hfc|~hydrofluorocarbon ; 1 ; Used in fridges

@13 SHF Name a gas thought to be in Earth's early atmosphere
carbon dioxide|co2 ; 35 ; Mostly CO₂ from volcanoes, like Venus today
water vapour|water vapor|water|steam|h2o ; 20 ; Condensed to form the oceans
nitrogen|n2 ; 15 ; Built up gradually
methane|ch4 ; 12 ; Probably present in small amounts
ammonia|nh3 ; 12 ; Probably present in small amounts
hydrogen|h2 ; 3 ; Mostly escaped into space
sulfur dioxide|sulphur dioxide|so2|hydrogen sulfide|h2s ; 3 ; From volcanoes

@13 SHF Name a way carbon dioxide was removed from the early atmosphere
photosynthesis|~photosynth|~plant|~alga ; 40 ; Algae and plants made oxygen
Dissolved in oceans = ~ocean|~sea|~dissolv ; 25 ; Dissolved in the oceans
Sedimentary rocks = ~sediment|~limestone|~carbonate|~rock|~shell ; 20 ; Locked up in sedimentary rocks like limestone
Fossil fuels = ~fossil|~coal|~crude oil|~natural gas|~oil ; 15 ; Trapped in fossil fuels

@13 SHF Name a pollutant from burning fuels
carbon monoxide|co ; 25 ; Toxic: stops blood carrying oxygen
sulfur dioxide|sulphur dioxide|so2 ; 22 ; Causes acid rain
Nitrogen oxides = ~nitrogen oxide|~oxides of nitrogen|~nox|~no2|~nitrogen dioxide|~nitric oxide ; 18 ; Acid rain and breathing problems
Particulates = ~particulate|~soot|~carbon particles|~smoke|~pm ; 15 ; Global dimming and lung damage
carbon dioxide|co2 ; 15 ; Greenhouse gas
Unburnt hydrocarbons = ~unburnt|~unburned|~hydrocarbon ; 4 ; From incomplete combustion
Lead = ~lead ; 1 ; From old leaded petrol

@13 SHF Name an effect of global climate change
Sea level rise = ~sea level|~flood ; 25 ; Melting ice and warmer water expanding
Melting ice = ~ice|~glacier|~polar ; 18 ; Ice caps and glaciers melt
Extreme weather = ~weather|~storm|~hurricane ; 18 ; More extreme weather
Droughts = ~drought|~water (shortage|supply) ; 10 ; Changes to rainfall
Habitat changes = ~habitat|~species|~extinct|~migrat|~animal ; 12 ; Changes to where species live
Food production = ~food|~crop|~farm|~harvest ; 10 ; Changes to how much food can be grown
Wildfires = ~fire ; 4 ; More wildfires
Ocean acidification = ~coral|~ocean acid ; 3 ; Oceans absorb CO₂ and become more acidic

@13 SHF Name a way to reduce a carbon footprint
Renewable energy = ~renewable|~solar|~wind|~nuclear|~hydro ; 25 ; Generate electricity without burning fossil fuels
Walk, cycle, public transport = ~walk|~cycl|~bike|~public transport|~bus|~train|~car share ; 18 ; Less driving
Electric cars = ~electric car|~\bev\b|~electric vehicle ; 8 ; No exhaust emissions
Save energy = ~insulat|~energy.?(saving|efficien)|~led|~turn off ; 12 ; Use less energy
Eat less meat = ~meat|~vegan|~vegetarian|~local food|~diet ; 10 ; Less methane from cattle
Carbon capture = ~capture|~storage|~ccs ; 8 ; Store CO₂ underground
Reduce, reuse, recycle = ~recycl|~reuse|~reduce ; 8 ; Less energy making new things
Plant trees = ~tree|~forest|~offset ; 8 ; Plants take in CO₂
Taxes and limits = ~tax|~cap|~law ; 3 ; Governments can set limits

@13 SHF Name an effect of an atmospheric pollutant
Acid rain = ~acid rain ; 30 ; From sulfur dioxide and nitrogen oxides
Global dimming = ~global dimming|~dimming ; 18 ; Particulates reflect sunlight
Breathing problems = ~breath|~lung|~asthma|~respirat ; 22 ; Particulates and NOx damage lungs
Toxic (CO poisoning) = ~toxic|~poison|~blood|~haemoglobin|~hemoglobin|~death ; 15 ; Carbon monoxide stops blood carrying oxygen
Global warming = ~global warming|~climate|~greenhouse ; 10 ; Carbon dioxide traps heat
Smog = ~smog ; 3 ; Particulates and NOx
Damage to buildings = ~building|~statue|~limestone|~corrode ; 2 ; Acid rain damages stone and metal

@14 SHF Name a stage or method used to make potable (drinking) water
Filtration = ~filt|~filter beds ; 30 ; Removes solids
Sterilisation = ~steril|~chlorin|~ozone|~uv|~ultraviolet ; 30 ; Kills microbes
Distillation = ~distil|~desalinat ; 15 ; Used for sea water. Needs lots of energy
Reverse osmosis = ~reverse osmosis|~membrane ; 10 ; Used for sea water
Sedimentation = ~sediment|~settl ; 8 ; Lets solids sink
Screening = ~screen|~sand|~gravel ; 7 ; Removes large particles

@14 SHF Name a stage of treating waste water (sewage)
Screening = ~screen|~grit ; 22 ; Removes large objects and grit
Sedimentation = ~sediment|~settl|~sludge ; 25 ; Separates sludge from effluent
Anaerobic digestion = ~anaerobic ; 18 ; Sludge is digested, producing methane
Aerobic treatment = ~aerobic|~air|~oxygen|~bacteria ; 20 ; Effluent is treated with air and bacteria
Sterilisation = ~steril|~chlorin|~uv ; 5 ; Sometimes sterilised before release
Filtration = ~filt ; 8 ; Removes small particles
Biogas = ~biogas|~methane|~fertili ; 2 ; Useful products from sludge

@14 SHF Name a stage in a life cycle assessment (LCA)
Extracting raw materials = ~extract|~raw material|~mining|~obtain ; 30 ; Getting the raw materials
Manufacturing and packaging = ~manufactur|~making|~production|~packag|~process ; 28 ; Making and packaging
Use = ~use|~using|~operation ; 18 ; Using the product
Disposal = ~dispos|~end of life|~landfill|~recycl|~incinerat ; 20 ; Disposal at end of life
Transport = ~transport ; 4 ; Transport at every stage

@14 SH Name a way of extracting metals from low-grade ores
phytomining|~phyto|~plant ; 40 ; Plants absorb metal compounds, then are burned
bioleaching|~bioleach|~bacteria ; 35 ; Bacteria make solutions of metal compounds
Displacement by scrap iron = ~displace|~scrap iron ; 12 ; Scrap iron displaces copper from solution
Electrolysis = ~electrolysis ; 10 ; Gets the metal out of the solution
Smelting = ~smelt ; 3 ; Heating with carbon

@14 SHF Name a finite (non-renewable) resource
crude oil|oil|petroleum ; 30 ; Took millions of years to form
coal ; 22 ; Fossil fuel
natural gas|gas|methane ; 20 ; Fossil fuel
Metal ores = ~ore|~metal|~iron|~copper|~aluminium|~gold ; 12 ; Metal ores run out
limestone ; 5 ; Used for cement and glass
Uranium = ~uranium|~nuclear ; 5 ; Nuclear fuel
Quarried rock and sand = ~phosphate|~sand|~clay|~gravel|~rock ; 4 ; Quarried materials
Peat = ~peat ; 2 ; Forms very slowly

@14 SHF Name a renewable resource
Wood = ~wood|~timber|~tree ; 30 ; Trees can be replanted
Cotton = ~cotton ; 12 ; Grown as a crop
Wool = ~wool ; 10 ; From sheep
Food crops = ~food|~crop|~sugar|~corn|~wheat ; 10 ; Grown every year
Rubber = ~rubber ; 6 ; From rubber trees
Biofuels = ~biofuel|~ethanol|~biodiesel|~biogas ; 10 ; Made from plants
Renewable energy = ~solar|~wind|~sun|~water|~tidal|~hydro|~geotherm ; 18 ; Renewable energy sources
Paper and leather = ~leather|~paper ; 4 ; From animals and trees

@14 SHF Name a material that is commonly recycled
glass ; 22 ; Crushed and melted to make new glass
Aluminium = ~aluminium|~aluminum|~cans ; 22 ; Recycling saves 95% of the energy
Paper and card = ~paper|~cardboard ; 20 ; Pulped and remade
Plastic = ~plastic ; 18 ; Sorted by type and remelted
Steel = ~steel|~iron ; 10 ; Separated with magnets
Copper = ~copper ; 4 ; Valuable, so widely recycled
Textiles = ~clothes|~textile ; 2 ; Reused or shredded
Batteries and electronics = ~battery|~batteries|~electronic ; 2 ; Recovers valuable metals

@14 S Name a way of preventing iron from rusting
Painting = ~paint ; 25 ; Barrier keeps out water and oxygen
Oiling or greasing = ~oil|~grease ; 15 ; Barrier method
Galvanising = ~galvani|~zinc ; 20 ; Zinc coating, also sacrificial
Sacrificial protection = ~sacrificial|~magnesium ; 10 ; A more reactive metal corrodes instead
Plastic coating = ~plastic|~coat ; 10 ; Barrier method
Electroplating = ~electroplat|~plat|~tin|~chrom ; 8 ; A layer of another metal
Keep it dry = ~dry|~desiccant|~silica gel|~keep away from water ; 6 ; No water, no rust
Stainless steel = ~stainless|~alloy ; 6 ; Chromium forms a protective layer

@14 S Name a condition used in the Haber process
450 °C = ~450|~450 ?°?c|~high temp ; 25 ; A compromise: fast enough, decent yield
200 atmospheres = ~200|~200 ?atm|~high pressure|~pressure ; 25 ; Favours fewer gas molecules (ammonia)
Iron catalyst = ~iron ; 25 ; Catalyst
Nitrogen from air = ~nitrogen|~air ; 8 ; From the air
Hydrogen from natural gas = ~hydrogen|~natural gas|~methane ; 8 ; From natural gas
Cool to liquefy ammonia = ~cool|~condens|~liquef ; 5 ; Ammonia is removed as a liquid
Recycle unreacted gases = ~recycl ; 4 ; Unreacted gases go round again

@14 S Name a compound used as a fertiliser
ammonium nitrate|nh4no3 ; 35 ; Ammonia + nitric acid. Supplies nitrogen
ammonium sulfate|ammonium sulphate|(nh4)2so4 ; 18 ; Ammonia + sulfuric acid
ammonium phosphate|(nh4)3po4 ; 14 ; Ammonia + phosphoric acid. Supplies N and P
potassium chloride|kcl ; 12 ; Mined, supplies potassium
potassium sulfate|potassium sulphate|k2so4 ; 6 ; Mined, supplies potassium
Phosphate rock = ~phosphate rock|~calcium phosphate|~superphosphate|~triple superphosphate ; 7 ; Phosphate rock treated with acid
urea ; 4 ; A common nitrogen fertiliser
potassium nitrate|kno3 ; 4 ; Supplies K and N

@14 S Name a ceramic or composite material
Concrete = ~concrete ; 20 ; Composite of aggregate in cement
Fibreglass = ~fibreglass|~fiberglass|~glass fibre|~glass reinforced ; 15 ; Glass fibres in a polymer
Carbon fibre = ~carbon fibre|~carbon fiber ; 14 ; Carbon fibres in a polymer resin
Wood = ~wood|~mdf|~plywood|~chipboard ; 10 ; Cellulose fibres in lignin
Glass = ~glass ; 12 ; Soda-lime and borosilicate glass are ceramics
Clay ceramics = ~pottery|~porcelain|~china|~brick|~tile|~clay ; 18 ; Clay ceramics are fired in a kiln
Bone = ~bone ; 2 ; A natural composite
Tarmac = ~tarmac|~asphalt ; 3 ; Composite of rock in bitumen
Advanced composites = ~cermet|~kevlar composite ; 1 ; Advanced composites
`;
