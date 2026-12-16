/**
 * Creative writing: the author's own text, with one removal she asked for.
 * Source: public/writings/creative-writing.docx. Do not edit, correct or summarise it.
 */
export const writingFile = 'writings/creative-writing.docx'

export const writing = [
  "Part.1",
  "Character sketch: (Kento Saku) male, age around 25-27 (soon will be late 20s, which implies that he need a spouse and need marriage), black hair, looked quite, repressed, little in words, given a sense of reliable, plain, tidy, clean, work as a outfit designer with most of colleagues that are females, wear dark blue mental glasses, really old cell phone and no Wi-Fi at home, love reading, do some poem, insist in reading news paper in the morning, smiles a lot but controlled, thin mouth, there is clues that he tidy up himself in the morning (not dressed like a model but it is clear that he did pay attention about how he look like, or we may say, he did care about how others will look at him), clean tidy short hair with a small stream of long hair tied in pony tile, wear a snake rings and sapphire ear rings, pale skin, weak in physical strength, responsible, patient, do really good work with strong contrast color and kind of wired, or you may say improper type of element used in a specific case (rebelling), conflict between ideal self and actual self therefore sometimes he got really cold in dealing with private topic, man who cannot find his position in the gap of work and private life in 21th century, ",
  "Part.2",
  "Cortex: In Kansai, Kyoto, Friday. After finished a big deal of stage fashion show, the group where our protagonist is in holds a night party in the nearby izakaya with great sake served. It is rare that males do clothing design work but luckily he is not the only one in his group- there are another male in his group and that guy was an outgoing one. He is kind of famous in the community of designer, with his sunny face and sweet words, that guy (Fukano Haruki) is always requested by customers who had heard of him. ",
  "Start: Clearing up the messy working station, Saku bend down to get his beg underneath the table while someone pat his shoulder: “Good afternoon, Kento san.”",
  "Saku raised up his head: it is Fukano who gives his trademark smile. “What’s wrong?” he looked down at the hand that takes back from the bag. ",
  "The silent gesture of rejection makes the topic hard to go on, Fukano senses that awkward situation so he tries to finish it in short: “Look, as we already worked for in that lethal pressured for a week and now it finally done, we the groups are planned to have a party for relaxation, would you like to join us?”, he scratches his head and adds: “everyone will be there.”",
  "Saku’s mouth opens and closes, he sighs and finally wears up his official mask and replies: “yeah, sure, I’ll absolutely be there.” He wants to say “It is very kind of you guys that think of me” but he feels that might be too old fashioned to go. Thus he looks into Fukanos eyes, digging for clews of responses to decide how he would react next. ",
]

// The blurb is just the first 200 characters, cut back to a whole word
export const writingExcerpt = writing.join(' ').slice(0, 200).replace(/\s+\S*$/, '') + '…'
