export type Letter = { char: string; roman: string; example: string; emoji: string }

const bn = (s: string) =>
  s.split('|').map((x) => {
    const [char, roman, example, emoji] = x.split(',')
    return { char, roman, example, emoji }
  })

export const SCRIPTS = {
  bn: {
    label: 'বাংলা বর্ণমালা',
    lang: 'bn',
    vowels: bn(
      'অ,o,অজগর,🐍|আ,aa,আম,🥭|ই,i,ইঁদুর,🐭|ঈ,ii,ঈগল,🦅|উ,u,উট,🐫|ঊ,uu,ঊষা,🌅|ঋ,ri,ঋষি,🧘|এ,e,একতারা,🪕|ঐ,oi,ঐরাবত,🐘|ও,o,ওল,🥔|ঔ,ou,ঔষধ,💊',
    ),
    consonants: bn(
      'ক,ka,কলা,🍌|খ,kha,খরগোশ,🐇|গ,ga,গরু,🐄|ঘ,gha,ঘড়ি,⏰|ঙ,nga,ব্যাঙ,🐸|চ,cha,চাঁদ,🌙|ছ,chha,ছাতা,☂️|জ,ja,জল,💧|ঝ,jha,ঝড়,🌪️|ঞ,nya,মিঞা,🧔|ট,ta,টিয়া,🦜|ঠ,tha,ঠোঙা,🛍️|ড,da,ডিম,🥚|ঢ,dha,ঢাক,🥁|ণ,na,হরিণ,🦌|ত,ta,তারা,⭐|থ,tha,থালা,🍽️|দ,da,দই,🥣|ধ,dha,ধান,🌾|ন,na,নৌকা,⛵|প,pa,পাখি,🐦|ফ,pha,ফুল,🌸|ব,ba,বাঘ,🐯|ভ,bha,ভালুক,🐻|ম,ma,মাছ,🐟|য,ja,যাঁতা,⚙️|র,ra,রথ,🛕|ল,la,লাটিম,🪀|শ,sha,শাপলা,🪷|ষ,sha,ষাঁড়,🐂|স,sa,সাপ,🐍|হ,ha,হাতি,🐘|ড়,ra,পাহাড়,⛰️|ঢ়,rha,আষাঢ়,🌧️|য়,ya,ময়ূর,🦚|ৎ,t,হঠাৎ,⚡|ং,ng,রং,🎨|ঃ,h,দুঃখ,😢|ঁ,n,চাঁদ,🌙',
    ),
  },
  hi: {
    label: 'हिन्दी वर्णमाला',
    lang: 'hi',
    vowels: bn('अ,a,अनार,🍎|आ,aa,आम,🥭|इ,i,इमली,🌰|ई,ii,ईख,🎋|उ,u,उल्लू,🦉|ऊ,uu,ऊन,🧶|ऋ,ri,ऋषि,🧘|ए,e,एड़ी,🦶|ऐ,ai,ऐनक,👓|ओ,o,ओखली,🥣|औ,au,औरत,👩'),
    consonants: bn(
      'क,ka,कमल,🪷|ख,kha,खरगोश,🐇|ग,ga,गमला,🪴|घ,gha,घर,🏠|ङ,nga,ङ,🔤|च,cha,चम्मच,🥄|छ,chha,छतरी,☂️|ज,ja,जहाज़,🚢|झ,jha,झंडा,🚩|ञ,nya,ञ,🔤|ट,ta,टमाटर,🍅|ठ,tha,ठठेरा,🔨|ड,da,डमरू,🥁|ढ,dha,ढोल,🪘|ण,na,बाण,🏹|त,ta,तरबूज़,🍉|थ,tha,थरमस,🧴|द,da,दवात,🖋️|ध,dha,धनुष,🏹|न,na,नल,🚰|प,pa,पतंग,🪁|फ,pha,फल,🍇|ब,ba,बतख,🦆|भ,bha,भालू,🐻|म,ma,मछली,🐟|य,ya,यज्ञ,🔥|र,ra,रथ,🛕|ल,la,लट्टू,🪀|व,va,वन,🌳|श,sha,शलगम,🥬|ष,sha,षट्कोण,⬡|स,sa,सेब,🍎|ह,ha,हाथी,🐘',
    ),
  },
  en: {
    label: 'English Alphabet',
    lang: 'en',
    vowels: bn('A,ay,Apple,🍎|E,ee,Egg,🥚|I,eye,Ice cream,🍦|O,oh,Orange,🍊|U,you,Umbrella,☂️'),
    consonants: bn(
      'B,bee,Ball,⚽|C,see,Cat,🐱|D,dee,Dog,🐶|F,ef,Fish,🐟|G,jee,Grapes,🍇|H,aitch,Hat,👒|J,jay,Juice,🧃|K,kay,Kite,🪁|L,el,Lion,🦁|M,em,Mango,🥭|N,en,Nest,🪺|P,pee,Parrot,🦜|Q,cue,Queen,👸|R,ar,Rabbit,🐇|S,es,Sun,☀️|T,tee,Tiger,🐯|V,vee,Van,🚐|W,double-u,Watch,⌚|X,ex,Xylophone,🎶|Y,why,Yak,🐂|Z,zed,Zebra,🦓',
    ),
  },
} as const

export type ScriptId = keyof typeof SCRIPTS
