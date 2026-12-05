export type QuizQuestion = {
  id: number
  question: string
  options: [string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3
  explanation: string
}

export const questions: QuizQuestion[] = [
  {
    id: 1,
    question:
      'Þú ert með sex kleinur og tekur fjórar þeirra með þér inn í herbergi. Hversu margar kleinur tókstu með þér?',
    options: ['2 kleinur', '6 kleinur', '4 kleinur', '0 kleinur, borðaðir þær allar á leiðinni'],
    correctIndex: 2,
    explanation: 'Þú tókst fjórar. Hvað varð um hinar er önnur saga.😋',
  },
  {
    id: 2,
    question:
      'Amma, mamma og dóttir fá sér köku. Þær eru tvær mæður og tvær dætur. Hvað þarf að minnsta kosti marga diska ef hver fær sinn?',
    options: ['3 diska', '2 diska', '4 diska', '5 diska, ef amma hefur eitthvað um það að segja'],
    correctIndex: 0,
    explanation: 'Mamman er bæði dóttir ömmunnar og móðir yngstu stelpunnar.🎂',
  },
  {
    id: 3,
    question:
      'Í herbergi eru fjögur horn. Köttur situr í hverju horni og sér hina þrjá kettina. Hvað eru margir kettir í herberginu?',
    options: ['12 horn', '16 kleinur', '4 kettir ', '8 kökur'],
    correctIndex: 2,
    explanation: 'Einn köttur í hverju horni. Þeir sjá bara hvorn annan.😻',
  },
  {
    id: 4,
    question:
      'Þú ferð inn í dimmt herbergi með eina eldspýtu. Þar er kerti, olíulampi og arinn. Á hverju kveikirðu fyrst?',
    options: ['Kertinu', 'Eldspýtunni', 'Arninum', 'Ljósinu, ef þú finnur rofann'],
    correctIndex: 1,
    explanation: 'Þarna kveiktiru sko á perunni!💡',
  },
  {
    id: 5,
    question: 'Hvað blotnar meira eftir því sem það þurrkar þig betur?',
    options: ['Hárþurrka', 'Regnhlíf', 'Hárbursti', 'Handklæði'],
    correctIndex: 3,
    explanation: 'ATH! ekki hárþurrkari. það er hættulegt...⚡',
  },
  {
    id: 6,
    question:
      'Köttur hoppar út um gluggann. Hann lendir mjúklega á grasinu og gengur burt. Hver er líklegasta skýringin?',
    options: [
      'Glugginn var á jarðhæð',
      'Kötturinn var með fallhlíf',
      'Kötturinn kann að fljúga',
      'Grasið greip hann',
    ],
    correctIndex: 0,
    explanation: 'Rétt! Kettir geta ekki flogið. 😸',
  },
  {
    id: 7,
    question:
      'Úti rignir. Ari gengur heim með enga húfu og enga regnhlíf. Fötin hans eru rennblaut en ekkert hár á höfðinu blotnar. Hvernig stendur á því?',
    options: [
      'Hann gekk á milli dropanna',
      'Hárið hans var vatnshelt',
      'Hann hljóp hraðar en rigningin',
      'Hann er sköllóttur',
    ],
    correctIndex: 3,
    explanation: 'Kalli þarf allavega ekki að fjárfesta í hárþurrku. 👌👨‍🦲',
  },
  {
    id: 8,
    question: 'Hvað er oft fullt af götum en getur samt haldið í sér vatni?',
    options: ['Sigti', 'Ananas', 'Svampur', 'Kleina'],
    correctIndex: 2,
    explanation: 'Ooooh, hver býr í djúpinu í ananas..SVAMPUR SVEINSSON 🍍',
  },
]

