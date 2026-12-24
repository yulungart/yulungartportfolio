/* All texts and picture lists of the site. Edit here to change a project. */
const DIMS={"game/lineup":[2000,730],"game/filiz":[816,1020],"game/filiz-sheet":[1800,1200],"game/radio":[640,800],"game/radio-sheet":[1800,1200],"game/clock":[640,800],"game/clock-sheet":[1800,1200],"game/lamp":[640,800],"game/lamp-sheet":[1800,1200],"game/seed":[640,800],"game/seed-sheet":[1800,1200],"game/key":[640,800],"game/key-sheet":[1800,1200],"game/cloud":[640,800],"game/cloud-sheet":[1800,1200],"game/mercan":[640,800],"game/mercan-sheet":[1800,1200],"game/bowl":[640,800],"game/bowl-sheet":[1800,1200],"game/shy":[640,800],"game/shy-sheet":[1800,1200],"game/mask":[640,800],"game/mask-sheet":[1800,1200],"game/moon":[640,800],"game/moon-sheet":[1800,1200],"game/tek":[640,800],"game/tek-sheet":[1800,1200],"game/shot-gate":[1800,1125],"game/shot-river":[1800,1125],"game/shot-dance":[1800,1125],"game/shot-film":[1800,1125],"m018-050":[1066,1600],"m004-019":[853,1280],"turko-2":[1228,1226],"art-becoming":[1108,1110],"sticker-st2":[604,604],"lucido-blob":[1721,1582],"m036-088":[1200,1600],"m004-017":[1030,1564],"art-circus":[1092,1092],"pathly-booth":[1018,1510],"ai-portrait2":[964,1330],"cigdem-vinyl":[1136,752],"wax-share":[1020,1280],"hack-2":[556,992],"mindful-1":[810,990],"m036-087":[1158,1600],"pathly-social":[1936,1188],"seed-app":[2400,2400],"mk-her-kimse":[1200,1500],"m006-025":[1180,1574],"m006-024":[1656,1092],"seed-people":[2287,1950],"m015-041":[1600,1066],"art-altonale":[1232,1636],"sticker-st6":[604,604],"m036-089":[928,1120],"m004-016":[1066,1600],"lucido-form":[1116,1119],"m027-070":[855,1280],"m001-001":[1066,1600],"pathly-proto":[1732,1228],"mark-colour":[828,819],"hinterhof-wide":[1011,730],"mk-turkodiroma":[1200,1500],"mk-mix-it-up":[1200,1500],"mk-pathlyai":[1200,1500],"m015-042":[1066,1600],"seed-mascot":[990,1200],"niva-logo":[830,788],"sticker-flow":[658,658],"pathly-lamp":[1508,1132],"lucido-ano":[1480,1536],"m033-082":[1195,896],"m019-051":[1066,1600],"art-cube":[1098,1096],"m012-038":[1824,1856],"m034-083":[1168,1600],"m003-010":[1380,1036],"herkimse-wrapped":[632,1126],"art-belonging":[1044,1040],"lucido-station":[1375,768],"lucido-principles":[2400,1350],"m028-072":[1066,1600],"sim-logo":[2400,2361],"seed-pack":[1589,2400],"m013-039":[1600,1019],"m018-048":[1066,1600],"m022-058":[1030,1564],"lucido-cards":[1367,768],"lucido-cover":[2400,1350],"m007-026":[1656,1092],"terras-1":[1202,1668],"m019-052":[1066,1600],"mindful-2":[720,780],"m009-032":[1600,1067],"mix-mascot":[720,820],"mk-lucido":[1200,1500],"sim-banner":[1199,2400],"m016-044":[1066,1600],"m022-059":[1600,1201],"gali-stickers":[1600,1450],"m012-036":[1600,814],"m008-030":[1600,1066],"terras-2":[1104,1546],"pathly-vr":[1302,723],"m034-085":[1108,1600],"m019-054":[1066,1600],"art-progress":[1128,1122],"mk-niva-stock":[1200,1500],"m037-090":[1200,1600],"m033-081":[1193,896],"m004-015":[1066,1600],"ai-field":[950,1214],"m004-021":[1195,896],"m007-027":[1656,1094],"m001-003":[768,1024],"m008-029":[960,1440],"m016-046":[1066,1600],"sim-insta":[1288,1256],"m018-049":[1066,1600],"m034-084":[1080,1350],"pathly-app":[1195,896],"m009-033":[1280,1600],"m027-069":[1600,1066],"art-overwhelm":[1044,1040],"mk-gali-gali":[1200,1500],"hack-4":[540,966],"pathly-cover":[2400,1351],"sticker-st1":[622,622],"seed-board":[2400,1697],"ai-place":[1322,1318],"art-shell":[1114,1110],"cigdem-cover":[1170,1172],"gali-logos":[750,730],"m004-022":[1287,1600],"m011-035":[1600,791],"art-frequency":[2048,1144],"sticker-st4":[626,626],"mindful-stickers":[1175,490],"m037-091":[768,1024],"m019-053":[1066,1600],"mk-mindfulness-stickers":[1200,1500],"mk-yu-lung-mark":[1200,1500],"art-objects":[1300,835],"m021-056":[1600,1201],"wax-art":[1276,1282],"mk-solidarity-in-motion":[1200,1500],"lucido-logo":[1696,384],"turko-1":[1082,1538],"ai-ancestral":[1760,790],"mk-troya-festival":[1200,1500],"m016-045":[1066,1600],"pathly-web":[1335,1634],"mk-seedpuff":[1200,1500],"seed-logo":[1800,1950],"m028-071":[1069,1600],"mix-logo":[720,620],"concept-rocks":[2400,1600],"mix-poster2":[586,596],"m004-013":[1656,1098],"mix-characters":[1290,760],"herkimse-cover":[792,796],"pathly-logo":[1416,834],"mk-hack-the-loop":[1200,1500],"mk-hinterhof":[1200,1500],"mindful-3":[900,840],"sim-logo-white":[2400,2361],"mk-wax-tailor":[1200,1500],"sticker-st3":[616,616],"art-symphony":[1132,1134],"hack-1":[536,1008],"m016-043":[1066,1600],"m004-014":[1600,1452],"m007-028":[1179,1540],"mix-poster1":[586,590],"hinterhof-cd":[1322,1078],"m009-031":[1066,1600],"hack-3":[536,930],"mk-cigdem":[1200,1500],"troya-street":[1360,1400],"m021-057":[1030,1564],"mk-terras-gauda":[1200,1500],"troya-1":[1170,1636],"m012-037":[1600,819],"new/aut-wild":[1100,1100],"new/mandala-print":[1350,1800],"new/yl-spiral-l":[306,498],"new/yl-worn":[1150,1228],"new/sum-photo":[1600,900],"new/sum-dance-a-core":[231,282],"new/aut-m-wild":[178,191],"new/sum-berrak":[364,744],"new/yl-drop":[245,497],"new/yl-spiral-r":[276,447],"new/aut-witch":[1100,886],"new/sum-dance-b-core":[105,331],"new/sim-stacks":[1350,1800],"new/yl-gem":[404,444],"new/aut-m-ghost":[198,153],"new/sum-dance-a-ring":[582,1100],"new/spr-filizlensin":[874,900],"new/mandala-card":[1240,1748],"new/aut-m-witch":[107,191],"new/sum-dance-b-ring":[582,1100],"new/spr-m-koklensin":[394,485],"new/spr-koklensin":[427,900],"new/spr-m-parlasin":[517,515],"new/aut-ghost":[1041,980],"new/yl-trio":[1350,1800],"new/sum-ritim":[813,747],"new/spr-m-filizlensin":[387,601],"new/spr-parlasin":[900,400],"new/sum-dokunan":[536,710],"new/aut-emblem":[704,1100],"new/yl-tag":[870,1710],"new/yl-stand":[1800,1350],"new/ai-rabbit":[834,1128],"new/ai-roots":[785,1063],"new/ai-feather":[1179,1348],"new/ai-plant-head":[1179,1263]};
const P=[
 {id:'evoke',t:'EVOKE Beyond Visible',cat:'Covers',kind:'Artwork & stickers',yr:'2026',cover:'new/aut-emblem',special:'evoke',
  sum:'EVOKE makes intentions something you can touch and see. For each season I draw the artworks and stickers that carry them: suns with eyes, leaves with wings, a dance that never lets go, a ghost wrapped around a crystal ball.',
  meta:[['Role','Digital artist: artwork & sticker design'],['For','EVOKE Beyond Visible'],['Collections','Spring Within You, Summer Light, The Weird in Autumn']],
  link:['Instagram','https://www.instagram.com/evokebeyondvisible'],g:[]},
 {id:'mandala',t:'Mandala: Vessel of Energy',cat:'Branding',kind:'Workshop card',yr:'',cover:'new/mandala-card',special:'mandala',
  sum:'A pocket card for a mandala workshop. The front sets the mood, the back explains what the circles and shapes stand for, and a blank grid gives everyone a place to begin.',
  meta:[['Type','Pocket card for a workshop'],['With','Solidarity in Motion'],['Scope','Card front & back, drawing template']],
  g:[['new/mandala-card','Card front'],['new/mandala-print','Printed cards with the drawing template']]},
 {id:'solidarity-in-motion',t:'Solidarity in Motion',cat:'Branding',yr:'2026',cover:'sim-logo',fit:1,cb:'#F2EDD0',
  sum:'A Hamburg dance community that brings immigrants and anyone feeling isolated together through movement. I built its identity: a logo that dances, a round sticker set, event banners and social content.',
  meta:[['Role','Creative & brand designer'],['Context','EU-approved youth project, Hamburg'],['Scope','Logo · stickers · banner · social media'],['Also','Event planning & community building']],
  link:['Instagram','https://www.instagram.com/solidarity.inmotion'],
  kit:{logo:'sim-logo-white',lname:'Logo · reversed',lbg:'#5A4B9C',fav:{img:'sim-logo'},pal:[['Yellow','#E6C628'],['Green','#92C14B'],['Purple','#5A4B9C'],['Cream','#F2EDD0'],['Sky','#94D7EB']]},
  stickers:['sticker-st2','sticker-st1','sticker-flow','sticker-st3','sticker-st4','sticker-st6'],
  g:[['new/sim-stacks','The sticker set, printed and bundled'],['sim-banner','Event banner'],['sim-insta','Instagram profile and launch posts']]},
 {id:'pathlyai',t:'PathlyAI',cat:'Product',yr:'2026',cover:'pathly-lamp',hero:'pathly-cover',
  sum:'A hybrid career platform: AI does the heavy lifting, human recruiters validate the result. Its signature is the Pulse Lamp, a desk companion that glows green for a job match. Powered by AI, perfected by humans.',
  meta:[['Role','CEO · visual identity & UX with the CPO'],['Team','Hanjoon Jeong, Ana Kurtskhalidze, Smriddhi Gupta'],['Context','Digital Lab project, University of Europe'],['Scope','Brand · website · app · Pulse Lamp · social · VR booth']],
  kit:{logo:'pathly-logo',lbg:'#0E1130',fav:{t:'P',bg:'#0E1130',fg:'#2DD4A7'},url:'pathlyai.com',pal:[['Deep Navy','#0E1130'],['Mint Green','#2DD4A7'],['Indigo','#5B5FE9'],['Cloud White','#FFFFFF']]},
  g:[['pathly-lamp','The Pulse Lamp'],['pathly-web','Landing page: "Let\'s light up your career path"'],['pathly-app','Platform dashboard'],['pathly-social','Social media launch'],['pathly-proto','Pulse Lamp, prototype 1'],['pathly-booth','The team at the booth'],['pathly-vr','VR booth']]},
 {id:'lucido',t:'Lucido · Ano',cat:'Product',yr:'Concept',cover:'lucido-ano',hero:'lucido-cover',
  sum:'Analog well-being. Lucid O is a mindfulness brand; Ano is its experience station. Choose an emotion card, watch sand move with sound, and see chaos settle into geometric order. Identify, embrace, evolve.',
  meta:[['Type','Brand & product concept'],['Mission','Turn complex emotions into physical forms'],['Pillars','Identify · Embrace · Evolve']],
  kit:{logo:'lucido-logo',lbg:'#000000',fav:{ring:1},pal:[['Void','#000000'],['Graphite','#292E2F'],['Mist','#C8CCCC'],['Lagoon','#13C0C4'],['Sand','#AF9A85']]},
  g:[['lucido-ano','Ano, the experience station'],['lucido-station','Emotion card station'],['lucido-cards','"How are you feeling?"'],['lucido-principles','Operating principles of the experience'],['lucido-form','Design element: glass form'],['lucido-blob','Design element: iridescent form']]},
 {id:'seedpuff',t:'SeedPuff',cat:'Product',yr:'Competition',cover:'seed-pack',
  sum:'A circular herbal product that replaces waste with wildflowers: biodegradable, seed-infused filters that can sprout once discarded, and SeedApp, where an eco-buddy raccoon grows with every bloom on a global map.',
  meta:[['Type','Product & brand concept'],['Entry','782610 · Responsible Consumption & Production'],['School','University of Europe for Applied Sciences']],
  kit:{logo:'seed-logo',lbg:'#FFFFFF',fav:{img:'seed-logo'},pal:[['Sprout','#47B342'],['Bark','#C18349'],['Seed','#935121'],['Paper','#DFDDBD']]},
  g:[['seed-board','Competition board'],['seed-app','SeedApp: green impact & eco-buddy'],['seed-mascot','The raccoon mascot'],['seed-people','Community blooms']]},
 {id:'her-kimse',t:'Her Kimse',cat:'Branding',yr:'2025–26',cover:'herkimse-cover',
  sum:'My podcast on philosophy, psychology and art, a space to remind us we are not alone. I produced and hosted it and built its whole visual world, making art both audible and visible.',
  meta:[['Role','Creator, host & designer'],['Scope','Cover · episode graphics · content']],
  link:['Listen on Spotify','https://open.spotify.com/show/6xG0W4FXNTcW8PRqgTN98C'],
  kit:{logo:'herkimse-cover',lbg:'#5089E0',fav:{t:'H',bg:'#5089E0',fg:'#BCF87E'},pal:[['Blue','#5089E0'],['Lime','#BCF87E'],['Ink','#19222C'],['Mist','#E8F3F9']]},
  g:[['herkimse-cover','Podcast cover'],['herkimse-wrapped','Spotify Wrapped: #1 show for 16 fans']]},
 {id:'mix-it-up',t:'Mix It Up',cat:'Branding',yr:'',cover:'mix-poster1',
  sum:'An international community I founded to raise awareness and challenge failing systems through art and compassion. Identity, mascot, products, a podcast series with artists and animated characters for social content.',
  meta:[['Role','Founder, designer & curator'],['Scope','Identity · mascot · posters · motion graphics']],
  kit:{logo:'mix-logo',lbg:'#86DCE7',fav:{t:'m',bg:'#979CE9',fg:'#B0D54A'},pal:[['Lilac','#979CE9'],['Dusk','#76709D'],['Lime','#B0D54A'],['Moss','#97B536'],['Bone','#F7F8F1']]},
  g:[['mix-mascot','Mascot'],['mix-poster1','Event poster: body image in art'],['mix-poster2','Event poster: the healing power of art'],['mix-characters','Characters for animated podcast videos']]},
 {id:'gali-gali',t:'Gali Gali',cat:'Branding',yr:'',cover:'gali-stickers',
  sum:'Logos and order stickers for an Istanbul clothing brand that deconstructs gender norms. Design as more than aesthetics: a tool for liberation.',
  meta:[['Client','Gali Gali, Istanbul'],['Scope','Logo variations · sticker set']],
  kit:{logo:'gali-logos',lbg:'#FFFFFF',fav:{t:'G',bg:'#141410',fg:'#EDC922'},pal:[['Ink','#141410'],['Teal','#23A790'],['Sun','#EDC922'],['Cocoa','#845D48'],['Sky','#88E0E6']]},
  g:[['gali-logos','Logo variations'],['gali-stickers','"Clothing has no gender" sticker set']]},
 {id:'hack-the-loop',t:'Hack the Loop',cat:'Branding',yr:'',cover:'hack-4',
  sum:'Print-ready assets for an Istanbul community making the gaming industry more inclusive and liberating for women and LGBTQ+ creators.',
  meta:[['Role','Community member & designer'],['Scope','Print · flyers · visual content']],
  kit:{pal:[['Lavender','#C196D4'],['Haze','#DFD7F2'],['Butter','#EEE39A'],['Plum','#935D8C'],['Mint','#6DBF75']]},
  g:[['hack-1','Poster'],['hack-2','Flyer'],['hack-3','Flyer, back'],['hack-4','Poster']]},
 {id:'niva-stock',t:'Niva Stock',cat:'Branding',yr:'',cover:'niva-logo',fit:2,cb:'#4E6154',
  sum:'A friendly, memorable mark for a marketplace account of editable stock assets, made to stand out in a crowded field.',
  meta:[['Type','Logo & identity'],['Use','Marketplace profile, previews']],
  kit:{logo:'niva-logo',lbg:'#4E6154',fav:{t:'N',bg:'#4E6154',fg:'#C9D9A1'},pal:[['Forest','#4E6154'],['Sage','#93B892'],['Pale lime','#C9D9A1'],['White','#FAFCFA']]},
  g:[]},
 {id:'yu-lung-mark',t:'Yu Lung — personal mark',cat:'Branding',yr:'',cover:'mark-colour',cb:'#FDF6E6',
  sum:'My own signature, drawn from the whiskers of the Yu-Lung, the jade dragon. A polished jade stone in a copper ring, in natural tones. It is also this site\'s favicon.',
  meta:[['Type','Personal branding'],['Idea','Tradition meets a clean, flowing modern line']],
  kit:{logo:'mark-colour',lbg:'#FDF6E6',fav:{img:'mark-colour'},pal:[['Jade dark','#1F3926'],['Jade','#3F8961'],['Clay','#C48354'],['Shell','#FAF5E5']]},
  g:[]},
 {id:'turkodiroma',t:'Turkodiroma tour poster',cat:'Posters',yr:'',cover:'turko-2',
  sum:'A concert tour poster for the "subconscious pop" group Turkodiroma, whose mission to say the unsaid echoes my own. Their psychological sound becomes a circus of characters.',
  meta:[['Client','Turkodiroma'],['Use','Tour dates & social media']],
  kit:{pal:[['Sky','#8BC8DF'],['Field','#2F8545'],['Lake','#36859E'],['Sand','#E8CE98'],['Earth','#463329']]},
  g:[['turko-2','Key visual'],['turko-1','Tour dates poster']]},
 {id:'terras-gauda',t:'Terras Gauda',cat:'Posters',yr:'',cover:'terras-2',
  sum:'For the Terras Gauda poster competition: the balance between minimalism and intricate detail, reading the house\'s deep-rooted heritage through a modern lens.',
  meta:[['Type','Poster competition entry']],
  kit:{pal:[['Rust','#C95926'],['Vine','#679F4E'],['Slate','#536798'],['Wine','#F4E19C']]},
  g:[['terras-2','Poster, orange'],['terras-1','Poster, green']]},
 {id:'troya-festival',t:'63rd Troya Festival',cat:'Posters',yr:'2026',cover:'troya-1',
  sum:'Lifting Troy out of the shadows of war into peace and art: the Trojan horse redrawn as a graceful figure in Çanakkale\'s famous ceramic patterns.',
  meta:[['Type','Festival poster'],['Event','9–13 August 2026, Çanakkale']],
  kit:{pal:[['Honey','#F8DC7F'],['Sun','#ECAD08'],['Aegean','#98C9C5'],['Iznik blue','#275288']]},
  g:[['troya-1','Poster'],['troya-street','In the street']]},
 {id:'hinterhof',t:'Hinterhof',cat:'Covers',yr:'',cover:'hinterhof-cd',fit:2,cb:'#1B2236',
  sum:'Cover art for an electronic music release about confronting the past, letting go and the painful process of release.',
  meta:[['Type','Album cover']],
  kit:{pal:[['Night','#10161E'],['Dusk','#212C4A'],['Moss','#44360C'],['Olive','#796D14'],['Bone','#F4F4F1']]},
  g:[['hinterhof-cd','CD packaging'],['hinterhof-wide','Wide artwork']]},
 {id:'cigdem',t:'Çiğdem',cat:'Covers',yr:'',cover:'cigdem-cover',
  sum:'Cover for an Izmir-based hip-hop artist: old-school simplicity around the city\'s iconic çiğdem (sunflower seed) culture.',
  meta:[['Type','Single cover']],
  kit:{pal:[['Paper','#E9E7AF'],['Bowl','#4994A3'],['Husk','#9AA46B'],['Ink','#252716']]},
  g:[['cigdem-cover','Cover'],['cigdem-vinyl','Vinyl mock-up']]},
 {id:'wax-tailor',t:'Wax Tailor tribute',cat:'Covers',yr:'',cover:'wax-art',
  sum:'A tribute to Wax Tailor\'s cinematic trip-hop: layered textures and a cassette tape, the way he samples sounds into new worlds. He shared it himself.',
  meta:[['Type','Illustration']],
  kit:{pal:[['Olive','#555635'],['Coffee','#211910'],['Skin','#EDD0B1'],['Brass','#C1A266'],['Sage','#5A7A5B']]},
  g:[['wax-art','Illustration'],['wax-share','Shared by Wax Tailor']]},
 {id:'mindfulness-stickers',t:'Motivation & mindfulness',cat:'Covers',yr:'',cover:'mindful-2',
  sum:'A series of illustrations and stickers as gentle reminders for daily life: enjoy little things, be thankful for Mother Nature, go on a journey.',
  meta:[['Type','Illustration · sticker series']],
  kit:{pal:[['Leaf','#79D981'],['Sky','#88DEE6'],['Denim','#6F809D'],['Lilac grey','#B2A8B1']]},
  g:[['mindful-1','Go on a journey'],['mindful-2','Be thankful for Mother Nature'],['mindful-3','Enjoy little things'],['mindful-stickers','The series together']]}
];
const CATS=[['All','all'],['Branding','Branding'],['Product','Product'],['Posters','Posters'],['Covers & illustration','Covers']];
const CATNAME={Branding:'Brand identity',Product:'Product & brand',Posters:'Poster',Covers:'Cover art & illustration'};

/* ---------- data: modelling ---------- */
const CH=[
 ['Berlin, in lace','plaid + lace, forever','Campaign · Colocynth SS25 "Stem be flexible" · Berlin, June 2025',['m004-013','m006-024','m006-025','m007-026','m007-027','m007-028','m008-029','m008-030','m009-031','m009-032','m009-033']],
 ['Istanbul, at full stretch','golden hour on the Golden Horn','Campaign · Gali Gali designer clothing · Galata, Istanbul',['m004-014','m011-035','m012-036','m012-037','m012-038','m013-039']],
 ['Salt, stone & cactus','balance is a pose too','Movement · barefoot on the rocks, gold chain, freckles & wind',['concept-rocks','m004-015','m015-041','m015-042','m016-043','m016-044','m016-045','m016-046']],
 ['Into the tide','the sky did its part','Water · sea, sand & a brewing sky',['m004-016','m018-048','m018-049','m018-050','m019-051','m019-052','m019-053','m019-054']],
 ['Wind & paisley','the scarf did the work','Outdoors · hilltop, ocean below',['m004-017','m021-056','m021-057','m022-058','m022-059']],
 ['Beads & green light','dripping in beads','Mood · beaded headpiece, green walls, lights low',['m004-019','m027-069','m027-070','m028-071','m028-072']],
 ['Characters','yes, the ears are fake','Play · mime, elf, houseplant',['m004-021','m033-081','m033-082','m034-083','m034-084','m034-085']],
 ['Lights on, lights off','blue liner era','Studio & after dark · bathtub, fisheye, star clips',['m004-022','m036-087','m036-088','m036-089','m037-090','m037-091']]
];
const DIGI=['m001-001','m001-003','m003-010'];
const ST=[['Height',166,'h'],['Bust',77],['Waist',68],['Hips',87],['Size','XS / S'],['Hair','Brown & blonde'],['Eyes','Brown'],['Tattoos','Yes']];

/* ---------- data: other ---------- */
const ART=[
 ['art-frequency','Children of Frequency','Altonale Kunst 2025, Hamburg, theme "Resonance". Faces traded for machines; the sphere at the centre is the shared beat.'],
 ['art-shell','Bearer of the Shell','The turtle walks humanity\'s railway tracks at its own pace. Wisdom belongs to those who walk slowly.'],
 ['art-altonale','On show, Altonale 2025','Exhibited in the window of a Hi-Fi store.'],
 ['art-cube','Collective order','Figures struggle to align giant cubes: the work of building something together.'],
 ['art-becoming','Becoming','Sharp geometric shifts for an identity still under construction.'],
 ['art-circus','The stage','Living your truth under the piercing gaze of outsiders.'],
 ['art-symphony','Collective symphony','Life as a dance around one instrument, each of us playing a different part.'],
 ['art-belonging','Belonging','Waves and foliage mirror the figures: part of nature\'s flow, not separate from it.'],
 ['art-progress','Two worlds','The cold machinery of "progress" against the last fragile remnants of nature.'],
 ['art-overwhelm','Overwhelm','A labyrinth of red texture and watching eyes: anxiety made visible.'],
 ['art-objects','Painted objects','A ukulele, a drum and a canvas given a soul, a history and a unique identity.']
];
const AI=[
 ['new/ai-rabbit','The giant rabbit','A quiet portrait in an open field, with a black rabbit nearly as big as the chair.'],
 ['new/ai-roots','Roots','Blue and copper dreadlocks spread through the grass like roots.'],
 ['new/ai-feather','Feather light','Feathered lashes, warm skin and a sky full of soft light.'],
 ['new/ai-plant-head','Head in the leaves','A self-portrait in two parts: the plant sits, the face watches.'],
 ['ai-place','The Place','You are where you belong: past and future meet in a gilded mirror.'],
 ['ai-ancestral','Ancestral Echoes','My own photograph blended with a dreamscape of ancestral masks.'],
 ['ai-portrait2','Energy portrait','The hidden light in someone\'s eyes, projected outward.'],
 ['ai-field','Dreamscape','AI-deepened colour and texture for a surreal yet familiar landscape.']
];
const OL=[
 ['Her Kimse podcast','Philosophy, psychology and art; concept, research, audio and branding.','Spotify ↗','https://open.spotify.com/show/6xG0W4FXNTcW8PRqgTN98C'],
 ['Evoke Beyond Visible','Digital artist: seasonal artworks and stickers, print-ready designs, charms and keychains.','Instagram ↗','https://www.instagram.com/evokebeyondvisible'],
 ['Solidarity in Motion','Graphic designer and volunteer in a Hamburg dance community that brings people together through movement.','Instagram ↗','https://www.instagram.com/solidarity.inmotion']
];


/* ---------- data: EVOKE, season by season ---------- */
const SEASONS=[
 {id:'spring',t:'Spring Within You',note:'Growing from the inside out: to shine, to sprout, to take root.',bg:['#3b1b52','#1d5b4a','#0d1533'],
  items:[['new/spr-parlasin','Let It Shine','Sun, light and eye'],['new/spr-filizlensin','Let It Sprout','Sprout, spiral and flow'],['new/spr-koklensin','Let It Take Root','Root, balance and leaf']],
  minis:['new/spr-m-parlasin','new/spr-m-filizlensin','new/spr-m-koklensin']},
 {id:'summer',t:'Summer Light',note:'Clear, moving in rhythm, close enough to touch.',bg:['#1b6b86','#b4584f','#2a2a63'],
  items:[['new/sum-berrak','Clear',''],['new/sum-ritim','Flowing in Rhythm',''],['new/sum-dokunan','Moments That Touch','']],minis:[],dance:1,photo:['new/sum-photo','The stickers in their summer packs']},
 {id:'autumn',t:'The Weird in Autumn',note:'Wild, ghost and witch.',bg:['#5a1836','#33106e','#1a1140'],
  items:[['new/aut-wild','Appetite Within','Wild'],['new/aut-ghost','Free from Every Gaze','Ghost'],['new/aut-witch','The Magic Is Mine','Witch']],
  minis:['new/aut-m-wild','new/aut-m-ghost','new/aut-m-witch'],lead:['new/aut-emblem','Collection emblem']}
];
/* ---------- data: the game (in oyun/) ----------
   Characters: [picture, name, short line under the tile, longer line in the viewer]. Each needs img/game/<x>.webp and a design sheet <x>-sheet.webp. */
const GAME=[
 ['filiz','Filiz','The hero. A sprout with two leaves who wakes up in the mist.','“Filiz” means sprout in Turkish. A clay-coloured body, two leaves for a face and a stone to carry.'],
 ['radio','Radio Head','Looking for a song, and for someone to listen with.','A copper radio on two short legs. The little display changes as you go.'],
 ['clock','The Clock','Late, always late. For what?','Running with spinning hands, and what happens when they slow down.'],
 ['lamp','The Lantern','Shines so brightly that nobody can see its face.','At full glare, and turned down low.'],
 ['seed','The Seed','Holds the thread that leads you back.','A ball of red yarn, passed from hand to hand.'],
 ['key','The Key','Carries every key. None of them fits.','A keyhole for a face. The keys can stay on the ground, too.'],
 ['cloud','The Cloud','Holds on to a kite: “If I let go, it leaves.”','Holding on, and letting go.'],
 ['mercan','Mercan','Collects stones. They might come in handy one day.','“Mercan” means coral in Turkish. Branches for hair, both arms full of stones.'],
 ['bowl','The Bowl','Empty hands? It will hold them for you.','Always open, and a little warmer when someone takes its hand.'],
 ['shy','The Shy One','Says it cannot dance.','Hiding under a leaf, and standing tall.'],
 ['mask','The Masked One','“If I look like them, they will love me.”','With the mask, and without it.'],
 ['moon','The Moon','Sweeps away every wrong step.','With the broom, and with the flowers that grow when it rests.'],
 ['tek','The Map-maker','A one-eyed rabbit who drew your map.','What is on the map? You will have to play to find out.']
];
const SHOTS=[
 ['game/shot-gate','At the gate','“Someone little got lost behind the gate.” Take the thread, or go without it?'],
 ['game/shot-river','By the river','“If I let go, it leaves.” Let go, or hold on tight?'],
 ['game/shot-dance','Before the dance','“I don\'t know how to dance.” Call the shy one over, or leave the choice to them?'],
 ['game/shot-film','The opening film','“Everyone who set out carried something with them.”']
];
/* ---------- data: Yu Lung Art, handmade ---------- */
const HAND=[
 {n:'new/yl-spiral-l',t:'Spiral keychain',cord:'ring',s:.78,full:'new/yl-trio'},
 {n:'new/yl-gem',t:'Pendant with a blue stone',cord:'cord',s:1,full:'new/yl-worn'},
 {n:'new/yl-drop',t:'Drop pendant',cord:'cord',s:.74,full:'new/yl-trio'},
 {n:'new/yl-spiral-r',t:'Spiral keychain',cord:'ring',s:.74,full:'new/yl-trio'}
];
const HANDPIC=[['new/yl-stand','Yu Lung Art stand','Necklaces, keychains, stickers and prints, laid out on one table.'],['new/yl-worn','Pendant with a blue stone','Handmade, worn.'],['new/yl-trio','Drop pendant and two spirals','Handmade.'],['new/yl-tag','Turtle keychain','The turtle from "Bearer of the Shell", now small enough for your keys.']];
