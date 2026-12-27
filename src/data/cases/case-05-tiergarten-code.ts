import type { DetectiveCase } from '../types';

export const case05: DetectiveCase = {
  id: 'case-05-tiergarten-code',
  number: 5,
  emblem: 'fox',
  title: { de: 'Der geheime Code im Tiergarten', en: 'The Secret Code in Tiergarten' },
  tagline: {
    de: 'Ein smaragdgrüner Schlüssel, eine Karte voller Rätsel und ein Junior-Detektiv mit T-Rex!',
    en: 'An emerald-green key, a map full of riddles and a junior detective with a T-Rex!',
  },
  place: { de: 'Großer Tiergarten, Berlin', en: 'Tiergarten park, Berlin' },
  start: 'start-bench',
  badge: {
    title: { de: 'Fuchs-Abzeichen', en: 'Fox Badge' },
    description: { de: 'Finde das Meister-Ende im Tiergarten.', en: 'Find the master ending in Tiergarten.' },
  },
  clues: [
    {
      id: 'emerald-key',
      icon: 'emerald-key',
      title: { de: 'Der smaragdgrüne Schlüssel', en: 'The Emerald Key' },
      note: {
        de: 'Ein alter Messingschlüssel an einem grünen Band. Der Knoten sieht aus wie eine kleine Blume.',
        en: 'An old brass key on a green ribbon. The knot looks like a little flower.',
      },
    },
    {
      id: 'coded-map',
      icon: 'map',
      title: { de: 'Die Karte der Füchse', en: 'The Fox Map' },
      note: {
        de: 'Bank, Ente, Brücke, Tanzschuhe und ein Baum mit Fragezeichen. Dazu der Satz: „Nur wer sich klein macht, findet unser Geheimnis.“',
        en: 'Bench, duck, bridge, dancing shoes, and a tree with a question mark. Plus the words: “Only those who make themselves small will find our secret.”',
      },
    },
    {
      id: 'code-sign',
      icon: 'code-sign',
      title: { de: 'Milans Code-Schild', en: 'Milan’s Code Sign' },
      note: {
        de: 'A = 1, B = 2, C = 3 … Jeder Buchstabe hat eine Zahl. Entdeckt von Milan und Rexi, ganz unten am Pfosten.',
        en: 'A = 1, B = 2, C = 3 … Every letter has a number. Discovered by Milan and Rexy, way down low on the post.',
      },
    },
    {
      id: 'dance-steps',
      icon: 'dance-shoes',
      title: { de: 'Der geheime Tanz', en: 'The Secret Dance' },
      note: {
        de: 'Drei Schritte vor, einmal drehen, zwei Schritte nach rechts. Bumm, tschak, bumm-bumm, tschak!',
        en: 'Three steps forward, one spin, two steps to the right. Boom, chack, boom-boom, chack!',
      },
    },
  ],
  nodes: [
    {
      id: 'start-bench',
      kind: 'scene',
      scene: 'park-bench',
      cast: ['laura', 'milan'],
      clue: 'emerald-key',
      title: { de: 'Das grüne Glitzern', en: 'The Green Glint' },
      text: {
        de: [
          'Es war ein warmer Samstagnachmittag im Berliner Tiergarten. Mama saß mit einem dicken Buch auf der Picknickdecke. Laura schrieb gerade „Heute: leider noch kein Fall“ in ihr Notizbuch, da schoss ein rotes Rennauto an ihrem Fuß vorbei.',
          '„Brumm! Und Milan liegt in Führung!“, rief ihr kleiner Bruder. Milan war fünf, Junior-Detektiv und niemals ohne Rexi unterwegs, seinen kleinen Spielzeug-T-Rex.',
          'Das Auto sauste unter eine alte Parkbank. Milan krabbelte hinterher. Dann wurde es still. Verdächtig still.',
          '„Lauraaa?“, flüsterte es unter der Bank. „Hier unten glitzert was. Und es ist grün!“',
          'Grün! Lauras Lieblingsfarbe! Sofort lag sie neben ihm auf dem Bauch. An einem rostigen Haken hing ein alter Messingschlüssel, smaragdgrün lackiert. Um den Griff war ein grünes Band gebunden, mit einem Knoten wie eine kleine Blume.',
          '„Milan“, sagte Laura und zückte ihre Lupe, „wir haben einen Fall.“',
        ],
        en: [
          'It was a warm Saturday afternoon in Tiergarten, Berlin’s biggest park in the middle of the city. Mum was sitting on the picnic blanket with a very thick book. Laura had just written “Today: still no case, sadly” in her detective notebook when a red race car shot past her foot.',
          '“Vroom! And Milan takes the lead!” yelled her little brother. Milan was five, a junior detective, and never went anywhere without Rexy, his little toy T-Rex.',
          'The car zoomed under an old park bench. Milan crawled in after it. Then it went quiet. Suspiciously quiet.',
          '“Lauraaa?” came a whisper from under the bench. “Something’s sparkling down here. And it’s green!”',
          'Green! Laura’s favourite colour! In a flash she was flat on her tummy beside him. From a rusty hook hung an old brass key, painted emerald green. A green ribbon was tied around it, with a knot like a little flower.',
          '“Milan,” said Laura, whipping out her magnifying glass, “we’ve got a case.”',
        ],
      },
      choices: [
        {
          id: 'inspect-key',
          label: { de: 'Den Schlüssel unter die Lupe nehmen', en: 'Take a closer look at the key' },
          to: 'key-engraving',
        },
        {
          id: 'search-bench',
          label: {
            de: 'Nachsehen, was sonst noch unter der Bank steckt',
            en: 'See what else is hiding under the bench',
          },
          to: 'coded-map',
        },
      ],
    },
    {
      id: 'key-engraving',
      kind: 'scene',
      scene: 'park-key',
      title: { de: 'Ein Dino mit Ohren?', en: 'A Dinosaur with Ears?' },
      text: {
        de: [
          'Durch die Lupe sah der Schlüssel riesig aus. In den Griff war ein winziges Gesicht geritzt: spitze Ohren, spitze Schnauze und darüber ein Stern.',
          '„Ein Dino mit Ohren!“, rief Milan und hielt zum Vergleich Rexi daneben.',
          '„Fast“, sagte Laura und grinste. „Ich glaube, das ist ein Fuchs.“ Trotzdem schrieb sie beides in ihr Notizbuch: Fuchs. Oder Dino mit Ohren. Gute Detektive notieren nämlich jede Idee.',
          'An den Kanten war die grüne Farbe ganz abgewetzt. Jemand musste den Schlüssel früher oft in der Hand gehabt haben. Aber welches Schloss gehörte dazu? An der Bank gab es jedenfalls keins.',
          'Milan lag schon wieder auf dem Bauch. „Laura? Rexi sagt, hier ist noch was.“',
        ],
        en: [
          'Through the magnifying glass, the key looked gigantic. A tiny face was scratched into the handle: pointy ears, pointy snout, and a star above it.',
          '“A dinosaur with ears!” cried Milan, holding Rexy up next to it to compare.',
          '“Close,” said Laura with a grin. “I think it’s a fox.” She wrote both in her detective notebook anyway: Fox. Or dinosaur with ears. Good detectives write down every idea.',
          'The green paint was all worn away at the edges. Somebody must have held this key an awful lot, a long time ago. But which lock did it fit? There certainly wasn’t one on the bench.',
          'Milan was already back on his tummy. “Laura? Rexy says there’s something else down here.”',
        ],
      },
      choices: [
        {
          id: 'trust-rexi',
          label: { de: 'Auf Rexis Spürnase vertrauen', en: 'Trust Rexy’s super sniffer' },
          to: 'coded-map',
        },
        {
          id: 'torch-bench',
          label: { de: 'Mit der Taschenlampe unter die Bank leuchten', en: 'Shine the torch under the bench' },
          to: 'coded-map',
        },
      ],
    },
    {
      id: 'coded-map',
      kind: 'scene',
      scene: 'park-map',
      clue: 'coded-map',
      title: { de: 'Die Karte der Füchse', en: 'The Fox Map' },
      text: {
        de: [
          'Laura leuchtete die Unterseite der Bank ab. Da! Zwischen zwei Brettern klemmte eine flache Blechdose. Darin lag ein gefaltetes Papier, gelb wie alter Käse. Ganz oben war ein kleiner Fuchs aufgestempelt.',
          '„Eine Schatzkarte!“, quietschte Milan.',
          'Eine gestrichelte Linie führte von einer Bank zu einer Ente, dann zu einer Brücke, zu zwei Tanzschuhen und zuletzt zu einem Baum mit einem dicken Fragezeichen. Darunter stand in krakeliger Kinderschrift:',
          '„Nur wer sich klein macht, findet unser Geheimnis.“',
          '„Klein machen?“, murmelte Laura. „Was soll das denn heißen?“',
          'Mama schaute ihr über die Schulter. „Ihr zwei führt, ich komme mit“, sagte sie und klemmte sich die Decke unter den Arm. Laura steckte die Karte in ihre wasserdichte Schwimmtasche. Da war sie sicher. Sogar vor Enten.',
        ],
        en: [
          'Laura shone her torch along the underside of the bench. There! A flat tin was wedged between two boards. Inside was a folded sheet of paper, as yellow as old cheese. A little fox was stamped at the very top.',
          '“A treasure map!” squeaked Milan.',
          'A dotted line led from a bench to a duck, then to a bridge, to two dancing shoes, and finally to a tree with a big fat question mark. Underneath, in wobbly kid handwriting, it said:',
          '“Only those who make themselves small will find our secret.”',
          '“Make themselves small?” Laura murmured. “What’s that supposed to mean?”',
          'Mum peeked over her shoulder. “You two lead, I’ll follow,” she said, tucking the blanket under her arm. Laura slipped the map into her waterproof swim bag. It would be safe in there. Even from ducks.',
        ],
      },
      choices: [
        {
          id: 'follow-map',
          label: { de: 'Der Karte folgen: auf zum Ententeich!', en: 'Follow the map: off to the duck pond!' },
          to: 'duck-pond',
        },
        {
          id: 'take-shortcut',
          label: { de: 'Eine Abkürzung zur Brücke suchen', en: 'Look for a shortcut to the bridge' },
          to: 'shortcut-jungle',
        },
      ],
    },
    {
      id: 'shortcut-jungle',
      kind: 'scene',
      scene: 'park-bench',
      cast: ['laura', 'milan', 'mama'],
      title: { de: 'Die Abkürzung, die keine war', en: 'The Shortcut That Wasn’t' },
      text: {
        de: [
          '„Enten kennen wir schon“, sagte Laura. „Wir gehen direkt zur Brücke. Das spart bestimmt fünf Minuten.“',
          'Es sparte keine fünf Minuten. Der schmale Weg führte nach links, dann nach rechts und dann einmal im Kreis um ein riesiges Rhododendron-Gebüsch herum. Milan fand das großartig. „Dschungel!“, rief er, und Rexi musste dreimal brüllen.',
          'Am Ende standen sie wieder vor derselben Parkbank. Nur ihre Schuhe waren jetzt staubiger.',
          'Laura sah sich die Karte noch einmal an und musste lachen. „Die Linie macht extra einen Bogen zu der Ente. Bestimmt nicht nur, weil Enten so hübsch sind.“',
          '„Enten sind aber hübsch“, sagte Milan.',
          'Mama schmunzelte. „Und? Weiterermitteln oder erst mal ein Eis?“',
        ],
        en: [
          '“We already know what ducks look like,” said Laura. “Let’s go straight to the bridge. I bet it’ll save us five minutes.”',
          'It did not save them five minutes. The narrow path went left, then right, and then all the way around a gigantic rhododendron bush. Milan thought it was fantastic. “Jungle!” he yelled, and Rexy had to roar three times.',
          'In the end they were standing in front of the very same park bench. Only their shoes were dustier.',
          'Laura looked at the map again and had to laugh. “The line goes out of its way to visit the duck. I bet that’s not just because ducks are pretty.”',
          '“But ducks are pretty,” said Milan.',
          'Mum smiled. “So? Back to the case, or ice cream first?”',
        ],
      },
      choices: [
        {
          id: 'back-on-track',
          label: { de: 'Zurück auf die Spur: zum Ententeich!', en: 'Back on the trail: to the duck pond!' },
          to: 'duck-pond',
        },
        {
          id: 'ice-cream-first',
          label: {
            de: 'Eispause! Auch Detektive brauchen mal eine Kugel',
            en: 'Ice cream break! Even detectives need a scoop',
          },
          to: 'ending-detour',
        },
      ],
    },
    {
      id: 'duck-pond',
      kind: 'scene',
      scene: 'park-pond',
      cast: ['laura', 'milan'],
      title: { de: 'Am Ententeich', en: 'At the Duck Pond' },
      text: {
        de: [
          'Auf dem Teich paddelten zwölf Enten und taten so, als wüssten sie von nichts. Laura blieb am Weg stehen und suchte alles ab: das Schild, den Zaun, die große Weide. Nichts.',
          '„Rexi will schwimmen“, verkündete Milan.',
          '„Der Teich gehört den Enten“, sagte Laura. „Wir schwimmen im Schwimmbad. Da nehme ich Rexi gern mal mit.“',
          'Also setzte sich Milan auf den Boden, direkt vor einen alten Holzpfosten, und ließ Rexi durchs Gras stapfen. Stapf. Stapf. Stapf. Dann nichts mehr.',
          '„Laura!“, rief er. „Rexi hat was entdeckt! Ganz unten! Da, wo nur Dinos hingucken!“',
          'Laura hielt die Luft an. Was stand noch mal auf der Karte? Nur wer sich klein macht …',
        ],
        en: [
          'Twelve ducks were paddling across the pond, acting as if they knew absolutely nothing. Laura stopped on the path and searched everything: the sign, the fence, the big willow tree. Nothing.',
          '“Rexy wants to go swimming,” Milan announced.',
          '“The pond belongs to the ducks,” said Laura. “We swim at the pool. I’ll take Rexy along sometime.”',
          'So Milan sat down on the ground, right in front of an old wooden post, and made Rexy stomp through the grass. Stomp. Stomp. Stomp. Then nothing.',
          '“Laura!” he shouted. “Rexy found something! Way down low! Where only dinosaurs look!”',
          'Laura held her breath. What did the map say again? Only those who make themselves small …',
        ],
      },
      funFact: {
        de: 'Brot tut Enten gar nicht gut. Im Park finden sie selbst genug zu futtern. Zuschauen ist erlaubt!',
        en: 'Bread isn’t good for ducks at all. They find plenty to eat in the park by themselves. Watching is allowed!',
      },
      choices: [
        {
          id: 'lie-down',
          label: {
            de: 'Sich ganz klein machen und neben Milan ins Gras legen',
            en: 'Make yourself small and lie down in the grass next to Milan',
          },
          to: 'code-sign',
        },
        {
          id: 'ask-rexi',
          label: { de: 'Rexi fragen, was er entdeckt hat', en: 'Ask Rexy what he found' },
          to: 'code-sign',
        },
      ],
    },
    {
      id: 'code-sign',
      kind: 'scene',
      scene: 'park-sign',
      clue: 'code-sign',
      title: { de: 'Milans großer Fund', en: 'Milan’s Big Discovery' },
      text: {
        de: [
          'Ganz unten am Pfosten, kaum höher als Rexi, saß ein kleines Messingschild. Von oben war es unsichtbar. Man musste schon fünf Jahre alt sein, um es zu entdecken. Oder ein T-Rex.',
          'Laura wischte vorsichtig den Staub weg. Wieder der Fuchs! Und darunter stand:',
          'A = 1, B = 2, C = 3 …',
          '„Das ist der Schlüssel zu einem Geheimcode!“, flüsterte Laura. „Jeder Buchstabe hat eine Zahl. Milan, du hast gerade das wichtigste Beweisstück des Tages gefunden!“',
          'Milan wurde vor Stolz mindestens drei Zentimeter größer. „Und wie heiße ich in Zahlen?“',
          'Laura zählte an den Fingern ab und schrieb es ihm auf: 13-9-12-1-14.',
          '„So lang!“, staunte Milan. „Fast so lang wie ein Dino!“ Dann tippte er auf die Karte. „Jetzt kommt die Brücke.“',
        ],
        en: [
          'Way down on the post, barely higher than Rexy, was a small brass sign. From above, it was invisible. You had to be five years old to spot it. Or a T-Rex.',
          'Laura carefully wiped the dust away. The fox again! And underneath it said:',
          'A = 1, B = 2, C = 3 …',
          '“It’s the key to a secret code!” Laura whispered. “Every letter has a number. Milan, you just found the most important piece of evidence all day!”',
          'Milan was so proud that he grew at least three centimetres. “So what’s my name in numbers?”',
          'Laura counted on her fingers and wrote it down for him: 13-9-12-1-14.',
          '“That’s so long!” Milan marvelled. “Almost as long as a dinosaur!” Then he tapped the map. “Bridge is next.”',
        ],
      },
      funFact: {
        de: 'Wie heißt du in Zahlen? Dein Geheimcode-Entschlüsseler verrät es dir!',
        en: 'What’s your name in numbers? Your Secret Code Decoder can tell you!',
      },
      choices: [
        {
          id: 'race-car-run',
          label: { de: 'Zur Brücke flitzen wie ein Rennauto', en: 'Zoom to the bridge like a race car' },
          to: 'stone-bridge',
        },
        {
          id: 'trex-stomp',
          label: { de: 'Zur Brücke stampfen wie ein T-Rex', en: 'Stomp to the bridge like a T-Rex' },
          to: 'stone-bridge',
        },
      ],
    },
    {
      id: 'stone-bridge',
      kind: 'scene',
      scene: 'park-bridge',
      cast: ['laura', 'milan'],
      title: { de: 'Die steinerne Brücke', en: 'The Stone Bridge' },
      text: {
        de: [
          'Die alte Steinbrücke machte einen runden Buckel, wie eine Katze, die sich streckt. „Bergrennen!“, rief Milan und ließ sein rotes Auto hinuntersausen.',
          'Genau in der Mitte entdeckte Laura wieder einen kleinen Fuchs. Daneben waren Schuhabdrücke in den Stein gemeißelt, winzig wie Briefmarken: drei hintereinander, dann ein Kringel, dann zwei nach rechts.',
          '„Da hat aber jemand gekritzelt“, stellte Milan fest.',
          '„Nein“, sagte Laura langsam. „Das ist eine Anleitung. Fragt sich nur, wofür.“',
          'Von der Wiese hinter der Brücke wehte Musik herüber. Bumm, tschak, bumm-bumm, tschak! Lauras Füße wippten schon mit, bevor sie es selbst merkte.',
        ],
        en: [
          'The old stone bridge had a round hump, like a cat having a good stretch. “Mountain race!” shouted Milan and sent his red car whizzing down it.',
          'Right in the middle, Laura spotted another little fox. Next to it, footprints had been carved into the stone, as tiny as postage stamps: three in a row, then a squiggly circle, then two to the right.',
          '“Somebody’s been doodling,” Milan declared.',
          '“No,” said Laura slowly. “These are instructions. The question is, for what?”',
          'Music came drifting over from the meadow beyond the bridge. Boom, chack, boom-boom, chack! Laura’s feet were already tapping along before she even noticed.',
        ],
      },
      choices: [
        {
          id: 'follow-music',
          label: { de: 'Der Musik folgen', en: 'Follow the music' },
          to: 'street-dancer',
        },
        {
          id: 'try-steps',
          label: { de: 'Die Schritte erst mal selbst ausprobieren', en: 'Try out the steps on your own first' },
          to: 'wobble-steps',
        },
      ],
    },
    {
      id: 'wobble-steps',
      kind: 'scene',
      scene: 'park-bridge',
      mood: 'warm',
      cast: ['milan', 'laura'],
      title: { de: 'Drei Schritte und ein Dackel', en: 'Three Steps and a Dachshund' },
      text: {
        de: [
          'Laura stellte sich neben den Fuchs. „Drei Schritte vor. Dann der Kringel. Dann zwei nach rechts.“',
          '„Was ist denn ein Kringel?“, fragte Milan.',
          '„Vielleicht … einmal hüpfen?“',
          'Drei Schritte, ein Hüpfer, zwei nach rechts. Sie standen vor einem Mülleimer. Beim zweiten Versuch standen sie vor einer Dame mit Dackel. „Guten Tag“, sagte Laura höflich. „Wir ermitteln.“ Der Dackel nieste.',
          'Milan musste so kichern, dass er sich hinsetzte. Und dann kicherte Laura auch.',
          '„Es liegt am Kringel“, sagte sie, als sie wieder Luft bekam. „Wir brauchen jemanden, der sich mit komischen Schritten auskennt.“ Sie spitzte die Ohren. Die Musik auf der Wiese spielte immer noch.',
        ],
        en: [
          'Laura lined herself up next to the fox. “Three steps forward. Then the squiggly circle. Then two to the right.”',
          '“What’s a squiggly circle?” asked Milan.',
          '“Maybe … one hop?”',
          'Three steps, one hop, two to the right. They were standing in front of a rubbish bin. On the second try, they were standing in front of a lady with a dachshund. “Good afternoon,” Laura said politely. “We’re investigating.” The dachshund sneezed.',
          'Milan giggled so hard he had to sit down. And then Laura started giggling too.',
          '“It’s the squiggly circle,” she said, once she could breathe again. “We need someone who knows about funny steps.” She pricked up her ears. The music in the meadow was still playing.',
        ],
      },
      choices: [
        {
          id: 'ask-for-help',
          label: { de: 'Zur Musik gehen und um Rat fragen', en: 'Head for the music and ask for advice' },
          to: 'street-dancer',
        },
        {
          id: 'dino-walk',
          label: { de: 'Im Dino-Gang der Musik entgegenstapfen', en: 'Dino-walk towards the music' },
          to: 'street-dancer',
        },
      ],
    },
    {
      id: 'street-dancer',
      kind: 'scene',
      scene: 'park-meadow',
      cast: ['laura', 'milan', 'jale'],
      clue: 'dance-steps',
      title: { de: 'Pokémon-Fakt gegen Tanzschritt', en: 'One Pokémon Fact for One Secret Dance' },
      text: {
        de: [
          'Auf der Wiese tanzte eine junge Frau in grünen Turnschuhen. An ihrem Handgelenk flatterte ein grünes Band mit einem hübschen Knoten. Auf ihrem Schild stand: „Jale tanzt. Mitmachen erlaubt!“',
          'Laura sah kurz zu Mama. Mama nickte und stellte sich dazu. Also erzählte Laura von den Schuhabdrücken auf der Brücke.',
          'Jale machte große Augen. „Das ist ein Tanz! Den hat mir meine große Schwester beigebracht, als ich so klein war wie er.“ Sie zwinkerte Milan zu. „Aber geheime Schritte gibt es nur im Tausch.“',
          'Milan überlegte. Dann zog er feierlich eine Pokémon-Karte aus der Hosentasche. „Pikachu speichert Strom in den Backen. Das ist ein echter Fakt.“',
          '„Das ist sogar ein sehr guter Fakt“, sagte Jale. „Abgemacht! Drei Schritte vor. Einmal um dich selbst drehen. Zwei Schritte nach rechts. Bumm, tschak, bumm-bumm, tschak!“',
          'Drehen! Das war der Kringel! Laura tanzte es einmal, zweimal. Beim dritten Mal saß jeder Schritt.',
        ],
        en: [
          'A young woman in green trainers was dancing in the meadow. A green ribbon with a pretty knot fluttered at her wrist. Her sign said: “Jale dances. Joining in is allowed!”',
          'Laura glanced at Mum. Mum nodded and came to stand with them. So Laura told Jale about the footprints on the bridge.',
          'Jale’s eyes went wide. “That’s a dance! My big sister taught it to me when I was as little as he is.” She winked at Milan. “But secret steps are for trade only.”',
          'Milan thought about it. Then he solemnly pulled a Pokémon card out of his pocket. “Pikachu stores electricity in his cheeks. That’s a real fact.”',
          '“That’s actually a very good fact,” said Jale. “Deal! Three steps forward. Spin around once. Two steps to the right. Boom, chack, boom-boom, chack!”',
          'A spin! So that was the squiggly circle! Laura danced it once, then twice. By the third time, she had every step down.',
        ],
      },
      choices: [
        {
          id: 'laura-leads',
          label: { de: 'Im Takt von der Brücke lostanzen', en: 'Dance to the beat, starting from the bridge' },
          to: 'number-stone',
        },
        {
          id: 'milan-leads',
          label: { de: 'Milan und Rexi dürfen vortanzen', en: 'Let Milan and Rexy lead the dance' },
          to: 'number-stone',
        },
      ],
    },
    {
      id: 'number-stone',
      kind: 'riddle',
      scene: 'park-stone',
      mood: 'mystery',
      cast: ['laura', 'milan'],
      title: { de: 'Der Stein mit den Zahlen', en: 'The Stone with the Numbers' },
      text: {
        de: [
          'Drei Schritte vor. Einmal drehen. Zwei nach rechts. Bumm, tschak, bumm-bumm, tschak!',
          'Lauras Schuhspitze stieß an einen flachen Stein im Gras. Efeu war darübergewachsen. Milan schob die Blätter mit Rexis Schnauze zur Seite, und darunter kamen Zahlen zum Vorschein:',
          '5-9-3-8-5',
          '„Fünf!“, jubelte Milan. „Das bin ich! Ich bin fünf!“',
          'Laura lachte und schlug ihr Notizbuch auf. A ist 1, B ist 2, C ist 3 … Und auf der Karte endete die Linie bei einem Baum mit einem Fragezeichen. Laura bekam eine Gänsehaut.',
          '„Milan“, sagte sie, „ich glaube, die Zahlen verraten uns, welcher Baum es ist.“',
        ],
        en: [
          'Three steps forward. One spin. Two to the right. Boom, chack, boom-boom, chack!',
          'The tip of Laura’s shoe bumped into a flat stone in the grass. Ivy had grown right over it. Milan nudged the leaves aside with Rexy’s snout, and underneath there were numbers:',
          '15-1-11',
          '“That one’s got a five in it!” cheered Milan. “And I’m five!”',
          'Laura laughed and opened her detective notebook. A is 1, B is 2, C is 3 … And on the map, the line ended at a tree with a question mark. Laura got goosebumps.',
          '“Milan,” she said, “I think these numbers tell us which tree it is.”',
        ],
      },
      riddle: {
        type: 'cipher',
        cipher: { de: '5-9-3-8-5', en: '15-1-11' },
        solution: { de: 'EICHE', en: 'OAK' },
        tiles: { de: 'ABCEHIKR', en: 'AEKLMOSH' },
        prompt: {
          de: 'Knack den Code! Welcher Baum versteckt sich in den Zahlen?',
          en: 'Crack the code! Which tree is hiding in the numbers?',
        },
        exhibit: {
          title: { de: 'Der Zahlenstein', en: 'The number stone' },
          rule: { de: 'A = 1, B = 2, C = 3 …', en: 'A = 1, B = 2, C = 3 …' },
        },
        hints: {
          de: [
            'Zähl das Alphabet an den Fingern ab: A ist 1, B ist 2, C ist 3, D ist 4 …',
            'Die erste Zahl ist die 5. Welcher Buchstabe kommt im Alphabet an fünfter Stelle?',
            'Öffne deinen Geheimcode-Entschlüsseler und tippe die Zahlen nacheinander an.',
          ],
          en: [
            'Count through the alphabet on your fingers: A is 1, B is 2, C is 3, D is 4 …',
            'The number in the middle is 1. Which letter comes first in the alphabet?',
            'Open your Secret Code Decoder and tap the numbers one after the other.',
          ],
        },
        success: {
          de: '5 = E, 9 = I, 3 = C, 8 = H, 5 = E. Es ist die EICHE!',
          en: '15 = O, 1 = A, 11 = K. It’s the OAK!',
        },
      },
      onSolved: { label: { de: 'Zur EICHE!', en: 'To the OAK!' }, to: 'hollow-oak' },
      choices: [
        {
          id: 'answer-decoy-a',
          label: { de: 'Einfach raten: zur BUCHE!', en: 'Just guess: to the ELM!' },
          to: 'wrong-tree',
        },
        {
          id: 'answer-decoy-b',
          label: { de: 'Einfach raten: zur BIRKE!', en: 'Just guess: to the ASH!' },
          to: 'wrong-tree',
        },
      ],
    },
    {
      id: 'wrong-tree',
      kind: 'scene',
      scene: 'park-tree',
      cast: ['laura', 'milan'],
      title: { de: 'Ein Baum ohne Geheimnis', en: 'A Tree Without a Secret' },
      text: {
        de: [
          'Der Baum war wunderschön. Er hatte glänzende Blätter, einen kräftigen Stamm und genau null Geheimnisse. Laura ging einmal ganz um ihn herum. Kein Fuchs. Kein Versteck. Nichts.',
          'Nur ein Eichhörnchen saß auf einem Ast und schaute zu, als hätte es Eintritt bezahlt.',
          '„Vielleicht war es das Eichhörnchen“, flüsterte Milan.',
          '„Das Eichhörnchen ist unschuldig“, flüsterte Laura zurück. „Ich habe mich nur verzählt. Das passiert den besten Detektiven.“ Sie tippte auf ihr Notizbuch. „Neue Regel: erst zählen, dann rennen.“',
          'Milan hielt ihr seinen T-Rex hin. „Rexi hilft dir. Er kann aber nur bis drei.“',
        ],
        en: [
          'The tree was beautiful. It had shiny leaves, a sturdy trunk, and exactly zero secrets. Laura walked all the way around it. No fox. No hiding place. Nothing.',
          'Just a squirrel sitting on a branch, watching them as if it had bought a ticket.',
          '“Maybe the squirrel did it,” whispered Milan.',
          '“The squirrel is innocent,” Laura whispered back. “I just miscounted. It happens to the best detectives.” She tapped her notebook. “New rule: count first, then run.”',
          'Milan held out his T-Rex. “Rexy will help you. But he can only count to three.”',
        ],
      },
      choices: [
        {
          id: 'retry-code',
          label: {
            de: 'Zurück zum Zahlenstein und noch mal genau zählen',
            en: 'Go back to the number stone and count again carefully',
          },
          to: 'number-stone',
        },
        {
          id: 'pause-for-ice-cream',
          label: { de: 'Erst mal ein Eis, dann denkt es sich besser', en: 'Ice cream first, it helps you think' },
          to: 'ending-detour',
        },
      ],
    },
    {
      id: 'hollow-oak',
      kind: 'scene',
      scene: 'park-oak',
      mood: 'mystery',
      cast: ['laura', 'milan', 'mama'],
      title: { de: 'Die hohle Eiche', en: 'The Hollow Oak' },
      text: {
        de: [
          'E-I-C-H-E! Und da stand sie, dick und knorrig, wie ein Riese, der im Stehen eingeschlafen ist. Laura, Milan und Mama fassten sich an den Händen, aber der Stamm war so breit, dass sie nicht herumkamen.',
          'Auf der Rückseite war ein dunkles Loch. Genau auf Milans Augenhöhe.',
          '„Halt“, sagte Laura. „Erst leuchten, dann gucken. Und nie einfach reingreifen. Vielleicht wohnt da jemand.“',
          'Sie knipste ihre Taschenlampe an. Keine Eule. Kein Igel. Keine Spinne, jedenfalls keine große. Aber ganz hinten, unter trockenen Blättern, schimmerte es grün.',
          '„Ein Dino-Ei!“, hauchte Milan.',
          'Mama half beim Herausheben. Es war kein Dino-Ei. Es war eine grüne Blechkiste mit einem Fuchs auf dem Deckel und einem kleinen Schloss aus Messing. Lauras Herz klopfte: Bumm, tschak, bumm-bumm, tschak.',
        ],
        en: [
          'O-A-K! And there it stood, thick and gnarled, like a giant who had fallen asleep standing up. Laura, Milan, and Mum all held hands, but the trunk was so wide that they couldn’t reach around it.',
          'At the back there was a dark hole. Exactly at Milan’s eye level.',
          '“Wait,” said Laura. “First we shine a light, then we look. And never just stick your hand in. Somebody might live there.”',
          'She clicked on her torch. No owl. No hedgehog. No spider, or at least not a big one. But all the way at the back, under some dry leaves, something shimmered green.',
          '“A dinosaur egg!” breathed Milan.',
          'Mum helped lift it out. It wasn’t a dinosaur egg. It was a green tin box with a fox on the lid and a little brass lock. Laura’s heart was pounding: boom, chack, boom-boom, chack.',
        ],
      },
      funFact: {
        de: 'Eichen können viele Hundert Jahre alt werden. In ihren Höhlen wohnen Vögel, Fledermäuse und Käfer. Darum gilt: gucken ja, stören nein!',
        en: 'Oak trees can live for many hundreds of years. Birds, bats, and beetles make their homes in the hollows. So looking is fine, but don’t disturb anyone!',
      },
      choices: [
        {
          id: 'turn-key',
          label: { de: 'Den smaragdgrünen Schlüssel ins Schloss stecken', en: 'Put the emerald key in the lock' },
          to: 'time-capsule',
        },
        {
          id: 'count-to-three',
          label: {
            de: 'Mit Milan und Rexi bis drei zählen und aufschließen',
            en: 'Count to three with Milan and Rexy, then unlock it',
          },
          to: 'time-capsule',
        },
      ],
    },
    {
      id: 'time-capsule',
      kind: 'scene',
      scene: 'park-capsule',
      mood: 'warm',
      title: { de: 'Die Zeitkapsel der Smaragdfüchse', en: 'The Emerald Foxes’ Time Capsule' },
      text: {
        de: [
          'Klick! Der Schlüssel drehte sich, als hätte er all die Jahre nur auf Laura gewartet.',
          'In der Kiste lagen ein Brief, ein Foto, eine Handvoll grüner Fuchs-Abzeichen und eine Pokémon-Karte in einer Schutzhülle. Bisasam! Uralt und trotzdem wie neu.',
          'Milan vergaß fast zu atmen. „Grün“, flüsterte er. „Und fast ein Dino.“',
          'Laura las vor: „Hallo, du da in der Zukunft! Wir sind die Smaragdfüchse, der geheimste Detektivclub von Berlin. Wenn du das hier liest, bist du schlau genug, um zu uns zu gehören. Nimm dir ein Abzeichen! Und leg etwas für die nächsten Kinder hinein. Sommer 2000.“',
          'Auf dem Foto standen vier Kinder vor genau dieser Eiche. Das kleinste war ungefähr so alt wie Milan und hielt stolz einen Spielzeug-Dino in die Kamera.',
          'Laura stutzte. Irgendetwas an dem Foto kam ihr bekannt vor.',
        ],
        en: [
          'Click! The key turned as if it had been waiting for Laura all these years.',
          'Inside the box were a letter, a photo, a handful of green fox badges, and a Pokémon card in a plastic sleeve. Bulbasaur! Ancient, and still as good as new.',
          'Milan almost forgot to breathe. “Green,” he whispered. “And practically a dinosaur.”',
          'Laura read out loud: “Hello, you there in the future! We are the Emerald Foxes, the most secret detective club in Berlin. If you’re reading this, you’re clever enough to be one of us. Take a badge! And put something in for the next kids. Summer 2000.”',
          'In the photo, four kids were standing in front of this very oak. The smallest was about Milan’s age and was proudly holding a toy dinosaur up to the camera.',
          'Laura paused. Something about that photo looked familiar.',
        ],
      },
      choices: [
        {
          id: 'study-photo',
          label: {
            de: 'Das Foto ganz genau mit der Lupe untersuchen',
            en: 'Study the photo very closely with the magnifying glass',
          },
          to: 'ending-master',
        },
        {
          id: 'add-treasures',
          label: {
            de: 'Eigene Schätze für die nächsten Kinder hineinlegen',
            en: 'Add your own treasures for the next kids',
          },
          to: 'ending-clever',
        },
      ],
    },
    {
      id: 'ending-master',
      kind: 'ending',
      rank: 'master',
      scene: 'park-meadow',
      mood: 'party',
      cast: ['laura', 'milan', 'jale'],
      title: { de: 'Das kleinste Kind auf dem Foto', en: 'The Smallest Kid in the Photo' },
      text: {
        de: [
          'Laura hielt die Lupe über das kleinste Kind. An seinem Handgelenk war ein grünes Band. Mit einem Knoten wie eine kleine Blume! Genau wie am Schlüssel. Und genau wie bei …',
          '„Jale!“, rief Laura.',
          'Mit der Kiste unterm Arm liefen sie zurück zur Wiese. Als Jale das Foto sah, wurde sie ganz still. Dann lachte sie, und ein bisschen weinte sie auch, aber vor Freude. „Das bin ich! Da war ich fünf! Meine große Schwester Suna hat den Club gegründet. Sie hat immer gesagt: Vergiss den Tanz nicht. Irgendwann fragt dich jemand danach.“',
          'Sie riefen Suna sofort an. „Eine große Schwester und ein kleiner Bruder?“, jubelte es aus dem Telefon. „Dann ist unser Club ja in den besten Händen!“',
          'Jale steckte beiden ein Fuchs-Abzeichen an. Dann gab sie Milan die Bisasam-Karte. „Das war meine. Jetzt passt du auf sie auf.“',
          'Milan strahlte wie ein Pikachu unter Strom. Er dachte kurz nach und legte dann sein rotes Rennauto in die Kiste. „Für die nächsten Kinder. Am besten fährt es unter Bänke.“',
          'Laura schrieb einen Zettel dazu, natürlich in Geheimschrift. Unterschrieben war er mit: MBVSB & NJMBO.',
        ],
        en: [
          'Laura held the magnifying glass over the smallest kid. There was a green ribbon around her wrist. With a knot like a little flower! Just like the one on the key. And just like the one on …',
          '“Jale!” cried Laura.',
          'With the box under one arm, they hurried back to the meadow. When Jale saw the photo, she went very quiet. Then she laughed, and she cried a little too, but the happy kind. “That’s me! I was five! My big sister Suna started the club. She always told me: Don’t forget the dance. One day, somebody will ask you about it.”',
          'They called Suna right away. “A big sister and a little brother?” came a cheer from the phone. “Then our club is in the very best hands!”',
          'Jale pinned a fox badge on each of them. Then she handed Milan the Bulbasaur card. “This was mine. Now it’s your job to look after it.”',
          'Milan beamed like a fully charged Pikachu. He thought for a moment, then put his red race car in the box. “For the next kids. It drives best under benches.”',
          'Laura added a note, in secret code, of course. It was signed: MBVSB & NJMBO.',
        ],
      },
      teaser: {
        de: 'Schau dir das Foto in der Zeitkapsel ganz genau mit der Lupe an!',
        en: 'Take a magnifying glass to the photo in the time capsule!',
      },
      bonusCode: {
        prompt: {
          de: 'Wer hat den Zettel unterschrieben? Geh bei jedem Buchstaben einen Schritt zurück: Aus B wird A!',
          en: 'Who signed the note? Go back one step for every letter: B turns into A!',
        },
        cipher: 'MBVSB & NJMBO',
        solution: 'LAURA & MILAN',
      },
    },
    {
      id: 'ending-clever',
      kind: 'ending',
      rank: 'alternate',
      scene: 'park-oak',
      mood: 'warm',
      cast: ['laura', 'milan', 'mama'],
      title: { de: 'Ein Schatz für die Nächsten', en: 'A Treasure for the Next Kids' },
      text: {
        de: [
          'Laura musste nicht lange überlegen. Sie schrieb auf eine Seite aus ihrem Notizbuch: „Wir haben euer Geheimnis gefunden! Ein Tipp für alle nach uns: Nehmt jemanden mit, der klein ist. Laura und Milan“.',
          'Milan drehte sein rotes Rennauto hin und her. Dann legte er es ganz vorsichtig in die Kiste. „Damit die nächsten Kinder auch ein Rennen fahren können“, sagte er. Rexi blieb natürlich draußen. Ein Spürsaurier wird schließlich noch gebraucht.',
          'Der Bisasam-Karte winkte er zum Abschied. „Pass gut auf mein Auto auf!“',
          'Sie steckten sich die Fuchs-Abzeichen an und schlossen ab. Mama schob die Kiste zurück in die Eiche. Schlüssel und Karte kamen wieder unter die Bank, für die nächste Spürnase.',
          'Auf dem Heimweg tanzte Laura: drei Schritte vor, einmal drehen, zwei nach rechts. Nur eine Sache ließ ihr keine Ruhe. Das kleinste Kind auf dem Foto hatte ein grünes Band am Handgelenk. Wo hatte sie so eins heute schon mal gesehen?',
        ],
        en: [
          'Laura didn’t have to think for long. On a page from her detective notebook she wrote: “We found your secret! A tip for everyone who comes after us: bring somebody small. Laura and Milan.”',
          'Milan turned his red race car over and over in his hands. Then he placed it very carefully in the box. “So the next kids can have a race too,” he said. Rexy stayed out, of course. A sniffer-saurus is always needed.',
          'He waved goodbye to the Bulbasaur card. “Take good care of my car!”',
          'They pinned on their fox badges and locked the box. Mum slid it back into the oak. The key and the map went back under the bench, ready for the next super sleuth.',
          'Laura danced all the way home: three steps forward, one spin, two to the right. Just one thing kept bugging her. The smallest kid in the photo had a green ribbon around her wrist. Where had she seen one like that today?',
        ],
      },
      teaser: {
        de: 'Was würdest du für die nächsten Kinder in die Zeitkapsel legen?',
        en: 'What would you put in the time capsule for the next kids?',
      },
    },
    {
      id: 'ending-detour',
      kind: 'ending',
      rank: 'alternate',
      scene: 'park-ice',
      mood: 'warm',
      cast: ['laura', 'milan', 'mama'],
      title: { de: 'Fall vertagt, Eis gewonnen', en: 'Case on Hold, Ice Cream in Hand' },
      text: {
        de: [
          'Am Eiswagen gab es Waldmeister, und Waldmeister ist grün. Für Laura war die Sache damit klar. Milan nahm Schokolade. Rexi bekam auch etwas ab, vor allem auf die Nase.',
          'Sie setzten sich mit Mama auf eine Bank. Laura legte den smaragdgrünen Schlüssel neben sich und strich die Karte glatt. Eine gestrichelte Linie. Ein Baum mit Fragezeichen. So viel war noch offen!',
          '„Haben wir verloren?“, fragte Milan mit Schokolade bis zu den Ohren.',
          '„Quatsch“, sagte Laura. „Wir machen Pause. Ein Fall ist erst zu Ende, wenn die Chef-Detektivin das sagt.“',
          'Der Eisverkäufer beugte sich vor. „Eine alte Karte? Dann verrate ich euch was: Wo Zahlen stehen, verstecken sich manchmal Buchstaben.“',
          'Laura und Milan sahen sich an. Und dann aßen sie ihr Eis sehr, sehr schnell auf.',
        ],
        en: [
          'The ice cream cart had mint, and mint is green. For Laura, that settled it. Milan got chocolate. Rexy got some too, mostly on his nose.',
          'They sat down on a bench with Mum. Laura put the emerald key beside her and smoothed out the map. A dotted line. A tree with a question mark. There was still so much to find out!',
          '“Did we lose?” asked Milan, with chocolate all the way up to his ears.',
          '“No way,” said Laura. “We’re taking a break. A case isn’t over until the chief detective says so.”',
          'The ice cream man leaned forward. “An old map? Then let me tell you something: where there are numbers, there are sometimes letters hiding.”',
          'Laura and Milan looked at each other. And then they finished their ice cream very, very fast.',
        ],
      },
      teaser: {
        de: 'Auch Detektive brauchen mal eine Pause. Wonach schmeckt Grün?',
        en: 'Even detectives need a break. What does green taste like?',
      },
    },
  ],
};
