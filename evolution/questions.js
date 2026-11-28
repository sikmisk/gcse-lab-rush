// Evolution question bank. GCSE AQA Biology (8461 Separate, 8464 Combined Science: Trilogy).
// Format, parsed at load:
//   @<topic> <tracks> <prompt>        tracks: S = Separate (triple), H = Combined Higher, F = Combined Foundation
//   # <key fact for the whole question> (optional)
//   [tracks] Label = alt1|alt2|~regex ; weight ; fact
//       One accepted answer per line. "[S]" or "[SH]" at the start limits that one answer to those tracks
//       (it is hidden and not accepted on other tracks). "Label =" is optional. weight = seeded estimate of
//       how many players give it (relative). "~" starts a regex tested on the typed text.
// Topics 1-4 are Paper 1, topics 5-7 are Paper 2.
// Content outside the spec (e.g. stages of mitosis by name) is accepted as rare answers where it is correct.
window.EV_TOPICS = [
  null,
  { id: 1, name: "Cell biology", short: "Cells", paper: 1 },
  { id: 2, name: "Organisation", short: "Organisation", paper: 1 },
  { id: 3, name: "Infection & response", short: "Infection", paper: 1 },
  { id: 4, name: "Bioenergetics", short: "Bioenergetics", paper: 1 },
  { id: 5, name: "Homeostasis & response", short: "Homeostasis", paper: 2 },
  { id: 6, name: "Inheritance, variation & evolution", short: "Inheritance", paper: 2 },
  { id: 7, name: "Ecology", short: "Ecology", paper: 2 },
];

window.EV_BANK = String.raw`
@1 SHF Name a part of an animal cell
nucleus|nuclei ; 38 ; Contains the genetic material (DNA) that controls the cell
Cell membrane = cell membrane|membrane|plasma membrane|cell surface membrane ; 24 ; Controls what moves into and out of the cell
cytoplasm ; 22 ; Jelly-like liquid where most chemical reactions happen
Mitochondria = mitochondria|mitochondrion|mitochondrias|mitochondrions ; 14 ; Where aerobic respiration releases energy
Ribosomes = ribosome|ribosomes ; 6 ; Where proteins are made
Golgi apparatus = golgi|golgi body|golgi apparatus ; 1 ; Packages proteins. Beyond GCSE, but correct
Endoplasmic reticulum = endoplasmic reticulum|er|rough er|smooth er ; 1 ; Transports and makes molecules. Beyond GCSE
Vesicle = vesicle|vesicles ; 1 ; Small sacs that carry substances. Beyond GCSE

@1 SHF Name a part found in plant cells but not in animal cells
Chloroplasts = chloroplast|chloroplasts ; 40 ; Contain chlorophyll, which absorbs light for photosynthesis
Cell wall = cell wall|cellulose cell wall|cellulose wall ; 36 ; Made of cellulose. Strengthens and supports the cell
Permanent vacuole = permanent vacuole|vacuole|large vacuole|central vacuole|sap vacuole ; 24 ; Filled with cell sap, keeps the cell firm (turgid)
Tonoplast = tonoplast ; 1 ; The membrane around the vacuole. Beyond GCSE
Plasmodesmata = plasmodesmata|plasmodesma ; 1 ; Channels linking neighbouring plant cells. Beyond GCSE

@1 SHF Name a part of a bacterial cell
Chromosomal DNA = ~^(a )?(single |circular )?(loop of )?(chromosomal |circular )?dna( loop)?$|~genetic material|chromosome|nucleoid ; 22 ; A single loop of DNA, free in the cytoplasm (no nucleus)
Plasmids = plasmid|plasmids ; 18 ; Small rings of DNA. Often carry genes for antibiotic resistance
Cell wall = cell wall ; 18 ; Supports the cell. Not made of cellulose
Cell membrane = cell membrane|membrane ; 14 ; Controls what moves in and out
cytoplasm ; 14 ; Where the cell's reactions happen
Ribosomes = ribosome|ribosomes ; 7 ; Make proteins. Smaller than in animal and plant cells
Flagellum = flagellum|flagella|flagellums ; 6 ; A whip-like tail used for movement
Slime capsule = capsule|slime capsule|slime layer ; 1 ; A protective outer coat in some bacteria
Pili = pili|pilus ; 1 ; Hair-like threads for sticking to surfaces. Beyond GCSE

@1 SHF Name a specialised animal cell
Sperm cell = sperm|sperm cell|sperm cells|spermatozoa ; 32 ; Tail to swim, lots of mitochondria, enzymes in the acrosome
Nerve cell = nerve cell|neurone|neuron|nerve|neurons|neurones|motor neurone|sensory neurone ; 26 ; Long axon and many dendrites to carry impulses
Muscle cell = muscle cell|muscle|muscle fibre|muscle fiber ; 20 ; Protein fibres contract. Lots of mitochondria
Red blood cell = red blood cell|red blood cells|erythrocyte|rbc ; 11 ; No nucleus and a biconcave shape, to carry more oxygen
White blood cell = white blood cell|phagocyte|lymphocyte|wbc ; 6 ; Engulf pathogens or make antibodies
Egg cell = egg|egg cell|ovum|ova ; 4 ; Huge cytoplasm full of nutrients for the embryo
Ciliated cell = ciliated cell|ciliated epithelial cell|cilia|ciliated epithelium ; 2 ; Tiny hairs sweep mucus out of the airways
Cardiac muscle cell = cardiac muscle cell|cardiac muscle ; 1 ; Heart muscle that never tires
Bone cell = bone cell|osteocyte|osteoblast ; 1 ; Builds and maintains bone

@1 SHF Name a specialised plant cell
Root hair cell = root hair cell|root hair|root hairs ; 38 ; Huge surface area to absorb water and mineral ions
Xylem cell = xylem|xylem cell|xylem vessel ; 22 ; Dead, hollow and strengthened with lignin to carry water
Phloem cell = phloem|phloem cell|sieve tube|sieve tube cell|companion cell ; 18 ; Sieve plates let dissolved sugars flow from cell to cell
Palisade cell = palisade|palisade cell|palisade mesophyll|palisade mesophyll cell ; 11 ; Packed with chloroplasts for photosynthesis
Guard cell = guard cell|guard cells ; 9 ; Open and close the stomata
Spongy mesophyll cell = spongy mesophyll|spongy cell|spongy mesophyll cell ; 2 ; Loosely packed with air spaces for gas exchange
Pollen grain = pollen|pollen grain ; 1 ; The male gamete of a plant

@1 SHF Name a way that substances move into or out of cells
diffusion ; 42 ; Net movement from high to low concentration. No energy needed
osmosis ; 32 ; Water moving across a partially permeable membrane
Active transport = active transport|active ; 24 ; Against the concentration gradient, using energy from respiration
Endocytosis or exocytosis = endocytosis|exocytosis|phagocytosis|pinocytosis ; 1 ; Cells engulf or release substances in vesicles. Beyond GCSE
Facilitated diffusion = facilitated diffusion ; 1 ; Diffusion through protein channels. Beyond GCSE

@1 SHF Name a substance that moves by diffusion in living things
Oxygen = oxygen|o2 ; 38 ; From the alveoli into the blood, and into respiring cells
Carbon dioxide = carbon dioxide|co2 ; 32 ; Out of cells and into the alveoli. Into leaves for photosynthesis
urea ; 10 ; From liver cells into the blood plasma, to be removed by the kidneys
glucose|sugar ; 9 ; Along a concentration gradient in the small intestine
water|h2o ; 5 ; Water diffuses across membranes by osmosis
Amino acids = amino acid|amino acids ; 3 ; Absorbed from the small intestine
Alcohol = alcohol|ethanol ; 1 ; Diffuses easily across cell membranes
Nitrogen = nitrogen ; 1 ; Diffuses in and out of the lungs but isn't used
Hormones = hormone|hormones ; 1 ; Some hormones diffuse into target cells

@1 SHF Name a substance that cells take in by active transport
Mineral ions = mineral|minerals|mineral ions|nitrate|nitrates|magnesium|potassium|phosphate|ions ; 50 ; Root hair cells pump them in from very dilute soil water
Glucose = glucose|sugar|sugars ; 38 ; Absorbed from the gut into the blood even when there's less in the gut
Amino acids = amino acid|amino acids ; 8 ; Also absorbed from the small intestine by active transport
Sodium = sodium ; 3 ; Pumped out of nerve cells. Beyond GCSE
Calcium = calcium ; 1 ; Pumped into muscle stores. Beyond GCSE

@1 SHF Name a factor that increases the rate of diffusion
Steeper concentration gradient = ~concentration|~gradient|~difference ; 42 ; A bigger difference in concentration means faster net movement
Higher temperature = ~temp|~heat|~warm|~hot ; 30 ; Particles have more kinetic energy and move faster
Larger surface area = ~surface|~area ; 24 ; More room for particles to cross at once
Shorter distance = ~thin|~short|~distance|~path ; 4 ; A thinner membrane means a shorter diffusion path

@1 SHF Name a way that exchange surfaces are adapted
Large surface area = ~surface area|~large surface|~big surface|sa ; 38 ; Villi, alveoli and root hairs all add surface area
Thin membrane = ~thin|~short|~one cell|~single cell ; 26 ; A short diffusion path
Good blood supply = ~blood|~capillar ; 22 ; Keeps the concentration gradient steep
Ventilated = ~ventilat|~breath|~air ; 9 ; Keeps the gradient steep in the lungs and gills
Moist = ~moist|~wet|~damp ; 3 ; Gases dissolve before diffusing. Not on the spec, but true
Lots of mitochondria = ~mitochondri ; 2 ; Supplies energy where active transport happens

@1 SHF Name an organ or structure adapted for exchanging substances
Lungs or alveoli = lungs|lung|alveoli|alveolus|air sacs ; 38 ; Millions of alveoli give a huge surface area
Small intestine or villi = small intestine|villi|villus|microvilli|intestine ; 28 ; Villi absorb digested food into the blood
Gills = gills|gill|gill filaments|lamellae ; 14 ; Fish gills have filaments and a counter-current flow
Roots = roots|root|root hairs|root hair cells ; 10 ; Root hairs absorb water and minerals
Leaves = leaves|leaf|stomata|spongy mesophyll ; 7 ; Flat and thin, with stomata and air spaces
Placenta = placenta ; 2 ; Swaps substances between mother and fetus
Kidneys = kidneys|kidney|nephron ; 1 ; Reabsorb useful substances into the blood

@1 SHF Name a type of microscope
Light microscope = light microscope|light|optical microscope|optical|compound microscope ; 52 ; Up to about 2000×. Cheap and you can see living cells
Electron microscope = electron microscope|electron ; 38 ; Higher magnification and resolution, so you can see sub-cellular structures
Scanning electron microscope = scanning electron microscope|sem|scanning electron ; 5 ; Gives 3D images of surfaces
Transmission electron microscope = transmission electron microscope|tem|transmission electron ; 4 ; Beams pass through very thin slices for 2D images
Stereo microscope = stereo microscope|dissecting microscope|binocular microscope ; 1 ; Low magnification for looking at whole specimens

@1 SHF Name a part of a light microscope
Eyepiece lens = eyepiece|eyepiece lens|ocular lens|ocular ; 22 ; Usually ×10
Objective lens = objective|objective lens|objective lenses|objectives ; 18 ; Start with the lowest power objective
stage ; 14 ; Where the slide sits
Coarse focus = coarse focus|coarse focusing|coarse adjustment|coarse focus knob|coarse focusing wheel ; 10 ; Moves the stage a lot to find the image
Fine focus = fine focus|fine focusing|fine adjustment|fine focus knob|fine focusing wheel ; 9 ; Sharpens the image
Light source = light|lamp|light source|mirror|bulb ; 10 ; Light passes up through the specimen
Stage clips = clips|stage clips|clip ; 5 ; Hold the slide still
Iris diaphragm = diaphragm|iris|iris diaphragm ; 3 ; Controls how much light gets through
condenser ; 2 ; Focuses light onto the specimen
arm ; 3 ; Carry the microscope by the arm
base ; 2 ; Keeps it steady
Nosepiece = nosepiece|revolving nosepiece|turret ; 2 ; Turns to switch objective lens

@1 SHF Name a unit used to measure very small things in biology
Micrometre = micrometre|micrometer|micrometres|micrometers|µm|um|micron|microns ; 42 ; 1 µm = 10⁻⁶ m. Cells are tens of micrometres across
Nanometre = nanometre|nanometer|nanometres|nanometers|nm ; 28 ; 1 nm = 10⁻⁹ m. Ribosomes are about 20 nm
Millimetre = millimetre|millimeter|millimetres|millimeters|mm ; 26 ; 1 mm = 1000 µm
Picometre = picometre|picometer|pm ; 3 ; 1 pm = 10⁻¹² m, the size of atoms
Angstrom = angstrom|angstroms ; 1 ; 10⁻¹⁰ m. Used for atoms and molecules

@1 SHF Name a stage of mitosis or the cell cycle
# The spec names three stages: growth and DNA copying, mitosis, and the cell splitting in two. The phase names are extras
Interphase = interphase|growth|dna replication|replication|copying dna ; 22 ; The cell grows, copies its organelles and its DNA
Mitosis = mitosis ; 14 ; One set of chromosomes is pulled to each end of the cell
prophase ; 17 ; Chromosomes condense and the nuclear membrane breaks down
metaphase ; 15 ; Chromosomes line up across the middle of the cell
anaphase ; 13 ; Chromatids are pulled apart to opposite ends
telophase ; 11 ; New nuclear membranes form around each set
cytokinesis ; 7 ; The cytoplasm and cell membrane divide, making two identical cells
Prometaphase = prometaphase ; 1 ; Spindle fibres attach to the chromosomes. Beyond GCSE
G1, S or G2 = g1|g2|s phase|g1 phase|g2 phase|synthesis phase ; 1 ; Sub-stages of interphase. Beyond GCSE

@1 SHF Name a source of stem cells
Embryos = embryo|embryos|embryonic|embryonic stem cells|blastocyst ; 42 ; Can turn into any type of cell
Bone marrow = bone marrow|marrow|adult|adult stem cells ; 30 ; Adult stem cells make many types of blood cell
Meristems = meristem|meristems|plant tips|root tips|shoot tips|tips of roots|tips of shoots|root tip|shoot tip ; 16 ; Plant stem cells at the tips of roots and shoots
Umbilical cord = umbilical cord|cord blood|umbilical cord blood ; 6 ; Cord blood can be stored for later
Therapeutic cloning = therapeutic cloning|cloning ; 5 ; An embryo made with the patient's own genes, so no rejection
Placenta or amniotic fluid = placenta|amniotic fluid ; 1 ; Another source of stem cells

@1 SHF Name a medical condition that stem cells might treat
Diabetes = diabetes|type 1 diabetes|type one diabetes ; 34 ; New insulin-producing cells could replace damaged ones
Paralysis = paralysis|paralysed|spinal injury|spinal cord injury|spinal damage ; 30 ; New nerve cells could repair the spinal cord
Leukaemia = leukaemia|leukemia|blood cancer ; 10 ; Bone marrow transplants already do this
Parkinson's disease = parkinsons|parkinson|parkinsons disease ; 8 ; Could replace brain cells that make dopamine
Heart disease = heart disease|heart damage|heart attack ; 5 ; Could regrow damaged heart muscle
Alzheimer's disease = alzheimers|alzheimer|alzheimers disease|dementia ; 4 ; Could replace lost brain cells
Blindness = blindness|macular degeneration|sight loss ; 4 ; Trials have grown new retina cells
Sickle cell anaemia = sickle cell|sickle cell anaemia|sickle cell anemia|sickle cell disease ; 3 ; Bone marrow transplants can cure it
Multiple sclerosis = multiple sclerosis|ms ; 2 ; Trials are testing stem cell treatments
Burns = burns|skin grafts ; 2 ; Lab-grown skin

@1 SHF Name a concern about using embryonic stem cells
Ethical or religious objections = ~ethic|~religio|~moral|~god|~life|~kill|~destroy|~right|~human|~embryo ; 46 ; Some people believe an embryo has a right to life
Infection = ~infect|~virus|~contamin|~disease ; 24 ; Viruses in the stem cells could be passed to the patient
Cancer = ~cancer|~tumou?r|~uncontroll ; 14 ; Stem cells might keep dividing out of control
Rejection = ~reject|~immune ; 12 ; The body might attack cells from another person
Cost = ~cost|~expens|~money ; 4 ; Treatments are expensive to develop

@1 S Name a step in aseptic technique when culturing bacteria
Flame the inoculating loop = ~loop|~flam|~bunsen|~red hot ; 34 ; Kills microorganisms on the loop
Sterilise the dishes and agar = ~autoclav|~steril|~sterile ; 20 ; Kills unwanted microorganisms before you start
Lift the lid only slightly = ~slight|~open|~angle ; 2 ; Keeps airborne microorganisms out
Tape the lid on = ~tape|~lid|~seal ; 18 ; Stops microorganisms in the air getting in. Don't seal it all round, so oxygen gets in
Incubate at 25 °C = ~25|~incubat|~temperature|~cool ; 14 ; Stops harmful pathogens growing that like 37 °C
Store upside down = ~upside|~invert ; 7 ; Stops condensation dripping onto the colonies
Disinfect the bench = ~disinfect|~bench|~clean|~wipe ; 5 ; Kills microbes on the work surface

@1 S Name a factor that affects how fast bacteria grow
Temperature = ~temp|~heat|~warm|~cold ; 36 ; Most grow fastest at about 37 °C
Nutrients = ~nutrient|~food|~sugar|~glucose|~agar|~broth ; 28 ; They need a carbon source and minerals
pH = ~ph|~acid|~alkal ; 12 ; Most prefer near neutral
Oxygen = ~oxygen|~air ; 10 ; Some need it, some are killed by it
Water = ~water|~moist|~damp|~humid ; 10 ; No water, no growth
Antibiotics or antiseptics = ~antibiotic|~antiseptic|~disinfect ; 3 ; Kill or slow bacteria
Time = ~time|~generation ; 1 ; Number of bacteria = 2^n, where n is the number of divisions

@2 SHF Name a level of organisation in a multicellular organism
cell|cells ; 24 ; The basic building block of all living things
tissue|tissues ; 22 ; A group of similar cells working together
organ|organs ; 22 ; Tissues working together for one function
Organ system = organ system|organ systems|system ; 20 ; Organs working together, like the digestive system
organism|organisms ; 9 ; The whole living thing
Organelle = organelle|organelles ; 2 ; Parts inside cells, like the nucleus
Molecule = molecule|molecules ; 1 ; The chemicals cells are made from

@2 SHF Name an organ in the digestive system
stomach ; 28 ; Makes acid and protease (pepsin)
Small intestine = small intestine|ileum|duodenum ; 20 ; Digests and absorbs food through villi
Large intestine = large intestine|colon|bowel ; 12 ; Absorbs water
liver ; 10 ; Makes bile
pancreas ; 9 ; Makes amylase, protease and lipase
Oesophagus = oesophagus|esophagus|gullet|food pipe ; 8 ; Moves food to the stomach by peristalsis
mouth|teeth|tongue ; 5 ; Chews food. Saliva contains amylase
Gall bladder = gall bladder|gallbladder ; 3 ; Stores bile
Salivary glands = salivary glands|salivary gland ; 3 ; Make amylase
rectum|anus ; 2 ; Stores and removes faeces
appendix ; 1 ; Has no known digestive job in humans

@2 SHF Name a digestive enzyme
amylase ; 38 ; Breaks down starch into sugars
Protease = protease|proteases ; 28 ; Breaks down proteins into amino acids
Lipase = lipase|lipases ; 24 ; Breaks down lipids into fatty acids and glycerol
Carbohydrase = carbohydrase|carbohydrases ; 5 ; Breaks carbohydrates into simple sugars
pepsin ; 3 ; A protease made in the stomach. Works best at about pH 2
trypsin ; 1 ; A protease from the pancreas
Maltase, sucrase or lactase = maltase|sucrase|lactase ; 1 ; Carbohydrases that make simple sugars

@2 SHF Name a product of digesting food
Simple sugars = glucose|sugar|sugars|simple sugars|maltose ; 32 ; From carbohydrates like starch
Amino acids = amino acid|amino acids ; 28 ; From proteins
Fatty acids = fatty acid|fatty acids ; 20 ; From lipids
glycerol ; 16 ; Also from lipids
Fructose or galactose = fructose|galactose ; 2 ; Simple sugars from sucrose and lactose

@2 SHF Name a reagent used in a food test
Iodine = iodine|iodine solution|lugols iodine ; 30 ; Turns blue-black with starch
Benedict's = benedicts|benedict|benedicts solution|benedicts reagent ; 28 ; Turns brick red with sugars when heated
Biuret = biuret|biuret reagent|biuret solution ; 22 ; Turns purple with protein
Ethanol = ethanol|alcohol|emulsion|emulsion test ; 10 ; Goes cloudy white with lipids
Sudan III = sudan|sudan iii|sudan 3|sudan red ; 7 ; Stains lipids red
Copper sulfate = copper sulfate|copper sulphate|sodium hydroxide ; 2 ; The two chemicals in Biuret reagent
DCPIP = dcpip ; 1 ; Tests for vitamin C. Beyond GCSE

@2 SHF Name a factor that affects how well an enzyme works
Temperature = ~temp|~heat|~warm|~cold ; 42 ; Above the optimum, the active site changes shape (denatures)
pH = ~ph|~acid|~alkal ; 36 ; The wrong pH changes the active site
Substrate concentration = ~substrate ; 13 ; More substrate, faster rate, until all active sites are busy
Enzyme concentration = ~enzyme ; 7 ; More enzyme, more active sites
Inhibitors = ~inhibit|~poison|~heavy metal ; 2 ; Block the active site. Beyond GCSE

@2 SHF Name an organ that makes a digestive enzyme
pancreas ; 40 ; Makes amylase, protease and lipase
Salivary glands = salivary glands|salivary gland|saliva|mouth ; 26 ; Make amylase
stomach ; 22 ; Makes protease (pepsin)
Small intestine = small intestine|ileum|duodenum|intestine ; 12 ; Makes amylase, protease and lipase

@2 SHF Name a part of the heart
Ventricles = ~ventricle ; 24 ; The left ventricle has the thickest wall to pump blood round the body
Atria = ~atri|auricle|auricles ; 20 ; Receive blood from veins
Valves = ~valve|tricuspid|bicuspid|mitral|semilunar ; 16 ; Stop blood flowing backwards
aorta ; 12 ; Carries oxygenated blood to the body
Vena cava = vena cava|vena cavae|venae cavae ; 9 ; Brings deoxygenated blood back from the body
Pulmonary artery = pulmonary artery ; 7 ; Carries deoxygenated blood to the lungs
Pulmonary vein = pulmonary vein|pulmonary veins ; 6 ; Brings oxygenated blood from the lungs
Coronary arteries = coronary artery|coronary arteries|coronary ; 3 ; Supply the heart muscle with oxygen
Pacemaker = pacemaker|~sino|san|sinoatrial node ; 2 ; Cells in the right atrium that set the heart rate
septum ; 1 ; The wall between the two sides

@2 SHF Name a type of blood vessel
Arteries = artery|arteries ; 38 ; Thick muscular walls carry blood at high pressure
Veins = vein|veins ; 32 ; Valves stop backflow at low pressure
Capillaries = capillary|capillaries ; 28 ; One cell thick for fast exchange
Arterioles or venules = arteriole|arterioles|venule|venules ; 2 ; Smaller branches of arteries and veins

@2 SHF Name a component of blood
Red blood cells = red blood cells|red blood cell|erythrocytes|rbc ; 32 ; Carry oxygen using haemoglobin
White blood cells = white blood cells|white blood cell|wbc|phagocytes|lymphocytes ; 25 ; Part of the immune system
plasma ; 23 ; The liquid that carries cells and dissolved substances
Platelets = platelet|platelets ; 18 ; Cell fragments that help blood clot
Haemoglobin = haemoglobin|hemoglobin ; 1 ; The red protein in red blood cells
Fibrinogen = fibrinogen|fibrin ; 1 ; Protein that forms clots

@2 SHF Name a substance carried in blood plasma
Carbon dioxide = carbon dioxide|co2 ; 22 ; From respiring cells to the lungs
Glucose = glucose|sugar|digested food ; 18 ; From the small intestine to cells
Urea = urea ; 14 ; From the liver to the kidneys
Hormones = hormone|hormones|insulin|adrenaline ; 14 ; From glands to target organs
Antibodies = antibody|antibodies ; 7 ; Made by white blood cells
Amino acids = amino acid|amino acids ; 7 ; From the small intestine to cells
Water = water ; 6 ; Plasma is about 90% water
Mineral ions = mineral|minerals|ions|salts|salt ; 5 ; Like sodium and chloride
Proteins = protein|proteins|fibrinogen|albumin ; 4 ; Plasma proteins
Oxygen = oxygen ; 2 ; Most is carried by red blood cells, but a little dissolves in plasma
Heat = heat|energy ; 1 ; Blood carries heat around the body

@2 SHF Name a part of the breathing system
lungs|lung ; 20 ; Where gas exchange happens
Trachea = trachea|windpipe ; 18 ; Held open by rings of cartilage
Bronchi = bronchi|bronchus ; 15 ; The two tubes into the lungs
Alveoli = alveoli|alveolus|air sacs ; 15 ; Tiny air sacs with a huge surface area
Bronchioles = bronchiole|bronchioles ; 12 ; Small branches inside the lungs
diaphragm ; 10 ; Contracts and flattens to breathe in
Ribs = ribs|rib|rib cage|ribcage ; 4 ; Protect the lungs
Intercostal muscles = intercostal|intercostal muscles|intercostals ; 3 ; Move the ribs
Larynx = larynx|voice box ; 1 ; Where your voice is made
Pleural membranes = pleura|pleural membrane|pleural membranes ; 1 ; Reduce friction as the lungs move
Mouth or nose = mouth|nose|nasal cavity ; 1 ; Where air comes in

@2 SHF Name a treatment for coronary heart disease
Stents = stent|stents ; 34 ; A mesh tube that holds a narrowed artery open
Statins = statin|statins ; 30 ; Lower blood cholesterol, slowing fatty build-up
Heart transplant = heart transplant|transplant ; 12 ; Replaces a failing heart
Bypass surgery = bypass|bypass surgery|heart bypass|coronary bypass ; 8 ; A vessel is grafted around the blocked artery
Artificial heart = artificial heart|mechanical heart ; 6 ; Keeps patients alive while they wait for a transplant
Lifestyle changes = ~diet|~exercise|~smoking|~lifestyle|~weight ; 6 ; Reduces the risk of it getting worse
Replacement valves = ~valve ; 3 ; Biological or mechanical valves for faulty valves
Aspirin = aspirin|blood thinners|anticoagulants ; 1 ; Thins the blood to reduce clots

@2 SHF Name a risk factor for coronary heart disease
Smoking = ~smok|~cigarette|~tobacco|~nicotine ; 30 ; Damages artery walls and raises blood pressure
Poor diet = ~diet|~fat|~salt|~cholesterol|~junk|~sugar ; 22 ; Fatty foods raise cholesterol
Lack of exercise = ~exercis|~inactiv|~sedentary|~lazy ; 18 ; Exercise keeps the heart healthy
Obesity = ~obes|~overweight|~weight ; 15 ; Raises blood pressure and cholesterol
High blood pressure = ~blood pressure|~hypertension ; 6 ; Damages artery walls
Alcohol = ~alcohol|~drink ; 4 ; Raises blood pressure
Genes or age = ~gene|~family|~inherit|~age|~old ; 3 ; Risk rises with age and family history
Diabetes = ~diabet ; 2 ; High blood sugar damages blood vessels
Stress = ~stress ; 1 ; Raises blood pressure

@2 SHF Name a non-communicable disease
cancer ; 30 ; Cells divide out of control and form tumours
Coronary heart disease = ~heart|~cardio|chd ; 22 ; Fatty deposits narrow the coronary arteries
Diabetes = ~diabet ; 18 ; Type 2 is linked to obesity
Obesity = obesity|obese ; 5 ; A risk factor for many other diseases
Stroke = stroke|strokes ; 4 ; Blood supply to the brain is cut off
Lung disease = copd|emphysema|bronchitis|asthma|lung disease ; 5 ; Often caused by smoking
Liver disease = cirrhosis|liver disease|liver damage ; 4 ; Often caused by alcohol
Alzheimer's = alzheimers|alzheimer|dementia ; 3 ; Linked to age
Arthritis = arthritis ; 2 ; Joint damage
Cystic fibrosis = cystic fibrosis|cf ; 3 ; An inherited disorder, so not caught from anyone
Sickle cell anaemia = sickle cell|sickle cell anaemia|sickle cell anemia ; 2 ; Inherited, not infectious
Depression = depression|anxiety|mental illness ; 2 ; Mental illness can't be caught
High blood pressure = high blood pressure|hypertension ; 1 ; Not infectious, but very common

@2 SHF Name a risk factor for cancer
Smoking = ~smok|~cigarette|~tobacco ; 34 ; Causes lung, mouth and throat cancer
UV light = ~uv|~ultra|~sun ; 18 ; Causes skin cancer
Genes = ~gene|~inherit|~family|~brca ; 10 ; Some faulty genes are inherited
Alcohol = ~alcohol|~drink ; 10 ; Linked to liver and mouth cancer
Obesity or diet = ~obes|~overweight|~diet|~weight ; 8 ; Linked to bowel, breast and other cancers
Carcinogens = ~carcinogen|~asbestos|~chemical|~tar ; 7 ; Chemicals that cause cancer
Ionising radiation = ~radiat|~radon|~x-ray|~xray|~nuclear|~gamma ; 6 ; Damages DNA
Viruses = ~virus|~hpv|~hepatitis ; 4 ; HPV can cause cervical cancer
Age = ~age|~old ; 3 ; Mutations build up over time

@2 SHF Name a plant tissue
xylem ; 22 ; Carries water and mineral ions
phloem ; 20 ; Carries dissolved sugars
Epidermis = epidermis|epidermal|epidermal tissue|upper epidermis|lower epidermis ; 16 ; Covers the leaf
Palisade mesophyll = palisade|palisade mesophyll|palisade layer|mesophyll ; 16 ; Where most photosynthesis happens
Spongy mesophyll = spongy mesophyll|spongy|spongy layer ; 10 ; Air spaces for gas exchange
Meristem = meristem|meristems|meristem tissue ; 10 ; Growing tissue at root and shoot tips
Vascular bundle = vascular bundle|vascular tissue|vein ; 2 ; Xylem and phloem together
Cork or bark = cork|bark ; 1 ; Protective outer tissue of woody stems

@2 SHF Name a part of a leaf
Stomata = stomata|stoma|stomas|pores ; 18 ; Let carbon dioxide in and water vapour out
Palisade cells = palisade|palisade cells|palisade mesophyll|palisade layer ; 14 ; Packed with chloroplasts
Guard cells = guard cell|guard cells ; 12 ; Open and close the stomata
Veins = vein|veins|xylem|phloem|vascular bundle|midrib ; 12 ; Carry water in and sugar out
Waxy cuticle = cuticle|waxy cuticle|wax|waxy layer ; 10 ; Waterproof layer to cut water loss
Epidermis = epidermis|upper epidermis|lower epidermis ; 10 ; Thin and transparent to let light through
Air spaces = air space|air spaces|spongy mesophyll|spongy layer ; 10 ; Gases diffuse through them
Chloroplasts = chloroplast|chloroplasts|chlorophyll ; 8 ; Absorb light for photosynthesis
Stalk = petiole|stalk|leaf stalk ; 2 ; Joins the leaf to the stem
Blade = blade|lamina ; 1 ; The flat part of the leaf

@2 SHF Name a factor that increases the rate of transpiration
Higher temperature = ~temp|~heat|~warm|~hot ; 30 ; Water evaporates and diffuses faster
Higher light intensity = ~light|~bright|~sun ; 22 ; Stomata open wider
More wind = ~wind|~air (flow|movement)|~breez|~draught|~fan ; 22 ; Blows water vapour away, keeping the gradient steep
Lower humidity = ~humid|~dry ; 22 ; Drier air means a steeper gradient
More stomata or leaves = ~stomata|~leaves|~leaf|~surface ; 4 ; More surface for water to escape

@2 SHF Name something transported by the xylem or phloem
Water = water ; 34 ; Up the xylem from roots to leaves (transpiration stream)
Mineral ions = mineral|minerals|mineral ions|nitrate|nitrates|magnesium|ions ; 24 ; Dissolved in water in the xylem
Sugars = ~sugar|~sucrose|~glucose ; 30 ; Dissolved sugars move in the phloem (translocation)
Amino acids = amino acid|amino acids ; 6 ; Also carried in the phloem
Hormones = hormone|hormones|auxin|plant hormones ; 3 ; Some plant hormones travel in the phloem
Viruses = virus|viruses|tmv ; 1 ; TMV spreads through the phloem

@3 SHF Name a type of pathogen
Bacteria = bacteria|bacterium|bacterial ; 36 ; Reproduce fast and may release toxins
Viruses = virus|viruses|viral ; 34 ; Live and reproduce inside cells, then burst them
Fungi = fungi|fungus|fungal|mould|mold ; 15 ; Some use hyphae to spread through tissue
Protists = protist|protists|protozoa|protozoan ; 12 ; Single-celled, like the malaria parasite
Prions = prion|prions ; 2 ; Misfolded proteins that cause CJD. Beyond GCSE
Parasites = parasite|parasites|worms ; 1 ; Some animals, like tapeworms, cause disease too

@3 SHF Name a disease caused by a virus
Measles = measles ; 25 ; Spread by droplets. Fever and a red rash
HIV / AIDS = hiv|aids|hiv aids ; 25 ; Attacks the immune system. Antiretroviral drugs control it
Tobacco mosaic virus = tmv|tobacco mosaic virus|tobacco mosaic|mosaic virus ; 12 ; Mottled leaves cut photosynthesis
Flu = flu|influenza|bird flu|swine flu ; 12 ; Changes each year, so the vaccine is updated
Covid-19 = covid|covid-19|covid 19|coronavirus|covid19|sars-cov-2 ; 10 ; A respiratory virus
Common cold = cold|common cold|rhinovirus ; 5 ; No cure: antibiotics don't kill viruses
Chickenpox = chickenpox|chicken pox|shingles ; 4 ; Itchy spots
Polio = polio ; 2 ; Nearly wiped out by vaccination
Ebola = ebola ; 2 ; Spread by bodily fluids
HPV = hpv|human papillomavirus ; 2 ; Can cause cervical cancer
Rabies = rabies ; 1 ; Spread by animal bites
Mumps or rubella = mumps|rubella|german measles ; 2 ; Both are in the MMR vaccine
Smallpox = smallpox ; 1 ; Wiped out by vaccination in 1980

@3 SHF Name a disease caused by bacteria
Salmonella = salmonella|food poisoning|salmonella food poisoning ; 30 ; From undercooked food. Poultry are vaccinated against it
Gonorrhoea = gonorrhoea|gonorrhea|the clap ; 26 ; An STI. Some strains resist penicillin
Tuberculosis = tb|tuberculosis ; 12 ; Attacks the lungs. BCG vaccine
Cholera = cholera ; 8 ; Spread in dirty water
Chlamydia = chlamydia ; 5 ; A common STI
MRSA = mrsa ; 4 ; Resistant to many antibiotics
Tetanus = tetanus|lockjaw ; 4 ; Enters through cuts
Strep throat = strep throat|strep|tonsillitis ; 3 ; Treated with antibiotics
Whooping cough = whooping cough|pertussis ; 2 ; Vaccinated against as a baby
Syphilis = syphilis ; 2 ; An STI
Meningitis = meningitis|bacterial meningitis ; 2 ; Can kill within hours
[S] Crown gall = crown gall|agrobacterium ; 1 ; A plant disease. The same bacterium is used in genetic engineering
Typhoid = typhoid ; 1 ; Spread by contaminated food and water
Anthrax = anthrax ; 1 ; Spores survive in soil for decades

@3 SHF Name a disease caused by a fungus or a protist
Rose black spot = rose black spot|black spot|blackspot ; 34 ; Fungus. Purple-black spots on leaves cut photosynthesis
Malaria = malaria ; 34 ; Protist carried by mosquitoes
Athlete's foot = athletes foot|athlete foot|tinea ; 14 ; Fungus that grows on skin
Thrush = thrush|candida|yeast infection ; 4 ; Yeast infection
Ringworm = ringworm ; 4 ; A fungus, not a worm
Ash dieback = ash dieback|ash die back ; 3 ; Fungus killing ash trees in the UK
Sleeping sickness = sleeping sickness|trypanosomiasis ; 2 ; Protist carried by tsetse flies
Dysentery = dysentery|amoebic dysentery|giardia ; 1 ; Protists in dirty water
Toxoplasmosis = toxoplasmosis|toxoplasma ; 1 ; Protist carried by cats
Dutch elm disease = dutch elm disease|dutch elm ; 1 ; Fungus spread by beetles
Potato blight = potato blight|blight|late blight ; 1 ; Caused the Irish famine

@3 SHF Name a way pathogens spread
Through the air = ~air|~droplet|~cough|~sneez|~breath|~inhal ; 30 ; Like flu and measles
Direct contact = ~contact|~touch|~sex|~bodily|~kiss|~skin ; 25 ; Like HIV, gonorrhoea and athlete's foot
Through water = ~water ; 18 ; Like cholera
Vectors = ~vector|~mosquito|~insect|~animal|~fly|~flies|~bite ; 14 ; Like malaria
Through food = ~food|~eat|~undercook ; 9 ; Like salmonella
Blood or needles = ~blood|~needle|~syringe ; 4 ; Like HIV

@3 SHF Name a way to reduce the spread of disease
Clean water = ~water|~sewage|~treat ; 4 ; Stops cholera
Hygiene = ~hygien|~wash|~clean|~soap|~sanitis ; 26 ; Hand washing removes pathogens
Vaccination = ~vaccin|~immunis|~jab ; 24 ; Protects people and gives herd immunity
Isolating the infected = ~isolat|~quarantin|~stay (at )?home|~away from ; 16 ; Stops the pathogen reaching others
Destroying vectors = ~vector|~mosquito|~net|~insecticide|~pesticide ; 12 ; Kills the animals that carry pathogens
Condoms = ~condom|~safe sex|~protection ; 10 ; Stops STIs spreading
Cooking food properly = ~cook|~food ; 5 ; Kills salmonella
Face masks = ~mask ; 3 ; Catch droplets

@3 SHF Name a non-specific defence of the human body
Skin = skin ; 30 ; A physical barrier that also makes antimicrobial chemicals
Nose = nose|nose hairs|nasal hair|mucus|nasal mucus ; 20 ; Hairs and mucus trap particles
Stomach acid = stomach acid|stomach|hydrochloric acid|acid ; 18 ; Kills pathogens in food
Trachea and bronchi = cilia|trachea|bronchi|ciliated cells|mucus in trachea ; 16 ; Cilia move mucus up to the throat to be swallowed
White blood cells = white blood cells|phagocytes|immune system ; 7 ; Part of the specific immune response
Tears = tears|lysozyme ; 3 ; Contain enzymes that kill bacteria
Blood clotting = clotting|scab|scabs|platelets ; 3 ; Seals cuts
Good bacteria = gut bacteria|good bacteria|microbiome ; 1 ; Outcompete pathogens. Beyond GCSE
Earwax = earwax|ear wax ; 1 ; Traps dust and microbes

@3 SHF Name a way white blood cells defend the body
Phagocytosis = ~phagocyt|~engulf|~ingest|~eat|~digest ; 40 ; Engulfing and digesting pathogens
Antibodies = ~antibod ; 36 ; Lock onto antigens on pathogens
Antitoxins = ~antitox|~toxin ; 24 ; Neutralise the toxins that bacteria make
Memory cells = ~memory ; 1 ; Make antibodies fast on a second infection

@3 SHF Name a disease people can be vaccinated against
Measles = measles|mmr ; 24 ; Part of the MMR jab
Flu = flu|influenza ; 15 ; Offered every year
Covid-19 = covid|covid-19|coronavirus|covid19 ; 15 ; mRNA vaccines were a first
Polio = polio ; 8 ; Nearly wiped out worldwide
HPV = hpv|human papillomavirus|cervical cancer ; 8 ; Given at secondary school
Tetanus = tetanus ; 5 ; Boosters every 10 years
Tuberculosis = tb|tuberculosis|bcg ; 5 ; The BCG vaccine
Mumps = mumps ; 3 ; The second M in MMR
Rubella = rubella|german measles ; 3 ; The R in MMR
Whooping cough = whooping cough|pertussis ; 3 ; Given to babies
Hepatitis = hepatitis|hepatitis b|hep b|hepatitis a ; 3 ; Spread by blood or food
Meningitis = meningitis|men b|men c|men acwy ; 3 ; Several vaccines
Diphtheria = diphtheria ; 2 ; In the 6-in-1 baby jab
Chickenpox = chickenpox|chicken pox|shingles ; 2 ; Offered in some countries
Rabies = rabies ; 1 ; For travellers
Yellow fever = yellow fever ; 1 ; For travel to some countries
Typhoid = typhoid ; 1 ; For travellers
Smallpox = smallpox ; 1 ; The first vaccine, by Edward Jenner

@3 SHF Name a painkiller
paracetamol|acetaminophen ; 34 ; Treats symptoms but doesn't kill pathogens
ibuprofen|nurofen ; 30 ; Also reduces swelling
aspirin ; 26 ; Developed from a chemical in willow bark
codeine ; 5 ; A stronger opiate painkiller
morphine ; 4 ; From the opium poppy
Others = tramadol|naproxen|fentanyl|diamorphine|oxycodone ; 1 ; Prescription painkillers

@3 SHF Name a medicine first found in a plant or a microorganism
Penicillin = penicillin ; 42 ; Discovered by Alexander Fleming from Penicillium mould
Aspirin = aspirin ; 24 ; From willow bark
Digitalis = digitalis|digoxin|digitoxin ; 22 ; From foxgloves. Treats heart conditions
Morphine = morphine|codeine|opium ; 6 ; From the opium poppy
Quinine = quinine ; 4 ; From cinchona bark. Treats malaria
Taxol = taxol|paclitaxel ; 1 ; From yew trees. Treats cancer
Artemisinin = artemisinin ; 1 ; From sweet wormwood. Treats malaria

@3 SHF Name a stage in developing and testing a new drug
Cells and tissues = ~cell|~tissue|~preclinical|~pre-clinical|~lab ; 26 ; Pre-clinical tests check toxicity first
Animal testing = ~animal|~mice|~rat ; 20 ; Pre-clinical tests in live animals
Clinical trials = ~clinical ; 18 ; Tests on humans
Healthy volunteers = ~healthy|~volunteer|~low dose ; 12 ; Very low doses first, to check safety
Patients = ~patient|~ill ; 10 ; Then on people with the illness, to find the best dose
Double blind trial = ~double|~blind ; 7 ; Neither doctors nor patients know who has the drug
Placebo = ~placebo ; 5 ; A dummy treatment to compare against
Peer review = ~peer|~publish ; 2 ; Results are checked by other scientists

@3 SHF Name something a new drug is tested for
Toxicity = ~tox|~safe|~harm|~side effect ; 40 ; Is it harmful?
Efficacy = ~effica|~effective|~work|~cure ; 34 ; Does it work?
Dose = ~dose|~dosage|~amount|~how much ; 26 ; What is the best amount to give?

@3 SHF Name a scientist famous for work on disease or medicine
Alexander Fleming = fleming|alexander fleming ; 44 ; Discovered penicillin in 1928
Edward Jenner = jenner|edward jenner ; 18 ; Made the first vaccine, against smallpox
Louis Pasteur = pasteur|louis pasteur ; 16 ; Showed microorganisms cause disease
Ignaz Semmelweis = semmelweis|ignaz semmelweis ; 12 ; Got doctors to wash their hands
Joseph Lister = lister|joseph lister ; 5 ; Used antiseptics in surgery
Florey and Chain = florey|chain|howard florey|ernst chain ; 2 ; Turned penicillin into a usable drug
Robert Koch = koch|robert koch ; 2 ; Linked specific microbes to specific diseases
Jonas Salk = salk|jonas salk ; 1 ; Made the polio vaccine

@3 S Name a sign that a plant is diseased
Spots on leaves = ~spot ; 22 ; Like rose black spot
Discolouration = ~discolo|~yellow|~mottl|~brown|~mosaic|~chlorosis|~pale ; 18 ; Like the mosaic pattern of TMV
Stunted growth = ~stunt|~slow|~small|~short ; 15 ; Often a nitrate deficiency
Areas of decay = ~decay|~rot|~dead|~mould|~mold ; 12 ; Rotting patches
Pests = ~pest|~aphid|~insect|~bug ; 12 ; Visible pests on the plant
Malformed stems or leaves = ~malform|~deform|~curl|~twist|~misshap ; 8 ; Caused by some pests and pathogens
Growths = ~growth|~gall|~lump|~tumou?r ; 8 ; Like crown galls
Wilting = ~wilt|~droop ; 5 ; Water transport may be blocked

@3 S Name a way that plants defend themselves
Cellulose cell walls = ~cell wall|~cellulose ; 22 ; A physical barrier to pathogens
Waxy cuticle = ~cuticle|~wax ; 20 ; Waterproof barrier on leaves
Bark = ~bark|~dead cells ; 16 ; A layer of dead cells that falls off with any pathogens
Thorns and hairs = ~thorn|~spike|~spine|~hair|~prickl ; 18 ; Stop animals eating them
Poisons = ~poison|~toxin|~toxic ; 12 ; Deter herbivores
Antibacterial chemicals = ~antibacterial|~antimicrobial|~chemical|~mint|~witch hazel ; 7 ; Like those in mint and witch hazel
Drooping or curling leaves = ~droop|~curl|~fold ; 3 ; Leaves collapse when touched to knock insects off
Mimicry = ~mimic ; 2 ; Some plants look like they have insect eggs on them

@3 S Name a mineral ion plants need, or a deficiency symptom
Nitrate = nitrate|nitrates|nitrogen|stunted|stunted growth ; 50 ; Needed for protein synthesis. Lack of it stunts growth
Magnesium = magnesium|chlorosis|yellow leaves ; 42 ; Needed for chlorophyll. Lack of it causes chlorosis
Phosphate = phosphate|phosphates|phosphorus ; 5 ; Needed for DNA and respiration
Potassium = potassium ; 3 ; Needed by enzymes for photosynthesis and respiration

@3 S Name a use of monoclonal antibodies
Pregnancy tests = ~pregnan ; 36 ; Detect the hormone hCG in urine
Treating cancer = ~cancer|~tumou?r|~chemo ; 24 ; Carry drugs or radioactive substances to cancer cells
Diagnosis = ~diagnos|~detect|~test|~identif ; 18 ; Detect pathogens or disease markers
Measuring chemicals in blood = ~blood|~hormone|~level ; 10 ; Measure hormone levels, for example
Research = ~research|~fluoresc|~locat|~dye|~stain ; 10 ; Find specific molecules in cells and tissues
Treating other diseases = ~arthritis|~covid|~ebola|~asthma ; 2 ; Also used to treat some infections and autoimmune diseases

@4 SHF Name a reactant or product of photosynthesis
Glucose = glucose|sugar|c6h12o6 ; 32 ; Product. Used for respiration and making other substances
Oxygen = oxygen|o2 ; 28 ; Product. Released through the stomata
Carbon dioxide = carbon dioxide|co2 ; 20 ; Reactant. Diffuses in through the stomata
Water = water|h2o ; 16 ; Reactant. Absorbed by the roots
Light energy = light|light energy|sunlight|energy ; 3 ; Needed, but it's energy, not a reactant
Starch = starch ; 1 ; Glucose is stored as starch, but it isn't a direct product

@4 SHF Name a factor that limits the rate of photosynthesis
Light intensity = ~light|~sun|~bright ; 36 ; More light, faster rate, until something else limits it
Carbon dioxide = ~carbon dioxide|~co2 ; 30 ; Often the limiting factor in a warm, bright greenhouse
Temperature = ~temp|~heat|~warm|~cold ; 28 ; Enzymes work faster when warmer, but denature if too hot
Chlorophyll = ~chlorophyll|~chloroplast ; 5 ; Less chlorophyll from disease or lack of magnesium
Water = ~water ; 1 ; Rarely limiting, as plants wilt first

@4 SHF Name a way plants use the glucose made in photosynthesis
Respiration = ~respir|~energy ; 26 ; Releases energy for the plant's processes
Starch for storage = ~starch|~stor ; 22 ; Insoluble, so it doesn't affect osmosis
Cellulose = ~cellulose|~cell wall ; 18 ; Strengthens cell walls
Amino acids or proteins = ~amino|~protein ; 16 ; Made with nitrate ions from the soil
Fats and oils = ~fat|~oil|~lipid ; 12 ; Stored in seeds
Sucrose = ~sucrose|~nectar|~fruit ; 4 ; Transported in the phloem, and in fruit and nectar
Growth = ~grow|~new cells ; 2 ; Building new cells

@4 SHF Name a reactant or product of aerobic respiration
Glucose = glucose|sugar|c6h12o6 ; 30 ; Reactant
Oxygen = oxygen|o2 ; 26 ; Reactant
Carbon dioxide = carbon dioxide|co2 ; 22 ; Product. Breathed out
Water = water|h2o ; 14 ; Product
Energy = energy|heat|atp ; 8 ; Released, but energy isn't a substance

@4 SHF Name a product of anaerobic respiration
Lactic acid = lactic acid|lactate ; 46 ; In muscles. Causes fatigue and oxygen debt
Ethanol = ethanol|alcohol ; 24 ; In yeast and plant cells (fermentation)
Carbon dioxide = carbon dioxide|co2 ; 22 ; In yeast and plant cells. Makes bread rise
Energy = energy|atp|heat ; 7 ; Much less energy than aerobic respiration

@4 SHF Name a food or drink made using yeast
Bread = bread|dough|toast|pizza ; 50 ; Carbon dioxide makes the dough rise
Beer = beer|lager|ale|cider ; 22 ; Ethanol from fermentation
Wine = wine|champagne ; 18 ; Yeast ferments grape sugars
Alcohol = alcohol|ethanol|spirits ; 6 ; Fermentation makes ethanol
Marmite = marmite|vegemite|yeast extract ; 2 ; Made from leftover brewing yeast
Others = kombucha|soy sauce|sourdough|kefir|miso ; 2 ; Other fermented foods

@4 SHF Name a way the body responds to exercise
Heart rate increases = ~heart|~pulse ; 36 ; Pumps more oxygenated blood to the muscles
Breath volume increases = ~volume|~deeper|~depth|~bigger breath ; 12 ; Bigger breaths
Breathing rate increases = ~breath|~pant ; 30 ; Takes in more oxygen
Sweating = ~sweat|~hot|~temperature|~warm ; 8 ; Cools the body
Muscle fatigue = ~lactic|~fatigue|~tired|~cramp|~anaerobic ; 8 ; Lactic acid builds up
Glycogen is broken down = ~glycogen ; 4 ; Releases glucose for respiration
Blood vessels widen = ~vasodilat|~dilat|~widen ; 2 ; More blood reaches the muscles

@4 SHF Name an example of a metabolic reaction
Respiration = ~respir ; 22 ; Releases energy for all the others
Photosynthesis = ~photosynth ; 16 ; Plants make glucose
Making proteins = ~protein|~amino ; 16 ; Amino acids join to make proteins
Making starch, glycogen or cellulose = ~starch|~glycogen|~cellulose ; 15 ; Glucose joins into big carbohydrates
Making lipids = ~lipid|~fat|~glycerol|~fatty ; 10 ; One glycerol and three fatty acids
Making urea = ~urea ; 9 ; Excess protein is broken down
Digestion = ~digest|~break ; 6 ; Large molecules broken down into small ones
Fermentation = ~ferment ; 4 ; Anaerobic respiration in yeast
DNA replication = ~dna|~replic ; 2 ; Copying DNA before division

@4 SH Name something that happens to repay an oxygen debt
Lactic acid goes to the liver = ~liver|~lactic ; 34 ; Carried there in the blood
Converted to glucose = ~glucose|~convert ; 26 ; The liver turns lactic acid back into glucose
Heavy breathing continues = ~breath|~pant ; 22 ; Supplies the extra oxygen needed
Heart rate stays high = ~heart|~pulse ; 14 ; Keeps blood flowing to remove lactic acid
Oxidised to CO2 and water = ~oxidi|~carbon dioxide|~co2|~water ; 4 ; Some lactic acid is broken down completely

@4 SH Name a way farmers increase the rate of photosynthesis in greenhouses
Heaters = ~heat|~warm|~temp ; 30 ; Keep the temperature near the optimum
Artificial lighting = ~light|~lamp|~led|~bulb ; 30 ; Lets plants photosynthesise at night
Extra carbon dioxide = ~co2|~carbon dioxide|~paraffin|~burn ; 26 ; Paraffin heaters add CO2 and heat
Watering = ~water|~irrigat|~hydropon ; 9 ; Keeps plants from wilting
Fertiliser = ~fertili|~mineral|~nitrate ; 5 ; Gives mineral ions, for example magnesium for chlorophyll

@5 SHF Name something the body controls by homeostasis
Body temperature = ~temp|~heat ; 36 ; Kept at about 37 °C for enzymes
Blood glucose = ~glucose|~sugar ; 30 ; Controlled by insulin and glucagon
Water levels = ~water|~hydrat|~osmo ; 24 ; Controlled by the kidneys
Ion levels = ~ion|~salt|~sodium|~mineral ; 5 ; Controlled by the kidneys
Carbon dioxide = ~carbon dioxide|~co2|~oxygen|~breath ; 3 ; Breathing rate changes to control it
Blood pressure = ~pressure ; 1 ; Also kept fairly constant
pH = ~ph ; 1 ; Blood pH stays around 7.4

@5 SHF Name a part of an automatic control system in the body
Receptors = ~receptor|~sensor ; 30 ; Detect stimuli
Effectors = ~effector|~muscle|~gland ; 26 ; Bring about the response
Coordination centre = ~coordinat|~brain|~spinal|~pancreas|~cns|~central nervous ; 24 ; Receives and processes information
Stimulus = ~stimul|~change ; 12 ; The change in the environment
Response = ~respon ; 6 ; What the effector does
Negative feedback = ~feedback ; 2 ; Reverses a change to bring levels back to normal

@5 SHF Name a part of the nervous system
Brain = brain ; 26 ; Part of the central nervous system (CNS)
Spinal cord = spinal cord|spine ; 22 ; Part of the CNS
Neurones = neurone|neurones|neuron|neurons|nerves|nerve|nerve cells ; 18 ; Carry electrical impulses
Sensory neurone = sensory neurone|sensory neuron|sensory ; 8 ; Carries impulses from receptors to the CNS
Motor neurone = motor neurone|motor neuron|motor ; 8 ; Carries impulses from the CNS to effectors
Relay neurone = relay neurone|relay neuron|relay|interneurone|interneuron ; 6 ; Connects neurones in the CNS
Synapse = synapse|synapses ; 6 ; The gap between neurones, crossed by chemicals
Receptors = receptor|receptors|sense organs ; 4 ; Detect stimuli
CNS = cns|central nervous system ; 2 ; The brain and spinal cord
PNS = pns|peripheral nervous system ; 1 ; All the nerves outside the CNS
[S] Myelin sheath = myelin|myelin sheath|axon|dendrite|dendrites ; 1 ; Parts of a neurone

@5 SHF Name a reflex action
Pulling away from something hot = ~hot|~burn|~pain|~sharp|~pin|~withdraw|~pull ; 26 ; A reflex arc that skips the brain
Knee jerk = ~knee ; 24 ; Tapping the tendon below the kneecap
Blinking = ~blink ; 20 ; Protects the eye
Pupil reflex = ~pupil|~iris ; 12 ; Pupils shrink in bright light
Sneezing or coughing = ~sneez|~cough ; 8 ; Clears the airways
Startle reflex = ~startle|~jump|~flinch ; 4 ; A sudden jump at a loud noise
Gag reflex = ~gag|~vomit|~choke ; 3 ; Stops you choking
Swallowing = ~swallow ; 1 ; Partly a reflex
Salivating = ~saliva|~drool ; 1 ; Mouth waters at the smell of food
Baby reflexes = ~grasp|~rooting|~suckl ; 1 ; Newborns grip fingers automatically

@5 SHF Name a type of neurone
Sensory neurone = sensory|sensory neurone|sensory neuron ; 36 ; Receptor to CNS
Motor neurone = motor|motor neurone|motor neuron ; 36 ; CNS to effector
Relay neurone = relay|relay neurone|relay neuron|interneurone|interneuron|connector|intermediate ; 26 ; Inside the CNS
Bipolar neurone = bipolar|bipolar neurone|bipolar neuron ; 1 ; Found in the retina. Beyond GCSE
Pyramidal neurone = pyramidal ; 1 ; Found in the brain. Beyond GCSE

@5 SHF Name a gland in the endocrine system
Pituitary = pituitary|pituitary gland ; 28 ; The "master gland" in the brain
Pancreas = pancreas ; 20 ; Makes insulin and glucagon
Adrenal glands = adrenal|adrenal gland|adrenal glands|adrenals ; 16 ; Make adrenaline
Thyroid = thyroid|thyroid gland ; 15 ; Makes thyroxine
Ovaries = ovary|ovaries ; 10 ; Make oestrogen
Testes = testes|testis|testicles ; 9 ; Make testosterone
Hypothalamus = hypothalamus ; 1 ; Part of the brain that controls the pituitary
Pineal gland = pineal|pineal gland ; 1 ; Makes melatonin
Parathyroid = parathyroid ; 1 ; Controls calcium

@5 SHF Name a hormone
Insulin = insulin ; 30 ; From the pancreas. Lowers blood glucose
Adrenaline = adrenaline|epinephrine ; 20 ; From the adrenal glands. Fight or flight
Oestrogen = oestrogen|estrogen ; 15 ; From the ovaries. Main female reproductive hormone
Testosterone = testosterone ; 12 ; From the testes. Main male reproductive hormone
[SH] Glucagon = glucagon ; 6 ; From the pancreas. Raises blood glucose
Progesterone = progesterone ; 5 ; Keeps the uterus lining in place
FSH = fsh|follicle stimulating hormone ; 4 ; Makes eggs mature
LH = lh|luteinising hormone|luteinizing hormone ; 3 ; Triggers ovulation
[SH] Thyroxine = thyroxine|thyroxin|t4 ; 3 ; Controls metabolic rate
[S] ADH = adh|antidiuretic hormone|anti diuretic hormone|vasopressin ; 2 ; Controls how much water the kidneys reabsorb
Growth hormone = growth hormone|hgh ; 2 ; From the pituitary
[S] Auxin = auxin|auxins ; 1 ; A plant hormone
[S] Gibberellin = gibberellin|gibberellins|gibberellic acid ; 1 ; A plant hormone
[S] Ethene = ethene|ethylene ; 1 ; A plant hormone that ripens fruit
Melatonin or cortisol = melatonin|cortisol|oxytocin|prolactin ; 1 ; Other hormones beyond the spec

@5 SHF Name a hormone involved in the menstrual cycle
Oestrogen = oestrogen|estrogen ; 36 ; Thickens the uterus lining
Progesterone = progesterone ; 26 ; Maintains the lining
FSH = fsh|follicle stimulating hormone ; 22 ; Makes an egg mature in the ovary
LH = lh|luteinising hormone|luteinizing hormone ; 16 ; Triggers the release of an egg

@5 SHF Name a method of contraception
Condom = condom|condoms|male condom|female condom|femidom ; 34 ; Barrier method that also protects against STIs
The pill = pill|the pill|oral contraceptive|contraceptive pill|mini pill ; 30 ; Hormones stop FSH so no eggs mature
Implant = implant|contraceptive implant ; 8 ; Releases progesterone for up to 3 years
Injection = injection|contraceptive injection|depo ; 6 ; Progesterone that lasts for months
IUD (coil) = iud|coil|ius|intrauterine device ; 7 ; Stops an embryo implanting
Diaphragm = diaphragm|cap ; 3 ; Barrier over the cervix
Spermicide = spermicide|spermicidal ; 3 ; Kills or disables sperm
Abstinence = abstinence|abstain|not having sex|natural method|rhythm method ; 4 ; Avoiding sex around ovulation
Sterilisation = sterilisation|sterilization|vasectomy|tubal ligation ; 3 ; Surgery, usually permanent
Patch = patch|skin patch|contraceptive patch ; 2 ; Releases hormones through the skin

@5 SHF Name a treatment for diabetes
Insulin injections = ~insulin ; 46 ; Type 1 diabetes needs insulin
Healthy diet = ~diet|~carb|~sugar|~food ; 26 ; The first treatment for type 2
Exercise = ~exercis|~active|~sport ; 20 ; Helps cells respond to insulin
Losing weight = ~weight ; 3 ; Obesity is a risk factor for type 2
Drugs like metformin = ~metformin|~drug|~tablet|~medic ; 3 ; Help cells respond to insulin
Pancreas transplant = ~pancrea|~islet|~stem cell|~transplant ; 2 ; Rare, but can cure type 1

@5 SH Name something involved in controlling blood glucose
Pancreas = pancreas ; 30 ; Monitors blood glucose
Insulin = insulin ; 28 ; Released when glucose is too high
Glucagon = glucagon ; 14 ; Released when glucose is too low (HT)
Liver = liver ; 12 ; Stores glucose as glycogen
Glycogen = glycogen ; 10 ; The storage carbohydrate in liver and muscles
Muscles = muscle|muscles ; 4 ; Also store glycogen
Islets of Langerhans = islets|islets of langerhans ; 1 ; The cells in the pancreas that make the hormones
Negative feedback = negative feedback|feedback ; 1 ; Insulin and glucagon work against each other

@5 SH Name an effect of adrenaline
Faster heart rate = ~heart|~pulse ; 40 ; Delivers more oxygen and glucose to muscles and brain
Fight or flight = ~fight|~flight ; 20 ; Prepares the body for action
Faster breathing = ~breath ; 12 ; More oxygen
More glucose in the blood = ~glucose|~sugar|~glycogen ; 10 ; Liver breaks down glycogen
Wider pupils = ~pupil ; 8 ; More light into the eye
Blood to muscles = ~blood|~muscle ; 6 ; Diverted from the gut
Sweating = ~sweat ; 2 ; Prepares to cool down
Alertness = ~alert|~awake|~focus ; 2 ; Sharper senses

@5 SH Name a step in IVF
Hormones FSH and LH = ~fsh|~lh|~hormone|~stimulat ; 26 ; Given to the mother to mature several eggs
Eggs collected = ~collect|~egg|~harvest ; 22 ; Taken from the ovaries
Fertilised in the lab = ~fertili|~sperm|~dish|~lab ; 26 ; Mixed with the father's sperm
Embryos develop = ~embryo|~ball of cells|~grow|~develop ; 10 ; Grow into small balls of cells
Inserted into the uterus = ~insert|~implant|~uterus|~womb|~transfer ; 14 ; One or two embryos are put back
ICSI = ~icsi|~inject ; 2 ; A sperm is injected into the egg

@5 S Name a part of the brain
Cerebral cortex = cerebral cortex|cortex|cerebrum|cerebral hemispheres ; 30 ; Consciousness, memory, language and intelligence
Cerebellum = cerebellum ; 28 ; Coordinates muscle activity and balance
Medulla = medulla|medulla oblongata ; 24 ; Controls unconscious activities like heart rate
Hypothalamus = hypothalamus ; 8 ; Thermoregulatory centre. Monitors water levels
Pituitary gland = pituitary|pituitary gland ; 5 ; Releases hormones like ADH and FSH
Brain stem = brain stem|brainstem ; 2 ; Joins the brain to the spinal cord
Hippocampus = hippocampus ; 2 ; Linked to memory. Beyond GCSE
Frontal lobe = frontal lobe|temporal lobe|occipital lobe|parietal lobe ; 1 ; Regions of the cortex

@5 S Name a part of the eye
retina ; 18 ; Contains light-sensitive receptor cells
lens ; 16 ; Focuses light onto the retina
pupil ; 15 ; The hole that lets light in
iris ; 14 ; Muscles control the pupil size
cornea ; 14 ; Transparent and refracts light
Optic nerve = optic nerve ; 10 ; Carries impulses to the brain
Ciliary muscles = ciliary muscle|ciliary muscles|ciliary body ; 5 ; Change the shape of the lens
Suspensory ligaments = suspensory ligament|suspensory ligaments ; 4 ; Hold the lens
sclera ; 3 ; The tough white outer layer
Humours = vitreous humour|aqueous humour|humour ; 1 ; Jelly and liquid that keep the eye's shape
Fovea or blind spot = fovea|blind spot|yellow spot ; 1 ; The sharpest point, and the spot with no receptors

@5 S Name an eye defect or a way to correct one
Short-sightedness = ~short|~myopi ; 28 ; Light focuses in front of the retina. Corrected with a concave lens
Long-sightedness = ~long|~hyperopi|~hypermetrop ; 26 ; Light focuses behind the retina. Corrected with a convex lens
Glasses = ~glass|~spectacle ; 16 ; Lenses refract the light
Contact lenses = ~contact ; 12 ; Thin lenses on the cornea
Laser surgery = ~laser ; 10 ; Changes the shape of the cornea
Replacement lens = ~replace|~implant|~lens surgery ; 4 ; Replaces the lens
Cataracts = ~cataract ; 2 ; Cloudy lens. Beyond the spec
Colour blindness = ~colou?r ?blind ; 2 ; Inherited. Can't be corrected

@5 S Name a way the body cools down when too hot
Sweating = ~sweat|~perspir ; 46 ; Evaporation of sweat transfers heat away from the skin
Vasodilation = ~vasodilat|~dilat|~widen|~blood (flow )?to (the )?skin|~flush|~red ; 36 ; More blood flows near the skin surface
Hairs lie flat = ~hair|~flat ; 14 ; Less air is trapped
Behaviour = ~shade|~cloth|~drink|~fan|~cold water ; 4 ; Taking off clothes and finding shade

@5 S Name a way the body warms up when too cold
Shivering = ~shiver ; 46 ; Muscles contract, releasing heat from respiration
Vasoconstriction = ~vasoconstrict|~constrict|~narrow|~less blood ; 30 ; Less blood flows near the skin surface
Hairs stand up = ~hair|~goose|~erect ; 18 ; Traps a layer of insulating air
Less sweating = ~sweat ; 4 ; Sweating stops
Behaviour = ~cloth|~coat|~huddle|~move|~exercis ; 2 ; Putting on clothes

@5 S Name a substance the kidneys control in the blood
Water = water ; 36 ; Controlled by ADH
Urea = urea ; 30 ; Removed in urine
Ions = ion|ions|salt|salts|sodium|mineral|minerals|electrolytes ; 24 ; Excess ions are removed in urine
Glucose = glucose|sugar ; 8 ; All reabsorbed in a healthy kidney
Drugs = drugs|alcohol|toxins|medicine ; 2 ; Removed from the blood

@5 S Name a treatment for kidney failure
Dialysis = dialysis|kidney dialysis|dialysis machine|haemodialysis ; 58 ; Partially permeable membranes filter the blood
Kidney transplant = transplant|kidney transplant|new kidney ; 40 ; Needs a tissue match and immunosuppressant drugs
Diet = diet|low protein|less salt ; 2 ; Reduces the strain on the kidneys

@5 S Name a plant hormone
Auxin = auxin|auxins|iaa ; 60 ; Controls phototropism and gravitropism
Gibberellin = gibberellin|gibberellins|gibberellic acid ; 24 ; Starts seed germination
Ethene = ethene|ethylene ; 14 ; Controls ripening of fruit
Abscisic acid = abscisic acid|aba ; 1 ; Closes stomata in drought. Beyond GCSE
Cytokinin = cytokinin|cytokinins ; 1 ; Promotes cell division. Beyond GCSE

@5 S Name a use of plant hormones
Weedkillers = ~weed|~herbicid ; 22 ; Auxins make broad-leaved weeds grow too fast
Rooting powder = ~root|~cutting ; 22 ; Auxins help cuttings grow roots
Bigger or seedless fruit = ~seedless|~bigger fruit|~fruit size|~larger fruit ; 10 ; Gibberellins increase fruit size
Ripening fruit = ~ripen|~fruit ; 20 ; Ethene ripens fruit during transport
Seed germination = ~germinat|~seed|~dormancy|~malt ; 12 ; Gibberellins end dormancy
Flowering = ~flower ; 8 ; Gibberellins promote flowering
Tissue culture = ~tissue culture|~cloning ; 6 ; Auxins help plantlets grow

@5 S Name a type of plant response to a stimulus (tropism)
Phototropism = phototropism|phototropic|light ; 52 ; Shoots grow towards light
Gravitropism = gravitropism|geotropism|gravitropic|geotropic|gravity ; 44 ; Roots grow towards gravity
Hydrotropism = hydrotropism|water ; 2 ; Roots grow towards water. Beyond GCSE
Thigmotropism = thigmotropism|touch ; 2 ; Climbing plants respond to touch. Beyond GCSE

@6 SHF Name a type of cell division
Mitosis = mitosis ; 46 ; Makes two genetically identical body cells
Meiosis = meiosis ; 44 ; Makes four genetically different gametes
Binary fission = binary fission|fission ; 10 ; How bacteria divide

@6 SHF Name a type of gamete
Sperm = sperm|sperm cell|spermatozoa ; 36 ; Male gamete in animals
Egg = egg|egg cell|ovum|ova ; 34 ; Female gamete in animals
Pollen = pollen|pollen grain|pollen nucleus ; 20 ; Male gamete in flowering plants
Ovule = ovule|egg cell in ovule ; 9 ; Contains the female gamete in plants
Spores = spore|spores ; 1 ; Fungi make spores by meiosis too

@6 SHF Name an organism that can reproduce asexually
Bacteria = bacteria|bacterium ; 26 ; Binary fission
Strawberry plants = strawberry|strawberries|strawberry plant ; 12 ; Runners
Yeast = yeast ; 10 ; Budding, and sexually when conditions get worse
Fungi = fungi|fungus|mushrooms|mould ; 8 ; Spores
Potatoes = potato|potatoes ; 8 ; Tubers
Daffodils = daffodil|daffodils|tulips|onions|bulbs ; 6 ; Bulbs
[S] Malaria parasite = malaria|malaria parasite|plasmodium ; 4 ; Asexually in humans, sexually in mosquitoes
Spider plants = spider plant|spider plants ; 3 ; Plantlets on runners
Aphids = aphid|aphids|greenfly ; 2 ; Females can give birth without mating
Starfish = starfish|sea star ; 2 ; Can regrow from a lost arm
Hydra = hydra|sea anemone|anemone ; 1 ; Budding
Komodo dragons = komodo dragon|komodo ; 1 ; Females sometimes lay fertile eggs without males
Amoeba = amoeba ; 2 ; Divides in two
Ferns = fern|ferns|moss ; 1 ; Spores
Grass = grass|bamboo ; 1 ; Spreads by underground stems

@6 SHF Name an inherited disorder
Cystic fibrosis = cystic fibrosis|cf ; 36 ; Recessive allele. Thick sticky mucus
Polydactyly = polydactyly ; 26 ; Dominant allele. Extra fingers or toes
Sickle cell anaemia = sickle cell|sickle cell anaemia|sickle cell anemia|sickle cell disease ; 12 ; Red blood cells are sickle shaped
Haemophilia = haemophilia|hemophilia ; 10 ; Sex-linked. Blood doesn't clot
Huntington's disease = huntingtons|huntington|huntingtons disease ; 7 ; Dominant allele. Shows in middle age
Colour blindness = colour blindness|color blindness|colourblind|colorblind ; 5 ; Sex-linked
Down's syndrome = downs syndrome|down syndrome|downs ; 3 ; An extra chromosome 21, not usually inherited
Duchenne muscular dystrophy = muscular dystrophy|duchenne|dmd ; 1 ; Sex-linked
Thalassaemia = thalassaemia|thalassemia ; 1 ; Affects haemoglobin
Achondroplasia = achondroplasia|dwarfism ; 1 ; Dominant allele

@6 SHF Name a key word used in genetics
Gene = gene|genes ; 18 ; A small section of DNA that codes for a protein
Allele = allele|alleles ; 16 ; A different version of a gene
Chromosome = chromosome|chromosomes ; 12 ; A long DNA molecule
Dominant = dominant ; 12 ; Always shows, even with one copy
Recessive = recessive ; 11 ; Only shows with two copies
Genotype = genotype ; 8 ; The alleles you have
Phenotype = phenotype ; 8 ; The characteristics you show
Homozygous = homozygous|homozygote ; 5 ; Two identical alleles
Heterozygous = heterozygous|heterozygote ; 5 ; Two different alleles
DNA = dna|deoxyribonucleic acid ; 3 ; The polymer that makes up chromosomes
Genome = genome ; 1 ; All the genetic material of an organism
Gamete = gamete|gametes ; 1 ; Sex cell with one set of chromosomes

@6 SHF Name a scientist linked to genetics or evolution
Charles Darwin = darwin|charles darwin ; 36 ; Theory of evolution by natural selection
Gregor Mendel = mendel|gregor mendel ; 20 ; Inheritance in pea plants
Alfred Russel Wallace = wallace|alfred wallace|alfred russel wallace|alfred russell wallace ; 12 ; Came up with natural selection at the same time as Darwin
Jean-Baptiste Lamarck = lamarck|jean-baptiste lamarck|jean baptiste lamarck ; 10 ; Wrongly thought acquired characteristics are passed on
Watson and Crick = watson|crick|watson and crick|james watson|francis crick ; 10 ; Built the double helix model of DNA
Rosalind Franklin = franklin|rosalind franklin ; 7 ; X-ray images of DNA
Carl Linnaeus = linnaeus|carl linnaeus ; 3 ; Classification and the binomial system
Carl Woese = woese|carl woese ; 1 ; The three-domain system
Maurice Wilkins = wilkins|maurice wilkins ; 1 ; Shared the Nobel prize for DNA
Richard Dawkins = dawkins|richard dawkins ; 1 ; The Selfish Gene

@6 SHF Name a type of evidence for evolution
Fossils = ~fossil|~rock ; 50 ; Show how organisms changed over time
Antibiotic resistance = ~antibiotic|~resistan|~mrsa|~bacteria ; 24 ; Bacteria evolve quickly enough to watch
DNA or genome evidence = ~dna|~gene|~genom ; 12 ; Related species share more DNA
Peppered moths = ~moth ; 6 ; Darker moths survived in sooty areas
Similar body structures = ~anatom|~bone|~limb|~homolog|~structure ; 4 ; Pentadactyl limbs in many animals
Embryos = ~embryo ; 2 ; Early embryos of vertebrates look alike
Darwin's finches = ~finch|~galapagos ; 2 ; Different beaks for different foods

@6 SHF Name a way fossils can form
Minerals replace the parts = ~mineral|~replac|~petrif|~rock|~harden ; 36 ; Hard parts slowly replaced by minerals
No decay (ice, amber, bogs) = ~ice|~amber|~bog|~frozen|~peat|~tar|~no decay|~no oxygen|~decay ; 32 ; Conditions are too cold, dry or acidic for decay
Traces like footprints = ~footprint|~trace|~burrow|~mud|~imprint|~print|~cast|~mould|~mold ; 24 ; Imprints left in mud that hardens
Sediment burying = ~sediment|~buri ; 8 ; Layers of sediment bury the remains

@6 SHF Name a reason a species might become extinct
New predators = ~predator|~hunt ; 20 ; Including humans
New diseases = ~disease|~pathogen|~infect ; 18 ; The species has no resistance
Competition = ~compet|~invasive|~species ; 18 ; Losing out to a better adapted species
Catastrophic event = ~asteroid|~meteor|~volcan|~catastroph|~disaster|~comet ; 20 ; Like the asteroid that ended the dinosaurs
Environmental change = ~climate|~environment|~habitat|~warming|~temperature|~deforest ; 20 ; Faster than the species can evolve
Pollution = ~pollut ; 4 ; Poisons food and habitats

@6 SHF Name an animal that is extinct
Dinosaurs = ~dinosaur|~rex|~raptor|~triceratops|~stegosaurus|~diplodocus|~brontosaurus|~pterodactyl ; 42 ; Wiped out about 66 million years ago
Dodo = dodo|dodos ; 30 ; Hunted and outcompeted by introduced animals in the 1600s
Woolly mammoth = mammoth|woolly mammoth|mammoths ; 14 ; Died out about 4000 years ago
Sabre-toothed cat = sabre tooth|sabre toothed tiger|saber tooth|smilodon|sabertooth ; 4 ; An Ice Age predator
Thylacine = thylacine|tasmanian tiger ; 2 ; Last one died in 1936
Passenger pigeon = passenger pigeon ; 2 ; Once billions, all hunted by 1914
Great auk = great auk ; 1 ; A flightless seabird
Quagga = quagga ; 1 ; A half-striped zebra
Megalodon = megalodon ; 2 ; A giant shark
Moa = moa ; 1 ; Giant birds of New Zealand
Trilobites = trilobite|trilobites ; 1 ; Common fossils
Steller's sea cow = stellers sea cow|steller sea cow ; 1 ; Hunted out within 27 years of discovery
Western black rhino = western black rhino|black rhino ; 1 ; Declared extinct in 2011

@6 SHF Name a level used in the classification of living things
Kingdom = kingdom|kingdoms ; 20 ; The biggest group in Linnaeus' system
Species = species ; 15 ; Organisms that can breed to make fertile offspring
Genus = genus|genera ; 13 ; The first part of a scientific name
Phylum = phylum|phyla ; 13 ; Like vertebrates or arthropods
Class = class ; 12 ; Like mammals or birds
Order = order ; 11 ; Like primates
Family = family ; 11 ; Like the cat family
Domain = domain|domains ; 5 ; Woese's top level: archaea, bacteria and eukaryota

@6 SHF Name one of the three domains or one of the kingdoms of life
Animals = animals|animal|animalia ; 28 ; A kingdom
Plants = plants|plant|plantae ; 26 ; A kingdom
Fungi = fungi|fungus ; 14 ; A kingdom
Bacteria = bacteria|true bacteria ; 12 ; A domain
Protists = protists|protist|protoctista|protoctists ; 8 ; A kingdom
Archaea = archaea|archaebacteria|archaeans ; 6 ; A domain of primitive bacteria, often in extreme places
Eukaryota = eukaryota|eukarya|eukaryotes|eukaryotic ; 4 ; A domain, which includes protists, fungi, plants and animals
Prokaryotes = prokaryotes|prokaryotae|monera ; 2 ; Linnaeus-style kingdom for bacteria

@6 SHF Name a characteristic chosen in selective breeding
Disease resistance = ~disease|~resist|~pest ; 24 ; Common in food crops
High yield = ~yield|~milk|~meat|~more|~grain|~produc ; 24 ; More milk, meat or grain
Gentle nature = ~gentle|~calm|~friendly|~temper|~docil|~tame ; 14 ; Useful in pets and farm animals
Large or unusual flowers = ~flower|~colou?r|~petal|~bloom ; 14 ; Popular in garden plants
Better taste = ~taste|~flavou?r|~sweet ; 8 ; In fruit and vegetables
Fast growth = ~fast|~quick|~size|~big|~large ; 8 ; More food sooner
Hardiness = ~drought|~cold|~frost|~hardy|~climate|~weather ; 6 ; Survives tough conditions
Looks = ~look|~appear|~coat|~fur|~wool ; 2 ; Like dog breeds and woolly sheep

@6 SHF Name a problem caused by selective breeding
Inbreeding = ~inbre|~related ; 46 ; Breeding closely related animals
Vulnerable to new diseases = ~vulnerab|~new disease|~wipe|~all die|~pathogen ; 6 ; If one is susceptible, they all may be
Genetic diseases = ~disease|~disorder|~defect|~health|~breath|~hip ; 26 ; Harmful recessive alleles show up more often
Smaller gene pool = ~gene pool|~variation|~divers|~same|~alleles ; 22 ; Less variation in the population

@6 SHF Name an example of genetic engineering
Insulin-making bacteria = ~insulin ; 40 ; Human insulin gene put into bacteria
Pest-resistant crops = ~pest|~insect|~bt ; 22 ; Crops make their own insecticide
Herbicide-resistant crops = ~herbicid|~weedkill|~roundup|~glyphosate ; 10 ; Farmers can spray weeds without killing the crop
Golden rice = ~golden|~vitamin a|~beta ; 7 ; Rice with vitamin A
Bigger or better crops = ~bigger|~yield|~fruit|~crop|~gm|~tomato|~drought|~frost ; 10 ; More food per hectare
Gene therapy = ~gene therapy|~therapy|~cure|~cystic ; 6 ; Correcting faulty genes in people
Glowing animals = ~glow|~fluoresc|~jellyfish ; 3 ; Jellyfish genes make them glow
Medicines in milk = ~milk|~goat|~sheep ; 2 ; Animals make human proteins in their milk

@6 SH Name a step in genetic engineering
Cut out the gene with enzymes = ~cut|~restriction|~enzyme|~isolat|~remove ; 32 ; Restriction enzymes cut the gene out
Use a vector = ~vector|~plasmid|~virus ; 30 ; The gene goes into a plasmid or virus
Join with ligase = ~ligase|~join|~stick|~sticky ; 14 ; Ligase seals the gene into the vector
Insert into cells = ~insert|~transfer|~put into ; 16 ; The vector puts the gene into the target cells
Early stage = ~early|~embryo|~zygote ; 6 ; Done early so all cells get the new gene
Check for the gene = ~marker|~check|~antibiotic ; 2 ; Marker genes show which cells took it up

@6 S Name a way of cloning plants or animals
Cuttings = ~cutting ; 30 ; A quick, cheap way gardeners copy plants
Tissue culture = ~tissue culture|~micropropagat|~culture ; 26 ; Small groups of cells grow into new plants
Embryo transplants = ~embryo ; 20 ; Splitting an embryo before cells specialise
Adult cell cloning = ~adult|~dolly|~nucleus|~somatic|~electric ; 20 ; How Dolly the sheep was made
Runners or bulbs = ~runner|~bulb|~tuber|~graft ; 4 ; Natural asexual reproduction

@6 SHF Name a cause of variation
Genes = ~gene|~inherit|~dna|~allele|~parent ; 40 ; Genetic causes
Environment = ~environment|~diet|~climate|~lifestyle|~condition|~food ; 38 ; Environmental causes
Mutation = ~mutat ; 14 ; New alleles. Most have no effect
Sexual reproduction = ~meio|~fertili|~sexual|~gamete|~random ; 8 ; Mixes genes from two parents

@6 SHF Name a human characteristic controlled only by genes
Blood group = ~blood ; 30 ; A, B, AB or O
Eye colour = ~eye ; 30 ; Several genes are involved
Inherited disorders = ~cystic|~sickle|~haemoph|~hemoph|~polydact|~huntington|~disorder ; 10 ; Like cystic fibrosis
Natural hair colour = ~hair ; 9 ; Dyeing it is environmental
Dimples or earlobes = ~dimple|~earlobe|~ear lobe ; 9 ; Classic single-gene examples
Sex = ~sex|~gender|~xx|~xy|~male|~female ; 6 ; XX or XY chromosomes
Tongue rolling = ~tongue ; 3 ; Partly genetic, it turns out
Freckles = ~freckle ; 2 ; Mostly genetic

@6 SHF Name a human characteristic caused only by the environment
Scars = ~scar ; 34 ; Caused by injuries
Tattoos = ~tattoo ; 22 ; Not inherited!
Language or accent = ~language|~accent|~speak ; 14 ; Learned
Piercings = ~pierc ; 10 ; Not inherited
Dyed hair = ~dye|~hair ; 8 ; Natural hair colour is genetic
Religion or beliefs = ~religio|~belief|~opinion ; 4 ; Learned
Clothes or style = ~cloth|~style|~fashion ; 4 ; A choice
Skills = ~skill|~sport|~music|~instrument ; 4 ; Practised

@6 S Name a part of the structure of DNA
Nucleotide = nucleotide|nucleotides ; 18 ; The repeating unit: sugar, phosphate and a base
Phosphate = phosphate|phosphate group ; 16 ; Forms the backbone with the sugar
Sugar = sugar|deoxyribose ; 15 ; Forms the backbone with the phosphate
Base = base|bases|nitrogenous base ; 15 ; Four types: A, T, C and G
Double helix = double helix|helix ; 14 ; Two strands twisted together
Adenine = adenine|a ; 5 ; Pairs with thymine
Thymine = thymine|t ; 5 ; Pairs with adenine
Cytosine = cytosine|c ; 5 ; Pairs with guanine
Guanine = guanine|g ; 5 ; Pairs with cytosine
Hydrogen bonds = hydrogen bond|hydrogen bonds|weak bonds ; 1 ; Hold the two strands together
Polymer = polymer|strand|strands ; 1 ; DNA is a polymer made of two strands

@6 S Name something involved in protein synthesis
Ribosome = ribosome|ribosomes ; 26 ; Where amino acids are joined
mRNA = mrna|messenger rna|rna ; 20 ; A copy of the gene that leaves the nucleus
Amino acids = amino acid|amino acids ; 18 ; Joined in a specific order
Carrier molecules = trna|transfer rna|carrier|carrier molecules ; 12 ; Bring the right amino acids
Triplets = triplet|triplets|codon|codons|three bases ; 10 ; Three bases code for one amino acid
DNA = dna|gene|template ; 8 ; The template
Transcription or translation = transcription|translation ; 6 ; The two stages. Beyond GCSE wording, but correct

@6 SHF Name an example of evolution by natural selection that we can see
Antibiotic-resistant bacteria = ~antibiotic|~mrsa|~bacteria|~superbug ; 52 ; New strains appear within years
Peppered moths = ~moth ; 18 ; Dark moths survived in sooty cities
Pesticide-resistant insects = ~pesticide|~insecticid|~mosquito|~insect ; 10 ; Like DDT-resistant mosquitoes
Darwin's finches = ~finch|~beak|~galapagos ; 10 ; Beak shapes shift with food supply
Warfarin-resistant rats = ~rat|~warfarin|~poison ; 5 ; Rats resistant to rat poison
Viruses changing = ~virus|~flu|~covid|~variant ; 3 ; New variants of flu and Covid
Herbicide-resistant weeds = ~weed|~herbicid ; 2 ; Weeds resisting weedkiller

@6 S Name something needed for a new species to form (speciation)
Isolation = ~isolat|~separat ; 40 ; Populations are kept apart
Barrier = ~barrier|~mountain|~river|~sea|~island|~geograph ; 22 ; Like a mountain range or the sea
Natural selection = ~natural selection|~select|~adapt|~surviv ; 18 ; Different conditions favour different alleles
Variation or mutation = ~variat|~mutat|~allele|~gene ; 14 ; The raw material for change
Can't interbreed = ~interbreed|~breed|~fertile|~reproduc ; 6 ; The final test of a new species

@7 SHF Name something animals compete for
Food = ~food|~prey|~eat ; 30 ; Limited food means only the best adapted survive
Mates = ~mate|~partner|~breed|~reproduc ; 26 ; To pass on their genes
Territory = ~territor|~space|~land|~area|~habitat|~shelter ; 26 ; For feeding and breeding
Water = ~water ; 16 ; Especially in dry places
Light or warmth = ~light|~sun|~warm ; 2 ; Reptiles compete for basking spots

@7 SHF Name something plants compete for
Light = ~light|~sun ; 34 ; For photosynthesis
Water = ~water|~moist ; 30 ; From the soil
Mineral ions = ~mineral|~nutrient|~nitrate|~ion|~magnesium|~fertil ; 20 ; From the soil
Space = ~space|~room|~land|~area|~soil ; 14 ; Room to grow
Carbon dioxide = ~carbon dioxide|~co2|~air ; 1 ; Rarely limiting outdoors
Pollinators = ~pollinat|~bee|~insect ; 1 ; Flowers compete for insects

@7 SHF Name an abiotic factor
Light intensity = ~light|~sun ; 20 ; Affects photosynthesis
Temperature = ~temp|~heat|~cold|~warm ; 20 ; Affects enzymes and growth
Moisture = ~moist|~water|~rain|~humid|~wet ; 16 ; All organisms need water
Soil pH and minerals = ~ph|~soil|~mineral|~acid|~nutrient ; 12 ; Affects plant growth
Wind = ~wind|~air (flow|movement) ; 10 ; Affects transpiration
Carbon dioxide = ~carbon dioxide|~co2 ; 8 ; Needed for photosynthesis
Oxygen = ~oxygen ; 8 ; Especially in water
Altitude = ~altitude|~height|~pressure ; 2 ; Lower oxygen and temperatures
Salinity = ~salin|~salt ; 2 ; In estuaries and coasts
Pollution = ~pollut ; 2 ; Like sulfur dioxide levels

@7 SHF Name a biotic factor
Competition = ~compet ; 24 ; One species can outcompete another
New predators = ~predat ; 22 ; Can reduce prey populations
Food availability = ~food|~prey ; 22 ; Fewer prey means fewer predators
New pathogens = ~pathogen|~disease|~bacteria|~virus|~infect ; 20 ; Can wipe out a population
Humans = ~human|~people ; 6 ; Our activities affect every ecosystem
Pollinators = ~pollinat|~bee ; 3 ; Plants depend on them
Parasites = ~parasit ; 3 ; Feed on hosts

@7 SHF Name an adaptation for living somewhere very cold
Big furry feet = ~feet|~paw ; 2 ; Spread weight on snow
Thick fur = ~fur|~coat|~hair|~feather|~wool ; 32 ; Traps an insulating layer of air
Layer of fat = ~fat|~blubber ; 30 ; Insulates and stores energy
Small surface area to volume ratio = ~surface|~ears|~small|~compact|~round|~large body|~big body ; 15 ; Less heat lost
White camouflage = ~white|~camoufl ; 11 ; Hides predators and prey in snow
Hibernation or migration = ~hibernat|~migrat ; 8 ; Avoids the worst of the cold
Huddling = ~huddl|~group ; 2 ; Penguins share warmth

@7 SHF Name an adaptation for living in a desert
Spines instead of leaves = ~spine|~spike|~thorn|~needle|~small leaves|~no leaves ; 20 ; Less surface area for water loss
Stores water = ~store|~stem|~succulent|~hump|~swollen ; 18 ; Cacti store water in thick stems
Long or wide roots = ~root ; 14 ; Reach water deep down or spread wide
Large surface area to lose heat = ~ear|~surface|~thin ; 10 ; Like the big ears of a fennec fox
Nocturnal = ~nocturnal|~night|~burrow|~underground ; 10 ; Active when it's cool
Waxy coating = ~wax|~cuticle ; 8 ; Cuts water loss
Concentrated urine = ~urine|~wee|~kidney ; 6 ; Little water lost
Few stomata = ~stomata ; 4 ; Closed in the day to save water
Sandy colour = ~camoufl|~sand|~colou?r ; 4 ; Camouflage
Long eyelashes = ~eyelash|~eye|~nostril ; 3 ; Camels keep sand out
Little fat elsewhere = ~fat ; 3 ; Fat in a camel's hump, not all over, so heat escapes

@7 SHF Name a place where extremophiles live
Hot springs or volcanic vents = ~hot|~volcan|~vent|~geyser|~spring|~boil|~therm ; 42 ; Thermophiles survive near boiling water
Deep sea = ~deep|~ocean floor|~sea ?bed|~pressure|~trench ; 24 ; Very high pressure, no light
Very salty water = ~salt|~saline|~dead sea|~brine ; 18 ; Like the Dead Sea
Very cold places = ~ice|~cold|~antarctic|~arctic|~frozen|~polar|~glacier ; 10 ; Under ice sheets
Acidic places = ~acid|~ph ; 4 ; Some live in acid mine drainage
Rocks = ~rock|~underground|~crust ; 2 ; Kilometres underground

@7 SHF Name a role or level in a food chain
Producer = ~producer|~plant|~algae ; 30 ; Makes biomass by photosynthesis
Primary consumer = ~primary|~herbivore ; 20 ; Eats producers
Secondary consumer = ~secondary ; 16 ; Eats primary consumers
Tertiary consumer = ~tertiary ; 12 ; Eats secondary consumers
Apex predator = ~apex|~top predator|~quaternary ; 5 ; Nothing eats it
Predator = ~predator|~carnivore ; 7 ; Eats other animals
Prey = ~prey ; 4 ; Gets eaten
Decomposer = ~decompos|~detritiv ; 4 ; Breaks down dead material
Omnivore = ~omnivore ; 2 ; Eats both plants and animals

@7 SHF Name a method or piece of equipment used to sample organisms
Quadrat = quadrat|quadrats|quadrant ; 44 ; Count organisms in a square frame
Transect = transect|belt transect|line transect ; 30 ; Sample along a line to see change across a habitat
Pitfall trap = pitfall|pitfall trap ; 6 ; Catches small ground animals
Capture-recapture = capture recapture|mark recapture|capture mark recapture|mark release recapture ; 6 ; Estimates population size
Pooter = pooter|pooters ; 5 ; Suck up small insects
Sweep net = sweep net|net|nets|butterfly net ; 4 ; Catch insects in long grass
Kick sampling = kick sampling|kick net ; 2 ; Sample river invertebrates
Light trap = light trap|moth trap ; 1 ; Catch flying insects at night
Tullgren funnel = tullgren|tullgren funnel ; 1 ; Extracts animals from soil
Camera trap = camera trap|trail camera ; 1 ; Records animals without catching them

@7 SHF Name a process in the carbon cycle
Photosynthesis = ~photosynth ; 30 ; Takes CO₂ out of the air
Respiration = ~respir ; 30 ; Returns CO₂ to the air
Combustion = ~combust|~burn|~fossil fuel ; 18 ; Burning fuels releases stored carbon
Decomposition = ~decompos|~decay|~rot|~microorganism ; 14 ; Microorganisms respire as they break down dead matter
Feeding = ~feed|~eat|~consum ; 5 ; Carbon moves along food chains
Fossilisation = ~fossil|~sediment|~limestone|~shell ; 3 ; Carbon locked away for millions of years

@7 SHF Name a process in the water cycle
Evaporation = ~evaporat ; 30 ; Liquid water turns to vapour
Condensation = ~condens|~cloud ; 26 ; Vapour cools into clouds
Precipitation = ~precipit|~rain|~snow|~hail ; 24 ; Rain, snow and hail
Transpiration = ~transpir ; 14 ; Water lost from leaves
Run-off and infiltration = ~run|~infiltrat|~percolat|~flow|~groundwater ; 6 ; Water moves through soil and rivers

@7 S Name a factor that affects the rate of decay
Temperature = ~temp|~warm|~heat|~cold ; 36 ; Warm speeds up the enzymes of decomposers
Water = ~water|~moist|~wet|~damp ; 30 ; Decomposers need water
Oxygen = ~oxygen|~air|~aerob ; 26 ; Most decomposers respire aerobically
Number of decomposers = ~decompos|~bacteria|~fung|~microorganism|~worm ; 6 ; More decomposers, faster decay
Surface area = ~surface|~size|~chop|~shred ; 2 ; Smaller pieces decay faster

@7 SHF Name a decomposer or detritivore
Bacteria = bacteria|bacterium ; 44 ; Secrete enzymes onto dead matter
Fungi = fungi|fungus|mushrooms|mushroom|mould|mold|toadstool ; 36 ; Spread hyphae through dead matter
Earthworms = worm|worms|earthworm|earthworms ; 12 ; Detritivores that break up dead matter
Woodlice = woodlouse|woodlice ; 3 ; Detritivores
Maggots = maggot|maggots|flies ; 2 ; Feed on dead animals
Dung beetles = dung beetle|dung beetles|beetles ; 1 ; Break down droppings
Millipedes = millipede|millipedes|springtails|slugs|snails ; 1 ; Detritivores

@7 S Name a useful product of decay
Compost = ~compost|~fertili|~soil|~manure ; 52 ; Gardeners recycle nutrients into the soil
Biogas = ~biogas|~methane|~fuel|~gas ; 44 ; Anaerobic decay makes methane fuel
Nutrients for plants = ~nutrient|~mineral|~nitrate ; 4 ; Released back into the soil

@7 SHF Name a human activity that reduces biodiversity
Deforestation = ~deforest|~cut|~chop|~logging|~tree ; 30 ; Destroys habitats
Pollution = ~pollut|~sewage|~plastic|~litter|~waste|~acid rain|~pesticid|~fertilis ; 22 ; Poisons water, land and air
Burning fossil fuels = ~fossil|~climate|~global warming|~carbon|~burn ; 14 ; Causes climate change
Building and farming land = ~build|~farm|~quarr|~land|~urban|~road|~house|~agricult ; 16 ; Takes over habitats
Peat bog destruction = ~peat|~bog ; 6 ; Peat is dug for compost
Overfishing and hunting = ~fish|~hunt|~poach ; 8 ; Removes species
Invasive species = ~invasive|~introduc ; 2 ; Like grey squirrels
Monoculture = ~monocultur|~one crop ; 2 ; Fields of a single crop

@7 SHF Name a way to protect or increase biodiversity
Breeding programmes = ~breed|~zoo|~captiv ; 22 ; For endangered species
Protecting habitats = ~protect|~reserve|~park|~conserv|~restor|~peat ; 22 ; Like restoring peat bogs
Hedgerows and field margins = ~hedge|~margin|~wildflower ; 16 ; Give habitats on farmland
Less deforestation = ~deforest|~replant|~plant trees|~tree ; 14 ; Keeps habitats intact
Recycling = ~recycl|~landfill|~waste ; 12 ; Less land is used for waste
Reducing pollution or CO₂ = ~pollut|~carbon|~co2|~emission|~fossil ; 10 ; Slows climate change
Seed banks = ~seed bank|~seed ; 2 ; Stores seeds of rare plants
Laws and quotas = ~law|~ban|~quota|~legislat|~hunting ; 2 ; Stop hunting and overfishing

@7 SHF Name a reason forests are cut down
Cattle farming = ~cattle|~cow|~beef|~graz|~farm|~agricult|~livestock ; 32 ; Land for grazing
Rice fields = ~rice|~paddy ; 12 ; Large-scale rice growing
Biofuel crops = ~biofuel|~ethanol|~biodiesel ; 12 ; Crops grown for fuel
Timber = ~timber|~wood|~logging|~paper|~furniture ; 18 ; Wood and paper
Building = ~build|~house|~road|~city|~urban|~town|~mining ; 16 ; Land for houses, roads and mines
Palm oil = ~palm ; 8 ; Plantations
Soy = ~soy ; 2 ; Mostly fed to farm animals

@7 SHF Name an effect of global warming on living things
Species move = ~distribut|~migrat|~mov|~range|~spread|~north ; 26 ; Species move to stay in a suitable climate
Habitat loss = ~habitat ; 24 ; Including melting ice
Extinction = ~extinct|~die|~death|~biodiversity ; 20 ; Species that can't move or adapt die out
Flooding = ~flood|~sea level ; 14 ; Low-lying habitats are lost
Coral bleaching = ~coral|~bleach ; 6 ; Warmer, more acidic seas
Changing seasons = ~season|~migration time|~early|~timing ; 6 ; Flowering and breeding shift earlier
Drought = ~drought|~desert|~wildfire|~fire ; 4 ; Less water in some places

@7 SHF Name a gas that contributes to global warming
Carbon dioxide = carbon dioxide|co2 ; 52 ; From burning fossil fuels and deforestation
Methane = methane|ch4 ; 38 ; From cattle, rice fields and landfill
Water vapour = water vapour|water vapor|water|h2o ; 6 ; The most abundant greenhouse gas
Nitrous oxide = nitrous oxide|n2o|nitrogen oxide|nitrogen oxides ; 3 ; From fertilisers
CFCs = cfc|cfcs|chlorofluorocarbons|hfc|hfcs ; 1 ; Also damage the ozone layer

@7 S Name a reason biomass is lost between trophic levels
Respiration = ~respir|~energy|~movement|~mov ; 30 ; Used to release energy
Heat = ~heat|~warm|~temperature ; 22 ; Lost to the surroundings
Egestion = ~egest|~faeces|~feces|~poo|~waste|~undigest ; 20 ; Not everything is digested
Excretion = ~excret|~urine|~urea|~wee ; 10 ; Lost in urine
Not all is eaten = ~not all|~bone|~root|~not (all )?eaten|~fur|~shell|~teeth|~inedible ; 18 ; Bones, roots and bark are rarely eaten

@7 S Name a threat to food security
Rising population = ~population|~birth|~more people ; 22 ; More mouths to feed
Changing diets = ~diet|~meat ; 16 ; More meat needs more land
New pests and pathogens = ~pest|~pathogen|~disease ; 16 ; Can destroy crops
Environmental change = ~climate|~drought|~flood|~weather|~environment ; 18 ; Affects crop growth
Cost of farming = ~cost|~price|~money|~fertilis ; 14 ; Fertilisers and fuel are expensive
Conflicts = ~war|~conflict ; 14 ; Disrupt farming and supply

@7 S Name a way to make food production more efficient or sustainable
Fishing quotas = ~quota ; 22 ; Limits how many fish can be caught
Bigger net holes = ~net|~mesh ; 22 ; Young fish escape to breed
Factory farming = ~factory|~intensive|~limit movement|~small pen|~cage|~warm|~indoor ; 22 ; Less energy wasted on movement and heat
Mycoprotein = ~mycoprotein|~quorn|~fungus ; 14 ; Fungus grown on cheap sugar
High protein feed = ~protein|~feed ; 8 ; Animals grow faster
GM crops = ~gm|~genetic|~golden rice ; 8 ; Higher yields
Eat less meat = ~less meat|~vegetarian|~vegan|~plant based ; 4 ; Shorter food chains
`;
