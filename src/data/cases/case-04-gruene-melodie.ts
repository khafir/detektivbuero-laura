import type { DetectiveCase } from '../types';

export const case04: DetectiveCase = {
  id: 'case-04-gruene-melodie',
  number: 4,
  emblem: 'melody',
  title: { de: 'Das Geheimnis der grünen Melodie', en: 'The Secret of the Green Melody' },
  tagline: {
    de: 'Ein Sommerfest, ein nasses grünes Band und ein verschwundenes Notenblatt. Wo steckt die grüne Melodie?',
    en: 'A summer festival, a wet green ribbon and a missing music sheet. Where is the green melody?',
  },
  place: { de: 'Kiezfest in Berlin', en: 'Neighbourhood festival in Berlin' },
  start: 'ankunft',
  badge: {
    title: { de: 'Grüne Spürnase', en: 'Green Super Sleuth' },
    description: { de: 'Finde das Meister-Ende auf dem Kiezfest.', en: 'Find the master ending at the festival.' },
  },
  clues: [
    {
      id: 'nasses-band',
      icon: 'ribbon',
      title: { de: 'Nasses grünes Band', en: 'Wet green ribbon' },
      note: {
        de: 'Hing an Bahn 4 und ist noch tropfnass. Jemand ist vom Becken direkt zur Bühne gelaufen.',
        en: 'It was hanging at lane 4 and is still dripping wet. Someone ran straight from the pool to the stage.',
      },
    },
    {
      id: 'markierte-seite',
      icon: 'page',
      title: { de: 'Markierte Buchseite', en: 'Marked book page' },
      note: {
        de: 'Auf Seite 8 ist unterstrichen: „Wenn Bahn und Hüpfer dieselbe Zahl zeigen, verdopple sie. Das ist das Fach.“',
        en: 'Underlined on page 8: “When the lane and the hops show the same number, double it. That is the cubby.”',
      },
    },
    {
      id: 'schrittkarte',
      icon: 'step-card',
      title: { de: 'Tanz-Schrittkarte', en: 'Dance step card' },
      note: {
        de: 'So beginnt die grüne Melodie: viermal hüpfen, dann drehen. Die Hüpferzahl ist 4.',
        en: 'This is how the green melody starts: hop four times, then turn. The hop count is 4.',
      },
    },
    {
      id: 'melodie-ecke',
      icon: 'scrap',
      title: { de: 'Abgerissene Melodie-Ecke', en: 'Torn melody corner' },
      note: {
        de: 'Lag unter der Bank. In grüner Schrift steht da: „Fach mit der doppelten Bahnzahl“.',
        en: 'It was under the bench. In green ink it says: “Cubby with the doubled lane number”.',
      },
    },
  ],
  nodes: [
    {
      id: 'ankunft',
      kind: 'scene',
      scene: 'fest-square',
      cast: ['laura', 'mira'],
      title: { de: 'Wimpel über dem Kiez', en: 'Pennants over the neighbourhood' },
      text: {
        de: [
          'Die Sonne steht hoch über den Berliner Dächern. Zwischen den Häusern flattern bunte Wimpel. Es riecht nach Waffeln, Sonnencreme und Chlor.',
          'Laura hält ihr grünes Detektiv-Notizbuch fest an sich gedrückt. Heute ist Sommerfest. Heute darf getanzt, geschwommen und gelesen werden. Genau ihr Lieblingstag.',
          'Da rennt ein Mädchen über den Platz. Die Haare sind noch nass. „Die grüne Melodie ist weg!“, ruft sie. „Ohne das Notenblatt kann der Abschlusstanz nicht beginnen!“',
          'Laura klappt das Notizbuch auf. Ein neuer Fall. Und er beginnt genau hier.',
        ],
        en: [
          'The sun sits high above the Berlin rooftops. Colourful pennants flutter between the buildings. The air smells of waffles, sunscreen, and chlorine.',
          'Laura holds her green detective notebook close. Today is the summer festival. Today there is dancing, swimming, and reading. Exactly her favourite kind of day.',
          'Then a girl runs across the square. Her hair is still wet. “The green melody is gone!” she calls. “Without the music sheet, the closing dance can’t begin!”',
          'Laura opens her notebook. A new case. And it starts right here.',
        ],
      },
      choices: [
        {
          id: 'buehne',
          label: { de: 'Sofort zur Tanzbühne laufen', en: 'Run straight to the dance stage' },
          to: 'buehne',
        },
        {
          id: 'fest-umweg',
          label: { de: 'Erst mal eine Runde plantschen und umschauen', en: 'Splash around first and look around' },
          to: 'fest-umweg',
        },
      ],
    },
    {
      id: 'buehne',
      kind: 'scene',
      scene: 'fest-stage',
      mood: 'mystery',
      cast: ['laura'],
      title: { de: 'Die leere Bühne', en: 'The empty stage' },
      text: {
        de: [
          'Auf der kleinen Holzbühne steht ein Notenständer. Darauf klemmt nur noch eine leere Wäscheklammer. Das Blatt ist weg.',
          'Bunte Tanzschuhe stehen in einer Reihe. Ein Lautsprecher summt leise. Gleich sollte die Probe beginnen.',
          'Laura schreibt in ihr Notizbuch: Notenblatt fehlt. Bühne leer. Wer war zuletzt hier?',
          'Drei Spuren liegen nah beieinander: die Tanzlehrerin, das Kinderbecken und der Büchertisch.',
        ],
        en: [
          'A music stand waits on the little wooden stage. Only an empty clothes peg is left. The sheet is gone.',
          'Bright dance shoes stand in a row. A loudspeaker hums softly. Rehearsal should start any minute.',
          'Laura writes in her notebook: Music sheet missing. Stage empty. Who was here last?',
          'Three trails sit close together: the dance teacher, the kids’ pool, and the book stall.',
        ],
      },
      choices: [
        {
          id: 'tanzlehrerin',
          label: { de: 'Mit der Tanzlehrerin sprechen', en: 'Talk to the dance teacher' },
          to: 'tanzlehrerin',
        },
        {
          id: 'schwimmbecken',
          label: { de: 'Zum Kinderbecken gehen', en: 'Go to the kids’ pool' },
          to: 'schwimmbecken',
        },
        {
          id: 'buechertisch',
          label: { de: 'Den Büchertisch ansehen', en: 'Look at the book stall' },
          to: 'buechertisch',
        },
      ],
    },
    {
      id: 'tanzlehrerin',
      kind: 'scene',
      scene: 'fest-stage',
      mood: 'warm',
      cast: ['laura', 'sommer'],
      title: { de: 'Frau Sommer macht sich Sorgen', en: 'Ms Sommer is worried' },
      text: {
        de: [
          'Frau Sommer kniet neben den Tanzschuhen und sucht unter der Bühne. „Eben lag das Blatt noch hier“, sagt sie. „Die grüne Melodie ist unser Abschlusslied. Ohne die Schritte wird das ein Kuddelmuddel.“',
          'Laura fragt: „Wer war in der Nähe?“ Frau Sommer überlegt. „Die Tanzkinder waren kurz am Becken, um sich abzukühlen. Mira auch. Sie schwimmt und tanzt gleich gern.“',
          'Dann senkt sie die Stimme. „Mira war heute sehr still. Fast so, als hätte sie ein Geheimnis.“',
          'Laura nickt. Noch ist das kein Beweis. Aber eine Spürnase merkt sich jedes Detail.',
        ],
        en: [
          'Ms Sommer kneels beside the dance shoes and searches under the stage. “The sheet was here a moment ago,” she says. “The green melody is our closing song. Without the steps, it will be a jumble.”',
          'Laura asks, “Who was nearby?” Ms Sommer thinks. “The dancers cooled off at the pool for a bit. Mira too. She loves swimming and dancing just the same.”',
          'Then she lowers her voice. “Mira was very quiet today. Almost as if she had a secret.”',
          'Laura nods. That is not proof yet. But a keen detective remembers every detail.',
        ],
      },
      choices: [
        {
          id: 'schwimmbecken',
          label: { de: 'Am Becken nach Mira suchen', en: 'Look for Mira at the pool' },
          to: 'schwimmbecken',
        },
        {
          id: 'tanzprobe',
          label: { de: 'Zur Tanzprobe gehen', en: 'Go to dance rehearsal' },
          to: 'tanzprobe',
        },
        {
          id: 'buechertisch',
          label: { de: 'Beim Büchertisch nachfragen', en: 'Ask at the book stall' },
          to: 'buechertisch',
        },
      ],
    },
    {
      id: 'schwimmbecken',
      kind: 'scene',
      scene: 'fest-pool',
      cast: ['laura'],
      clue: 'nasses-band',
      title: { de: 'Bahn 4 glitzert', en: 'Lane 4 sparkles' },
      text: {
        de: [
          'Das Kinderbecken liegt hinter der Bühne. Vier Bahnen sind mit bunten Leinen getrennt. Das Wasser glitzert grün, weil sich die Wimpel darin spiegeln.',
          'An Bahn 4 hängt ein nasses grünes Band am Startblock. Laura hebt es vorsichtig auf. Es tropft auf ihre Sandalen.',
          '„Das Band gehört zu einem Tanzzopf“, murmelt sie. „Wer so nass hier war, kam direkt aus dem Wasser.“',
          'Sie klebt eine Skizze ins Notizbuch: Bahn 4. Grünes Band. Nasse Spur.',
        ],
        en: [
          'The kids’ pool sits behind the stage. Four lanes are divided by bright ropes. The water sparkles green, with the pennants shining in it.',
          'A wet green ribbon hangs from the starting block at lane 4. Laura picks it up carefully. It drips onto her sandals.',
          '“This ribbon belongs on a dance braid,” she murmurs. “Whoever was this wet came straight out of the water.”',
          'She sticks a sketch into her notebook: Lane 4. Green ribbon. Wet trail.',
        ],
      },
      choices: [
        {
          id: 'bademeister',
          label: { de: 'Den Bademeister fragen', en: 'Ask the lifeguard' },
          to: 'bademeister',
        },
        {
          id: 'buechertisch',
          label: { de: 'Zum Büchertisch weitergehen', en: 'Continue to the book stall' },
          to: 'buechertisch',
        },
        {
          id: 'buehne',
          label: { de: 'Zurück zur Bühne', en: 'Back to the stage' },
          to: 'buehne',
        },
      ],
    },
    {
      id: 'bademeister',
      kind: 'scene',
      scene: 'fest-lockers',
      cast: ['laura', 'beck'],
      title: { de: 'Herr Beck und die Schließfächer', en: 'Mr Beck and the cubbies' },
      text: {
        de: [
          'Herr Beck sitzt auf seinem hohen Stuhl und pfeift leise. „Alles ruhig im Wasser“, sagt er. „Aber vorhin war ein Mädchen mit Tanzschuhen hier. Sie hatte ein Blatt in der Hand.“',
          'Laura zeigt ihm das nasse Band. Herr Beck nickt. „Die Schließfächer sind gleich da drüben. Manche Kinder legen dort Handtücher ab. Heute sind sie zu, bis der Abschlusstanz vorbei ist.“',
          'An der Wand hängen kleine grüne Türen mit Zahlen. Laura zählt: eins bis acht. Fach 8 ist ganz oben, nah am Sonnenschirm.',
          '„Ohne die richtige Zahl geht da nichts auf“, sagt Herr Beck freundlich. „Und klettern gilt hier nicht. Erst denken, dann fragen.“',
        ],
        en: [
          'Mr Beck sits on his tall chair and whistles softly. “All quiet in the water,” he says. “But a little while ago a girl in dance shoes was here. She had a sheet of paper in her hand.”',
          'Laura shows him the wet ribbon. Mr Beck nods. “The cubbies are right over there. Some kids leave towels in them. Today they stay shut until the closing dance is over.”',
          'Small green doors with numbers hang on the wall. Laura counts: one to eight. Cubby 8 is at the top, close to the sun umbrella.',
          '“Nothing opens without the right number,” Mr Beck says kindly. “And climbing is not allowed. Think first, then ask.”',
        ],
      },
      choices: [
        {
          id: 'schwimmbecken',
          label: { de: 'Nochmal die Bahnen ansehen', en: 'Look at the lanes again' },
          to: 'schwimmbecken',
        },
        {
          id: 'tanzprobe',
          label: { de: 'Zur Tanzprobe gehen', en: 'Go to dance rehearsal' },
          to: 'tanzprobe',
        },
        {
          id: 'notizbuch',
          label: { de: 'Die Spuren im Notizbuch ordnen', en: 'Sort the clues in the notebook' },
          to: 'notizbuch',
        },
      ],
    },
    {
      id: 'buechertisch',
      kind: 'scene',
      scene: 'fest-books',
      cast: ['laura', 'lindner'],
      title: { de: 'Der Büchertisch im Schatten', en: 'The book stall in the shade' },
      text: {
        de: [
          'Unter einer Kastanie steht der Büchertisch der Kiezbibliothek. Frau Lindner stapelt Sommergeschichten. Daneben liegen alte Rätselbücher mit Eselsohren.',
          'Laura stutzt: Ein Buch liegt falsch herum. Als hätte jemand es eilig zugeklappt.',
          '„Mira war vorhin hier“, sagt Frau Lindner. „Sie hat in einem Rätselbuch gelesen und etwas abgeschrieben. Dann ist sie Richtung Becken gelaufen.“',
          'Laura zieht das Buch hervor. Zwischen den Seiten steckt ein Lesezeichen aus grünem Papier.',
        ],
        en: [
          'The neighbourhood library’s book stall stands under a chestnut tree. Ms Lindner stacks summer stories. Beside them lie old puzzle books with dog-eared pages.',
          'Laura stops short: one book is lying the wrong way round, as if someone shut it in a hurry.',
          '“Mira was here a little while ago,” says Ms Lindner. “She read a puzzle book and copied something down. Then she ran towards the pool.”',
          'Laura pulls the book free. A bookmark of green paper is tucked between the pages.',
        ],
      },
      choices: [
        {
          id: 'raetselbuch',
          label: { de: 'Die markierte Seite genau lesen', en: 'Read the marked page carefully' },
          to: 'raetselbuch',
        },
        {
          id: 'schwimmbecken',
          label: { de: 'Zum Kinderbecken gehen', en: 'Go to the kids’ pool' },
          to: 'schwimmbecken',
        },
        {
          id: 'tanzprobe',
          label: { de: 'Zur Tanzprobe gehen', en: 'Go to dance rehearsal' },
          to: 'tanzprobe',
        },
      ],
    },
    {
      id: 'tanzprobe',
      kind: 'scene',
      scene: 'fest-meadow',
      cast: ['laura', 'sommer'],
      clue: 'schrittkarte',
      title: { de: 'Vier Hüpfer und eine Drehung', en: 'Four hops and a turn' },
      text: {
        de: [
          'Auf der Wiese neben der Bühne üben die Tanzkinder. Ohne Notenblatt summen sie die Melodie nur halb. Die Schritte geraten durcheinander.',
          'Ein Mädchen reicht Laura eine kleine Schrittkarte. „Die hat Frau Sommer uns vorher gezeigt. Die grüne Melodie beginnt mit vier Hüpfern. Dann kommt die Drehung.“',
          'Laura tippt den Takt mit. Eins, zwei, drei, vier. Dann drehen. Die Zahl bleibt hängen: 4.',
          'Am Rand der Wiese liegt ein zweites grünes Band, trocken diesmal. Mira ist nirgends zu sehen.',
        ],
        en: [
          'On the grass beside the stage, the dancers practise. Without the music sheet they hum only half the melody. The steps get mixed up.',
          'A girl hands Laura a small step card. “Ms Sommer showed us this earlier. The green melody starts with four hops. Then comes the turn.”',
          'Laura taps the beat. One, two, three, four. Then turn. The number sticks: 4.',
          'At the edge of the grass lies a second green ribbon, dry this time. Mira is nowhere to be seen.',
        ],
      },
      choices: [
        {
          id: 'notizbuch',
          label: { de: 'Die Spuren im Notizbuch ordnen', en: 'Sort the clues in the notebook' },
          to: 'notizbuch',
        },
        {
          id: 'tanzlehrerin',
          label: { de: 'Nochmal mit Frau Sommer sprechen', en: 'Talk to Ms Sommer again' },
          to: 'tanzlehrerin',
        },
        {
          id: 'buechertisch',
          label: { de: 'Zum Büchertisch gehen', en: 'Go to the book stall' },
          to: 'buechertisch',
        },
      ],
    },
    {
      id: 'raetselbuch',
      kind: 'scene',
      scene: 'fest-page',
      clue: 'markierte-seite',
      title: { de: 'Seite 8 im Rätselbuch', en: 'Page 8 in the puzzle book' },
      text: {
        de: [
          'Laura setzt sich in den Schatten und schlägt Seite 8 auf. Oben steht eine kleine Geschichte über einen vergesslichen Zauberer. Unten ist ein Satz dick unterstrichen.',
          '„Wenn Bahn und Hüpfer dieselbe Zahl zeigen, verdopple sie. Das ist das Fach.“',
          'Daneben hat jemand mit Bleistift eine winzige 4 gemalt und wieder wegradiert. Nur der Abdruck ist geblieben.',
          'Laura flüstert: „Bahn 4. Und wenn die Hüpfer auch 4 sind …“ Sie klappt das Buch zu. Jetzt braucht sie die Schrittkarte oder ihr Notizbuch.',
        ],
        en: [
          'Laura sits in the shade and opens page 8. At the top is a little story about a forgetful wizard. At the bottom, one sentence is underlined in thick pencil.',
          '“When the lane and the hops show the same number, double it. That is the cubby.”',
          'Beside it, someone drew a tiny 4 in pencil and rubbed it out again. Only the dent remains.',
          'Laura whispers, “Lane 4. And if the hops are 4 as well …” She closes the book. Now she needs the step card or her notebook.',
        ],
      },
      choices: [
        {
          id: 'notizbuch',
          label: { de: 'Alles im grünen Notizbuch verbinden', en: 'Connect everything in the green notebook' },
          to: 'notizbuch',
        },
        {
          id: 'raetsel',
          label: { de: 'Das Rätsel jetzt schon versuchen', en: 'Try the riddle right now' },
          to: 'raetsel',
          requires: ['nasses-band', 'schrittkarte', 'melodie-ecke'],
        },
        {
          id: 'buechertisch',
          label: { de: 'Zurück zum Büchertisch', en: 'Back to the book stall' },
          to: 'buechertisch',
        },
      ],
    },
    {
      id: 'notizbuch',
      kind: 'scene',
      scene: 'fest-notebook',
      mood: 'warm',
      clue: 'melodie-ecke',
      title: { de: 'Lauras grünes Detektiv-Notizbuch', en: 'Laura’s green detective notebook' },
      text: {
        de: [
          'Laura setzt sich auf die Bank neben der Bühne und legt ihr grünes Detektiv-Notizbuch auf die Knie. Spur für Spur klebt sie alles untereinander.',
          'Unter der Bank kitzelt etwas ihre Sandale. Ein abgerissener Zettel. Darauf steht in grüner Schrift: Fach mit der doppelten Bahnzahl.',
          'Laura hält den Atem an. Bahn 4. Doppelte Bahnzahl. „Das ist kein Zufall“, murmelt sie.',
          '„Die Melodie ist nicht gestohlen“, sagt sie leise. „Sie ist versteckt. Und jemand wollte, dass nur eine echte Spürnase sie findet.“',
        ],
        en: [
          'Laura sits on the bench beside the stage and lays her green detective notebook on her knees. Clue by clue, she sticks the trails one under the other.',
          'Something tickles her sandal under the bench. A torn scrap of paper. In green ink it says: Cubby with the doubled lane number.',
          'Laura holds her breath. Lane 4. Doubled lane number. “That’s no coincidence,” she murmurs.',
          '“The melody wasn’t stolen,” she says softly. “It was hidden. And someone wanted only a real detective to find it.”',
        ],
      },
      choices: [
        {
          id: 'raetsel',
          label: { de: 'Das Fach-Rätsel lösen', en: 'Solve the cubby riddle' },
          to: 'raetsel',
          requires: ['nasses-band', 'markierte-seite', 'schrittkarte'],
        },
        {
          id: 'tanzprobe',
          label: { de: 'Noch einmal zur Tanzprobe', en: 'Go back to dance rehearsal' },
          to: 'tanzprobe',
        },
        {
          id: 'schwimmbecken',
          label: { de: 'Am Kinderbecken weitersuchen', en: 'Search by the kids’ pool' },
          to: 'schwimmbecken',
          hiddenWith: 'nasses-band',
        },
        {
          id: 'buechertisch',
          label: { de: 'Am Büchertisch weitersuchen', en: 'Search at the book stall' },
          to: 'buechertisch',
        },
      ],
    },
    {
      id: 'raetsel',
      kind: 'riddle',
      scene: 'fest-lockers',
      mood: 'mystery',
      cast: ['laura', 'beck'],
      title: { de: 'Welche Zahl öffnet das Fach?', en: 'Which number opens the cubby?' },
      text: {
        de: [
          'Laura steht vor den grünen Schließfächern. Herr Beck nickt ihr zu, bleibt aber auf seinem Stuhl. Das hier muss sie allein knacken.',
          'In ihrem Kopf tanzen die Spuren: Bahn 4. Vier Hüpfer. Seite 8. Und der Satz aus dem Rätselbuch.',
          'Wenn Bahn und Hüpfer dieselbe Zahl zeigen, verdopple sie. Das ist das Fach.',
          'Laura legt den Stift bereit. Eine Zahl. Mehr braucht das Schloss nicht.',
        ],
        en: [
          'Laura stands in front of the green cubbies. Mr Beck nods to her, but stays on his chair. She has to crack this one herself.',
          'The clues dance in her head: lane 4. Four hops. Page 8. And the sentence from the puzzle book.',
          'When the lane and the hops show the same number, double it. That is the cubby.',
          'Laura holds her pencil ready. One number. That is all the lock needs.',
        ],
      },
      riddle: {
        type: 'code',
        solution: '8',
        prompt: {
          de: 'Welche Fachnummer öffnet das Versteck der grünen Melodie?',
          en: 'Which cubby number opens the hiding place of the green melody?',
        },
        exhibit: {
          title: { de: 'Lauras Spuren', en: 'Laura’s clues' },
          rows: [
            { label: { de: 'Nasses Band', en: 'Wet ribbon' }, value: { de: 'an Bahn 4', en: 'at lane 4' } },
            { label: { de: 'Schrittkarte', en: 'Step card' }, value: { de: 'viermal hüpfen', en: 'hop four times' } },
          ],
          noteTitle: { de: 'Rätselbuch, Seite 8', en: 'Puzzle book, page 8' },
          notes: {
            de: ['Zeigen Bahn und Hüpfer dieselbe Zahl?', 'Dann verdopple sie. Das ist das Fach.'],
            en: ['Do the lane and the hops show the same number?', 'Then double it. That is the cubby.'],
          },
        },
        hints: {
          de: [
            'Noch bleibt das Fach zu. Schau auf das nasse Band: An welcher Bahn hing es?',
            'Gut überlegt! Die Schrittkarte sagt: viermal hüpfen. Ist das dieselbe Zahl wie bei der Bahn? Dann verdopple sie.',
            'Verdoppeln heißt: dieselbe Zahl noch einmal dazu. Was ist 4 plus 4?',
          ],
          en: [
            'The cubby stays shut. Look at the wet ribbon: which lane was it hanging at?',
            'Good thinking! The step card says: hop four times. Is that the same number as the lane? Then double it.',
            'Doubling means adding the same number again. What is 4 plus 4?',
          ],
        },
        success: { de: 'Klack! Fach 8 ist das richtige.', en: 'Click! Cubby 8 is the right one.' },
      },
      onSolved: { label: { de: 'Fach 8 öffnen lassen', en: 'Have cubby 8 opened' }, to: 'schliessfach' },
      choices: [
        {
          id: 'notizbuch',
          label: { de: 'Noch einmal ins Notizbuch schauen', en: 'Look in the notebook again' },
          to: 'notizbuch',
        },
      ],
    },
    {
      id: 'schliessfach',
      kind: 'scene',
      scene: 'fest-locker-open',
      cast: ['laura', 'beck'],
      title: { de: 'Fach 8 geht auf', en: 'Cubby 8 opens' },
      text: {
        de: [
          'Laura nennt die Zahl. Herr Beck dreht den kleinen Schlüssel. Fach 8 springt auf.',
          'Drinnen liegt das Notenblatt der grünen Melodie, sauber in ein Handtuch gewickelt. Kein Knick. Kein Fleck. Nur ein grünes Band als Schleife.',
          '„Jemand hat es gehütet“, sagt Laura. „Nicht gestohlen.“',
          'Hinter dem Sonnenschirm bewegt sich etwas. Ein nasser Tanzschuh. Mira.',
        ],
        en: [
          'Laura says the number. Mr Beck turns the little key. Cubby 8 pops open.',
          'Inside lies the music sheet of the green melody, wrapped neatly in a towel. No crease. No stain. Only a green ribbon tied like a bow.',
          '“Someone kept it safe,” Laura says. “Nobody stole it.”',
          'Something moves behind the sun umbrella. A wet dance shoe. Mira.',
        ],
      },
      choices: [
        {
          id: 'gespraech-mira',
          label: { de: 'Mira ruhig ansprechen', en: 'Speak to Mira calmly' },
          to: 'gespraech-mira',
        },
        {
          id: 'ende-klug',
          label: { de: 'Das Blatt gleich zur Bühne bringen', en: 'Take the sheet straight to the stage' },
          to: 'ende-klug',
        },
      ],
    },
    {
      id: 'gespraech-mira',
      kind: 'scene',
      scene: 'fest-locker-open',
      mood: 'warm',
      cast: ['laura', 'mira'],
      title: { de: 'Miras Geheimnis', en: 'Mira’s secret' },
      text: {
        de: [
          'Mira tritt vor. Ihre Wangen sind rot, und das ist nicht nur von der Sonne. „Ich wollte die Melodie nicht klauen“, sagt sie schnell. „Ich wollte sie nur üben. Allein. Damit ich beim Abschlusstanz keinen Fehler mache.“',
          'Sie knetet das Handtuch. „Am Becken hatte ich Angst, das Blatt könnte ins Wasser fallen. Also hab ich es in Fach 8 gelegt. Die Zahl steht in meinem Rätselbuch. Dann hat Herr Beck die Fächer zugemacht, und ich kam nicht mehr ran.“',
          'Laura hört zu. Eine gute Spürnase findet nicht nur Dinge. Sie findet auch Gründe.',
          '„Du kannst die Melodie“, sagt Laura. „Und du musst sie nicht allein tanzen.“',
        ],
        en: [
          'Mira steps forward. Her cheeks are red, and not only from the sun. “I didn’t want to steal the melody,” she says quickly. “I only wanted to practise it. Alone. So I wouldn’t make a mistake in the closing dance.”',
          'She twists the towel. “At the pool I was afraid the sheet might fall in the water. So I put it in cubby 8. The number is in my puzzle book. Then Mr Beck shut the cubbies, and I couldn’t get it back.”',
          'Laura listens. A good detective finds more than things. She finds reasons too.',
          '“You know the melody,” Laura says. “And you don’t have to dance it alone.”',
        ],
      },
      choices: [
        {
          id: 'ende-meister',
          label: { de: 'Mit Mira zu Frau Sommer gehen und alle Spuren zeigen', en: 'Go to Ms Sommer with Mira and show her every clue' },
          to: 'ende-meister',
        },
        {
          id: 'ende-klug',
          label: { de: 'Mira das Blatt geben und mitfeiern', en: 'Give Mira the sheet and join the party' },
          to: 'ende-klug',
        },
      ],
    },
    {
      id: 'ende-meister',
      kind: 'ending',
      rank: 'master',
      scene: 'fest-stage-sheet',
      mood: 'party',
      cast: ['mira', 'laura', 'sommer'],
      title: { de: 'Vier Hüpfer und eine neue Freundin', en: 'Four Hops and a New Friend' },
      text: {
        de: [
          'Laura schlägt ihr grünes Detektiv-Notizbuch auf. Spur für Spur liegt alles bereit. Wer gründlich gesucht hat, sieht jetzt das ganze Bild.',
          'Sie erklärt Frau Sommer alles, ruhig und genau. Mira nickt bei jedem Satz. Niemand schimpft. Frau Sommer legt Mira eine Hand auf die Schulter. „Üben ist gut. Verstecken macht nur Bauchweh.“',
          'Dann beginnt der Abschlusstanz. Laura tanzt mit. Mira auch. Vier Hüpfer, eine Drehung, und die grüne Melodie klingt über den ganzen Kiez.',
          'Laura schreibt den letzten Satz ins Notizbuch: Fall gelöst! Die Spürnase hat nicht nur das Blatt gefunden, sondern auch eine neue Freundin.',
        ],
        en: [
          'Laura opens her green detective notebook. Clue by clue, the trail is ready. Anyone who searched carefully can see the whole picture now.',
          'She tells Ms Sommer everything, calmly and clearly. Mira nods at every sentence. Nobody scolds. Ms Sommer rests a hand on Mira’s shoulder. “Practising is good. Hiding things only gives you a tummy ache.”',
          'Then the closing dance begins. Laura dances too. So does Mira. Four hops, one turn, and the green melody rings across the whole neighbourhood.',
          'Laura writes the last line in her notebook: Case closed! The detective found more than the sheet. She found a new friend too.',
        ],
      },
      teaser: {
        de: 'Warum lag das Blatt in Fach 8? Sprich ruhig mit Mira, und dann erklärt es gemeinsam.',
        en: 'Why was the sheet in cubby 8? Speak to Mira calmly, then explain it together.',
      },
    },
    {
      id: 'ende-klug',
      kind: 'ending',
      rank: 'alternate',
      scene: 'fest-stage-sheet',
      mood: 'warm',
      cast: ['laura', 'mira'],
      title: { de: 'Die Melodie ist zurück', en: 'The melody is back' },
      text: {
        de: [
          'Laura bringt das Notenblatt zur Bühne. Frau Sommer lacht vor Erleichterung. Die Tanzkinder stellen sich auf. Die Musik kann beginnen.',
          'Mira steht in der zweiten Reihe und tanzt die vier Hüpfer besonders vorsichtig. Laura winkt ihr zu. Das Rätsel ist gelöst, und das Fest ist gerettet.',
          'Laura hat klug gedacht und die richtige Zahl gefunden. Nur eine Zeile im Notizbuch bleibt leer: Warum lag das Blatt in Fach 8? Das weiß Frau Sommer bis heute nicht.',
          'Fall gelöst! Die grüne Melodie gehört wieder allen.',
        ],
        en: [
          'Laura brings the music sheet to the stage. Ms Sommer laughs with relief. The dancers line up. The music can begin.',
          'Mira stands in the second row and dances the four hops extra carefully. Laura waves to her. The riddle is solved, and the festival is saved.',
          'Laura thought cleverly and found the right number. Just one line in the notebook stays empty: why was the sheet in cubby 8? Ms Sommer still doesn’t know.',
          'Case closed! The green melody belongs to everyone again.',
        ],
      },
      teaser: {
        de: 'Was passiert, wenn du das Notenblatt sofort zur Bühne bringst?',
        en: 'What happens if you take the music sheet straight to the stage?',
      },
    },
    {
      id: 'fest-umweg',
      kind: 'scene',
      scene: 'fest-pool',
      mood: 'warm',
      cast: ['laura', 'mira'],
      title: { de: 'Erst mal feiern', en: 'Celebrate first' },
      text: {
        de: [
          'Laura steckt das Notizbuch in die Tasche. Nur kurz, denkt sie. Eine Runde im Kinderbecken. Ein Lied an der Bühne. Einmal am Waffelstand schnuppern.',
          'Das Wasser ist herrlich kühl. Laura taucht die Hände ein und lacht. Neben ihr sitzt Mira auf dem Beckenrand und baumelt mit den Füßen.',
          '„Du siehst aus, als hättest du was verloren“, sagt Laura freundlich. Mira wird still. Dann flüstert sie: „Nicht ich. Die Melodie. Ich weiß, wo sie ist. Ich hab mich nur nicht getraut, es zu sagen.“',
          'Manchmal findet eine Spürnase die Wahrheit, weil sie zuerst nett ist.',
        ],
        en: [
          'Laura tucks the notebook into her bag. Just for a minute, she thinks. One splash in the kids’ pool. One song by the stage. One sniff at the waffle stand.',
          'The water is wonderfully cool. Laura dips her hands in and laughs. Beside her, Mira sits on the pool edge and dangles her feet.',
          '“You look as if you lost something,” Laura says kindly. Mira goes quiet. Then she whispers, “Not me. The melody. I know where it is. I just didn’t dare say so.”',
          'Sometimes a detective finds the truth because she is kind first.',
        ],
      },
      choices: [
        {
          id: 'ende-umweg',
          label: { de: 'Mit Mira zum Bademeister gehen', en: 'Go with Mira to the lifeguard' },
          to: 'ende-umweg',
        },
        {
          id: 'buehne',
          label: { de: 'Doch noch richtig ermitteln', en: 'Investigate properly after all' },
          to: 'buehne',
        },
      ],
    },
    {
      id: 'ende-umweg',
      kind: 'ending',
      rank: 'alternate',
      scene: 'fest-square',
      mood: 'warm',
      cast: ['laura', 'mira'],
      title: { de: 'Ein fröhlicher Umweg', en: 'A happy detour' },
      text: {
        de: [
          'Mira zeigt auf Fach 8. Herr Beck öffnet es, weil Mira die Zahl nun laut sagt. Das Notenblatt ist da, trocken und bereit.',
          'Laura hat heute viel geplanscht und wenig kombiniert. Trotzdem ist die grüne Melodie zurück. Der Abschlusstanz beginnt, und Laura klatscht im Takt.',
          'Auf dem Heimweg schreibt sie nur einen Satz ins Notizbuch: Nächstes Mal ermittle ich zuerst. Heute war der Umweg trotzdem schön.',
          'Das Fest geht zu Ende. Die Wimpel tanzen. Und Laura lächelt, weil auch ein Umweg ein gutes Ende haben kann.',
        ],
        en: [
          'Mira points to cubby 8. Mr Beck opens it, because Mira now says the number out loud. The music sheet is there, dry and ready.',
          'Laura splashed a lot today and puzzled only a little. Still, the green melody is back. The closing dance begins, and Laura claps in time.',
          'On the way home she writes only one line in her notebook: Next time I’ll investigate first. Today the detour was lovely anyway.',
          'The festival ends. The pennants dance. And Laura smiles, because even a detour can have a good ending.',
        ],
      },
      teaser: {
        de: 'Heute ist Sommerfest! Was passiert, wenn du dir erst mal Zeit zum Plantschen nimmst?',
        en: 'It’s the summer festival! What happens if you take time for a splash first?',
      },
    },
  ],
};
