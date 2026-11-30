// Offline lookup data. The species list and character mappings were adapted from PKHeX (GPL-3.0).
// See README.md for the game data references.

const speciesNames = [
  "", "Bulbasaur", "Ivysaur", "Venusaur", "Charmander", "Charmeleon", "Charizard", "Squirtle", "Wartortle", "Blastoise", "Caterpie", "Metapod",
  "Butterfree", "Weedle", "Kakuna", "Beedrill", "Pidgey", "Pidgeotto", "Pidgeot", "Rattata", "Raticate", "Spearow", "Fearow", "Ekans",
  "Arbok", "Pikachu", "Raichu", "Sandshrew", "Sandslash", "Nidoran♀", "Nidorina", "Nidoqueen", "Nidoran♂", "Nidorino", "Nidoking", "Clefairy",
  "Clefable", "Vulpix", "Ninetales", "Jigglypuff", "Wigglytuff", "Zubat", "Golbat", "Oddish", "Gloom", "Vileplume", "Paras", "Parasect",
  "Venonat", "Venomoth", "Diglett", "Dugtrio", "Meowth", "Persian", "Psyduck", "Golduck", "Mankey", "Primeape", "Growlithe", "Arcanine",
  "Poliwag", "Poliwhirl", "Poliwrath", "Abra", "Kadabra", "Alakazam", "Machop", "Machoke", "Machamp", "Bellsprout", "Weepinbell", "Victreebel",
  "Tentacool", "Tentacruel", "Geodude", "Graveler", "Golem", "Ponyta", "Rapidash", "Slowpoke", "Slowbro", "Magnemite", "Magneton", "Farfetch’d",
  "Doduo", "Dodrio", "Seel", "Dewgong", "Grimer", "Muk", "Shellder", "Cloyster", "Gastly", "Haunter", "Gengar", "Onix",
  "Drowzee", "Hypno", "Krabby", "Kingler", "Voltorb", "Electrode", "Exeggcute", "Exeggutor", "Cubone", "Marowak", "Hitmonlee", "Hitmonchan",
  "Lickitung", "Koffing", "Weezing", "Rhyhorn", "Rhydon", "Chansey", "Tangela", "Kangaskhan", "Horsea", "Seadra", "Goldeen", "Seaking",
  "Staryu", "Starmie", "Mr. Mime", "Scyther", "Jynx", "Electabuzz", "Magmar", "Pinsir", "Tauros", "Magikarp", "Gyarados", "Lapras",
  "Ditto", "Eevee", "Vaporeon", "Jolteon", "Flareon", "Porygon", "Omanyte", "Omastar", "Kabuto", "Kabutops", "Aerodactyl", "Snorlax",
  "Articuno", "Zapdos", "Moltres", "Dratini", "Dragonair", "Dragonite", "Mewtwo", "Mew", "Chikorita", "Bayleef", "Meganium", "Cyndaquil",
  "Quilava", "Typhlosion", "Totodile", "Croconaw", "Feraligatr", "Sentret", "Furret", "Hoothoot", "Noctowl", "Ledyba", "Ledian", "Spinarak",
  "Ariados", "Crobat", "Chinchou", "Lanturn", "Pichu", "Cleffa", "Igglybuff", "Togepi", "Togetic", "Natu", "Xatu", "Mareep",
  "Flaaffy", "Ampharos", "Bellossom", "Marill", "Azumarill", "Sudowoodo", "Politoed", "Hoppip", "Skiploom", "Jumpluff", "Aipom", "Sunkern",
  "Sunflora", "Yanma", "Wooper", "Quagsire", "Espeon", "Umbreon", "Murkrow", "Slowking", "Misdreavus", "Unown", "Wobbuffet", "Girafarig",
  "Pineco", "Forretress", "Dunsparce", "Gligar", "Steelix", "Snubbull", "Granbull", "Qwilfish", "Scizor", "Shuckle", "Heracross", "Sneasel",
  "Teddiursa", "Ursaring", "Slugma", "Magcargo", "Swinub", "Piloswine", "Corsola", "Remoraid", "Octillery", "Delibird", "Mantine", "Skarmory",
  "Houndour", "Houndoom", "Kingdra", "Phanpy", "Donphan", "Porygon2", "Stantler", "Smeargle", "Tyrogue", "Hitmontop", "Smoochum", "Elekid",
  "Magby", "Miltank", "Blissey", "Raikou", "Entei", "Suicune", "Larvitar", "Pupitar", "Tyranitar", "Lugia", "Ho-Oh", "Celebi",
  "Treecko", "Grovyle", "Sceptile", "Torchic", "Combusken", "Blaziken", "Mudkip", "Marshtomp", "Swampert", "Poochyena", "Mightyena", "Zigzagoon",
  "Linoone", "Wurmple", "Silcoon", "Beautifly", "Cascoon", "Dustox", "Lotad", "Lombre", "Ludicolo", "Seedot", "Nuzleaf", "Shiftry",
  "Taillow", "Swellow", "Wingull", "Pelipper", "Ralts", "Kirlia", "Gardevoir", "Surskit", "Masquerain", "Shroomish", "Breloom", "Slakoth",
  "Vigoroth", "Slaking", "Nincada", "Ninjask", "Shedinja", "Whismur", "Loudred", "Exploud", "Makuhita", "Hariyama", "Azurill", "Nosepass",
  "Skitty", "Delcatty", "Sableye", "Mawile", "Aron", "Lairon", "Aggron", "Meditite", "Medicham", "Electrike", "Manectric", "Plusle",
  "Minun", "Volbeat", "Illumise", "Roselia", "Gulpin", "Swalot", "Carvanha", "Sharpedo", "Wailmer", "Wailord", "Numel", "Camerupt",
  "Torkoal", "Spoink", "Grumpig", "Spinda", "Trapinch", "Vibrava", "Flygon", "Cacnea", "Cacturne", "Swablu", "Altaria", "Zangoose",
  "Seviper", "Lunatone", "Solrock", "Barboach", "Whiscash", "Corphish", "Crawdaunt", "Baltoy", "Claydol", "Lileep", "Cradily", "Anorith",
  "Armaldo", "Feebas", "Milotic", "Castform", "Kecleon", "Shuppet", "Banette", "Duskull", "Dusclops", "Tropius", "Chimecho", "Absol",
  "Wynaut", "Snorunt", "Glalie", "Spheal", "Sealeo", "Walrein", "Clamperl", "Huntail", "Gorebyss", "Relicanth", "Luvdisc", "Bagon",
  "Shelgon", "Salamence", "Beldum", "Metang", "Metagross", "Regirock", "Regice", "Registeel", "Latias", "Latios", "Kyogre", "Groudon",
  "Rayquaza", "Jirachi", "Deoxys"
];

const internalSpecies = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
  12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
  24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35,
  36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
  48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59,
  60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71,
  72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83,
  84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95,
  96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107,
  108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119,
  120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131,
  132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143,
  144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155,
  156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167,
  168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179,
  180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191,
  192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203,
  204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215,
  216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227,
  228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239,
  240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251,
  null, null, null, null, null, null, null, null, null, null, null, null,
  null, null, null, null, null, null, null, null, null, null, null, null,
  null, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262,
  263, 264, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274,
  275, 290, 291, 292, 276, 277, 285, 286, 327, 278, 279, 283,
  284, 320, 321, 300, 301, 352, 343, 344, 299, 324, 302, 339,
  340, 370, 341, 342, 349, 350, 318, 319, 328, 329, 330, 296,
  297, 309, 310, 322, 323, 363, 364, 365, 331, 332, 361, 362,
  337, 338, 298, 325, 326, 311, 312, 303, 307, 308, 333, 334,
  360, 355, 356, 315, 287, 288, 289, 316, 317, 357, 293, 294,
  295, 366, 367, 368, 359, 353, 354, 336, 335, 369, 304, 305,
  306, 351, 313, 314, 345, 346, 347, 348, 280, 281, 282, 371,
  372, 373, 374, 375, 376, 377, 378, 379, 382, 383, 384, 380,
  381, 385, 386, 358
];

const hoennDex = [
  252, 253, 254, 255, 256, 257, 258, 259, 260, 261, 262, 263,
  264, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275,
  276, 277, 278, 279, 280, 281, 282, 283, 284, 285, 286, 287,
  288, 289, 63, 64, 65, 290, 291, 292, 293, 294, 295, 296,
  297, 118, 119, 129, 130, 298, 183, 184, 74, 75, 76, 299,
  300, 301, 41, 42, 169, 72, 73, 302, 303, 304, 305, 306,
  66, 67, 68, 307, 308, 309, 310, 311, 312, 81, 82, 100,
  101, 313, 314, 43, 44, 45, 182, 84, 85, 315, 316, 317,
  318, 319, 320, 321, 322, 323, 218, 219, 324, 88, 89, 109,
  110, 325, 326, 27, 28, 327, 227, 328, 329, 330, 331, 332,
  333, 334, 335, 336, 337, 338, 339, 340, 341, 342, 343, 344,
  345, 346, 347, 348, 174, 39, 40, 349, 350, 351, 120, 121,
  352, 353, 354, 355, 356, 357, 358, 359, 37, 38, 172, 25,
  26, 54, 55, 360, 202, 177, 178, 203, 231, 232, 127, 214,
  111, 112, 361, 362, 363, 364, 365, 366, 367, 368, 369, 222,
  170, 171, 370, 116, 117, 230, 371, 372, 373, 374, 375, 376,
  377, 378, 379, 380, 381, 382, 383, 384, 385, 386
];

const easyChat = [
  null,
  ["I CHOOSE YOU","GOTCHA","TRADE","SAPPHIRE","EVOLVE","ENCYCLOPEDIA","NATURE","CENTER","EGG","LINK","SP. ABILITY","TRAINER","VERSION","POKéNAV","POKéMON","GET","POKéDEX","RUBY","LEVEL","RED","GREEN","BAG","FLAME","GOLD","LEAF","SILVER","EMERALD"],
  ["DARK","STENCH","THICK FAT","RAIN DISH","DRIZZLE","ARENA TRAP","INTIMIDATE","ROCK HEAD","COLOR","ALT. COLOR","ROCK","BEAUTIFUL","BEAUTY","AIR LOCK","PSYCHIC","HYPER CUTTER","FIGHTING","SHADOW TAG","SMART","SMARTNESS","SPEED BOOST","COOL","COOLNESS","BATTLE ARMOR","CUTE","CUTENESS","STURDY","SUCTION CUPS","GRASS","CLEAR BODY","TORRENT","GHOST","ICE","GUTS","ROUGH SKIN","SHELL ARMOR","NATURAL CURE","DAMP","GROUND","LIMBER","MAGNET PULL","WHITE SMOKE","SYNCHRONIZE","OVERGROW","SWIFT SWIM","SAND STREAM","SAND VEIL","KEEN EYE","INNER FOCUS","STATIC","TYPE","TOUGH","TOUGHNESS","SHED SKIN","HUGE POWER","VOLT ABSORB","WATER ABSORB","ELECTRIC","FORECAST","SERENE GRACE","POISON","POISON POINT","DRAGON","TRACE","OBLIVIOUS","TRUANT","RUN AWAY","STICKY HOLD","CLOUD NINE","NORMAL","STEEL","ILLUMINATE","EARLY BIRD","HUSTLE","SHINE","FLYING","DROUGHT","LIGHTNINGROD","COMPOUNDEYES","MARVEL SCALE","WONDER GUARD","INSOMNIA","LEVITATE","PLUS","PRESSURE","LIQUID OOZE","COLOR CHANGE","SOUNDPROOF","EFFECT SPORE","{PK}RS","FIRE","FLAME BODY","MINUS","OWN TEMPO","MAGMA ARMOR","WATER","WATER VEIL","BUG","SWARM","CUTE CHARM","IMMUNITY","BLAZE","PICKUP","PATTERN","FLASH FIRE","VITAL SPIRIT","CHLOROPHYLL","PURE POWER","SHIELD DUST"],
  ["MATCH UP","GO","NO. 1","DECIDE","LET ME WIN","WINS","WIN","WON","IF I WIN","WHEN I WIN","CAN'T WIN","CAN WIN","NO MATCH","SPIRIT","DECIDED","TRUMP CARD","TAKE THAT","COME ON","ATTACK","SURRENDER","GUTSY","TALENT","STRATEGY","SMITE","MATCH","VICTORY","OFFENSIVE","SENSE","VERSUS","FIGHTS","POWER","CHALLENGE","STRONG","TOO STRONG","GO EASY","FOE","GENIUS","LEGEND","ESCAPE","AIM","BATTLE","FIGHT","RESUSCITATE","POINTS","SERIOUS","GIVE UP","LOSS","IF I LOSE","LOST","LOSE","GUARD","PARTNER","REJECT","ACCEPT","INVINCIBLE","RECEIVED","EASY","WEAK","TOO WEAK","PUSHOVER","LEADER","RULE","MOVE"],
  ["THANKS","YES","HERE GOES","HERE I COME","HERE IT IS","YEAH","WELCOME","OI","HOW DO","CONGRATS","GIVE ME","SORRY","APOLOGIZE","FORGIVE","HEY, THERE","HELLO","GOOD-BYE","THANK YOU","I'VE ARRIVED","PARDON","EXCUSE","SEE YA","EXCUSE ME","WELL, THEN","GO AHEAD","APPRECIATE","HEY?","WHAT'S UP?","HUH?","NO","HI","YEAH, YEAH","BYE-BYE","MEET YOU","HEY","SMELL","LISTENING","HOO-HAH","YAHOO","YO","COME OVER","COUNT ON"],
  ["OPPONENT","I","YOU","YOURS","SON","YOUR","YOU'RE","YOU'VE","MOTHER","GRANDFATHER","UNCLE","FATHER","BOY","ADULT","BROTHER","SISTER","GRANDMOTHER","AUNT","PARENT","MAN","ME","GIRL","BABE","FAMILY","HER","HIM","HE","PLACE","DAUGHTER","HIS","HE'S","AREN'T","SIBLINGS","KID","CHILDREN","MR.","MRS.","MYSELF","I WAS","TO ME","MY","I AM","I'VE","WHO","SOMEONE","WHO WAS","TO WHOM","WHOSE","WHO IS","IT'S","LADY","FRIEND","ALLY","PERSON","DUDE","THEY","THEY WERE","TO THEM","THEIR","THEY'RE","THEY'VE","WE","BEEN","TO US","OUR","WE'RE","RIVAL","WE'VE","WOMAN","SHE","SHE WAS","TO HER","HERS","SHE IS","SOME"],
  ["!","!!","?!","?","…","…!","………","-","- - -","UH-OH","WAAAH","AHAHA","OH?","NOPE","URGH","HMM","WHOAH","WROOOAAR!","WOW","GIGGLE","SIGH","UNBELIEVABLE","CRIES","AGREE","EH?","CRY","EHEHE","OI, OI, OI","OH, YEAH","OH","OOPS","SHOCKED","EEK","GRAAAH","GWAHAHAHA","WAY","TCH","HEHE","HAH","YUP","HAHAHA","AIYEEH","HIYAH","FUFUFU","LOL","SNORT","HUMPH","HEHEHE","HEH","HOHOHO","UH-HUH","OH, DEAR","ARRGH","MUFUFU","MMM","OH-KAY","OKAY","LALALA","YAY","AWW","WOWEE","GWAH","WAHAHAHA"],
  ["LISTEN","NOT VERY","MEAN","LIE","LAY","RECOMMEND","NITWIT","QUITE","FROM","FEELING","BUT","HOWEVER","CASE","THE","MISS","HOW","HIT","ENOUGH","A LOT","A LITTLE","ABSOLUTELY","AND","ONLY","AROUND","PROBABLY","IF","VERY","A TINY BIT","WILD","THAT'S","JUST","EVEN SO,","MUST BE","NATURALLY","FOR NOW,","UNDERSTOOD","JOKING","READY","SOMETHING","SOMEHOW","ALTHOUGH","ALSO","PERFECT","AS MUCH AS","REALLY","TRULY","SERIOUSLY","TOTALLY","UNTIL","AS IF","MOOD","RATHER","AWFULLY","MODE","MORE","TOO LATE","FINALLY","ANY","INSTEAD","FANTASTIC"],
  ["WILL","WILL BE HERE","OR","TIMES","WONDER","IS IT?","BE","GIMME","COULD","LIKELY TO","WOULD","IS","ISN'T IT?","LET'S","OTHER","ARE","WAS","WERE","THOSE","ISN'T","WON'T","CAN'T","CAN","DON'T","DO","DOES","WHOM","WHICH","WASN'T","WEREN'T","HAVE","HAVEN'T","A","AN","NOT","THERE","OK?","SO","MAYBE","ABOUT","OVER","IT","ALL","FOR","ON","OFF","AS","TO","WITH","BETTER","EVER","SINCE","OF","BELONGS TO","AT","IN","OUT","TOO","LIKE","DID","DIDN'T","DOESN'T","WITHOUT","AFTER","BEFORE","WHILE","THAN","ONCE","ANYWHERE"],
  ["MEET","PLAY","HURRIED","GOES","GIDDY","HAPPY","HAPPINESS","EXCITE","IMPORTANT","FUNNY","GOT","GO HOME","DISAPPOINTED","DISAPPOINTS","SAD","TRY","TRIES","HEARS","THINK","HEAR","WANTS","MISHEARD","DISLIKE","ANGRY","ANGER","SCARY","LONESOME","DISAPPOINT","JOY","GETS","NEVER","DARN","DOWNCAST","INCREDIBLE","LIKES","DISLIKES","BORING","CARE","CARES","ALL RIGHT","ADORE","DISASTER","ENJOY","ENJOYS","EAT","LACKING","BAD","HARD","TERRIBLE","SHOULD","NICE","DRINK","SURPRISE","FEAR","WANT","WAIT","SATISFIED","SEE","RARE","NEGATIVE","DONE","DANGER","DEFEATED","BEAT","GREAT","ROMANTIC","QUESTION","UNDERSTAND","UNDERSTANDS"],
  ["HOT","EXISTS","EXCESS","APPROVED","HAS","GOOD","LESS","MOMENTUM","GOING","WEIRD","BUSY","TOGETHER","FULL","ABSENT","BEING","NEED","TASTY","SKILLED","NOISY","BIG","LATE","CLOSE","DOCILE","AMUSING","ENTERTAINING","PERFECTION","PRETTY","HEALTHY","EXCELLENT","UPSIDE DOWN","COLD","REFRESHING","UNAVOIDABLE","MUCH","OVERWHELMING","FABULOUS","ELSE","EXPENSIVE","CORRECT","IMPOSSIBLE","SMALL","DIFFERENT","TIRED","SKILL","TOP","NON-STOP","PREPOSTEROUS","NONE","NOTHING","NATURAL","BECOMES","LUKEWARM","FAST","LOW","AWFUL","ALONE","BORED","SECRET","MYSTERY","LACKS","BEST","LOUSY","MISTAKE","KIND","WELL","WEAKENED","SIMPLE","SEEMS","BADLY"],
  ["MEETS","CONCEDE","GIVE","GIVES","PLAYED","PLAYS","COLLECT","WALKING","WALKS","SAYS","WENT","SAID","WAKE UP","WAKES UP","ANGERS","TEACH","TEACHES","PLEASE","LEARN","CHANGE","STORY","TRUST","LAVISH","LISTENS","HEARING","TRAINS","CHOOSE","COME","CAME","SEARCH","MAKE","CAUSE","KNOW","KNOWS","REFUSE","STORES","BRAG","IGNORANT","THINKS","BELIEVE","SLIDE","EATS","USE","USES","USING","COULDN'T","CAPABLE","DISAPPEAR","APPEAR","THROW","WORRY","SLEPT","SLEEP","RELEASE","DRINKS","RUNS","RUN","WORKS","WORKING","TALKING","TALK","SINK","SMACK","PRETEND","PRAISE","OVERDO","SHOW","LOOKS","SEES","SEEK","OWN","TAKE","ALLOW","FORGET","FORGETS","APPEARS","FAINT","FAINTED"],
  ["CHORES","HOME","MONEY","ALLOWANCE","BATH","CONVERSATION","SCHOOL","COMMEMORATE","HABIT","GROUP","WORD","STORE","SERVICE","WORK","SYSTEM","TRAIN","CLASS","LESSONS","INFORMATION","LIVING","TEACHER","TOURNAMENT","LETTER","EVENT","DIGITAL","TEST","DEPT. STORE","TELEVISION","PHONE","ITEM","NAME","NEWS","POPULAR","PARTY","STUDY","MACHINE","MAIL","MESSAGE","PROMISE","DREAM","KINDERGARTEN","LIFE","RADIO","RENTAL","WORLD"],
  ["IDOL","ANIME","SONG","MOVIE","SWEETS","CHAT","CHILD'S PLAY","TOYS","MUSIC","CARDS","SHOPPING","CAMERA","VIEWING","SPECTATOR","GOURMET","GAME","RPG","COLLECTION","COMPLETE","MAGAZINE","WALK","BIKE","HOBBY","SPORTS","SOFTWARE","SONGS","DIET","TREASURE","TRAVEL","DANCE","CHANNEL","MAKING","FISHING","DATE","DESIGN","LOCOMOTIVE","PLUSH DOLL","PC","FLOWERS","HERO","NAP","HEROINE","FASHION","ADVENTURE","BOARD","BALL","BOOK","FESTIVAL","COMICS","HOLIDAY","PLANS","TRENDY","VACATION","LOOK"],
  ["FALL","MORNING","TOMORROW","LAST","DAY","SOMETIME","ALWAYS","CURRENT","FOREVER","DAYS","END","TUESDAY","YESTERDAY","TODAY","FRIDAY","MONDAY","LATER","EARLIER","ANOTHER","TIME","FINISH","WEDNESDAY","SOON","START","MONTH","STOP","NOW","FINAL","NEXT","AGE","SATURDAY","SUMMER","SUNDAY","BEGINNING","SPRING","DAYTIME","WINTER","DAILY","OLDEN","ALMOST","NEARLY","THURSDAY","NIGHTTIME","NIGHT","WEEK"],
  ["HIGHS","LOWS","UM","REAR","THINGS","THING","BELOW","ABOVE","BACK","HIGH","HERE","INSIDE","OUTSIDE","BESIDE","THIS IS IT!","THIS","EVERY","THESE","THESE WERE","DOWN","THAT","THOSE ARE","THOSE WERE","THAT'S IT!","AM","THAT WAS","FRONT","UP","CHOICE","FAR","AWAY","NEAR","WHERE","WHEN","WHAT","DEEP","SHALLOW","WHY","CONFUSED","OPPOSITE","LEFT","RIGHT"],
  ["WANDERING","RICKETY","ROCK-SOLID","HUNGRY","TIGHT","TICKLISH","TWIRLING","SPIRALING","THIRSTY","LOLLING","SILKY","SADLY","HOPELESS","USELESS","DROOLING","EXCITING","THICK","SMOOTH","SLIMY","THIN","BREAK","VORACIOUS","SCATTER","AWESOME","WIMPY","WOBBLY","SHAKY","RIPPED","SHREDDED","INCREASING","YET","DESTROYED","FIERY","LOVEY-DOVEY","HAPPILY","ANTICIPATION"],
  ["APPEAL","EVENTS","STAY-AT-HOME","BERRY","CONTEST","MC","JUDGE","SUPER","STAGE","HALL OF FAME","EVOLUTION","HYPER","BATTLE TOWER","LEADERS","BATTLE ROOM","HIDDEN","SECRET BASE","BLEND","{POKEBLOCK}","MASTER","RANK","RIBBON","CRUSH","DIRECT","TOWER","UNION","ROOM","WIRELESS","FRONTIER"],
  null,
  null,
  ["KTHX, BYE.","YES, SIR!","AVANT GARDE","COUPLE","MUCH OBLIGED","YEEHAW!","MEGA","1-HIT KO!","DESTINY","CANCEL","NEW","FLATTEN","KIDDING","LOSER","LOSING","HAPPENING","HIP AND","SHAKE","SHADY","UPBEAT","MODERN","SMELL YA","BANG","KNOCKOUT","HASSLE","WINNER","FEVER","WANNABE","BABY","HEART","OLD","YOUNG","UGLY"]
];

const moveNames = [
  "-", "POUND", "KARATE CHOP", "DOUBLESLAP", "COMET PUNCH", "MEGA PUNCH", "PAY DAY", "FIRE PUNCH", "ICE PUNCH", "THUNDERPUNCH", "SCRATCH", "VICEGRIP",
  "GUILLOTINE", "RAZOR WIND", "SWORDS DANCE", "CUT", "GUST", "WING ATTACK", "WHIRLWIND", "FLY", "BIND", "SLAM", "VINE WHIP", "STOMP",
  "DOUBLE KICK", "MEGA KICK", "JUMP KICK", "ROLLING KICK", "SAND-ATTACK", "HEADBUTT", "HORN ATTACK", "FURY ATTACK", "HORN DRILL", "TACKLE", "BODY SLAM", "WRAP",
  "TAKE DOWN", "THRASH", "DOUBLE-EDGE", "TAIL WHIP", "POISON STING", "TWINEEDLE", "PIN MISSILE", "LEER", "BITE", "GROWL", "ROAR", "SING",
  "SUPERSONIC", "SONICBOOM", "DISABLE", "ACID", "EMBER", "FLAMETHROWER", "MIST", "WATER GUN", "HYDRO PUMP", "SURF", "ICE BEAM", "BLIZZARD",
  "PSYBEAM", "BUBBLEBEAM", "AURORA BEAM", "HYPER BEAM", "PECK", "DRILL PECK", "SUBMISSION", "LOW KICK", "COUNTER", "SEISMIC TOSS", "STRENGTH", "ABSORB",
  "MEGA DRAIN", "LEECH SEED", "GROWTH", "RAZOR LEAF", "SOLARBEAM", "POISONPOWDER", "STUN SPORE", "SLEEP POWDER", "PETAL DANCE", "STRING SHOT", "DRAGON RAGE", "FIRE SPIN",
  "THUNDERSHOCK", "THUNDERBOLT", "THUNDER WAVE", "THUNDER", "ROCK THROW", "EARTHQUAKE", "FISSURE", "DIG", "TOXIC", "CONFUSION", "PSYCHIC", "HYPNOSIS",
  "MEDITATE", "AGILITY", "QUICK ATTACK", "RAGE", "TELEPORT", "NIGHT SHADE", "MIMIC", "SCREECH", "DOUBLE TEAM", "RECOVER", "HARDEN", "MINIMIZE",
  "SMOKESCREEN", "CONFUSE RAY", "WITHDRAW", "DEFENSE CURL", "BARRIER", "LIGHT SCREEN", "HAZE", "REFLECT", "FOCUS ENERGY", "BIDE", "METRONOME", "MIRROR MOVE",
  "SELFDESTRUCT", "EGG BOMB", "LICK", "SMOG", "SLUDGE", "BONE CLUB", "FIRE BLAST", "WATERFALL", "CLAMP", "SWIFT", "SKULL BASH", "SPIKE CANNON",
  "CONSTRICT", "AMNESIA", "KINESIS", "SOFTBOILED", "HI JUMP KICK", "GLARE", "DREAM EATER", "POISON GAS", "BARRAGE", "LEECH LIFE", "LOVELY KISS", "SKY ATTACK",
  "TRANSFORM", "BUBBLE", "DIZZY PUNCH", "SPORE", "FLASH", "PSYWAVE", "SPLASH", "ACID ARMOR", "CRABHAMMER", "EXPLOSION", "FURY SWIPES", "BONEMERANG",
  "REST", "ROCK SLIDE", "HYPER FANG", "SHARPEN", "CONVERSION", "TRI ATTACK", "SUPER FANG", "SLASH", "SUBSTITUTE", "STRUGGLE", "SKETCH", "TRIPLE KICK",
  "THIEF", "SPIDER WEB", "MIND READER", "NIGHTMARE", "FLAME WHEEL", "SNORE", "CURSE", "FLAIL", "CONVERSION 2", "AEROBLAST", "COTTON SPORE", "REVERSAL",
  "SPITE", "POWDER SNOW", "PROTECT", "MACH PUNCH", "SCARY FACE", "FAINT ATTACK", "SWEET KISS", "BELLY DRUM", "SLUDGE BOMB", "MUD-SLAP", "OCTAZOOKA", "SPIKES",
  "ZAP CANNON", "FORESIGHT", "DESTINY BOND", "PERISH SONG", "ICY WIND", "DETECT", "BONE RUSH", "LOCK-ON", "OUTRAGE", "SANDSTORM", "GIGA DRAIN", "ENDURE",
  "CHARM", "ROLLOUT", "FALSE SWIPE", "SWAGGER", "MILK DRINK", "SPARK", "FURY CUTTER", "STEEL WING", "MEAN LOOK", "ATTRACT", "SLEEP TALK", "HEAL BELL",
  "RETURN", "PRESENT", "FRUSTRATION", "SAFEGUARD", "PAIN SPLIT", "SACRED FIRE", "MAGNITUDE", "DYNAMICPUNCH", "MEGAHORN", "DRAGONBREATH", "BATON PASS", "ENCORE",
  "PURSUIT", "RAPID SPIN", "SWEET SCENT", "IRON TAIL", "METAL CLAW", "VITAL THROW", "MORNING SUN", "SYNTHESIS", "MOONLIGHT", "HIDDEN POWER", "CROSS CHOP", "TWISTER",
  "RAIN DANCE", "SUNNY DAY", "CRUNCH", "MIRROR COAT", "PSYCH UP", "EXTREMESPEED", "ANCIENTPOWER", "SHADOW BALL", "FUTURE SIGHT", "ROCK SMASH", "WHIRLPOOL", "BEAT UP",
  "FAKE OUT", "UPROAR", "STOCKPILE", "SPIT UP", "SWALLOW", "HEAT WAVE", "HAIL", "TORMENT", "FLATTER", "WILL-O-WISP", "MEMENTO", "FACADE",
  "FOCUS PUNCH", "SMELLINGSALT", "FOLLOW ME", "NATURE POWER", "CHARGE", "TAUNT", "HELPING HAND", "TRICK", "ROLE PLAY", "WISH", "ASSIST", "INGRAIN",
  "SUPERPOWER", "MAGIC COAT", "RECYCLE", "REVENGE", "BRICK BREAK", "YAWN", "KNOCK OFF", "ENDEAVOR", "ERUPTION", "SKILL SWAP", "IMPRISON", "REFRESH",
  "GRUDGE", "SNATCH", "SECRET POWER", "DIVE", "ARM THRUST", "CAMOUFLAGE", "TAIL GLOW", "LUSTER PURGE", "MIST BALL", "FEATHERDANCE", "TEETER DANCE", "BLAZE KICK",
  "MUD SPORT", "ICE BALL", "NEEDLE ARM", "SLACK OFF", "HYPER VOICE", "POISON FANG", "CRUSH CLAW", "BLAST BURN", "HYDRO CANNON", "METEOR MASH", "ASTONISH", "WEATHER BALL",
  "AROMATHERAPY", "FAKE TEARS", "AIR CUTTER", "OVERHEAT", "ODOR SLEUTH", "ROCK TOMB", "SILVER WIND", "METAL SOUND", "GRASSWHISTLE", "TICKLE", "COSMIC POWER", "WATER SPOUT",
  "SIGNAL BEAM", "SHADOW PUNCH", "EXTRASENSORY", "SKY UPPERCUT", "SAND TOMB", "SHEER COLD", "MUDDY WATER", "BULLET SEED", "AERIAL ACE", "ICICLE SPEAR", "IRON DEFENSE", "BLOCK",
  "HOWL", "DRAGON CLAW", "FRENZY PLANT", "BULK UP", "BOUNCE", "MUD SHOT", "POISON TAIL", "COVET", "VOLT TACKLE", "MAGICAL LEAF", "WATER SPORT", "CALM MIND",
  "LEAF BLADE", "DRAGON DANCE", "ROCK BLAST", "SHOCK WAVE", "WATER PULSE", "DOOM DESIRE", "PSYCHO BOOST"
];

const charTables = [
  [" ","À","Á","Â","Ç","È","É","Ê","Ë","Ì","こ","Î","Ï","Ò","Ó","Ô","Œ","Ù","Ú","Û","Ñ","ß","à","á","ね","ç","è","é","ê","ë","ì","ま","î","ï","ò","ó","ô","œ","ù","ú","û","ñ","º","ª","⑩","&","+","あ","ぃ","ぅ","ぇ","ぉ","ゃ","=",";","が","ぎ","ぐ","げ","ご","ざ","じ","ず","ぜ","ぞ","だ","ぢ","づ","で","ど","ば","び","ぶ","べ","ぼ","ぱ","ぴ","ぷ","ぺ","ぽ","っ","¿","¡","⒆","⒇","オ","カ","キ","ク","ケ","Í","%","(",")","セ","ソ","タ","チ","ツ","テ","ト","ナ","ニ","ヌ","â","ノ","ハ","ヒ","フ","ヘ","ホ","í","ミ","ム","メ","モ","ヤ","ユ","ヨ","ラ","リ","↑","↓","←","＋","ヲ","ン","ァ","ィ","ゥ","ェ","ォ","⒅","<",">","ガ","ギ","グ","ゲ","ゴ","ザ","ジ","ズ","ゼ","ゾ","ダ","ヂ","ヅ","デ","ド","バ","ビ","ブ","ベ","ボ","パ","ピ","プ","ペ","ポ","ッ","0","1","2","3","4","5","6","7","8","9","!","?",".","-","･","⑬","“","”","‘","'","♂","♀","$",",","⑧","/","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","►",":","Ä","Ö","Ü","ä","ö","ü","","","","","","","","",""],
  ["　","あ","い","う","え","お","か","き","く","け","こ","さ","し","す","せ","そ","た","ち","つ","て","と","な","に","ぬ","ね","の","は","ひ","ふ","へ","ほ","ま","み","む","め","も","や","ゆ","よ","ら","り","る","れ","ろ","わ","を","ん","ぁ","ぃ","ぅ","ぇ","ぉ","ゃ","ゅ","ょ","が","ぎ","ぐ","げ","ご","ざ","じ","ず","ぜ","ぞ","だ","ぢ","づ","で","ど","ば","び","ぶ","べ","ぼ","ぱ","ぴ","ぷ","ぺ","ぽ","っ","ア","イ","ウ","エ","オ","カ","キ","ク","ケ","コ","サ","シ","ス","セ","ソ","タ","チ","ツ","テ","ト","ナ","ニ","ヌ","ネ","ノ","ハ","ヒ","フ","ヘ","ホ","マ","ミ","ム","メ","モ","ヤ","ユ","ヨ","ラ","リ","ル","レ","ロ","ワ","ヲ","ン","ァ","ィ","ゥ","ェ","ォ","ャ","ュ","ョ","ガ","ギ","グ","ゲ","ゴ","ザ","ジ","ズ","ゼ","ゾ","ダ","ヂ","ヅ","デ","ド","バ","ビ","ブ","ベ","ボ","パ","ピ","プ","ペ","ポ","ッ","０","１","２","３","４","５","６","７","８","９","！","？","。","ー","・","…","『","』","「","」","♂","♀","円","．","×","／","Ａ","Ｂ","Ｃ","Ｄ","Ｅ","Ｆ","Ｇ","Ｈ","Ｉ","Ｊ","Ｋ","Ｌ","Ｍ","Ｎ","Ｏ","Ｐ","Ｑ","Ｒ","Ｓ","Ｔ","Ｕ","Ｖ","Ｗ","Ｘ","Ｙ","Ｚ","ａ","ｂ","ｃ","ｄ","ｅ","ｆ","ｇ","ｈ","ｉ","ｊ","ｋ","ｌ","ｍ","ｎ","ｏ","ｐ","ｑ","ｒ","ｓ","ｔ","ｕ","ｖ","ｗ","ｘ","ｙ","ｚ","►","：","Ä","Ö","Ü","ä","ö","ü","↑","↓","←","→","＋","","","",""]
];

const route119 = [
  289, 527, 655, 738, 778, 779, 816, 817, 818, 819, 857, 858,
  859, 897, 898, 899, 937, 938, 939, 977, 978, 979, 1177, 1178,
  1179, 1217, 1218, 1219, 1256, 1257, 1258, 1259, 1260, 1296, 1297, 1298,
  1299, 1300, 1416, 1417, 1418, 1419, 1420, 1456, 1457, 1458, 1459, 1460,
  1496, 1497, 1498, 1499, 1500, 1536, 1537, 1538, 1539, 1540, 1541, 1542,
  1576, 1577, 1578, 1579, 1580, 1581, 1582, 1616, 1617, 1618, 1619, 1620,
  1621, 1622, 1656, 1657, 1658, 1659, 1660, 1661, 1662, 1696, 1697, 1698,
  1699, 1700, 1701, 1702, 1703, 1736, 1737, 1738, 1739, 1740, 1741, 1742,
  1743, 1744, 1745, 1746, 1747, 1748, 1749, 1750, 1779, 1780, 1781, 1782,
  1783, 1784, 1785, 1786, 1787, 1788, 1789, 1790, 1791, 1792, 1820, 1821,
  1822, 1823, 1824, 1825, 1826, 1827, 1828, 1829, 1830, 1831, 1832, 1863,
  1864, 1865, 1866, 1867, 1868, 1869, 1870, 1871, 1872, 1873, 1874, 1907,
  1908, 1909, 1910, 1911, 1912, 1913, 1914, 1950, 1951, 1952, 1953, 1954,
  1991, 1992, 1993, 1994, 1995, 2031, 2032, 2033, 2071, 2072, 2073, 2111,
  2112, 2113, 2114, 2115, 2151, 2152, 2153, 2154, 2155, 2193, 2194, 2195,
  2233, 2234, 2235, 2271, 2272, 2273, 2274, 2275, 2311, 2312, 2313, 2314,
  2315, 2350, 2351, 2352, 2353, 2354, 2355, 2387, 2388, 2389, 2390, 2391,
  2392, 2393, 2394, 2426, 2427, 2428, 2429, 2430, 2431, 2432, 2433, 2466,
  2467, 2468, 2469, 2470, 2471, 2506, 2507, 2508, 2509, 2510, 2511, 2546,
  2547, 2548, 2549, 2550, 2551, 2552, 2584, 2585, 2586, 2587, 2588, 2589,
  2624, 2625, 2626, 2627, 2628, 2662, 2663, 2664, 2665, 2666, 2667, 2668,
  2702, 2703, 2704, 2705, 2706, 2707, 2708, 2742, 2743, 2744, 2745, 2746,
  2780, 2781, 2782, 2783, 2784, 2785, 2786, 2820, 2821, 2822, 2823, 2824,
  2825, 2860, 2861, 2862, 2863, 2864, 2865, 2900, 2901, 2902, 2903, 2904,
  2905, 2940, 2941, 2942, 2943, 2981, 3021, 3341, 3342, 3343, 3934, 3974,
  4014, 4015, 4016, 4019, 4020, 4023, 4024, 4054, 4055, 4056, 4057, 4058,
  4059, 4060, 4061, 4062, 4063, 4064, 4094, 4095, 4096, 4097, 4098, 4099,
  4100, 4101, 4102, 4103, 4104, 4134, 4135, 4136, 4137, 4138, 4139, 4140,
  4141, 4142, 4143, 4144, 4174, 4175, 4176, 4177, 4178, 4179, 4180, 4181,
  4182, 4183, 4184, 4185, 4214, 4215, 4216, 4217, 4218, 4219, 4220, 4221,
  4222, 4223, 4224, 4225, 4249, 4250, 4251, 4252, 4253, 4254, 4255, 4256,
  4257, 4258, 4259, 4260, 4263, 4264, 4265, 4287, 4288, 4289, 4290, 4291,
  4292, 4293, 4294, 4295, 4296, 4297, 4298, 4299, 4300, 4303, 4304, 4305,
  4329, 4330, 4331, 4332, 4333, 4334, 4335, 4336, 4337, 4338, 4339, 4340,
  4341, 4342, 4343, 4344, 4345, 4369, 4370, 4371, 4372, 4373, 4374, 4375,
  4376, 4377, 4378, 4379, 4380, 4381, 4382, 4383, 4408, 4409, 4410, 4411,
  4412, 4413, 4414, 4415, 4416, 4417, 4418, 4419, 4448, 4449, 4450, 4451,
  4452, 4487, 4488
];

// Numbered water tiles blocked by the map's collision flags in all three Hoenn games.
const route119Blocked = [1, 2, 3, 105, 119, 132, 144, 296, 297, 298];
const route119Bridge = { id: 132, x: 16, y: 33, width: 5, height: 2 };

// Top-left coordinates of the two-by-two river rocks shared by the Hoenn layouts.
const route119Rocks = [
  [34, 50], [31, 54], [32, 61], [22, 74], [21, 76],
  [15, 98], [19, 98], [23, 98], [17, 99], [21, 99],
  [21, 106], [5, 107], [7, 108], [6, 110], [5, 112]
];

globalThis.Gen3Data = {
  speciesNames, internalSpecies, hoennDex, easyChat, moveNames, charTables,
  route119, route119Blocked, route119Bridge, route119Rocks
};

