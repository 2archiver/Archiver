/* ============================================================================
   ARCHIVER — knowledge base v3.5

   A grounded, offline corpus. Real content, honest sourcing, no generation.

   Every card is a claim about the world. Rules this file follows:
     · Dates, numbers and names are stated only where they are well established.
     · Claims about living people are attributed and framed as allegation where
       they are allegations. A charge is not a conviction.
     · Contested history (e.g. Holocaust denial) is not presented as a "side".
       The card states what happened and notes that denial is a fringe position,
       because that is the accurate description, not because of a preference.
     · Cards carry a `src` where a reader would reasonably want to check.

   Consumed by archiver-engine.js. Loaded before it.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------- */
  /* SECOND WORLD WAR                                                        */
  /* ---------------------------------------------------------------------- */

  const WW2 = [
    {
      id: 'ww2-overview',
      q: ['what was world war 2', 'what was world war ii', 'what was ww2', 'tell me about world war 2',
          'world war 2', 'world war ii', 'ww2', 'wwii', 'second world war', 'overview of ww2',
          'summarise world war 2', 'summary of world war 2'],
      a: 'The Second World War (1939–1945) was the largest conflict in history, fought between the Axis — Germany, Italy and Japan — and the Allies, chiefly Britain, the Soviet Union, the United States and China. It killed an estimated 70–85 million people, around 3% of the world\'s population, most of them civilians. It ended with the defeat of Germany in May 1945 and Japan in September 1945, and produced the United Nations, the Cold War and the nuclear age.',
      tags: ['ww2', 'overview']
    },
    {
      id: 'ww2-start',
      q: ['when did world war 2 start', 'when did ww2 start', 'when did world war ii begin', 'what started world war 2',
          'start of world war 2', 'how did world war 2 start', 'when did ww2 begin', 'what year did ww2 start'],
      a: 'Germany invaded Poland on 1 September 1939. Britain and France declared war on Germany two days later, on 3 September. The war in Asia had effectively begun earlier, with the Japanese invasion of Manchuria in 1931 and full-scale war with China from July 1937.',
      tags: ['ww2', 'dates']
    },
    {
      id: 'ww2-end',
      q: ['when did world war 2 end', 'when did world war ii end', 'when did ww2 end', 'what year did ww2 end',
          'what year did world war two end', 'when did world war two end', 'end of world war 2', 'when did ww2 finish',
          've day', 'vj day', 'when was ve day', 'when was vj day'],
      a: '1945, in two stages. Germany surrendered on 8 May 1945 — VE Day, Victory in Europe. Japan announced its surrender on 15 August 1945 and signed the formal instrument of surrender aboard USS Missouri in Tokyo Bay on 2 September 1945 — VJ Day. The Pacific war ended after the atomic bombings of Hiroshima and Nagasaki.',
      tags: ['ww2', 'dates']
    },
    {
      id: 'ww2-causes',
      q: ['what caused world war 2', 'causes of ww2', 'why did world war 2 happen', 'why did ww2 start',
          'what led to world war 2', 'causes of world war ii', 'why did world war two happen'],
      a: 'The main causes: resentment over the Treaty of Versailles (1919), the global Depression after 1929, the rise of fascism in Germany and Italy, Japanese expansionism in Asia, the weak response of the League of Nations, and the appeasement policy that let Hitler take Austria and Czechoslovakia without a fight. The immediate trigger was the invasion of Poland.',
      tags: ['ww2', 'causes']
    },
    {
      id: 'ww2-versailles',
      q: ['what was the treaty of versailles', 'treaty of versailles', 'what did the treaty of versailles do'],
      a: 'The 1919 peace treaty that ended World War I. It forced Germany to accept blame for the war, pay reparations, cede territory and limit its military. Many historians see its harsh terms, and the grievance they created, as a major contributor to the rise of Hitler and to World War II.',
      tags: ['ww2', 'causes']
    },
    {
      id: 'ww2-appeasement',
      q: ['what was appeasement', 'appeasement', 'what was the munich agreement', 'munich agreement',
          'what was the munich conference'],
      a: 'Appeasement was the 1930s British and French policy of conceding to Hitler\'s demands to avoid war. Its clearest moment was the Munich Agreement of September 1938, when Britain, France and Italy allowed Germany to annex the Sudetenland from Czechoslovakia. Hitler promised it was his last territorial demand, then took the rest of Czechoslovakia in March 1939 and invaded Poland that September.',
      tags: ['ww2', 'causes']
    },
    {
      id: 'ww2-blitzkrieg',
      q: ['what was blitzkrieg', 'blitzkrieg', 'what is blitzkrieg', 'lightning war'],
      a: 'German for "lightning war": a combined-arms method using fast-moving tanks, motorised infantry and close air support to break through a narrow front and drive deep behind enemy lines rather than fight a slow war of attrition. It broke France in six weeks in 1940.',
      tags: ['ww2', 'tactics']
    },
    {
      id: 'ww2-barbarossa',
      q: ['what was operation barbarossa', 'operation barbarossa', 'when did germany invade the soviet union',
          'german invasion of russia', 'when did germany invade russia'],
      a: 'The German invasion of the Soviet Union, launched on 22 June 1941, and the largest land invasion in history — around 3.8 million Axis troops along a 2,900 km front. It failed to take Moscow before winter. It became the deadliest theatre of the war, and the Soviet Union bore the heaviest losses of any country: roughly 27 million dead.',
      tags: ['ww2', 'battles']
    },
    {
      id: 'ww2-stalingrad',
      q: ['what was the battle of stalingrad', 'battle of stalingrad', 'stalingrad', 'why was stalingrad a turning point',
          'when was the battle of stalingrad'],
      a: 'Fought August 1942 to 2 February 1943, the battle for the city of Stalingrad (now Volgograd) was the turning point of the war in Europe. The German 6th Army was encircled by a Soviet counter-offensive (Operation Uranus) and destroyed; around 800,000 Axis casualties. The German army never recovered the initiative on the Eastern Front.',
      tags: ['ww2', 'battles', 'turning-points']
    },
    {
      id: 'ww2-kursk',
      q: ['what was the battle of kursk', 'battle of kursk', 'kursk', 'largest tank battle'],
      a: 'July–August 1943, near Kursk in the Soviet Union. The largest tank engagement in history and the last major German offensive in the East. The Red Army absorbed the attack and then counter-attacked, after which Germany was in permanent retreat.',
      tags: ['ww2', 'battles', 'turning-points']
    },
    {
      id: 'ww2-dday',
      q: ['what was d-day', 'd day', 'what was dday', 'when was d-day', 'normandy landings',
          'what happened on 6 june 1944', 'operation overlord', 'when was the normandy landings'],
      a: 'D-Day, 6 June 1944, was the Allied amphibious invasion of Normandy in German-occupied France — Operation Overlord, and the largest seaborne invasion in history. Around 156,000 Allied troops landed on five beaches on the first day. It opened the long-awaited western front and led to the liberation of Paris on 25 August 1944.',
      tags: ['ww2', 'battles', 'turning-points']
    },
    {
      id: 'ww2-britain',
      q: ['what was the battle of britain', 'battle of britain', 'the blitz', 'what was the blitz'],
      a: 'The Battle of Britain (July–October 1940) was the air campaign in which the RAF defeated the Luftwaffe\'s attempt to win air superiority over southern England, forcing Hitler to abandon plans to invade. It was the first major defeat of the war for Germany. The Blitz was the subsequent German bombing campaign against British cities from September 1940 to May 1941, which killed around 43,000 civilians.',
      tags: ['ww2', 'battles']
    },
    {
      id: 'ww2-pearl-harbor',
      q: ['what was pearl harbor', 'pearl harbor', 'when was pearl harbor', 'why did the us enter ww2',
          'when did america enter world war 2', 'when did the us join ww2'],
      a: 'The Japanese surprise attack on the US Pacific Fleet at Pearl Harbor, Hawaii, on 7 December 1941. It killed about 2,400 Americans and destroyed or damaged 19 ships. The United States declared war on Japan the next day; Germany and Italy declared war on the US on 11 December. It brought the US into the war on both fronts.',
      tags: ['ww2', 'battles', 'dates']
    },
    {
      id: 'ww2-midway',
      q: ['what was the battle of midway', 'battle of midway', 'midway'],
      a: 'June 1942, a naval battle near Midway Atoll in the Pacific. The US Navy broke Japanese naval codes and sank four Japanese aircraft carriers for the loss of one. It was the turning point of the Pacific war and ended Japanese offensive expansion.',
      tags: ['ww2', 'battles', 'turning-points']
    },
    {
      id: 'ww2-el-alamein',
      q: ['what was the battle of el alamein', 'el alamein', 'second battle of el alamein', 'north africa campaign'],
      a: 'October–November 1942 in Egypt. The British Eighth Army under Bernard Montgomery defeated Erwin Rommel\'s Afrika Korps, ending the Axis threat to the Suez Canal and beginning the Axis retreat across North Africa. Together with Stalingrad and Midway, 1942–43 marks the shift of the war against the Axis.',
      tags: ['ww2', 'battles', 'turning-points']
    },
    {
      id: 'ww2-bulge',
      q: ['what was the battle of the bulge', 'battle of the bulge', 'ardennes offensive'],
      a: 'December 1944 – January 1945. Germany\'s last major offensive in the west, an attempt to split the Allied lines through the Ardennes forest in Belgium. It failed after creating a "bulge" in the Allied front, and exhausted Germany\'s remaining armoured reserves.',
      tags: ['ww2', 'battles']
    },
    {
      id: 'ww2-hiroshima',
      q: ['what happened at hiroshima', 'hiroshima', 'atomic bomb', 'who dropped the atomic bomb',
          'when was the atomic bomb dropped', 'nagasaki', 'what was the atomic bombing'],
      a: 'The United States dropped an atomic bomb on Hiroshima on 6 August 1945 and a second on Nagasaki on 9 August 1945. Roughly 110,000–210,000 people died, most of them civilians, from the blasts and the effects of radiation. Japan announced its surrender on 15 August. The bombings remain among the most debated decisions in military history — the main arguments being that they avoided a costly invasion of Japan, and that they were unnecessary or disproportionate.',
      tags: ['ww2', 'dates']
    },
    {
      id: 'ww2-hitler-death',
      q: ['how did hitler die', 'when did hitler die', 'hitler death', 'when did hitler kill himself',
          'how did adolf hitler die', 'when did adolf hitler die'],
      a: 'Adolf Hitler died by suicide in his Berlin bunker on 30 April 1945 as Soviet forces advanced through the city. He had become chancellor in 1933 and combined the presidency and chancellorship as Führer in 1934. Germany surrendered in May 1945.',
      tags: ['ww2', 'dates', 'people'],
      entityId: 'hitler', subtopic: 'death',
      src: ['https://encyclopedia.ushmm.org/content/en/article/adolf-hitler',
            'https://encyclopedia.ushmm.org/content/en/article/adolf-hitler-key-dates']
    },
    {
      id: 'ww2-casualties',
      q: ['how many people died in ww2', 'ww2 casualties', 'how many died in world war 2',
          'how many people died in world war 2', 'deaths in ww2', 'how many people died in wwii'],
      a: 'An estimated 70–85 million people, about 3% of the world population — making it the deadliest conflict in history. Roughly 50–56 million were military deaths and the rest civilian. The Soviet Union lost around 27 million, China around 15–20 million, and Poland around 6 million (about 17% of its population, the highest proportion of any nation).',
      tags: ['ww2', 'casualties']
    },
    {
      id: 'ww2-holocaust',
      q: ['what was the holocaust', 'the holocaust', 'what was the shoah', 'holocaust', 'what happened in the holocaust'],
      a: 'The state-organised persecution and murder of six million European Jews by Nazi Germany and its collaborators between 1941 and 1945 — around two thirds of Europe\'s Jewish population. Victims also included Roma and Sinti, disabled people, Slavs, political prisoners, gay men, and Jehovah\'s Witnesses. Victims were shot in mass executions in Eastern Europe, killed in gas vans, and murdered in camps including Auschwitz-Birkenau, Treblinka, Sobibor, Bełżec and Chełmno. Auschwitz-Birkenau alone killed about 1.1 million people.',
      tags: ['ww2', 'holocaust']
    },
    {
      id: 'ww2-wannsee',
      q: ['what was the wannsee conference', 'wannsee conference', 'what was the final solution', 'final solution'],
      a: 'A meeting of senior Nazi officials held in Wannsee, Berlin, on 20 January 1942, to coordinate the logistics of what the regime called the "Final Solution to the Jewish Question" — the systematic murder of Europe\'s Jews. It marks the shift from mass shootings to an organised, industrial extermination programme.',
      tags: ['ww2', 'holocaust']
    },
    {
      id: 'ww2-holocaust-denial',
      q: ['did the holocaust happen', 'what is holocaust denial', 'is the holocaust real', 'holocaust denial',
          'was the holocaust real', 'is the holocaust exaggerated'],
      a: 'Yes, the Holocaust happened. It is documented by German bureaucratic records, photographs, camp infrastructure, survivor testimony, and the confessions of perpetrators at the Nuremberg trials — corroborated by every relevant academic body and by Germany itself, where denying it is a criminal offence. "Holocaust denial" is a fringe political movement, not a historical school: courts have called it a lie rather than a point of view. Claims that the death toll is exaggerated, that gas chambers did not exist, or that the whole thing was fabricated are false, and they are a form of antisemitism.',
      tags: ['ww2', 'holocaust']
    },
    {
      id: 'ww2-nuremberg',
      q: ['what were the nuremberg trials', 'nuremberg trials', 'nuremberg', 'what happened at nuremberg'],
      a: 'Military tribunals held at Nuremberg, Germany, between November 1945 and October 1946, trying 22 senior Nazi leaders and later organisations and officials. Twelve were sentenced to death, including Hermann Göring (who killed himself before execution). The trials established that individuals — including heads of state — are criminally responsible for war crimes, crimes against humanity and genocide, and that "following orders" is not a defence.',
      tags: ['ww2', 'aftermath']
    },
    {
      id: 'ww2-aftermath',
      q: ['what happened after world war 2', 'aftermath of ww2', 'consequences of world war 2',
          'what did ww2 lead to', 'effects of world war 2'],
      a: 'Europe and Japan were rebuilt; Germany was divided and occupied. The United Nations was founded in October 1945, and the UN Genocide Convention followed in 1948. The Cold War began almost immediately as the wartime alliance split, leading to the Iron Curtain, the Berlin Blockade of 1948–49, NATO in 1949 and eventually the nuclear standoff. Decolonisation accelerated as European empires weakened, and the Marshall Plan from 1948 rebuilt Western Europe with US money.',
      tags: ['ww2', 'aftermath']
    },
    {
      id: 'ww2-allies-axis',
      q: ['who were the allies', 'who were the axis powers', 'allies and axis', 'which countries were in ww2'],
      a: 'The Allies: Britain, the Soviet Union, the United States, China and France, plus Poland, Canada, Australia, India, New Zealand, the Netherlands, Brazil and many others. The Axis: Germany, Italy and Japan, joined by Hungary, Romania and Bulgaria. Italy changed sides in 1943.',
      tags: ['ww2']
    },
    {
      id: 'ww2-leaders',
      q: ['who were the leaders in ww2', 'ww2 leaders', 'who led the allies', 'leaders of world war 2'],
      a: 'Axis: Adolf Hitler (Germany), Benito Mussolini (Italy), Emperor Hirohito and Hideki Tōjō (Japan). Allies: Winston Churchill (Britain), Joseph Stalin (Soviet Union), Franklin D. Roosevelt (US, until April 1945, then Harry S. Truman), Charles de Gaulle (Free France), and Chiang Kai-shek (China).',
      tags: ['ww2', 'people']
    },
    {
      id: 'ww2-churchill',
      q: ['who was winston churchill', 'winston churchill', 'churchill'],
      a: 'British statesman (1874–1965), Prime Minister from May 1940 to 1945 and again 1951–55. He became prime minister the day Germany invaded France and led Britain through the war, refusing to negotiate with Hitler. Famous for his wartime speeches and the "Blood, toil, tears and sweat" line. He also had a long and controversial imperial record, including the 1943 Bengal famine and his opposition to Indian independence.',
      tags: ['ww2', 'people']
    },
    {
      id: 'ww2-eisenhower',
      q: ['who was eisenhower', 'dwight eisenhower', 'eisenhower'],
      a: 'Dwight D. Eisenhower (1890–1969), Supreme Commander of the Allied Expeditionary Force in Europe, overseeing D-Day and the campaign in Western Europe. He later became the 34th US President (1953–61), ending the Korean War and warning in his farewell address against the "military-industrial complex".',
      tags: ['ww2', 'people']
    },
    {
      id: 'ww2-rommel',
      q: ['who was rommel', 'erwin rommel', 'rommel', 'the desert fox'],
      a: 'Erwin Rommel (1891–1944), German field marshal known as the "Desert Fox" for his North African campaign. Respected by Allied commanders. He was implicated in the 20 July 1944 plot against Hitler and was forced to take poison. His reputation as a "clean" or apolitical general is a subject of real historical dispute.',
      tags: ['ww2', 'people']
    },
    {
      id: 'ww2-soviet-role',
      q: ['who did most of the fighting in ww2', 'soviet union in world war 2', 'russia in ww2',
          'which country lost the most in ww2', 'why was the eastern front important'],
      a: 'The Eastern Front was where the war in Europe was decided. Around 80% of German military deaths occurred fighting the Soviet Union. Soviet losses were roughly 27 million dead. The German army was broken at Stalingrad and Kursk, years before D-Day — which is why historians treat the USSR\'s role in defeating Germany as central, whatever one thinks of the Soviet regime.',
      tags: ['ww2', 'eastern-front']
    },
    {
      id: 'ww2-turning-points',
      q: ['what were the turning points of ww2', 'turning points of world war 2', 'when did the tide turn in ww2'],
      a: 'Late 1942 to mid-1943. In the Pacific, Midway (June 1942) destroyed Japanese naval offensive power. In North Africa, El Alamein (October–November 1942) ended the Axis threat to Egypt. In the East, Stalingrad (ended 2 February 1943) destroyed the German 6th Army, and Kursk (July–August 1943) ended the last German offensive. After 1943 the Axis was retreating on every front.',
      tags: ['ww2', 'turning-points']
    },
    {
      id: 'ww2-dunkirk',
      q: ['what was dunkirk', 'dunkirk evacuation', 'what happened at dunkirk', 'operation dynamo'],
      a: 'The evacuation of around 338,000 Allied soldiers from the beaches of Dunkirk, France, between 26 May and 4 June 1940, using naval vessels and hundreds of civilian boats. It followed the collapse of the Allied defence against the German advance. Churchill warned that "wars are not won by evacuations", but it preserved Britain\'s army to fight on.',
      tags: ['ww2', 'battles']
    },
    {
      id: 'ww2-lend-lease',
      q: ['what was lend lease', 'lend lease', 'lend-lease'],
      a: 'A US programme from March 1941 to supply weapons, food and matériel to Britain, the Soviet Union, China and others before and during direct US involvement. It was worth about $50 billion and was central to keeping the Allies supplied — and turned the US into what Roosevelt called the "arsenal of democracy".',
      tags: ['ww2']
    },
    {
      id: 'ww2-enigma',
      q: ['what was enigma', 'enigma machine', 'who broke enigma', 'alan turing enigma', 'bletchley park'],
      a: 'Enigma was the German cipher machine whose codes the Allies broke at Bletchley Park — a breakthrough usually credited principally to Alan Turing and his colleagues. The resulting "Ultra" intelligence is widely credited with shortening the war, particularly in the Battle of the Atlantic. Turing\'s work was classified for decades, and he was prosecuted for homosexuality in 1952 and chemically castrated; he died in 1954.',
      tags: ['ww2', 'codebreaking']
    },
    {
      id: 'ww2-comparison-ww1',
      q: ['difference between ww1 and ww2', 'was ww2 worse than ww1', 'compare ww1 and ww2'],
      a: 'World War I (1914–18) was a war of attrition in Europe with around 17 million dead, mostly soldiers. World War II was larger, far more mobile, global rather than mainly European, and much deadlier for civilians: around 70–85 million dead, with the majority civilian, including the deliberate extermination of civilians in the Holocaust and mass bombing of cities. WWII also ended the multipolar great-power order that WWI left standing.',
      tags: ['ww2', 'ww1']
    },
    {
      id: 'japan-ww2',
      q: ['japan', 'japanese', 'what is japan', 'tell me about japan', 'japan in ww2', 'japan in world war 2', 'empire of japan', 'pacific war japan', 'what did japan do in ww2', 'japanese empire'],
      a: 'Japan was the principal Axis power in Asia during the Second World War. From the invasion of Manchuria in 1931 and full-scale war with China from 1937, to the attack on Pearl Harbor on 7 December 1941, Japan fought across the Pacific until its surrender on 15 August 1945 (formal surrender 2 September aboard USS Missouri) following the atomic bombings of Hiroshima and Nagasaki. Its wartime empire stretched from Korea and Manchuria to much of Southeast Asia and the western Pacific.',
      tags: ['ww2', 'japan']
    },
    {
      id: 'asia-ww2',
      q: ['asians', 'asian', 'asians ww2', 'asians in world war 2', 'what about asians', 'asia in ww2', 'tell me about asians'],
      a: '"Asians" is a very broad term — more than 4 billion people across dozens of countries. In the context of the Second World War, most of Asia was directly involved: China bore the longest war (1937–1945, ~14-20 million dead), Japan fought as the Axis power in the Pacific, and Korea, Southeast Asia, India and the Pacific islands were major theatres and under occupation or colonial rule. If you mean a specific country or group, name it and I will give you the precise history.',
      tags: ['ww2', 'asia']
    }
  ];

  /* ---------------------------------------------------------------------- */
  /* CONTEMPORARY FIGURES                                                    */
  /*                                                                         */
  /* Living people: every contested or criminal claim is attributed and       */
  /* framed as allegation. Charges are not convictions.                      */
  /* ---------------------------------------------------------------------- */

  const FIGURES = [
    {
      id: 'fuentes-who',
      q: ['who is nick fuentes', 'nick fuentes', 'nicholas fuentes', 'who is nicholas j fuentes',
          'tell me about nick fuentes'],
      a: 'Nicholas Joseph Fuentes (born 18 August 1998) is an American far-right political streamer and activist. He hosts the nightly show America First, which he launched in 2017, and leads a following who call themselves "Groypers". He rose to prominence as a teenager at the 2017 Unite the Right rally in Charlottesville, Virginia, and withdrew from Boston University shortly afterwards, citing threats. He became a full-time activist from there. The Anti-Defamation League and the Southern Poverty Law Center both classify him as a white nationalist and white supremacist. He describes himself as a Christian nationalist.',
      tags: ['figures', 'politics'], src: ['ADL', 'The Week', 'GPAHE']
    },
    {
      id: 'fuentes-views',
      q: ['what are nick fuentes views', 'what does nick fuentes believe', 'nick fuentes beliefs',
          'why is nick fuentes controversial', 'what has nick fuentes said', 'is nick fuentes a white nationalist',
          'is nick fuentes a nazi'],
      a: 'Fuentes advocates a white nationalist and Christian nationalist politics: opposition to non-white immigration, a "white genocide" conspiracy theory, and the claim that Jewish influence controls US institutions. He has repeatedly praised Hitler. In a March 2023 livestream he said: "I think the Holocaust is exaggerated. I don\'t hate Hitler. I think there\'s a Jewish conspiracy. I believe in race realism." In 2024 he posted "I love Hitler." He has said the Holocaust is used to keep white Americans from being "too white and too proud and too Christian". Both the ADL and SPLC describe his rhetoric as antisemitic and white supremacist.',
      tags: ['figures', 'politics'], src: ['ADL', 'Canary Mission', 'The Week']
    },
    {
      id: 'fuentes-history',
      q: ['nick fuentes charlottesville', 'nick fuentes mar-a-lago', 'nick fuentes trump dinner',
          'nick fuentes january 6', 'nick fuentes banned', 'why was nick fuentes banned',
          'nick fuentes afpac', 'nick fuentes groypers'],
      a: 'Key events. 2017: attends the Unite the Right rally in Charlottesville and leaves Boston University; launches America First on the Right Side Broadcasting Network, which drops him days later. 2019: organises the first "Groyper War", targeting Turning Point USA. 2020–21: founds the America First Foundation and the America First Political Action Conference (AFPAC). 6 January 2021: attends the US Capitol attack. November 2022: dines with Donald Trump and Kanye West at Mar-a-Lago, a meeting that drew condemnation from mainstream Republicans including Mitch McConnell. He has been removed from YouTube, Twitter, TikTok, PayPal, Venmo and Stripe for hate speech violations; X reinstated him in 2024, where he has over a million followers. In October 2025 Tucker Carlson interviewed him at length.',
      tags: ['figures', 'politics'], src: ['ADL', 'GPAHE', 'The Week']
    },
    {
      id: 'clavicular-who',
      q: ['who is clavicular', 'clavicular', 'braden peters', 'who is braden peters', 'clav',
          'tell me about clavicular'],
      a: 'Clavicular is the online name of Braden Eric Peters (born 17 December 2005), an American livestreamer and internet personality. He became widely known in 2025 on Kick and TikTok as the most visible figure in "looksmaxxing" — the pursuit of maximum physical attractiveness, often by extreme means. The name comes from the emphasis the community places on clavicle width. He has described using anabolic steroids, taking methamphetamine as an appetite suppressant, and endorsing "bone smashing" — hitting one\'s own face with a hammer. He has been profiled by The New York Times, interviewed by 60 Minutes and satirised on Saturday Night Live.',
      tags: ['figures', 'internet'], src: ['The Guardian', 'Wikipedia', 'The New York Times']
    },
    {
      id: 'clavicular-controversies',
      q: ['what did clavicular do', 'clavicular controversy', 'clavicular charges', 'clavicular arrested',
          'clavicular overdose', 'clavicular alligator', 'what is clavicular accused of',
          'why is clavicular controversial'],
      a: 'He has attracted a series of controversies, and readers should be careful to distinguish charges, allegations and resolved matters. November 2025: he livestreamed himself injecting his then 17-year-old girlfriend with fat-dissolving peptides. April 2026: he was hospitalised after an overdose during a livestream. March 2026: arrested and charged with battery in an unrelated case. May 2026: sentenced to six months of probation in Florida after pleading no contest to unlawfully discharging a firearm, having shot an alligator on a livestream. September 2026: charged in Massachusetts — with the case filed on 8 September and an arraignment scheduled for 14 October — with one count each of rape, drugging a person for sex, and providing alcohol to a minor, in relation to an incident alleged to have occurred on 23 May 2025 in Cape Cod. He has not been convicted of those charges and is presumed innocent. A separate Florida civil suit filed in April 2026 by Aleksandra Vasilevna Mendoza alleges battery, fraud and sexual misconduct; civil claims are allegations that have not been proven.',
      tags: ['figures', 'internet'], src: ['The Guardian', 'BBC', 'PinkNews', 'USA Today']
    },
    {
      id: 'clavicular-politics',
      q: ['is clavicular political', 'clavicular nick fuentes', 'clavicular andrew tate', 'clavicular politics',
          'clavicular ideology'],
      a: 'His politics are widely described as confused rather than coherent. He has appeared publicly with Andrew Tate and with the white nationalist Nick Fuentes — including being filmed in a nightclub chanting the lyrics of Kanye West\'s "Heil Hitler" alongside them — and his audience overlaps heavily with the manosphere. The Forward listed him among right-wing extremists to watch in 2026, arguing that the subtext of looksmaxxing is white supremacy, while also noting that he had "yet to openly espouse much political ideology". The Guardian has called his rise "disturbing".',
      tags: ['figures', 'internet'], src: ['The Guardian', 'The Forward']
    },
    {
      id: 'looksmaxxing',
      q: ['what is looksmaxxing', 'looksmaxxing', 'what is a looksmaxxer', 'what is hardmaxxing',
          'what is bone smashing', 'is looksmaxxing dangerous'],
      a: 'Looksmaxxing is the practice of maximising one\'s physical attractiveness, and its name comes from incel message boards of the early 2010s. Ranges from ordinary grooming, skincare and weightlifting to "hardmaxxing": steroids, cosmetic surgery, limb lengthening, jaw surgery and "bone smashing" — deliberately striking the face to try to change bone structure. That last one has no medical basis and causes injury. The movement matters mainly because it has become a recruitment route into the manosphere: the premise that attractiveness can be quantified and that people can be ranked by it comes bundled, in much of this content, with hostility to women and racist assumptions about who counts as attractive.',
      tags: ['figures', 'internet']
    }
  ];

  /* ---------------------------------------------------------------------- */
  /* THE WEB + CODE (kept from v1, the engine's original focus)              */
  /* ---------------------------------------------------------------------- */

  const TECH = [
    {
      id: 'sse',
      q: ['what is sse', 'what are server sent events', 'server sent events', 'sse'],
      a: 'Server-Sent Events: a one-way stream from a server to a browser over ordinary HTTP. The server keeps the connection open and sends lines starting with `data:`, and a blank line ends each event.'
    },
    {
      id: 'sse-buffer',
      q: ['where should i buffer', 'why does my sse parser drop the last chunk', 'parser drops last chunk when the server closes',
          'carry buffer', 'buffer a split frame'],
      a: 'Buffer at the decoder, not the transport. Keep a carry buffer, emit only complete frames (split on a blank line), and drain whatever is left when the reader closes.'
    },
    {
      id: 'ttfb',
      q: ['what is ttfb', 'time to first byte', 'what does ttfb stand for'],
      a: 'Time to first byte: how long a browser waits between sending a request and receiving the first byte of the response. It covers network latency plus server processing time.'
    },
    {
      id: 'db-index',
      q: ['what is a database index', 'what is an index', 'database index', 'what is indexing in a database', 'what is an sql index'],
      a: 'A structure the database keeps so it can find rows without scanning the whole table, much like the index of a book. It speeds up reads and slows writes a little.'
    },
    {
      id: 'api',
      q: ['what is an api', 'api', 'what is a rest api'],
      a: 'An API (application programming interface) is a defined way for one program to ask another for something. A REST API does it over HTTP using URLs and methods like GET and POST.'
    },
    { id: 'json', q: ['what is json', 'json'], a: 'A plain-text format for structured data: objects, arrays, strings, numbers, true, false and null.' },
    { id: 'html', q: ['what is html', 'html'], a: 'HyperText Markup Language: the structure of a web page, with its headings, paragraphs, links and images.' },
    { id: 'css', q: ['what is css', 'css'], a: 'Cascading Style Sheets: the rules that control how HTML looks, including colour, spacing, layout and fonts.' },
    { id: 'javascript', q: ['what is javascript', 'what is js', 'javascript'], a: 'The programming language browsers run to make pages interactive. It also runs on servers through Node.js.' },
    { id: 'typescript', q: ['what is typescript', 'what is ts', 'typescript'], a: 'JavaScript plus static types. It compiles to plain JavaScript, and the compiler catches type mistakes before the code runs.' },
    { id: 'http', q: ['what is http', 'http'], a: 'HyperText Transfer Protocol: the request-and-response language browsers and servers use to exchange pages and data.' },
    { id: 'dns', q: ['what is dns', 'dns'], a: 'The Domain Name System. It turns names like example.com into the IP addresses computers connect to.' },
    { id: 'cache', q: ['what is a cache', 'what is caching', 'cache'], a: 'A stored copy of something already fetched or computed, so the next request is faster.' },
    { id: 'git', q: ['what is git', 'git'], a: 'A version control system. It records changes to your files as commits, so you can go back, branch and merge.' },
    { id: 'bug', q: ['what is a bug', 'what is a software bug', 'what is debugging'], a: 'A mistake in code that makes a program behave wrongly. Debugging is finding and fixing them.' },
    { id: 'rate-limit', q: ['what is a rate limiter', 'what is rate limiting', 'rate limiter', 'rate limit'], a: 'A rule that caps how many requests a client can make in a time window, such as 60 per minute, to protect a service from overload or abuse.' },
    { id: 'buffer', q: ['what is a buffer', 'what is a carry buffer', 'buffer'], a: 'A temporary holding area for data. A carry buffer holds the unfinished tail of one read until the next read completes it.' },
    {
      id: 'llm',
      q: ['what is an llm', 'what is a large language model', 'large language model', 'llm',
          'what is webllm', 'what is webgpu', 'how do you run an llm in a browser',
          'can an llm run in a browser', 'what is a transformer', 'how do llms work'],
      a: 'A large language model is a neural network trained on enormous amounts of text to predict the next token. Its knowledge comes entirely from that pretraining, which is why you cannot "add" knowledge to one by editing code — you either train it, fine-tune it, or give it text to read at inference time (retrieval). Retrieval — giving the model relevant text at query time — is how Arkven stays grounded without retraining.',
      tags: ['tech', 'llm']
    }
  ];
  const GENERAL = [
    {
      id: 'llm-limits',
      q: ['why does the model hallucinate', 'what is hallucination', 'why do llms make things up',
          'why does ai lie', 'what is a hallucination in ai'],
      a: 'A language model generates the most plausible continuation of text, not the most verified one. It has no built-in check on whether what it says is true, so confident-sounding fabrication is a natural failure mode rather than a bug. It is worst for exact quotes, numbers, citations, and obscure people — precisely the places where fluency and accuracy diverge. The practical fix is grounding: retrieve real text and make the model answer from that.',
      tags: ['llm']
    }
  ];

  const WORDS = [
    { id: 'word-irony', q: ['what does irony mean', 'what is irony', 'define irony', 'irony definition', 'irony meaning'], a: 'saying the opposite of what is meant, or an outcome opposite to expectation. Verbal irony is sarcasm\'s close cousin; situational irony is when reality undercuts intent.', tags: ['language', 'meaning'] },
    { id: 'word-sarcasm', q: ['what does sarcasm mean', 'what is sarcasm', 'define sarcasm', 'sarcasm meaning'], a: 'a form of verbal irony intended to mock or convey contempt — saying something but meaning the opposite, often with a cutting tone.', tags: ['language'] },
    { id: 'word-metaphor', q: ['what is a metaphor', 'define metaphor', 'metaphor meaning', 'what does metaphor mean'], a: 'a direct comparison without \'like\' or \'as\' — \'time is a thief\' means time acts like a thief, not that it is one.', tags: ['language'] },
    { id: 'word-simile', q: ['what is a simile', 'define simile', 'simile vs metaphor', 'what does simile mean'], a: 'a comparison using \'like\' or \'as\' — \'brave as a lion\' — unlike a metaphor which states the comparison directly.', tags: ['language'] },
    { id: 'word-hyperbole', q: ['what is hyperbole', 'define hyperbole', 'hyperbole meaning'], a: 'deliberate exaggeration for effect — \'I\'ve told you a million times\' — not meant literally.', tags: ['language'] },
    { id: 'word-oxymoron', q: ['what is an oxymoron', 'define oxymoron', 'oxymoron meaning'], a: 'two contradictory terms together for effect — \'deafening silence\', \'open secret\'.', tags: ['language'] },
    { id: 'word-paradox', q: ['what is a paradox', 'define paradox', 'paradox meaning'], a: 'a statement that seems self-contradictory but may reveal a truth — \'less is more\' or \'this statement is false\'.', tags: ['language'] },
    { id: 'word-euphemism', q: ['what is a euphemism', 'define euphemism', 'euphemism meaning'], a: 'a milder word substituted for a harsh one — \'passed away\' for \'died\', \'let go\' for \'fired\'.', tags: ['language'] },
    { id: 'word-idiom', q: ['what is an idiom', 'define idiom', 'idiom meaning'], a: 'a phrase whose meaning isn\'t literal from the words — \'piece of cake\' means easy, not dessert.', tags: ['language'] },
    { id: 'word-allegory', q: ['what is allegory', 'define allegory', 'allegory meaning'], a: 'a story where characters and events stand for abstract ideas — Orwell\'s Animal Farm is an allegory for politics.', tags: ['language'] },
    { id: 'word-alliteration', q: ['what is alliteration', 'define alliteration', 'alliteration meaning'], a: 'repetition of the same initial sound — \'Peter Piper picked\'.', tags: ['language'] },
    { id: 'word-onomatopoeia', q: ['what is onomatopoeia', 'define onomatopoeia', 'onomatopoeia meaning'], a: 'a word that sounds like what it describes — buzz, hiss, clang.', tags: ['language'] },
    { id: 'word-empathetic', q: ['what does empathy mean', 'what is empathy', 'define empathy', 'empathy vs sympathy'], a: 'the ability to feel and understand what another person is experiencing from their perspective. Empathy is feeling with someone; sympathy is feeling for them.', tags: ['meaning', 'psychology'] },
    { id: 'word-sympathy', q: ['what does sympathy mean', 'what is sympathy', 'define sympathy'], a: 'feelings of pity or sorrow for someone else\'s misfortune — caring about their pain rather than sharing it as empathy does.', tags: ['meaning'] },
    { id: 'word-apathy', q: ['what does apathy mean', 'what is apathy', 'define apathy'], a: 'lack of interest, enthusiasm or concern — not caring. The opposite of engagement.', tags: ['meaning'] },
    { id: 'word-altruism', q: ['what is altruism', 'define altruism', 'altruism meaning'], a: 'selfless concern for the wellbeing of others, acting to help even at cost to oneself.', tags: ['meaning'] },
    { id: 'word-cynical', q: ['what does cynical mean', 'what is cynical', 'define cynical', 'cynical meaning'], a: 'believing people act only from self-interest; distrustful of motives. A cynic expects the worst of people.', tags: ['meaning'] },
    { id: 'word-stoic', q: ['what does stoic mean', 'what is stoic', 'define stoic', 'stoicism meaning'], a: 'enduring hardship without showing emotion; from Stoicism, the philosophy that virtue and self-control are the path to calm.', tags: ['meaning'] },
    { id: 'word-skeptical', q: ['what does skeptical mean', 'what is skeptical', 'define skeptical', 'sceptical meaning'], a: 'not easily convinced; having doubts that require evidence. In science, skepticism is a disciplined habit, not closed-mindedness.', tags: ['meaning'] },
    { id: 'word-naive', q: ['what does naive mean', 'what is naive', 'define naive'], a: 'showing lack of experience or judgement; innocent or overly trusting, often underestimating complexity.', tags: ['meaning'] },
    { id: 'word-pragmatic', q: ['what does pragmatic mean', 'what is pragmatic', 'define pragmatic'], a: 'dealing with things sensibly and realistically, based on practical results rather than theory.', tags: ['meaning'] },
    { id: 'word-dogmatic', q: ['what does dogmatic mean', 'what is dogmatic', 'define dogmatic'], a: 'asserting opinions as if they were facts, without openness to other views; rigidly doctrinal.', tags: ['meaning'] },
    { id: 'word-empirical', q: ['what does empirical mean', 'what is empirical', 'define empirical'], a: 'based on observation or experiment rather than theory — empirical evidence is what you can measure.', tags: ['meaning'] },
    { id: 'word-ephemeral', q: ['what does ephemeral mean', 'what is ephemeral', 'define ephemeral'], a: 'lasting for a very short time — fleeting, transient, like a mayfly or a trend.', tags: ['meaning'] },
    { id: 'word-ubiquitous', q: ['what does ubiquitous mean', 'what is ubiquitous', 'define ubiquitous'], a: 'present everywhere at once — \'mobile phones are ubiquitous\' means you see them everywhere.', tags: ['meaning'] },
    { id: 'word-serendipity', q: ['what does serendipity mean', 'what is serendipity', 'define serendipity'], a: 'finding something good by accident while looking for something else — happy chance.', tags: ['meaning'] },
    { id: 'word-nostalgia', q: ['what does nostalgia mean', 'what is nostalgia', 'define nostalgia'], a: 'a sentimental longing for the past, often idealised.', tags: ['meaning'] },
    { id: 'word-melancholy', q: ['what does melancholy mean', 'what is melancholy', 'define melancholy'], a: 'a deep, persistent sadness; pensive and gloomy, not just momentary unhappiness.', tags: ['meaning'] },
    { id: 'word-euphoria', q: ['what does euphoria mean', 'what is euphoria', 'define euphoria'], a: 'intense happiness or excitement, often disproportionate to its cause.', tags: ['meaning'] },
    { id: 'word-ambiguous', q: ['what does ambiguous mean', 'what is ambiguous', 'define ambiguous', 'ambiguous vs ambivalent'], a: 'open to more than one interpretation; unclear. Ambiguous is about meaning, ambivalent is about mixed feelings.', tags: ['meaning'] },
    { id: 'word-ambivalent', q: ['what does ambivalent mean', 'what is ambivalent', 'define ambivalent'], a: 'having mixed or contradictory feelings about something — both for and against.', tags: ['meaning'] },
    { id: 'word-arbitrary', q: ['what does arbitrary mean', 'what is arbitrary', 'define arbitrary'], a: 'based on random choice or personal whim rather than reason or system.', tags: ['meaning'] },
    { id: 'word-succinct', q: ['what does succinct mean', 'what is succinct', 'define succinct'], a: 'brief and clearly expressed — saying much in few words.', tags: ['meaning'] },
    { id: 'word-verbose', q: ['what does verbose mean', 'what is verbose', 'define verbose'], a: 'using more words than needed; wordy. The opposite of succinct.', tags: ['meaning'] },
    { id: 'word-laconic', q: ['what does laconic mean', 'what is laconic', 'define laconic'], a: 'using very few words — brief to the point of seeming rude or mysterious. From Sparta\'s Laconia.', tags: ['meaning'] },
    { id: 'word-eloquent', q: ['what does eloquent mean', 'what is eloquent', 'define eloquent'], a: 'fluent and persuasive in speaking or writing; expressing ideas clearly and powerfully.', tags: ['meaning'] },
    { id: 'word-taciturn', q: ['what does taciturn mean', 'what is taciturn', 'define taciturn'], a: 'reserved, saying little; habitually quiet.', tags: ['meaning'] },
    { id: 'word-loquacious', q: ['what does loquacious mean', 'what is loquacious', 'define loquacious'], a: 'very talkative; fond of talking at length.', tags: ['meaning'] },
    { id: 'word-gregarious', q: ['what does gregarious mean', 'what is gregarious', 'define gregarious'], a: 'fond of company; sociable, enjoying being with others.', tags: ['meaning'] },
    { id: 'word-introvert', q: ['what is an introvert', 'define introvert', 'introvert meaning'], a: 'someone who recharges by being alone and finds social interaction draining, not necessarily shy.', tags: ['meaning'] },
    { id: 'word-extrovert', q: ['what is an extrovert', 'define extrovert', 'extrovert meaning'], a: 'someone who gains energy from being with others; outgoing and socially engaged. Also spelled extravert.', tags: ['meaning'] },
    { id: 'word-aesthetic', q: ['what does aesthetic mean', 'what is aesthetic', 'define aesthetic'], a: 'concerned with beauty or appreciation of it; an aesthetic judgement is about how something looks or feels, not just how it works.', tags: ['meaning'] },
    { id: 'word-juxtaposition', q: ['what is juxtaposition', 'define juxtaposition', 'juxtaposition meaning'], a: 'placing two things side by side to highlight contrast — \'rich slum\' as a juxtaposition.', tags: ['language'] },
    { id: 'word-plethora', q: ['what does plethora mean', 'what is plethora', 'define plethora'], a: 'an excess or overabundance — \'a plethora of options\' means more than needed.', tags: ['meaning'] },
    { id: 'word-cliché', q: ['what is a cliche', 'what is cliché', 'define cliche', 'cliche meaning'], a: 'a phrase or idea overused to the point of losing impact — \'at the end of the day\'.', tags: ['language'] },
    { id: 'word-colloquial', q: ['what does colloquial mean', 'what is colloquial', 'define colloquial'], a: 'informal language used in everyday speech rather than formal writing.', tags: ['language'] },
    { id: 'word-vernacular', q: ['what is vernacular', 'define vernacular', 'vernacular meaning'], a: 'the everyday language spoken by ordinary people in a place, as opposed to a formal or literary language.', tags: ['language'] },
    { id: 'word-jargon', q: ['what is jargon', 'define jargon', 'jargon meaning'], a: 'specialised vocabulary used by a particular group or profession — often obscure to outsiders.', tags: ['language'] },
    { id: 'word-proverb', q: ['what is a proverb', 'define proverb', 'proverb meaning'], a: 'a short traditional saying that expresses a general truth — \'a stitch in time saves nine\'.', tags: ['language'] },
    { id: 'word-anecdote', q: ['what is an anecdote', 'define anecdote', 'anecdote meaning'], a: 'a short personal story illustrating a point, not systematic evidence.', tags: ['language'] },
    { id: 'word-epitome', q: ['what does epitome mean', 'what is epitome', 'define epitome'], a: 'a perfect example of a type — \'she is the epitome of elegance\' means she embodies it.', tags: ['meaning'] },
    { id: 'word-antipathy', q: ['what does antipathy mean', 'what is antipathy', 'define antipathy'], a: 'deep dislike or hostility; the opposite of sympathy.', tags: ['meaning'] },
    { id: 'word-ethos', q: ['what is ethos', 'define ethos', 'ethos meaning'], a: 'the character or values that guide a person or institution; in rhetoric, appeal to credibility.', tags: ['meaning'] },
    { id: 'word-pathos', q: ['what is pathos', 'define pathos', 'pathos meaning'], a: 'appeal to emotion in rhetoric; also a quality that evokes pity or sadness.', tags: ['meaning'] },
    { id: 'word-logos', q: ['what is logos', 'define logos', 'logos meaning'], a: 'appeal to logic and reason in rhetoric; from Greek for word or reason.', tags: ['meaning'] },
    { id: 'word-literal', q: ['what does literal mean', 'what is literal', 'define literal', 'literal vs figurative'], a: 'taking words in their exact sense without exaggeration — \'literally\' means actually, not figuratively.', tags: ['language'] },
    { id: 'word-figurative', q: ['what does figurative mean', 'what is figurative', 'define figurative'], a: 'using words not literally but for effect — metaphors and similes are figurative.', tags: ['language'] },
    { id: 'word-analogy', q: ['what is an analogy', 'define analogy', 'analogy meaning'], a: 'a comparison that explains one thing by likening it to another — \'the heart is like a pump\'.', tags: ['language'] },
    { id: 'word-ironic', q: ['what does ironic mean', 'what is ironic', 'define ironic'], a: 'happening in the opposite way to what is expected, often wryly so — distinct from merely coincidental.', tags: ['language'] },
    { id: 'word-ubiquity', q: ['what does ubiquity mean', 'what is ubiquity', 'define ubiquity'], a: 'the state of being everywhere; see ubiquitous.', tags: ['meaning'] },
    { id: 'word-pragmatism', q: ['what is pragmatism', 'define pragmatism'], a: 'a philosophy that evaluates ideas by their practical consequences.', tags: ['philosophy'] },
    { id: 'word-stoicism', q: ['what is stoicism', 'define stoicism', 'stoicism philosophy'], a: 'Hellenistic philosophy teaching that virtue, self-control and acceptance of what cannot be controlled lead to calm.', tags: ['philosophy'] },
  ];

  const SCIENCE = [
    { id: 'sci-gravity', q: ['what is gravity', 'define gravity', 'gravity meaning', 'what does gravity do'], a: 'a fundamental force that attracts masses to each other. On Earth it gives weight and makes things fall at about 9.8 m/s².', tags: ['science'] },
    { id: 'sci-photosynthesis', q: ['what is photosynthesis', 'define photosynthesis', 'how does photosynthesis work'], a: 'how plants make food: using sunlight to convert carbon dioxide and water into sugar and oxygen. Chlorophyll is the green pigment that captures light.', tags: ['science', 'biology'] },
    { id: 'sci-evolution', q: ['what is evolution', 'define evolution', 'evolution meaning', 'what is natural selection'], a: 'change in inherited traits over generations through natural selection — individuals best suited to their environment leave more offspring.', tags: ['science', 'biology'] },
    { id: 'sci-dna', q: ['what is dna', 'define dna', 'dna meaning', 'what does dna stand for'], a: 'deoxyribonucleic acid — the molecule in cells that stores genetic instructions as a sequence of bases A, T, C, G, coiled as a double helix.', tags: ['science', 'biology'] },
    { id: 'sci-rna', q: ['what is rna', 'define rna', 'rna vs dna'], a: 'ribonucleic acid — a single-stranded cousin of DNA that carries instructions from DNA to build proteins.', tags: ['science'] },
    { id: 'sci-cell', q: ['what is a cell', 'define cell', 'cell biology'], a: 'the basic unit of life. Bacteria are single cells; plants and animals are made of trillions, each with a membrane, DNA and machinery to make proteins.', tags: ['science'] },
    { id: 'sci-virus', q: ['what is a virus', 'define virus', 'virus meaning'], a: 'a particle that can only replicate inside a living cell, using the host\'s machinery. It is not considered a living cell itself.', tags: ['science'] },
    { id: 'sci-bacteria', q: ['what is bacteria', 'define bacteria', 'bacteria vs virus'], a: 'single-celled microorganisms. Most are harmless or useful; a minority cause disease. Antibiotics kill bacteria, not viruses.', tags: ['science'] },
    { id: 'sci-atom', q: ['what is an atom', 'define atom', 'atom meaning'], a: 'the smallest unit of a chemical element, made of a nucleus (protons and neutrons) surrounded by electrons.', tags: ['science', 'chemistry'] },
    { id: 'sci-molecule', q: ['what is a molecule', 'define molecule', 'molecule vs atom'], a: 'two or more atoms bonded together — water (H₂O) is a molecule of two hydrogen atoms and one oxygen.', tags: ['science'] },
    { id: 'sci-element', q: ['what is an element', 'define element', 'element chemistry'], a: 'a pure substance made of only one kind of atom — the periodic table lists 118, from hydrogen to oganesson.', tags: ['science'] },
    { id: 'sci-compound', q: ['what is a compound', 'define compound', 'compound vs element'], a: 'a substance made of two or more different elements chemically bonded — e.g., salt (NaCl) or carbon dioxide (CO₂).', tags: ['science'] },
    { id: 'sci-periodic-table', q: ['what is the periodic table', 'periodic table meaning'], a: 'a table organizing all chemical elements by atomic number and properties, with groups sharing similar behaviour.', tags: ['science'] },
    { id: 'sci-energy', q: ['what is energy', 'define energy', 'energy meaning'], a: 'the capacity to do work. It appears as kinetic (motion), potential (stored), thermal (heat), chemical, electrical and nuclear forms, and is conserved.', tags: ['science', 'physics'] },
    { id: 'sci-entropy', q: ['what is entropy', 'define entropy', 'entropy meaning'], a: 'a measure of disorder or the number of possible arrangements. The second law: isolated systems tend toward higher entropy.', tags: ['science'] },
    { id: 'sci-speed-of-light', q: ['what is the speed of light', 'speed of light value'], a: 'about 299,792,458 metres per second in vacuum. It is the universal speed limit for information.', tags: ['science', 'physics'] },
    { id: 'sci-black-hole', q: ['what is a black hole', 'define black hole', 'black hole meaning'], a: 'a region where gravity is so strong that nothing, not even light, can escape after crossing its event horizon. Formed when massive stars collapse.', tags: ['science', 'astronomy'] },
    { id: 'sci-galaxy', q: ['what is a galaxy', 'define galaxy', 'galaxy meaning'], a: 'a vast collection of stars, gas and dark matter bound by gravity — the Milky Way has 100–400 billion stars.', tags: ['science'] },
    { id: 'sci-solar-system', q: ['what is the solar system', 'solar system planets', 'how many planets'], a: 'the Sun and everything orbiting it — eight planets, dwarf planets, asteroids, comets and dust.', tags: ['science'] },
    { id: 'sci-big-bang', q: ['what is the big bang', 'big bang theory', 'what was the big bang'], a: 'the prevailing model that the universe expanded from a hot, dense state about 13.8 billion years ago; the afterglow is the cosmic microwave background.', tags: ['science'] },
    { id: 'sci-relativity', q: ['what is relativity', 'einstein relativity', 'define relativity'], a: 'Einstein\'s theories: special relativity (space and time are linked; mass-energy equivalence E=mc²) and general relativity (gravity as curvature of spacetime).', tags: ['science'] },
    { id: 'sci-quantum', q: ['what is quantum', 'define quantum', 'quantum meaning'], a: 'physics at the smallest scales — energy comes in discrete packets and particles can be in superpositions until measured.', tags: ['science'] },
    { id: 'sci-climate-change', q: ['what is climate change', 'define climate change', 'climate change meaning'], a: 'long-term shift in global temperatures and weather, now driven mainly by greenhouse gases from burning fossil fuels.', tags: ['science'] },
    { id: 'sci-greenhouse-effect', q: ['what is the greenhouse effect', 'greenhouse effect meaning'], a: 'gases like CO₂ and methane trap heat that would otherwise escape to space — essential for warmth, but extra gas warms the planet further.', tags: ['science'] },
    { id: 'sci-ozone', q: ['what is ozone', 'what is the ozone layer', 'ozone hole'], a: 'O₃ in the stratosphere absorbs ultraviolet light. The Antarctic ozone hole was caused by CFCs, now declining after the Montreal Protocol.', tags: ['science'] },
    { id: 'sci-ecosystem', q: ['what is an ecosystem', 'define ecosystem'], a: 'a community of living things interacting with their physical environment — forest, reef, desert — linked by energy and nutrients.', tags: ['science'] },
    { id: 'sci-biodiversity', q: ['what is biodiversity', 'define biodiversity'], a: 'the variety of life in a habitat or on Earth — species, genes and ecosystems. Higher biodiversity tends to make systems more resilient.', tags: ['science'] },
    { id: 'sci-plate-tectonics', q: ['what is plate tectonics', 'plate tectonics meaning'], a: 'Earth\'s outer shell is broken into plates that drift, causing earthquakes, volcanoes and mountain building where they collide or separate.', tags: ['science', 'geography'] },
    { id: 'sci-earthquake', q: ['what is an earthquake', 'what causes earthquakes'], a: 'shaking caused when stressed rocks along a fault suddenly slip. Magnitude measures energy released.', tags: ['science'] },
    { id: 'sci-volcano', q: ['what is a volcano', 'how do volcanoes work'], a: 'a vent where molten rock, gas and ash escape from inside Earth. Explosive eruptions happen when gas-rich magma rises.', tags: ['science'] },
    { id: 'sci-tide', q: ['what is a tide', 'what causes tides'], a: 'rise and fall of seas caused mainly by the Moon\'s gravity and, less, the Sun\'s.', tags: ['science'] },
    { id: 'sci-season', q: ['what causes seasons', 'why do we have seasons', 'what is a season'], a: 'caused by Earth\'s 23.5° tilt — when your hemisphere tilts toward the Sun you get summer, away you get winter.', tags: ['science'] },
    { id: 'sci-eclipse', q: ['what is an eclipse', 'solar vs lunar eclipse'], a: 'a solar eclipse is when the Moon blocks the Sun; a lunar eclipse is when Earth\'s shadow falls on the Moon.', tags: ['science'] },
    { id: 'sci-antibiotic', q: ['what is an antibiotic', 'what do antibiotics do'], a: 'a drug that kills or stops bacteria. It does not work on viruses like colds or flu; overuse breeds resistance.', tags: ['science', 'health'] },
    { id: 'sci-vaccine', q: ['what is a vaccine', 'how do vaccines work', 'define vaccine'], a: 'a preparation that trains the immune system to recognise a pathogen without causing the disease, by exposing it to a harmless part.', tags: ['science', 'health'] },
    { id: 'sci-hormone', q: ['what is a hormone', 'define hormone'], a: 'a chemical messenger carried in blood that regulates distant organs — insulin, adrenaline, oestrogen are examples.', tags: ['science'] },
    { id: 'sci-neuron', q: ['what is a neuron', 'define neuron'], a: 'a nerve cell that carries electrical and chemical signals; networks of them form the brain.', tags: ['science'] },
    { id: 'sci-gene', q: ['what is a gene', 'define gene'], a: 'a stretch of DNA that encodes a protein or functional RNA — the unit of heredity.', tags: ['science'] },
    { id: 'sci-mutation', q: ['what is a mutation', 'define mutation'], a: 'a change in a DNA sequence. Most are neutral or harmful, but some give an advantage and can spread by selection.', tags: ['science'] },
    { id: 'sci-acid-base', q: ['what is an acid', 'what is a base', 'acid vs base', 'what is ph'], a: 'acids taste sour and donate protons; bases taste bitter and accept them. pH 0–6 is acidic, 7 neutral, 8–14 basic.', tags: ['science'] },
    { id: 'sci-chemical-bond', q: ['what is a chemical bond', 'types of chemical bonds'], a: 'the attraction that holds atoms together — ionic (electron transfer), covalent (electron sharing) or metallic.', tags: ['science'] },
    { id: 'sci-radioactive', q: ['what is radioactive', 'define radioactive', 'radioactivity meaning'], a: 'unstable nuclei decay and emit radiation — alpha, beta or gamma — at a characteristic half-life.', tags: ['science'] },
    { id: 'sci-nanotechnology', q: ['what is nanotechnology', 'define nanotechnology'], a: 'engineering at the scale of 1–100 nanometres, where materials can have different properties than at bulk scale.', tags: ['science', 'tech'] },
    { id: 'world-continents', q: ['how many continents', 'what are the continents', 'list the continents'], a: 'seven: Asia, Africa, North America, South America, Antarctica, Europe and Australia (often called Oceania to include the Pacific islands).', tags: ['geography'] },
  ];

  const WORLD = [
    { id: 'world-oceans', q: ['how many oceans', 'what are the oceans', 'name the oceans'], a: 'five: Pacific (largest), Atlantic, Indian, Southern (around Antarctica) and Arctic. They cover ~71% of Earth\'s surface.', tags: ['geography'] },
    { id: 'world-equator', q: ['what is the equator', 'where is the equator', 'equator meaning'], a: 'the line at 0° latitude, halfway between the poles. It is the widest circumference of Earth, ~40,075 km.', tags: ['geography'] },
    { id: 'world-prime-meridian', q: ['what is the prime meridian', 'where is the prime meridian'], a: '0° longitude through Greenwich, London. East and west longitude are measured from it.', tags: ['geography'] },
    { id: 'world-australia-capital', q: ['what is the capital of australia', 'australia capital'], a: 'Canberra — not Sydney or Melbourne. Chosen as a compromise when the federation was formed in 1901.', tags: ['geography'] },
    { id: 'world-france-capital', q: ['capital of france', 'what is the capital of france'], a: 'Paris, on the Seine in northern France.', tags: ['geography'] },
    { id: 'world-germany-capital', q: ['capital of germany', 'what is the capital of germany'], a: 'Berlin, reunited as capital after German reunification in 1990.', tags: ['geography'] },
    { id: 'world-japan-capital', q: ['capital of japan', 'what is the capital of japan'], a: 'Tokyo, the world\'s most populous metropolitan area, on Honshu\'s east coast.', tags: ['geography'] },
    { id: 'world-usa-capital', q: ['capital of usa', 'what is the capital of usa', 'capital of america'], a: 'Washington, D.C., a federal district on the Potomac, not part of any state.', tags: ['geography'] },
    { id: 'world-uk-capital', q: ['capital of uk', 'capital of england', 'what is the capital of the uk'], a: 'London, on the Thames in southeast England.', tags: ['geography'] },
    { id: 'world-canada-capital', q: ['capital of canada'], a: 'Ottawa, in Ontario on the Ottawa River.', tags: ['geography'] },
    { id: 'world-italy-capital', q: ['capital of italy'], a: 'Rome, on the Tiber, capital since 1871.', tags: ['geography'] },
    { id: 'world-spain-capital', q: ['capital of spain'], a: 'Madrid, in the centre of the Iberian Peninsula.', tags: ['geography'] },
    { id: 'world-india-capital', q: ['capital of india'], a: 'New Delhi, within the metropolis of Delhi.', tags: ['geography'] },
    { id: 'world-brazil-capital', q: ['capital of brazil'], a: 'Brasília — a planned city inaugurated in 1960, not Rio or São Paulo.', tags: ['geography'] },
    { id: 'world-egypt-capital', q: ['capital of egypt'], a: 'Cairo, on the Nile, largest city in the Arab world.', tags: ['geography'] },
    { id: 'world-mount-everest', q: ['what is the highest mountain', 'highest mountain in the world', 'mount everest height'], a: 'Mount Everest, 8,848 m on the Nepal–China border, the highest point above sea level.', tags: ['geography'] },
    { id: 'world-nile', q: ['longest river', 'what is the longest river', 'nile river'], a: 'the Nile, about 6,650 km through northeastern Africa — traditionally considered the longest river, though the Amazon is close.', tags: ['geography'] },
    { id: 'world-amazon-river', q: ['amazon river', 'what is the amazon river'], a: 'the Amazon, by discharge the largest river, carrying about 20% of the world\'s freshwater to the Atlantic.', tags: ['geography'] },
    { id: 'world-sahara', q: ['what is the sahara', 'sahara desert', 'largest desert'], a: 'the Sahara, about 9.2 million km² across North Africa — the largest hot desert.', tags: ['geography'] },
    { id: 'world-pacific-largest', q: ['largest ocean', 'what is the largest ocean'], a: 'the Pacific Ocean — larger than all land combined, covering about one-third of Earth\'s surface.', tags: ['geography'] },
    { id: 'world-population-world', q: ['world population', 'how many people in the world'], a: 'about 8 billion people as of 2023–24, with India and China each over 1.4 billion.', tags: ['geography'] },
    { id: 'world-time-zone', q: ['what is a time zone', 'time zone meaning'], a: 'a region that shares the same standard time, defined as an offset from UTC, which is based on the prime meridian.', tags: ['geography'] },
    { id: 'world-desert-why', q: ['what is a desert', 'why are deserts dry'], a: 'a region that gets very little precipitation — less than about 250 mm a year — not just heat; Antarctica is a desert.', tags: ['geography'] },
    { id: 'world-rainforest', q: ['what is a rainforest', 'rainforest meaning'], a: 'a dense forest with high rainfall year-round — tropical rainforests hold more than half of Earth\'s species.', tags: ['geography'] },
    { id: 'world-renaissance', q: ['what was the renaissance', 'renaissance meaning'], a: 'the 14th–17th century revival of classical learning and art centred in Italy, leading to Michelangelo, Leonardo and the scientific turn.', tags: ['history'] },
    { id: 'world-industrial-revolution', q: ['what was the industrial revolution', 'industrial revolution meaning'], a: 'the late 18th–19th century shift from hand production to machines, beginning with textile mills and steam power in Britain.', tags: ['history'] },
    { id: 'world-french-revolution', q: ['what was the french revolution', 'french revolution summary'], a: '1789–1799: the overthrow of the French monarchy, declaration of rights, and rise of Napoleon.', tags: ['history'] },
    { id: 'world-american-civil-war', q: ['what was the american civil war', 'american civil war summary'], a: '1861–65 war between the Union (North) and Confederacy (South) — over slavery, states\' rights and union; emancipation and 620k+ dead.', tags: ['history'] },
    { id: 'world-cold-war', q: ['what was the cold war', 'cold war meaning'], a: '1947–1991 geopolitical tension between the US and Soviet blocs, fought via proxies, arms race and ideology, without direct superpower war.', tags: ['history'] },
    { id: 'world-un', q: ['what is the un', 'what is the united nations', 'un meaning'], a: 'the United Nations, founded in 1945 to keep peace, foster cooperation and uphold international law. 193 member states.', tags: ['history', 'society'] },
    { id: 'world-nato', q: ['what is nato', 'nato meaning'], a: 'the North Atlantic Treaty Organization, a 1949 military alliance where members pledge collective defence.', tags: ['history'] },
    { id: 'world-eu', q: ['what is the eu', 'what is the european union', 'eu meaning'], a: 'the European Union — 27 countries pooling sovereignty over trade, law and movement, evolved from the 1950s Coal and Steel Community.', tags: ['history'] },
    { id: 'world-commonwealth', q: ['what is the commonwealth', 'commonwealth meaning'], a: 'an association of 56 countries, most former British colonies, cooperating on shared values.', tags: ['history'] },
    { id: 'world-silk-road', q: ['what was the silk road', 'silk road meaning'], a: 'the network of trade routes linking China, India, Persia and Europe from about 130 BCE, carrying silk, spices and ideas.', tags: ['history'] },
    { id: 'world-mongol-empire', q: ['what was the mongol empire', 'mongol empire'], a: 'the 13th–14th century empire from eastern Europe to the Pacific under Genghis Khan and successors — the largest contiguous land empire.', tags: ['history'] },
    { id: 'world-ottoman', q: ['what was the ottoman empire', 'ottoman empire'], a: 'the Ottoman Empire (c.1299–1922), centred in Anatolia, ruling southeast Europe, the Middle East and North Africa.', tags: ['history'] },
    { id: 'world-colonialism', q: ['what is colonialism', 'define colonialism'], a: 'control by one power over a dependent area, exploiting its resources and people; decolonisation accelerated after WWII.', tags: ['history'] },
    { id: 'world-decolonisation', q: ['what is decolonisation', 'what is decolonization'], a: 'the process by which colonies gained independence, especially 1945–1975 across Asia and Africa.', tags: ['history'] },
    { id: 'world-apartheid', q: ['what was apartheid', 'apartheid meaning'], a: 'South Africa\'s 1948–1994 system of institutionalised racial segregation and white minority rule.', tags: ['history'] },
    { id: 'world-holocaust-ww2', q: ['how many died in the holocaust', 'holocaust meaning', 'what was the holocaust'], a: 'the Nazi genocide of about six million Jews plus millions of others (Roma, Poles, Soviet prisoners, disabled people, gay men) between 1941–45.', tags: ['history', 'ww2'] },
    { id: 'world-berlin-wall', q: ['what was the berlin wall', 'berlin wall meaning'], a: 'the barrier dividing Berlin 1961–1989 — built by East Germany to stop emigration, fell as communist rule collapsed.', tags: ['history'] },
    { id: 'world-moon-landing', q: ['when was the moon landing', 'apollo 11', 'first moon landing'], a: 'Apollo 11, 20 July 1969 — Neil Armstrong and Buzz Aldrin first walked on the Moon.', tags: ['history', 'science'] },
    { id: 'world-great-depression', q: ['what was the great depression', 'great depression meaning'], a: 'the 1929–1933 worldwide economic collapse after the Wall Street Crash, with mass unemployment and falling trade.', tags: ['history'] },
    { id: 'world-magna-carta', q: ['what is magna carta', 'magna carta meaning'], a: '1215 charter forced on King John by barons, establishing that the king is subject to law — a foundation for constitutional limits.', tags: ['history'] },
    { id: 'world-enlightenment', q: ['what was the enlightenment', 'enlightenment meaning'], a: 'the 17th–18th century movement prizing reason, rights and scientific method — Locke, Voltaire, Hume, Kant.', tags: ['history'] },
    { id: 'world-feudalism', q: ['what is feudalism', 'feudalism meaning'], a: 'medieval system where land was held in exchange for service and loyalty — lord, vassal, serf.', tags: ['history'] },
    { id: 'lang-noun', q: ['what is a noun', 'define noun', 'noun meaning'], a: 'a word for a person, place, thing or idea — \'dog\', \'Sydney\', \'happiness\'.', tags: ['language', 'grammar'] },
  ];

  const LANGUAGE = [
    { id: 'lang-pronoun', q: ['what is a pronoun', 'define pronoun', 'pronoun meaning'], a: 'a word that replaces a noun — I, you, he, she, it, we, they, this, that.', tags: ['language'] },
    { id: 'lang-verb', q: ['what is a verb', 'define verb', 'verb meaning'], a: 'a word for an action or state — \'run\', \'is\', \'become\'. Every clause has a verb.', tags: ['language'] },
    { id: 'lang-adjective', q: ['what is an adjective', 'define adjective', 'adjective meaning'], a: 'a word that describes a noun — \'blue sky\', \'quick fox\'.', tags: ['language'] },
    { id: 'lang-adverb', q: ['what is an adverb', 'define adverb', 'adverb meaning'], a: 'a word that modifies a verb, adjective or other adverb — often ending in -ly: \'quickly\', \'very\'.', tags: ['language'] },
    { id: 'lang-preposition', q: ['what is a preposition', 'define preposition', 'preposition meaning'], a: 'a word that shows relation in space or time — in, on, at, under, after, between.', tags: ['language'] },
    { id: 'lang-conjunction', q: ['what is a conjunction', 'define conjunction'], a: 'a word that connects clauses — and, but, or, because, although.', tags: ['language'] },
    { id: 'lang-interjection', q: ['what is an interjection', 'define interjection'], a: 'a standalone exclamation — oh!, hey!, wow!, ouch! — expressing feeling.', tags: ['language'] },
    { id: 'lang-determiner', q: ['what is a determiner', 'define determiner'], a: 'a word before a noun that specifies it — the, a, this, some, many, each.', tags: ['language'] },
    { id: 'lang-clause', q: ['what is a clause', 'define clause', 'clause vs phrase'], a: 'a group of words with a subject and verb — main clauses can stand alone, subordinate clauses cannot.', tags: ['language'] },
    { id: 'lang-phrase', q: ['what is a phrase', 'define phrase'], a: 'a group of words without a subject-verb pair — \'in the morning\', \'very quickly\' — not a complete clause.', tags: ['language'] },
    { id: 'lang-sentence', q: ['what is a sentence', 'define sentence'], a: 'a complete thought ending with a full stop, question or exclamation — at minimum a subject and verb.', tags: ['language'] },
    { id: 'lang-subject', q: ['what is a subject', 'subject grammar', 'define subject'], a: 'the noun phrase that does the action — in \'The dog barked\', the subject is \'The dog\'.', tags: ['language'] },
    { id: 'lang-object', q: ['what is an object', 'object grammar', 'direct object'], a: 'the noun phrase that receives the action — in \'She kicked the ball\', \'the ball\' is the object.', tags: ['language'] },
    { id: 'lang-predicate', q: ['what is a predicate', 'define predicate'], a: 'the part of a sentence that says something about the subject — verb plus modifiers (\'barked loudly\').', tags: ['language'] },
    { id: 'lang-tense', q: ['what is tense', 'verb tense', 'define tense'], a: 'verb form showing time — past, present, future — and aspect like \'has eaten\' vs \'was eating\'.', tags: ['language'] },
    { id: 'lang-active-passive', q: ['active vs passive voice', 'what is passive voice', 'passive voice meaning'], a: 'active voice: \'The cat chased the mouse\' (subject does); passive: \'The mouse was chased by the cat\'.', tags: ['language'] },
    { id: 'lang-synonym', q: ['what is a synonym', 'define synonym', 'synonym meaning'], a: 'a word that means the same or nearly the same as another — \'big\' and \'large\'.', tags: ['language'] },
    { id: 'lang-antonym', q: ['what is an antonym', 'define antonym', 'antonym meaning'], a: 'a word opposite in meaning — \'hot\' and \'cold\'.', tags: ['language'] },
    { id: 'lang-homonym', q: ['what is a homonym', 'define homonym', 'homonym meaning'], a: 'words that sound or are spelled the same but mean different things — \'bank\' (river vs money) or \'rose\' vs \'rows\'.', tags: ['language'] },
    { id: 'lang-homophone', q: ['what is a homophone', 'define homophone'], a: 'words that sound the same but differ in meaning and often spelling — \'there\', \'their\', \'they\'re\'.', tags: ['language'] },
    { id: 'lang-prefix', q: ['what is a prefix', 'define prefix'], a: 'a part added to the start of a word to change meaning — un- (not), pre- (before), re- (again).', tags: ['language'] },
    { id: 'lang-suffix', q: ['what is a suffix', 'define suffix'], a: 'a part added to the end of a word — -ness, -ly, -ation — often changing its part of speech.', tags: ['language'] },
    { id: 'lang-root-word', q: ['what is a root word', 'root word meaning'], a: 'the core of a word that carries its main meaning — \'dict\' (say) in predict, dictionary.', tags: ['language'] },
    { id: 'lang-punctuation', q: ['what is punctuation', 'define punctuation'], a: 'marks that organise writing — full stop, comma, question mark, apostrophe, quotation marks — to show structure and tone.', tags: ['language'] },
    { id: 'lang-apostrophe', q: ['what is an apostrophe', 'apostrophe use'], a: 'marks possession (\'the dog\'s bone\') or missing letters (\'don\'t\' for \'do not\'). Plurals rarely take one.', tags: ['language'] },
    { id: 'lang-comma', q: ['what is a comma', 'when to use a comma'], a: 'marks a pause or separation — lists, clauses, and to avoid ambiguity.', tags: ['language'] },
    { id: 'lang-semicolon', q: ['what is a semicolon', 'when to use a semicolon'], a: 'links two closely related independent clauses — \'I came; I saw\' — stronger than a comma, weaker than a full stop.', tags: ['language'] },
    { id: 'lang-colon', q: ['what is a colon', 'when to use a colon', 'colon punctuation'], a: 'introduces what follows — a list, explanation or quotation — \'She had one rule: be kind.\'', tags: ['language'] },
    { id: 'lang-quotation', q: ['what are quotation marks', 'when to use quotation marks'], a: 'marks showing exact words spoken or written — \'...\' or "..." depending on style.', tags: ['language'] },
    { id: 'gen-democracy', q: ['what is democracy', 'define democracy', 'democracy meaning'], a: 'government by the people — citizens choose representatives and can replace them in free elections, with rule of law and protected rights.', tags: ['society'] },
  ];

  const EVERYDAY = [
    { id: 'gen-republic', q: ['what is a republic', 'republic meaning'], a: 'a state where the head is not a hereditary monarch but a president or similar; many democracies are republics.', tags: ['society'] },
    { id: 'gen-monarchy', q: ['what is a monarchy', 'define monarchy'], a: 'rule by a king or queen, usually hereditary. Constitutional monarchies limit the monarch to ceremonial roles.', tags: ['society'] },
    { id: 'gen-constitution', q: ['what is a constitution', 'define constitution'], a: 'the written or unwritten set of principles that defines how a state is governed and limits power.', tags: ['society'] },
    { id: 'gen-capitalism', q: ['what is capitalism', 'define capitalism'], a: 'an economy where private owners control production and prices are set by markets, with competition and profit motives.', tags: ['society', 'economy'] },
    { id: 'gen-socialism', q: ['what is socialism', 'define socialism'], a: 'an economy where, to varying degrees, the community or state owns or regulates production to reduce inequality.', tags: ['society'] },
    { id: 'gen-communism', q: ['what is communism', 'define communism'], a: 'a classless, stateless society where all property is communally owned — in practice, authoritarian states claiming that goal.', tags: ['society'] },
    { id: 'gen-inflation', q: ['what is inflation', 'define inflation', 'inflation meaning'], a: 'a general rise in prices so money buys less. Measured by price indices; central banks target low, stable inflation.', tags: ['economy'] },
    { id: 'gen-interest', q: ['what is interest', 'define interest', 'interest rate meaning'], a: 'the cost of borrowing money, or reward for lending it. Expressed as a rate per year.', tags: ['economy'] },
    { id: 'gen-mortgage', q: ['what is a mortgage', 'define mortgage'], a: 'a long-term loan to buy property, with the property as collateral. You repay principal plus interest over years.', tags: ['economy'] },
    { id: 'gen-gdp', q: ['what is gdp', 'define gdp', 'gdp meaning'], a: 'gross domestic product — the total value of goods and services produced in a country in a year. Higher GDP is not the same as wellbeing.', tags: ['economy'] },
    { id: 'gen-supply-demand', q: ['what is supply and demand', 'supply and demand meaning'], a: 'prices tend to rise when demand exceeds supply and fall when supply exceeds demand; the intersection is the market price.', tags: ['economy'] },
    { id: 'gen-tax', q: ['what is tax', 'define tax', 'what are taxes'], a: 'a compulsory payment to government to fund services. Progressive taxes take a larger share from higher incomes.', tags: ['economy', 'society'] },
    { id: 'gen-budget', q: ['what is a budget', 'define budget'], a: 'a plan for income and spending over a period — for a household or government.', tags: ['economy'] },
    { id: 'gen-debt', q: ['what is debt', 'define debt'], a: 'money owed. Government debt is borrowing by the state; national debt is its total owed.', tags: ['economy'] },
    { id: 'gen-stock', q: ['what is a stock', 'what is a share', 'stock meaning'], a: 'a share of ownership in a company. Stocks trade on exchanges; their price reflects expectations of profit.', tags: ['economy'] },
    { id: 'gen-bond', q: ['what is a bond', 'define bond', 'bond finance'], a: 'a loan to a government or company that pays interest; the issuer promises to repay face value later.', tags: ['economy'] },
    { id: 'gen-insurance', q: ['what is insurance', 'define insurance'], a: 'a contract where you pay a premium and the insurer pays if a specified loss happens — spreading risk over many.', tags: ['economy'] },
    { id: 'gen-law-common', q: ['what is common law', 'common law meaning'], a: 'law made by judges through precedent (common law) versus statutes passed by parliament. Many English-speaking countries use both.', tags: ['society', 'law'] },
    { id: 'gen-contract', q: ['what is a contract', 'define contract'], a: 'a legally enforceable agreement — offer, acceptance, consideration and intention to create legal relations.', tags: ['law'] },
    { id: 'gen-rights', q: ['what are rights', 'what are human rights', 'define rights'], a: 'entitlements held against others or the state — e.g., free speech, fair trial — often codified in constitutions or human rights declarations.', tags: ['society'] },
    { id: 'gen-ethics', q: ['what is ethics', 'define ethics', 'ethics meaning'], a: 'the study of what is right and wrong. Normative ethics asks how we should act; meta-ethics asks what \'right\' means.', tags: ['philosophy'] },
    { id: 'gen-philosophy', q: ['what is philosophy', 'define philosophy'], a: 'the study of fundamental questions — knowledge, reality, value, logic — by reasoned argument rather than experiment.', tags: ['philosophy'] },
    { id: 'gen-logic', q: ['what is logic', 'define logic'], a: 'the study of valid reasoning — whether a conclusion follows from premises, regardless of whether premises are true.', tags: ['philosophy', 'language'] },
    { id: 'gen-fallacy', q: ['what is a fallacy', 'define fallacy', 'fallacy meaning'], a: 'an error in reasoning that makes an argument invalid — e.g., ad hominem, straw man, false dilemma.', tags: ['philosophy'] },
    { id: 'gen-bias', q: ['what is bias', 'define bias', 'bias meaning'], a: 'a systematic tendency to favour one outcome over others — cognitive bias is in thinking, statistical bias in measurement.', tags: ['philosophy', 'science'] },
    { id: 'gen-culture', q: ['what is culture', 'define culture'], a: 'shared beliefs, practices and artefacts of a group, passed between generations.', tags: ['society'] },
    { id: 'gen-religion', q: ['what is religion', 'define religion'], a: 'a system of beliefs and practices relating to the sacred or supernatural, often with moral codes and rituals.', tags: ['society'] },
    { id: 'gen-myth', q: ['what is a myth', 'define myth', 'myth meaning'], a: 'a traditional story that explains a culture\'s worldview — not simply \'false story\' in academic use.', tags: ['society'] },
    { id: 'gen-ritual', q: ['what is a ritual', 'define ritual'], a: 'a repeated, symbolic action performed for social or religious meaning.', tags: ['society'] },
    { id: 'gen-education', q: ['what is education', 'define education'], a: 'the process of acquiring knowledge, skills and values through teaching, study or experience.', tags: ['society'] },
    { id: 'gen-health', q: ['what is health', 'define health'], a: 'a state of complete physical, mental and social wellbeing, not just absence of disease (WHO definition).', tags: ['health'] },
    { id: 'gen-nutrition', q: ['what is nutrition', 'define nutrition'], a: 'how food provides the nutrients — carbohydrates, proteins, fats, vitamins, minerals — that sustain life and growth.', tags: ['health'] },
    { id: 'gen-exercise', q: ['what is exercise', 'define exercise'], a: 'planned physical activity that improves fitness — cardio, strength, flexibility — and health.', tags: ['health'] },
    { id: 'gen-sleep', q: ['what is sleep', 'why do we sleep', 'define sleep'], a: 'a reversible state of disconnection where the brain consolidates memory and restores the body; adults typically need 7–9 hours.', tags: ['health'] },
    { id: 'gen-stress', q: ['what is stress', 'define stress'], a: 'the body\'s response to demands — useful in short bursts, harmful when prolonged, affecting health and cognition.', tags: ['health'] },
    { id: 'gen-habit', q: ['what is a habit', 'define habit'], a: 'a behaviour made automatic through repetition — cued, routine, rewarded.', tags: ['psychology'] },
    { id: 'gen-memory', q: ['what is memory', 'how does memory work'], a: 'the ability to encode, store and retrieve information — sensory, short-term (working) and long-term memory.', tags: ['science', 'psychology'] },
    { id: 'gen-learning', q: ['what is learning', 'define learning'], a: 'lasting change in knowledge or behaviour from experience, study or teaching.', tags: ['psychology'] },
    { id: 'gen-intelligence', q: ['what is intelligence', 'define intelligence'], a: 'the ability to acquire and apply knowledge, reason, solve problems and adapt. IQ tests measure a narrow slice.', tags: ['psychology'] },
    { id: 'gen-emotion', q: ['what is an emotion', 'define emotion'], a: 'a short-term feeling state with physiological, cognitive and behavioural components — e.g., fear triggers flight.', tags: ['psychology'] },
    { id: 'gen-personality', q: ['what is personality', 'define personality'], a: 'relatively stable patterns of thinking, feeling and behaving — e.g., Big Five: openness, conscientiousness, extraversion, agreeableness, neuroticism.', tags: ['psychology'] },
    { id: 'gen-consciousness', q: ['what is consciousness', 'define consciousness'], a: 'subjective awareness — what it is like to experience. Hard to define precisely and still debated in science and philosophy.', tags: ['philosophy', 'science'] },
    { id: 'gen-time', q: ['what is time', 'define time'], a: 'a dimension in which events are ordered from past to future and measured by clocks; in physics it is linked to space as spacetime.', tags: ['science', 'philosophy'] },
    { id: 'gen-art', q: ['what is art', 'define art'], a: 'human creation intended to be appreciated for beauty, emotion or ideas — visual, musical, literary or performative.', tags: ['culture'] },
    { id: 'gen-music', q: ['what is music', 'define music'], a: 'organised sound — melody, rhythm and harmony — used for expression, ritual and entertainment.', tags: ['culture'] },
    { id: 'gen-literature', q: ['what is literature', 'define literature'], a: 'written works considered to have artistic value — fiction, poetry, drama, essays.', tags: ['culture'] },
    { id: 'gen-film', q: ['what is film', 'what is a movie', 'define film'], a: 'a sequence of moving images telling a story or documenting reality, typically 90–180 minutes.', tags: ['culture'] },
    { id: 'gen-photography', q: ['what is photography', 'define photography'], a: 'capturing light to make images, originally chemically and now digitally.', tags: ['culture', 'tech'] },
    { id: 'gen-architecture', q: ['what is architecture', 'define architecture'], a: 'the art and science of designing buildings — function, structure and aesthetics.', tags: ['culture'] },
    { id: 'gen-design', q: ['what is design', 'define design'], a: 'planning how something looks and works — solving for use, feasibility and beauty.', tags: ['culture'] },
    { id: 'gen-algorithm', q: ['what is an algorithm', 'define algorithm'], a: 'a step-by-step procedure for solving a problem, that a computer can follow exactly.', tags: ['tech'] },
    { id: 'gen-encryption', q: ['what is encryption', 'define encryption'], a: 'scrambling data so only those with the key can read it — essential for privacy online.', tags: ['tech'] },
    { id: 'gen-privacy', q: ['what is privacy', 'define privacy'], a: 'the ability to control who knows what about you and to be left alone.', tags: ['society', 'tech'] },
    { id: 'gen-freedom-of-speech', q: ['what is freedom of speech', 'define freedom of speech'], a: 'the right to express opinions without censorship, limited in many jurisdictions by laws against incitement, defamation or hate.', tags: ['society', 'law'] },
  ];

  const MORE = [
    { id: 'health-heart', q: ['what is the heart', 'how does the heart work', 'define heart'], a: 'A muscular pump about the size of a fist that beats ~100k times a day, pushing blood through two loops: lungs for oxygen, body for delivery.', tags: ['health', 'biology'] },
    { id: 'health-brain', q: ['what is the brain', 'how does the brain work'], a: 'About 1.4 kg of neurons and glia that runs everything via electrical signals — ~86 billion neurons connected by trillions of synapses.', tags: ['health', 'biology'] },
    { id: 'health-lungs', q: ['what are lungs', 'how do lungs work'], a: 'Two spongy organs that swap oxygen and CO₂ across tiny air sacs called alveoli — you breathe ~12-20 times per minute at rest.', tags: ['health'] },
    { id: 'health-sleep', q: ['what is sleep', 'why do we sleep', 'how much sleep do we need'], a: 'A regulated state where the brain consolidates memory and clears waste. Adults typically need 7–9 hours; quality matters as much as quantity.', tags: ['health', 'psychology'] },
    { id: 'health-nutrition', q: ['what is nutrition', 'what is a balanced diet'], a: 'Getting the energy and nutrients you need — mostly whole foods, varied plants, enough protein, water, and not too much ultra-processed food.', tags: ['health'] },
    { id: 'health-calorie', q: ['what is a calorie', 'define calorie'], a: 'A unit of energy: 1 kcal warms 1 kg water by 1 °C. Food labels use kilocalories; a typical adult burns ~1800–2600 kcal/day.', tags: ['health', 'science'] },
    { id: 'health-protein', q: ['what is protein', 'why do we need protein'], a: 'Molecules made of amino acids that build muscle, enzymes and hormones. Found in meat, beans, dairy, eggs, nuts.', tags: ['health'] },
    { id: 'health-carbs', q: ['what are carbohydrates', 'what are carbs'], a: 'The body’s main fuel — sugars and starches broken into glucose. Fiber is a carb the gut can’t digest but feeds gut bacteria.', tags: ['health'] },
    { id: 'health-fat', q: ['what is fat', 'dietary fat meaning'], a: 'Concentrated energy (9 kcal/g) and building block for hormones and cell membranes. Unsaturated fats are generally healthier than trans fats.', tags: ['health'] },
    { id: 'health-vitamins', q: ['what are vitamins', 'define vitamins'], a: 'Organic compounds you need in small amounts — e.g., vitamin D for bones, B12 for nerves, C for collagen — from food or sun.', tags: ['health'] },
    { id: 'health-exercise', q: ['what is exercise', 'why is exercise healthy'], a: 'Moving enough to raise heart rate and challenge muscles. 150 min/week moderate activity + 2× strength sharply lowers mortality.', tags: ['health'] },
    { id: 'health-immune', q: ['what is the immune system', 'how does immunity work'], a: 'The body’s defense: innate (fast, general) and adaptive (slow, specific, remembers). Vaccines train the adaptive part.', tags: ['health', 'biology'] },
    { id: 'health-vaccine', q: ['what is a vaccine', 'how do vaccines work'], a: 'A safe preview of a pathogen (or its blueprint) that trains immune memory so the real infection is milder or blocked.', tags: ['health'] },
    { id: 'health-antibiotic', q: ['what are antibiotics', 'what do antibiotics do'], a: 'Drugs that kill bacteria or stop them growing. They do not work on viruses and overuse breeds resistance.', tags: ['health'] },
    { id: 'health-diabetes', q: ['what is diabetes', 'type 1 vs type 2 diabetes'], a: 'Diabetes is high blood sugar from too little insulin or insulin resistance. Type 1 is autoimmune; type 2 is linked to genetics and lifestyle.', tags: ['health'] },
    { id: 'health-blood-pressure', q: ['what is blood pressure', 'what is hypertension'], a: 'Force of blood on artery walls. ~120/80 mmHg is typical; sustained high pressure (hypertension) harms heart, brain, kidneys.', tags: ['health'] },
    { id: 'health-cholesterol', q: ['what is cholesterol'], a: 'A waxy fat needed for membranes and hormones, carried as LDL (“bad”) and HDL (“good”). Diet and genes both matter.', tags: ['health'] },
    { id: 'health-mental-health', q: ['what is mental health', 'define mental health'], a: 'Emotional and psychological wellbeing — not just absence of illness, but ability to cope, connect and function.', tags: ['health', 'psychology'] },
    { id: 'health-depression', q: ['what is depression', 'define depression'], a: 'Persistent low mood, loss of interest and energy for ≥2 weeks, with causes in biology, psychology and circumstances. Help exists and works.', tags: ['health'] },
    { id: 'health-anxiety', q: ['what is anxiety', 'define anxiety'], a: 'A system for detecting threat that can get stuck on. Occasional anxiety is normal; disorders mean it is frequent, intense and impairing.', tags: ['health'] },
    { id: 'health-stress', q: ['what is stress', 'how to manage stress'], a: 'The body’s response to demand — useful short-term, harmful if chronic. Sleep, movement, connection and boundaries help.', tags: ['health'] },
    { id: 'health-meditation', q: ['what is meditation', 'does meditation work'], a: 'Training attention, often by following breath and returning when mind wanders. Evidence for lower stress and better focus.', tags: ['health', 'psychology'] },
    { id: 'health-gut', q: ['what is the gut microbiome', 'what is gut health'], a: 'Trillions of microbes in the intestine that help digest fiber, make vitamins and train immunity. Diversity from varied plants helps.', tags: ['health', 'biology'] },
    { id: 'health-hydration', q: ['what is hydration', 'how much water should I drink'], a: 'Keeping enough water to carry nutrients and cool you. Thirst is a good guide; pale-yellow urine is a rough check. Needs vary with heat and activity.', tags: ['health'] },
    { id: 'health-smoking', q: ['what does smoking do', 'why is smoking harmful'], a: 'Burning tobacco delivers nicotine plus tar and toxins that damage lungs, heart and vessels — the single biggest preventable cause of death.', tags: ['health'] },
    { id: 'health-alcohol', q: ['what does alcohol do', 'is alcohol bad'], a: 'A depressant that impairs judgement quickly and, in excess over years, harms liver, brain, heart and raises cancer risk.', tags: ['health'] },
    { id: 'health-caffeine', q: ['what is caffeine', 'what does caffeine do'], a: 'A stimulant that blocks adenosine, making you feel alert. ~95 mg per coffee; too much can cause anxiety and poor sleep.', tags: ['health'] },
    { id: 'health-sunscreen', q: ['what is sunscreen', 'why use sunscreen'], a: 'A filter that blocks UV. UV causes skin cancer and aging; sunscreen plus shade and clothing helps prevent both.', tags: ['health'] },
    { id: 'health-pain', q: ['what is pain', 'why do we feel pain'], a: 'A brain-made alarm that signals possible tissue damage. It is both sensory and emotional, modulated by context and expectation.', tags: ['health'] },
    { id: 'health-fever', q: ['what is a fever', 'why do we get fevers'], a: 'A raised body temperature set by the brain to fight infection. Mild fevers often help; very high fevers need care.', tags: ['health'] },
    { id: 'health-dna-test', q: ['what is a dna test', 'how do dna tests work'], a: 'Reading parts of your DNA to infer ancestry, traits or disease risk — accuracy depends on the test and the claim.', tags: ['health', 'science'] },
    { id: 'health-first-aid', q: ['what is first aid', 'what to do in an emergency'], a: 'Immediate help before professionals arrive: check danger, call emergency services, do CPR if trained and needed, control bleeding.', tags: ['health'] },
    { id: 'health-posture', q: ['what is posture', 'does posture matter'], a: 'How you hold your body. No single “perfect” posture — moving often beats holding one rigidly.', tags: ['health'] },
    { id: 'health-longevity', q: ['what helps longevity', 'how to live longer'], a: 'No secret: don’t smoke, move daily, eat plants, sleep well, stay connected, and get preventive care. Boring and effective.', tags: ['health'] },
    { id: 'health-allergy', q: ['what is an allergy', 'why do allergies happen'], a: 'An overreaction of the immune system to harmless things like pollen or peanuts, releasing histamine. Severity ranges from mild to anaphylaxis.', tags: ['health'] },
    { id: 'tech-api', q: ['what is an api', 'define api'], a: 'An application programming interface — a contract for how software talks to software, with endpoints and rules.', tags: ['tech'] },
    { id: 'tech-rest', q: ['what is rest api', 'what is rest'], a: 'REpresentational State Transfer — an API style using HTTP verbs (GET/POST/PUT/DELETE) and resources as URLs.', tags: ['tech'] },
    { id: 'tech-graphql', q: ['what is graphql'], a: 'A query language for APIs where the client asks for exactly the fields it wants in one request.', tags: ['tech'] },
    { id: 'tech-database', q: ['what is a database', 'sql vs nosql'], a: 'Organized storage for data. SQL (tables, strong consistency) vs NoSQL (flexible, often scales horizontally).', tags: ['tech'] },
    { id: 'tech-sql', q: ['what is sql', 'define sql'], a: 'Structured Query Language — for asking tables questions: SELECT, JOIN, WHERE, GROUP BY.', tags: ['tech'] },
    { id: 'tech-index', q: ['what is a database index', 'how do indexes work'], a: 'A sorted copy of a column that makes lookups fast (like a book index) at the cost of slower writes and space.', tags: ['tech'] },
    { id: 'tech-cache', q: ['what is a cache', 'what is caching'], a: 'Storing a copy close and fast so you don’t redo work — CPU cache, browser cache, CDN, Redis. Invalidate carefully.', tags: ['tech'] },
    { id: 'tech-cdn', q: ['what is a cdn', 'define cdn'], a: 'A content delivery network — servers worldwide that cache static assets so users fetch from nearby.', tags: ['tech'] },
    { id: 'tech-docker', q: ['what is docker', 'what is a container'], a: 'A container packages an app with its dependencies so it runs the same anywhere. Docker is the popular tool for it.', tags: ['tech'] },
    { id: 'tech-kubernetes', q: ['what is kubernetes', 'define kubernetes'], a: 'An orchestrator that runs and scales many containers, restarts failures and rolls updates.', tags: ['tech'] },
    { id: 'tech-cloud', q: ['what is the cloud', 'what is cloud computing'], a: 'Renting computers over the internet (IaaS/PaaS/SaaS) instead of owning racks — elastic, metered, and remote.', tags: ['tech'] },
    { id: 'tech-serverless', q: ['what is serverless', 'define serverless'], a: 'Running code without managing servers — the cloud runs a function per request and bills per millisecond.', tags: ['tech'] },
    { id: 'tech-git-branch', q: ['what is a git branch', 'what is git merge'], a: 'A branch is a movable label for a line of commits; merge joins two lines. Branching lets you experiment without breaking main.', tags: ['tech'] },
    { id: 'tech-ci-cd', q: ['what is ci cd', 'what is cicd'], a: 'Continuous Integration/Delivery — automated tests and deploys on every commit so changes ship small and often.', tags: ['tech'] },
    { id: 'tech-http2', q: ['what is http2', 'http2 vs http1'], a: 'A faster HTTP: multiplexing, header compression, server push (rarely used). Most sites now use HTTP/2 or HTTP/3.', tags: ['tech'] },
    { id: 'tech-websocket', q: ['what is a websocket'], a: 'A persistent two-way TCP channel after an HTTP handshake — for chat, live updates without polling.', tags: ['tech'] },
    { id: 'tech-sse', q: ['what is sse', 'server sent events'], a: 'Server-Sent Events — a one-way stream from server to browser over HTTP, simpler than WebSockets for live feeds.', tags: ['tech'] },
    { id: 'tech-oauth', q: ['what is oauth', 'what is oauth2'], a: 'A standard for “log in with X” without sharing your password — tokens with scopes, not credentials.', tags: ['tech'] },
    { id: 'tech-jwt', q: ['what is jwt', 'define jwt'], a: 'JSON Web Token — a signed blob of claims (header.payload.signature) that proves identity without a server lookup.', tags: ['tech'] },
    { id: 'tech-encryption-tls', q: ['what is tls', 'what is https'], a: 'Transport Layer Security — the encryption behind https that authenticates the site and scrambles traffic.', tags: ['tech'] },
    { id: 'tech-hash', q: ['what is hashing', 'what is a hash'], a: 'A one-way function that turns data into a fixed-size fingerprint. Same input → same hash; you can’t reverse it.', tags: ['tech'] },
    { id: 'tech-blockchain', q: ['what is blockchain', 'how does blockchain work'], a: 'A chain of blocks each hashing the last — making history hard to rewrite. Databases replicate it among nodes.', tags: ['tech'] },
    { id: 'tech-ai', q: ['what is ai', 'what is artificial intelligence'], a: 'Systems that perform tasks we associate with intelligence — pattern recognition, language, planning — by learning from data.', tags: ['tech', 'science'] },
    { id: 'tech-ml', q: ['what is machine learning', 'define machine learning'], a: 'AI that learns patterns from examples instead of being hand-coded, then predicts on new data. Needs data, evaluation and caution.', tags: ['tech'] },
    { id: 'tech-neural-net', q: ['what is a neural network', 'define neural network'], a: 'Layers of weighted sums + non-linearities that learn by adjusting weights to reduce error (backprop). Big nets are “deep learning”.', tags: ['tech'] },
    { id: 'tech-llm', q: ['what is an llm', 'what is a large language model'], a: 'A neural net trained to predict next words at scale; it learns grammar, facts and patterns, and can generate fluent text but still hallucinates.', tags: ['tech'] },
    { id: 'tech-rag', q: ['what is rag', 'what is retrieval augmented generation'], a: 'Giving an LLM a search step first — retrieve sources, then generate with them cited, so answers are grounded.', tags: ['tech'] },
    { id: 'tech-vector-db', q: ['what is a vector database', 'what are embeddings'], a: 'Stores meaning as numbers (embeddings) so you can find “nearby” ideas by cosine distance, not just keywords.', tags: ['tech'] },
    { id: 'tech-privacy-tech', q: ['what is differential privacy', 'what is end to end encryption'], a: 'Differential privacy adds noise to hide individuals; E2E encryption means only sender and receiver can read messages.', tags: ['tech', 'society'] },
    { id: 'tech-ux', q: ['what is ux', 'what is ui'], a: 'UX is how a product feels to use (flow, clarity); UI is what it looks like. Good UX is often invisible.', tags: ['tech', 'culture'] },
    { id: 'tech-accessibility', q: ['what is accessibility', 'what is a11y'], a: 'Designing so disabled people can use it — keyboard access, screen reader labels, color contrast, captions.', tags: ['tech', 'society'] },
    { id: 'tech-seo', q: ['what is seo', 'what is search engine optimization'], a: 'Making pages easy for search engines to find and rank — speed, semantics, links, and answering the query.', tags: ['tech'] },
    { id: 'tech-analytics', q: ['what is analytics', 'what are metrics'], a: 'Counting how a product is used. Useful but easy to misuse — measure what matters, not what’s easy.', tags: ['tech'] },
    { id: 'tech-open-source', q: ['what is open source', 'define open source'], a: 'Software you can read, modify and share under a license. Communities maintain much of the internet’s plumbing.', tags: ['tech'] },
    { id: 'phil-logic', q: ['what is logic', 'define logic'], a: 'The study of valid inference — when a conclusion must follow from premises, regardless of whether premises are true.', tags: ['philosophy', 'science'] },
    { id: 'phil-fallacy', q: ['what is a fallacy', 'what is a logical fallacy'], a: 'A pattern of bad reasoning that looks valid — e.g., ad hominem, straw man, false dilemma, survivorship bias.', tags: ['philosophy'] },
    { id: 'phil-bias', q: ['what is cognitive bias', 'what is bias'], a: 'A systematic mental shortcut that errs — availability, confirmation, anchoring — useful fast, wrong systematically.', tags: ['philosophy', 'psychology'] },
    { id: 'phil-epistemology', q: ['what is epistemology', 'define epistemology'], a: 'Theory of knowledge — what we can know, how belief differs from knowledge, and when we’re justified.', tags: ['philosophy'] },
    { id: 'phil-ethics', q: ['what is ethics', 'meta ethics vs normative'], a: 'The study of what’s good/right. Meta-ethics asks what “good” means; normative tries to answer what to do; applied tackles cases.', tags: ['philosophy'] },
    { id: 'phil-utilitarianism', q: ['what is utilitarianism', 'define utilitarianism'], a: 'An ethics that maximizes happiness/wellbeing of all — “greatest good for greatest number.” Strong on counting, weak on rights if pushed naïvely.', tags: ['philosophy'] },
    { id: 'phil-deontology', q: ['what is deontology', 'what is kantian ethics'], a: 'Duty-based ethics (Kant): act on principles you could will everyone to follow — e.g., don’t lie, respect persons.', tags: ['philosophy'] },
    { id: 'phil-virtue', q: ['what is virtue ethics', 'define virtue ethics'], a: 'Focus on character — cultivate traits like honesty, courage, compassion — not just rules or outcomes.', tags: ['philosophy'] },
    { id: 'phil-stoicism', q: ['what is stoicism', 'define stoicism'], a: 'A Hellenistic philosophy: control what you can, accept what you can’t, live by virtue. Not about suppressing emotion.', tags: ['philosophy'] },
    { id: 'phil-existentialism', q: ['what is existentialism', 'define existentialism'], a: 'We are thrown into freedom — existence precedes essence — so we create meaning through choices (Sartre, Camus).', tags: ['philosophy'] },
    { id: 'phil-free-will', q: ['what is free will', 'do we have free will'], a: 'Debate whether actions could have been otherwise given physics. Compatibilists say free will is acting on your reasons.', tags: ['philosophy', 'science'] },
    { id: 'phil-consciousness-phil', q: ['what is qualia', 'what is consciousness philosophy'], a: 'Qualia is the “what-it’s-like” of experience — why red looks red. Explaining it is the “hard problem.”', tags: ['philosophy'] },
    { id: 'phil-occam', q: ['what is occam\'s razor', 'occam razor meaning'], a: 'Don’t multiply explanations needlessly. Simpler that fits the data is preferred — not that simpler is always true.', tags: ['philosophy', 'science'] },
    { id: 'phil-falsifiability', q: ['what is falsifiability', 'what is popper'], a: 'Popper’s criterion: science must be testable and refutable — you must say what evidence would prove you wrong.', tags: ['philosophy', 'science'] },
    { id: 'phil-thought-experiment', q: ['what is a thought experiment', 'trolley problem'], a: 'Imagined scenario to test a principle — e.g., trolley problem pits utilitarian counting against deontological constraints.', tags: ['philosophy'] },
    { id: 'phil-skepticism', q: ['what is skepticism', 'what is skepticism philosophy'], a: 'Questioning whether knowledge is possible. Methodological skepticism is a tool; radical skepticism is a challenge.', tags: ['philosophy'] },
    { id: 'phil-meaning', q: ['what is the meaning of life', 'meaning of life'], a: 'No single answer: biological (survive/reproduce), subjective (projects/relationships), or constructed (no given meaning).', tags: ['philosophy', 'psychology'] },
    { id: 'phil-mind-body', q: ['what is the mind-body problem', 'mind body problem'], a: 'How subjective mind relates to physical brain — dualism says separate, physicalism says mind is what brain does.', tags: ['philosophy', 'science'] },
    { id: 'phil-solipsism', q: ['what is solipsism'], a: 'The worry that only your mind is sure to exist. Most philosophers consider it irrefutable but uninteresting to live by.', tags: ['philosophy'] },
    { id: 'phil-nihilism', q: ['what is nihilism', 'define nihilism'], a: 'The claim that life/morality has no inherent value or truth. Active nihilists try to create value anyway.', tags: ['philosophy'] },
    { id: 'phil-absurdism', q: ['what is absurdism', 'what is camus absurd'], a: 'Camus: life has no inherent meaning, but we crave it — the absurd is that mismatch. Response: revolt, freedom, passion.', tags: ['philosophy'] },
    { id: 'phil-justice', q: ['what is justice', 'define justice'], a: 'Giving each their due — often framed as fairness (Rawls: justice as fairness under a veil of ignorance).', tags: ['philosophy', 'society'] },
    { id: 'phil-rights', q: ['what are human rights', 'define human rights'], a: 'Entitlements simply for being human — life, liberty, expression — codified after WWII in the UDHR.', tags: ['philosophy', 'society', 'law'] },
    { id: 'phil-social-contract', q: ['what is social contract', 'social contract theory'], a: 'Legitimacy comes from consent of the governed — Hobbes, Locke, Rousseau each imagine a different bargain.', tags: ['philosophy', 'society'] },
    { id: 'phil-pragmatism', q: ['what is pragmatism', 'define pragmatism'], a: 'Truth is what works in practice — ideas are tools, judged by their consequences (Peirce, James, Dewey).', tags: ['philosophy'] },
    { id: 'nature-ecosystem', q: ['what is an ecosystem', 'define ecosystem'], a: 'A community of living things plus non-living environment, linked by energy flow and nutrient cycles.', tags: ['nature', 'science'] },
    { id: 'nature-biodiversity', q: ['what is biodiversity', 'why does biodiversity matter'], a: 'Variety of life — genes, species, ecosystems. More diversity usually means more resilience and services.', tags: ['nature'] },
    { id: 'nature-climate', q: ['what is climate', 'climate vs weather'], a: 'Climate is long-term averages; weather is short-term state. Climate change is shifts in those averages, now driven by greenhouse gases.', tags: ['nature', 'science'] },
    { id: 'nature-greenhouse', q: ['what is the greenhouse effect', 'how does global warming work'], a: 'Gases like CO₂ trap heat. Without it Earth would be −18 °C; too much thickens the blanket and warms climate.', tags: ['nature', 'science'] },
    { id: 'nature-carbon', q: ['what is carbon footprint', 'what is carbon dioxide'], a: 'CO₂ is the main emitted greenhouse gas. Footprint = total greenhouse gases caused by an activity, in CO₂-equivalents.', tags: ['nature', 'science'] },
    { id: 'nature-ocean', q: ['what is the ocean', 'why are oceans important'], a: 'Salt water covering 71% of Earth that drives weather, stores heat and CO₂, and hosts half of photosynthesis.', tags: ['nature', 'science'] },
    { id: 'nature-coral', q: ['what is coral', 'what is a coral reef'], a: 'Animals that build calcium skeletons; reefs host ~25% of marine species though covering <1% of seabed — highly sensitive to heat.', tags: ['nature'] },
    { id: 'nature-forest', q: ['what is a forest', 'why are forests important'], a: 'Diverse tree-dominated ecosystems that store carbon, regulate water and harbor most land biodiversity.', tags: ['nature'] },
    { id: 'nature-desert', q: ['what is a desert', 'define desert'], a: 'A region with <250 mm rain/year — not necessarily hot — where life is adapted to scarcity.', tags: ['nature'] },
    { id: 'nature-wetland', q: ['what is a wetland', 'why are wetlands important'], a: 'Land saturated with water — bogs, marshes — that filters water, stores carbon and buffers floods.', tags: ['nature'] },
    { id: 'nature-pollination', q: ['what is pollination', 'why are bees important'], a: 'Moving pollen to fertilize plants. ~75% of crops benefit from animal pollinators; bees are key.', tags: ['nature'] },
    { id: 'nature-food-chain', q: ['what is a food chain', 'what is a food web'], a: 'Who eats whom: producers → consumers → decomposers. Real webs are tangled, not linear.', tags: ['nature'] },
    { id: 'nature-mammal', q: ['what is a mammal', 'define mammal'], a: 'Warm-blooded vertebrates that nurse young with milk and have hair/fur — from bats to whales.', tags: ['nature'] },
    { id: 'nature-bird', q: ['what is a bird', 'how do birds fly'], a: 'Feathered, warm-blooded vertebrates. Flight needs light bones, strong breast muscles and airfoils.', tags: ['nature'] },
    { id: 'nature-reptile', q: ['what is a reptile', 'define reptile'], a: 'Cold-blooded vertebrates with scales laying shelled eggs — snakes, lizards, turtles, crocodilians.', tags: ['nature'] },
    { id: 'nature-amphibian', q: ['what is an amphibian', 'define amphibian'], a: 'Vertebrates that live both in water and land part of life — frogs, salamanders — sensitive to pollution.', tags: ['nature'] },
    { id: 'nature-fish', q: ['what is a fish', 'define fish'], a: 'Gilled aquatic vertebrates. Most are bony fish; sharks/rays are cartilaginous.', tags: ['nature'] },
    { id: 'nature-insect', q: ['what is an insect', 'define insect'], a: 'Six-legged arthropods with exoskeletons — the most diverse animal group (beetles alone ~400k species).', tags: ['nature'] },
    { id: 'nature-octopus', q: ['what is an octopus', 'octopus intelligence'], a: 'A cephalopod mollusc with 3 hearts, blue blood and remarkable problem-solving — the most intelligent invertebrate.', tags: ['nature'] },
    { id: 'nature-whale', q: ['what is a whale', 'how do whales breathe'], a: 'Huge marine mammals that breathe air. Baleen whales filter krill; toothed whales echolocate.', tags: ['nature'] },
    { id: 'nature-evolution-nature', q: ['what is convergent evolution', 'what is mimicry'], a: 'Convergent evolution: unrelated lines evolve similar forms (wings in birds/bats). Mimicry: one species imitates another for protection.', tags: ['nature', 'science'] },
    { id: 'nature-soil', q: ['what is soil', 'why is soil important'], a: 'A living mixture of minerals, organic matter, air and microbes — grows 95% of food and stores more carbon than atmosphere + forests.', tags: ['nature'] },
    { id: 'nature-water-cycle', q: ['what is the water cycle', 'how does the water cycle work'], a: 'Water evaporates, condenses as clouds, precipitates, collects — driven by sun and gravity, with residence times from days to millennia.', tags: ['nature', 'science'] },
    { id: 'nature-plate-tectonics', q: ['what is plate tectonics', 'what causes earthquakes'], a: 'Earth’s crust split into plates that move ~2–10 cm/year; quakes and volcanoes cluster at boundaries.', tags: ['nature', 'science'] },
    { id: 'nature-extinction', q: ['what is extinction', 'what is the holocene extinction'], a: 'When the last member of a species dies. Rates are now 100–1000× natural due to habitat loss, overkill and climate.', tags: ['nature'] },
    { id: 'nature-conservation', q: ['what is conservation', 'what helps conservation'], a: 'Protecting nature via habitat, sustainable use and restoration. Works best with local people and long-term funding.', tags: ['nature'] },
    { id: 'nature-photosynthesis-deep', q: ['why is photosynthesis important', 'what is carbon cycle'], a: 'Photosynthesis made oxygen and fuels food webs; the carbon cycle moves carbon between air, oceans, rocks and life.', tags: ['nature', 'science'] },
    { id: 'nature-microbiome-nature', q: ['what are microbes', 'what is a microbiome'], a: 'Microscopic life — bacteria, archaea, fungi, viruses — everywhere, mostly harmless and essential for soils, guts and oceans.', tags: ['nature', 'science'] },
    { id: 'nature-weather', q: ['what causes weather', 'what is wind'], a: 'Wind is air moving from high to low pressure due to uneven solar heating and Earth’s rotation.', tags: ['nature', 'science'] },
    { id: 'nature-seasons', q: ['what causes seasons', 'why do we have seasons'], a: 'Tilt of Earth’s axis (23.5°) — not distance — so hemispheres get more direct sun alternately.', tags: ['nature', 'science'] },
    { id: 'culture-genre', q: ['what is a genre', 'define genre'], a: 'A category with conventions — detective, romance, horror — that sets expectations then plays with them.', tags: ['culture'] },
    { id: 'culture-novel', q: ['what is a novel', 'novel vs book'], a: 'A long fictional narrative, typically >40k words, that can sustain multiple characters and arcs.', tags: ['culture'] },
    { id: 'culture-poetry', q: ['what is poetry', 'define poetry'], a: 'Condensed language using meter, image and sound to say more with less — form is part of meaning.', tags: ['culture'] },
    { id: 'culture-rhythm', q: ['what is rhythm', 'what is melody'], a: 'Rhythm is pattern in time; melody is pattern in pitch. Together they make music memorable.', tags: ['culture'] },
    { id: 'culture-instrument', q: ['what is an instrument', 'types of instruments'], a: 'Tools for making music: strings, winds, brass, percussion, keyboards, electronic.', tags: ['culture'] },
    { id: 'culture-painting', q: ['what is painting', 'types of painting'], a: 'Applying pigment to surface — oil, watercolor, acrylic — where color, line and composition carry meaning.', tags: ['culture'] },
    { id: 'culture-sculpture', q: ['what is sculpture', 'define sculpture'], a: 'Three-dimensional art — carved, cast or assembled — from stone, metal, wood or now digital fabrication.', tags: ['culture'] },
    { id: 'culture-theatre', q: ['what is theatre', 'what is theater'], a: 'Live performance where actors embody a story for an audience; presence and time make it distinct from film.', tags: ['culture'] },
    { id: 'culture-dance', q: ['what is dance', 'define dance'], a: 'Movement organized in time and space, often to music, for ritual, expression or social bonding.', tags: ['culture'] },
    { id: 'culture-myth', q: ['what is a myth', 'what is mythology'], a: 'A traditional story that explains origins and values — not “false,” but meaningful in a culture’s worldview.', tags: ['culture'] },
    { id: 'culture-story', q: ['what is a story', 'why do stories matter'], a: 'A sequence with character, goal, obstacle and change. Brains remember cause-and-effect better than facts alone.', tags: ['culture'] },
    { id: 'culture-humor', q: ['what is humor', 'why do we laugh'], a: 'Play with expectation and incongruity — relief, superiority and benign violation theories all capture part.', tags: ['culture', 'psychology'] },
    { id: 'culture-meme', q: ['what is a meme', 'define meme'], a: 'A unit of culture that copies with variation — originally genes’ cultural analog, now internet templates.', tags: ['culture', 'tech'] },
    { id: 'culture-game', q: ['what is a game', 'what makes a good game'], a: 'A voluntary system with goals, rules and feedback. Good games balance skill, chance and meaningful choice.', tags: ['culture'] },
    { id: 'culture-sport', q: ['what is sport', 'why do we play sports'], a: 'Contests of physical skill with rules, training and spectatorship — ritualized conflict and community.', tags: ['culture'] },
    { id: 'culture-olympics', q: ['what are the olympics', 'history of olympics'], a: 'Global multi-sport games every 4 years (summer/winter), revived 1896 from ancient Greece, now ~10k athletes.', tags: ['culture', 'history'] },
    { id: 'culture-fashion', q: ['what is fashion', 'define fashion'], a: 'Clothing as language — signaling status, identity and belonging, cycling with novelty and nostalgia.', tags: ['culture', 'society'] },
    { id: 'culture-food-culture', q: ['what is cuisine', 'what is culture food'], a: 'A region’s food traditions — ingredients, techniques, taboos — shaped by geography and history.', tags: ['culture'] },
    { id: 'culture-language-culture', q: ['why does language matter', 'what is culture'], a: 'Culture is shared learned behavior; language is its code — it shapes what is easy to say and notice.', tags: ['culture', 'society'] },
    { id: 'culture-ritual', q: ['what is a ritual', 'define ritual'], a: 'Repeated symbolic action that marks transitions (weddings, graduations) and binds groups.', tags: ['culture'] },
    { id: 'culture-media', q: ['what is media', 'what is mass media'], a: 'Means to store and spread information — print, broadcast, digital — that also shapes how we see reality.', tags: ['culture', 'tech'] },
    { id: 'culture-journalism', q: ['what is journalism', 'what is news'], a: 'Systematic inquiry and telling of what’s new and relevant, ideally with verification, context and independence.', tags: ['culture'] },
    { id: 'culture-museum', q: ['what is a museum', 'why do museums matter'], a: 'An institution that preserves and interprets objects and stories so we can visit our past and argue with it.', tags: ['culture'] },
    { id: 'culture-heritage', q: ['what is heritage', 'define heritage'], a: 'What we inherit and choose to keep — tangible (buildings) and intangible (songs, skills).', tags: ['culture'] },
    { id: 'prac-cooking', q: ['what is cooking', 'why do we cook'], a: 'Applying heat to transform flavor, texture and safety — chemistry plus culture.', tags: ['practical'] },
    { id: 'prac-recipe', q: ['what is a recipe', 'how to follow a recipe'], a: 'A tested procedure: ingredients + steps + cues (color, smell) — adapt, don’t just obey.', tags: ['practical'] },
    { id: 'prac-knife', q: ['how to use a knife safely', 'knife skills'], a: 'Curl fingers, keep tip on board, sharp knife is safer than dull — sharp cuts with less force.', tags: ['practical'] },
    { id: 'prac-sleep-hygiene', q: ['how to sleep better', 'sleep hygiene'], a: 'Regular wake time, dim nights, cool dark room, no late caffeine/alcohol, wind-down routine.', tags: ['health', 'practical'] },
    { id: 'prac-budgeting', q: ['how to budget', 'what is budgeting'], a: 'Plan: income − fixed costs → save first → spend remainder. Track weekly, automate savings.', tags: ['practical', 'economy'] },
    { id: 'prac-saving', q: ['how to save money', 'what is compound interest'], a: 'Pay yourself first; compound interest grows money on money (earns on earns) if you start early.', tags: ['practical', 'economy'] },
    { id: 'prac-investing', q: ['what is investing', 'how does investing work'], a: 'Buying assets (stocks/bonds) for long-term growth. Diversify, keep fees low, time matters more than timing.', tags: ['practical', 'economy'] },
    { id: 'prac-debt-pay', q: ['how to pay debt', 'what is good debt'], a: 'Highest-interest first (avalanche) saves most; \'good\' debt funds something productive and affordable.', tags: ['practical'] },
    { id: 'prac-negotiation', q: ['what is negotiation', 'how to negotiate'], a: 'Trading interests, not positions — prepare BATNA, listen, expand the pie before splitting it.', tags: ['practical', 'psychology'] },
    { id: 'prac-productivity', q: ['what is productivity', 'how to be productive'], a: 'Doing the right things, not just more. Prioritize, single-task, protect deep-work blocks.', tags: ['practical'] },
    { id: 'prac-habit-building', q: ['how to build a habit', 'how to break a habit'], a: 'Small, specific, tied to a cue, rewarded immediately; make good easy and bad hard.', tags: ['practical', 'psychology'] },
    { id: 'prac-study', q: ['how to study', 'what is active recall'], a: 'Test yourself (recall), space repetitions, interleave topics — far better than re-reading.', tags: ['practical', 'psychology'] },
    { id: 'prac-writing', q: ['how to write well', 'what makes good writing'], a: 'Clarity, brevity, structure. Draft fast, edit slow, cut 20%, read aloud.', tags: ['practical', 'culture'] },
    { id: 'prac-speaking', q: ['how to speak well', 'how to give a presentation'], a: 'Structure (what/why/how), stories, slow pace, eye contact, practice aloud — not just slides.', tags: ['practical', 'culture'] },
    { id: 'prac-listening', q: ['what is active listening', 'how to listen'], a: 'Listen to understand, not to reply — paraphrase, ask, don’t interrupt.', tags: ['practical', 'psychology'] },
    { id: 'prac-leadership', q: ['what is leadership', 'what makes a good leader'], a: 'Mobilizing people toward a shared goal by direction, alignment and trust — not just authority.', tags: ['practical', 'society'] },
    { id: 'prac-teamwork', q: ['what is teamwork', 'how to work in a team'], a: 'Shared goal, clear roles, norms for debate and decision, psychological safety.', tags: ['practical'] },
    { id: 'prac-conflict', q: ['how to resolve conflict', 'what is conflict resolution'], a: 'Separate person from problem, surface interests, generate options, agree on testable next steps.', tags: ['practical'] },
    { id: 'prac-decision', q: ['how to make decisions', 'what is decision making'], a: 'Define options, criteria and uncertainty; expect 70% information, decide, review.', tags: ['practical', 'philosophy'] },
    { id: 'prac-creativity', q: ['what is creativity', 'how to be creative'], a: 'Novel + useful recombination. Constraints, diverse inputs and iteration beat waiting for inspiration.', tags: ['practical', 'psychology'] },
    { id: 'prac-time-management', q: ['what is time management', 'how to manage time'], a: 'Protect attention, not just clock — calendar reflects values, not just availability.', tags: ['practical'] },
    { id: 'prac-email', q: ['how to write an email', 'email etiquette'], a: 'Subject = action, first line = ask, context brief, next step clear, signature minimal.', tags: ['practical'] },
    { id: 'prac-interview', q: ['how to prepare for interview', 'what is a job interview'], a: 'Research org, rehearse stories (STAR), ask thoughtful questions, follow up.', tags: ['practical'] },
    { id: 'prac-networking', q: ['what is networking', 'how to network'], a: 'Building mutual help over time — give before you ask, stay curious, follow through.', tags: ['practical'] },
    { id: 'prac-ethics-prac', q: ['what is professional ethics', 'what is integrity'], a: 'Consistent principles under pressure — honesty, fidelity to client, care for public.', tags: ['practical', 'philosophy'] },
    { id: 'soc-democracy-prac', q: ['how does democracy work', 'what is voting'], a: 'Voting translates preferences into power; design (districts, thresholds) shapes outcomes as much as votes.', tags: ['society'] },
    { id: 'soc-rule-of-law', q: ['what is rule of law', 'why does rule of law matter'], a: 'Law applies equally, publicly, prospectively — protect it, or power replaces rules.', tags: ['society', 'law'] },
    { id: 'soc-separation-powers', q: ['what is separation of powers', 'checks and balances'], a: 'Dividing power among legislature, executive, judiciary so each checks the others.', tags: ['society', 'law'] },
    { id: 'soc-federalism', q: ['what is federalism', 'federal vs unitary'], a: 'Power split between national and sub-national governments (states/ provinces).', tags: ['society'] },
    { id: 'soc-market-failure', q: ['what is market failure', 'what are externalities'], a: 'When markets misallocate — externalities (pollution), public goods, monopoly, information asymmetry.', tags: ['society', 'economy'] },
    { id: 'soc-public-goods', q: ['what are public goods', 'define public good'], a: 'Non-excludable, non-rival — e.g., lighthouse, clean air — markets underprovide, so collective action matters.', tags: ['society', 'economy'] },
    { id: 'soc-inflation-econ', q: ['what causes inflation', 'how to stop inflation'], a: 'Inflation from demand, costs or expectations. Central banks cool demand with interest rates — blunt and laggy.', tags: ['economy'] },
    { id: 'soc-central-bank', q: ['what is a central bank', 'what does the fed do'], a: 'A bank for banks that sets interest rates and guards financial stability — e.g., Fed, ECB, RBA.', tags: ['economy'] },
    { id: 'soc-inequality', q: ['what is inequality', 'wealth vs income inequality'], a: 'Uneven distribution of income/wealth. Some inequality reflects effort; large persistent gaps harm health and mobility.', tags: ['society', 'economy'] },
    { id: 'soc-mobility', q: ['what is social mobility', 'what is equality of opportunity'], a: 'Ability to move between classes. High mobility means talent matters more than parentage.', tags: ['society'] },
    { id: 'soc-discrimination', q: ['what is discrimination', 'what is systemic bias'], a: 'Unfair treatment by group membership. Systemic means patterns embedded in rules/norms, not just individual acts.', tags: ['society'] },
    { id: 'soc-education', q: ['what is education', 'why does education matter'], a: 'Formal learning of skills and norms that raises opportunity, health and civic participation.', tags: ['society'] },
    { id: 'soc-healthcare', q: ['what is healthcare', 'how does healthcare work'], a: 'Systems for preventing and treating illness — financed by taxes, insurance or out-of-pocket, with trade-offs.', tags: ['society', 'health'] },
    { id: 'soc-urban', q: ['what is urbanization', 'what is a city'], a: 'People clustering in cities for jobs, networks and amenities — now >50% of humanity, rising.', tags: ['society'] },
    { id: 'soc-globalization', q: ['what is globalization', 'is globalization good'], a: 'Deepening cross-border flows of goods, money, ideas and people — lifts incomes overall, disrupts locally.', tags: ['society', 'economy'] },
    { id: 'soc-human-rights2', q: ['what are human rights examples', 'universal declaration'], a: 'UDHR lists ~30 rights — life, liberty, fair trial, speech, privacy — adopted 1948, often aspirational.', tags: ['society', 'law'] },
    { id: 'soc-climate-soc', q: ['what is climate justice', 'who causes climate change'], a: 'Those who emitted least often suffer most. Justice debates who pays to cut and adapt.', tags: ['society', 'nature'] },
    { id: 'soc-sustainability', q: ['what is sustainability', 'what is esg'], a: 'Meeting present needs without compromising future — environment, society, governance together.', tags: ['society', 'nature'] },
    { id: 'soc-privacy-law', q: ['what is gdpr', 'what is data protection'], a: 'Rules like GDPR give rights over personal data — access, correction, deletion — and duties on collectors.', tags: ['society', 'law', 'tech'] },
    { id: 'soc-contract-law', q: ['what is contract law', 'what is tort law'], a: 'Contract enforces agreements; tort covers harms like negligence — both shape everyday obligations.', tags: ['society', 'law'] },
    { id: 'soc-crime', q: ['what is crime', 'what is justice system'], a: 'Acts prohibited by law; justice systems investigate, adjudicate and punish — ideally fairly and proportionately.', tags: ['society', 'law'] },
    { id: 'soc-war-law', q: ['what is war law', 'what is geneva convention'], a: 'Laws of war (Geneva Conventions) limit means/methods to protect civilians and prisoners.', tags: ['society', 'law', 'history'] },
    { id: 'soc-un', q: ['what is the un', 'what does the un do'], a: 'United Nations — 193 states cooperating (often imperfectly) on peace, development and rights.', tags: ['society', 'history'] },
    { id: 'soc-ngo', q: ['what is an ngo', 'what is civil society'], a: 'Non-governmental groups — charities, advocacy — between market and state, often delivering aid and scrutiny.', tags: ['society'] },
    { id: 'soc-activism', q: ['what is activism', 'does protest work'], a: 'Collective action to change policy/norms — works via disruption, persuasion and building alternatives.', tags: ['society'] },
    { id: 'gen-critical-thinking', q: ['what is critical thinking', 'define critical thinking'], a: 'Questioning claims, checking evidence and logic, not cynicism — ask what would change my mind.', tags: ['philosophy', 'psychology'] },
    { id: 'gen-scientific-method', q: ['what is the scientific method', 'how does science work'], a: 'Guess → test → revise. Hypotheses must be falsifiable; replication and peer review filter errors.', tags: ['science', 'philosophy'] },
  ];

  const MORE24 = [
    { id: 'render-001', q: ['what is render', 'what is render.com'], a: 'Render is a unified cloud platform — you push code from GitHub and it runs web services, static sites, workers, cron jobs, Postgres and Redis with TLS and CDN handled.', tags: ['render'] },
    { id: 'render-002', q: ['what is render web service', 'render web service'], a: 'A Render Web Service runs code that listens on 0.0.0.0:$PORT (default 10000) — Node, Python FastAPI/Django, Go, Ruby, Rust or Docker. Gets onrender.com URL and custom domains.', tags: ['render'] },
    { id: 'render-003', q: ['what is render static site', 'render static site'], a: 'A Render Static Site serves frontend assets (React, Next.js, Astro) over global CDN with instant cache invalidation, Brotli, HTTP/2 and free TLS.', tags: ['render'] },
    { id: 'render-004', q: ['what is render postgres', 'render postgresql'], a: 'Render Postgres is managed PostgreSQL with daily backups, encryption at rest, point-in-time recovery, read replicas and extensions like PostGIS. Connect via DATABASE_URL.', tags: ['render'] },
    { id: 'render-005', q: ['what is render key value', 'render redis'], a: 'Render Key Value is managed Redis-compatible in-memory store for caching, sessions and queues via REDIS_URL.', tags: ['render'] },
    { id: 'render-006', q: ['what is render disk', 'render persistent disk'], a: 'A Render Disk is encrypted SSD mounted at a path (e.g. /data) so files persist across deploys. Without it, filesystem is ephemeral with daily snapshots.', tags: ['render'] },
    { id: 'render-007', q: ['what is render background worker', 'render worker'], a: 'A Background Worker runs code without public HTTP port — for queues, consumers, long jobs. Builds from git, restarts on failure.', tags: ['render'] },
    { id: 'render-008', q: ['what is render cron job', 'render cron'], a: 'A Cron Job runs a command on schedule (cron expression) in a fresh container — good for nightly tasks and reports.', tags: ['render'] },
    { id: 'render-009', q: ['what is render private service', 'render private networking'], a: 'A Private Service is like a web service but only reachable over Render\'s private 10.x network, not the public internet.', tags: ['render'] },
    { id: 'render-010', q: ['what is render blueprint', 'what is render.yaml'], a: 'A Blueprint is Render\'s Infrastructure-as-Code: a render.yaml in repo declares services, databases and env vars declaratively.', tags: ['render'] },
    { id: 'render-011', q: ['what is render preview environment', 'render previews'], a: 'Render can spin a full copy of your Blueprint per pull request — ephemeral URL to test before merge.', tags: ['render'] },
    { id: 'render-012', q: ['what is render autoscaling', 'render scaling'], a: 'On Pro+ plans, Render autosales Web Services on CPU/memory, adding instances after health checks pass.', tags: ['render'] },
    { id: 'render-013', q: ['what is render zero downtime', 'render deploys'], a: 'Zero-downtime deploys: new code health-checks before traffic; if fails, auto-rollback.', tags: ['render'] },
    { id: 'render-014', q: ['how to add custom domain on render', 'render custom domain'], a: 'Dashboard → Service → Settings → Custom Domains → set DNS CNAME to onrender.com target. Render issues free TLS via Let\'s Encrypt.', tags: ['render'] },
    { id: 'render-015', q: ['does render provide https', 'render tls'], a: 'Yes — free managed TLS on every onrender.com and custom domain, auto-renewed, HTTP→HTTPS redirect at edge.', tags: ['render'] },
    { id: 'render-016', q: ['where does render run', 'render regions'], a: 'Render runs in regions like Oregon, Frankfurt, Singapore. Pick per service; private networking only within region.', tags: ['render'] },
    { id: 'render-017', q: ['how to set env vars on render', 'render environment variables'], a: 'Dashboard → Environment → Add. Mark secret to hide. Available at build and runtime; change triggers deploy.', tags: ['render'] },
    { id: 'render-018', q: ['what is render health check'], a: 'A path (e.g. /health) Render hits before routing traffic to new deploy. Must return 2xx or deploy fails.', tags: ['render'] },
    { id: 'render-019', q: ['how to see logs on render', 'render logs'], a: 'Dashboard → Logs shows build and runtime logs. Pro+ can stream to OpenTelemetry and filter HTTP logs.', tags: ['render'] },
    { id: 'render-020', q: ['is render free', 'render pricing'], a: 'Hobby is pay-as-you-go (1 member, 25 services). Pro adds autoscaling and previews. Scale adds SSO and HIPAA. Bandwidth and build minutes metered.', tags: ['render'] },
    { id: 'render-021', q: ['render vs heroku', 'render vs vercel'], a: 'Render is Heroku-like but unified (services+DBs+CDN), with static sites like Vercel. Key diff: free web services, native Docker, Blueprints.', tags: ['render'] },
    { id: 'render-022', q: ['can i use docker on render', 'render docker'], a: 'Yes — Docker runtime with Dockerfile, or deploy prebuilt image from registry. Render builds and runs it.', tags: ['render'] },
    { id: 'render-023', q: ['does render support monorepo', 'render monorepo'], a: 'Yes — set Root Directory per service so one repo can define five services (API, worker, static site).', tags: ['render'] },
    { id: 'render-024', q: ['what is render cli', 'render command line'], a: 'Render CLI lets you deploy, tail logs and manage services from terminal, plus Render MCP for coding agents.', tags: ['render'] },
    { id: 'render-025', q: ['does render have an api', 'render rest api'], a: 'Yes — REST API at api.render.com for services and deploys, plus Terraform provider and webhooks.', tags: ['render'] },
    { id: 'render-026', q: ['what are render workflows'], a: 'Workflows run chains of long tasks on distributed compute — define tasks in code, trigger via API/cron.', tags: ['render'] },
    { id: 'render-027', q: ['how does render scale', 'render limits'], a: 'Hobby sleeps after inactivity; paid stays always-on and can scale to larger plans or autoscale.', tags: ['render'] },
    { id: 'render-028', q: ['is render filesystem ephemeral', 'render ephemeral'], a: 'Yes — filesystem resets each deploy except mounted Disks. Use Disks or external storage for uploads.', tags: ['render'] },
    { id: 'render-029', q: ['what port should i use on render', 'render port 10000'], a: 'Bind to 0.0.0.0:$PORT (Render injects PORT, default 10000). Must use 0.0.0.0, not 127.0.0.1.', tags: ['render'] },
    { id: 'render-030', q: ['what databases does render support'], a: 'First-class: Postgres and Key Value (Redis). Also MySQL, Mongo via Docker, plus Disks for SQLite.', tags: ['render'] },
    { id: 'render-031', q: ['is render free tier good', 'render free web service sleep'], a: 'Free Web Services sleep after 15 min inactivity and spin on request (~30s cold start). Static Sites free tier separate.', tags: ['render'] },
    { id: 'render-032', q: ['how do deploys work on render', 'render auto deploy'], a: 'Connect GitHub → push to branch → Render builds → health check → swaps traffic. Can disable auto-deploy.', tags: ['render'] },
    { id: 'render-033', q: ['how to rollback on render', 'render rollbacks'], a: 'Dashboard → Deploys → past successful deploy → Rollback. Instant, since old image kept.', tags: ['render'] },
    { id: 'render-034', q: ['what is render maintenance mode'], a: 'Toggle that returns 503 with custom page while you migrate, without deleting service.', tags: ['render'] },
    { id: 'render-035', q: ['does render send notifications', 'render webhooks'], a: 'Pro sends one webhook destination for deploy events; Scale up to 100. Can notify Slack/Discord.', tags: ['render'] },
    { id: 'render-036', q: ['what is render private network'], a: 'Services in same region share internal 10.x network (service-name:port). No public hop.', tags: ['render'] },
    { id: 'render-037', q: ['does render cache', 'render cdn'], a: 'Static Sites are CDN-cached globally; Web Services can opt into edge caching via Cache-Control.', tags: ['render'] },
    { id: 'render-038', q: ['does render protect from ddos', 'render security'], a: 'Yes — free DDoS protection, managed TLS, encrypted Disks. WAF and IP allowlists on Scale.', tags: ['render'] },
    { id: 'render-039', q: ['what is render region oregon', 'render region frankfurt'], a: 'Oregon (US West), Frankfurt (EU), Singapore (AP) — pick closest to users for latency.', tags: ['render'] },
    { id: 'render-040', q: ['how to use render with fastapi', 'deploy fastapi on render'], a: 'Create Web Service, set Build: pip install -r requirements.txt, Start: uvicorn app.main:app --host 0.0.0.0 --port $PORT, Python version via env var.', tags: ['render'] },
    { id: 'gen24-000-sleep-cycle', q: ['what is sleep cycle', 'define sleep cycle', 'sleep cycle meaning'], a: 'Light → deep → REM in ~90 min cycles. Deep restores body, REM consolidates memory.', tags: ['general'] },
    { id: 'gen24-001-circadian-rh', q: ['what is circadian rhythm', 'define circadian rhythm', 'circadian rhythm meaning'], a: 'Internal ~24h clock set by light; melatonin at night, cortisol in morning. Jet lag is clock vs sun mismatch.', tags: ['general'] },
    { id: 'gen24-002-neuroplastic', q: ['what is neuroplasticity', 'define neuroplasticity', 'neuroplasticity meaning'], a: 'Brain rewires with use — practice literally changes connections. Lifelong, strongest in childhood.', tags: ['general'] },
    { id: 'gen24-003-habit-loop', q: ['what is habit loop', 'define habit loop', 'habit loop meaning'], a: 'Cue → routine → reward. Change by keeping cue/reward but swapping routine, making it easy.', tags: ['general'] },
    { id: 'gen24-004-procrastinat', q: ['what is procrastination', 'define procrastination', 'procrastination meaning'], a: 'Delay despite knowing cost — often emotion regulation, not laziness. Make start tiny.', tags: ['general'] },
    { id: 'gen24-005-resilience', q: ['what is resilience', 'define resilience', 'resilience meaning'], a: 'Bouncing back is learned via support, realistic optimism and coping skills, not just toughness.', tags: ['general'] },
    { id: 'gen24-006-first-princi', q: ['what is first principles', 'define first principles', 'first principles meaning'], a: 'Reason from bedrock truths, not analogy. Ask what must be true, then rebuild.', tags: ['general'] },
    { id: 'gen24-007-second-order', q: ['what is second order', 'define second order', 'second order meaning'], a: 'Ask what happens after what happens — consequences of consequences.', tags: ['general'] },
    { id: 'gen24-008-opportunity-', q: ['what is opportunity cost', 'define opportunity cost', 'opportunity cost meaning'], a: 'Cost is what you give up. If you choose A, cost is best B you forwent.', tags: ['general'] },
    { id: 'gen24-009-compound', q: ['what is compound', 'define compound', 'compound meaning'], a: 'Small consistent gains compound — 1% daily ≈ 37× yearly. Patience is leverage.', tags: ['general'] },
    { id: 'gen24-010-leverage', q: ['what is leverage', 'define leverage', 'leverage meaning'], a: 'Output without linear input — code, media, capital, people.', tags: ['general'] },
    { id: 'gen24-011-brand', q: ['what is brand', 'define brand', 'brand meaning'], a: 'A promise that persists in minds — built by repeated delivery.', tags: ['general'] },
    { id: 'gen24-012-storytelling', q: ['what is storytelling', 'define storytelling', 'storytelling meaning'], a: 'Story = character with desire meets obstacle → choice → change.', tags: ['general'] },
    { id: 'gen24-013-design-think', q: ['what is design thinking', 'define design thinking', 'design thinking meaning'], a: 'Empathize → define → ideate → prototype → test. Loop quickly.', tags: ['general'] },
    { id: 'gen24-014-scalability', q: ['what is scalability', 'define scalability', 'scalability meaning'], a: 'Handle more by adding machines (horizontal) or bigger machines (vertical). Stateless helps.', tags: ['general'] },
    { id: 'gen24-015-observabilit', q: ['what is observability', 'define observability', 'observability meaning'], a: 'Logs (what happened), metrics (how much), traces (where slow).', tags: ['general'] },
    { id: 'gen24-016-security', q: ['what is security', 'define security', 'security meaning'], a: 'Input is hostile, least privilege, defense in depth, assume breach.', tags: ['general'] },
    { id: 'gen24-017-inclusive-de', q: ['what is inclusive design', 'define inclusive design', 'inclusive design meaning'], a: 'Design with excluded users first and you help everyone.', tags: ['general'] },
    { id: 'gen24-018-color-theory', q: ['what is color theory', 'define color theory', 'color theory meaning'], a: 'Hue, saturation, lightness. Complementary pops; analogous harmonizes.', tags: ['general'] },
    { id: 'gen24-019-typography', q: ['what is typography', 'define typography', 'typography meaning'], a: 'Type conveys voice. Contrast, hierarchy and whitespace make reading effortless.', tags: ['general'] },
    { id: 'intuition-011', q: ['how to develop intuition'], a: 'Expose to many varied cases, get quick feedback, reflect — intuition is compressed practice.', tags: ['intuition'] },
    { id: 'intuition-012', q: ['when to trust gut'], a: 'Trust gut with lots of relevant experience and quick feedback; distrust when stakes high and base rates matter.', tags: ['intuition'] },
    { id: 'intuition-013', q: ['does intuition have bias'], a: 'Yes — availability, confirmation, anchoring hitch a ride. Seek disconfirming evidence.', tags: ['intuition'] },
    { id: 'intuition-014', q: ['how does intuition help creativity'], a: 'Intuition proposes, analysis disposes — generate via association, filter with criteria.', tags: ['intuition'] },
    { id: 'intuition-015', q: ['what is mindfulness'], a: 'Paying non-judgmental attention to now. Quiets noise so subtler signals audible.', tags: ['intuition'] },
    { id: 'intuition-016', q: ['what is inner voice'], a: 'Compressed experience speaking. Listen, then test — what would prove it wrong?', tags: ['intuition'] },
    { id: 'intuition-017', q: ['what is social intuition'], a: 'Reading a room: who’s comfortable, what’s unsaid. Look at energy shifts.', tags: ['intuition'] },
    { id: 'intuition-018', q: ['how to be intuitive'], a: 'Practice noticing without judging, then checking your hunch against outcome.', tags: ['intuition'] },
    { id: 'intuition-019', q: ['what is gut feeling'], a: 'Body signal summarizing pattern match — useful fast, check slowly.', tags: ['intuition'] },
    { id: 'intuition-020', q: ['how to improve intuition'], a: 'Journal predictions, review accuracy, diverse experiences — feedback calibrates gut.', tags: ['intuition'] },
  ];

  const LIGHT = [
    { id: 'render-free-economics', q: ['how can they afford free services', 'how does render afford free tier', 'render free tier economics', 'why does render sleep after 15 minutes', 'render free cold start', 'how can they afford it', 'render how can they afford it', 'how can they afford free', 'render free economics', 'why does render free sleep'], a: 'Render affords free by making idle cheap: free Web Services sleep after ~15 min inactivity and wake on next request with ~30s cold start. You share underlying capacity, and you pay when you need always-on, a database, more RAM, or scale. Free is the funnel — try, build, then upgrade. If your app can tolerate sleep, free stays honest.', tags: ['render'] },
    
    { id: 'archiver-who', q: ['who is arkven', 'what is arkven', 'tell me about arkven', 'who made arkven', 'what does arkven do', 'arkven assistant', 'who is archiver', 'what is archiver', 'who is the archiver', 'tell me about archiver',
          'what is the archiver', 'who made archiver', 'what does archiver do', 'archiver assistant'],
      a: 'I am Arkven, called Archiver before version 7: local knowledge and text tools, with automatically managed on-device language generation. The model that writes generated answers is an open Qwen model (Qwen 2.5 0.5B on WebGPU or WebAssembly); Arkven did not train it. Live WEB search is available when you ask. I do not have consciousness. Chats and memory can sync to the app server; taught cards are stored in the browser. Ask who are you for current runtime capabilities.',
      tags: ['arkven', 'archiver', 'self', 'identity'] },
    { id: 'archiver-compare-light', q: ['compare yourself to similar small models', 'compare arkven to tinyllama', 'compare archiver to tinyllama', 'compare arkven to phi-3', 'compare archiver to phi-3', 'compare arkven to gemma', 'compare archiver to gemma', 'how do you compare to small models', 'small models on render free'], a: 'Arkven uses instant retrieval and automatically managed browser-side model inference (Qwen 2.5 0.5B). Small local models have narrower capabilities than large hosted assistants. Fitting a model depends on actual available RAM, GPU memory and runtime overhead, not just its download size. Do not assume a model will fit a free hosting tier.', tags: ['render','archiver'] },
    { id: 'light-tinyllama', q: ['what is tinyllama', 'tinyllama 1.1b', 'tiny llama model'], a: 'TinyLlama 1.1B is a small language-model family. Quantization reduces weight storage, but runtime memory also includes working buffers and the context cache. Do not assume it fits a free web-service instance or that swap is available. Arkven instead keeps inference in the browser.', tags: ['model','render'] },
    { id: 'light-phi3', q: ['what is phi-3 mini', 'phi-3 3.8b', 'phi 3 mini render'], a: 'Phi-3 mini is a 3.8-billion-parameter model from Microsoft. It needs substantially more runtime memory than its quantized weight file alone. Select hosting based on measured peak memory and latency, not a workspace plan name; Arkven does not run it on the Render server.', tags: ['model','render'] },
    { id: 'light-gemma2', q: ['what is gemma 2 2b', 'gemma 2b model', 'gemma 2 render'], a: 'Gemma 2 2B is a small model from Google, distributed under the Gemma terms rather than Apache 2.0. Runtime memory depends on quantization, context size and inference software. A weight file smaller than available RAM does not guarantee the model will fit or run quickly.', tags: ['model','render'] },
    { id: 'light-qwen25', q: ['what is qwen2.5 0.5b', 'qwen 0.5b 1.5b', 'qwen2.5 render', 'what qwen model does arkven use', 'which model powers arkven', 'what qwen model does archiver use', 'which model powers archiver'], a: 'Qwen2.5 includes 0.5B and 1.5B instruction-tuned models. Arkven runs Qwen 2.5 0.5B Instruct in the browser by default, on the GPU through WebGPU (4K context, 2K on phones) or on the CPU through WebAssembly (2K context), and falls back to Qwen 3 0.6B only if the Qwen 2.5 files are unavailable. The first transfer is a few hundred MB; runtime memory is additional. This is browser inference, not a model running on Render Free.', tags: ['model','render'] },
    { id: 'light-qwen3', q: ['what is qwen3 0.6b', 'qwen 3 0.6b'], a: 'Qwen 3 0.6B is the compact 0.6-billion-parameter instruction and reasoning model from the Qwen 3 family. Arkven keeps it only as an automatic fallback: the default in-browser model is the lighter Qwen 2.5 0.5B Instruct, and Qwen 3 0.6B loads only if the Qwen 2.5 files are missing or blocked. Against Qwen 2.5 0.5B it brings stronger instruction following and optional reasoning, at a higher GPU-memory cost (about 1.4 GB against about 0.9 GB in WebLLM\'s catalogue, q4f16).', tags: ['model','archiver'] },
    { id: 'light-smollm2', q: ['what is smollm2', 'smollm2 1.7b', 'smollm 1.7b render'], a: 'SmolLM2 is a family of small language models from Hugging Face, including a 1.7B variant. Quantization can reduce its weight size but does not eliminate runtime overhead. Do not promise that the 1.7B model fits a free web-service instance without measuring peak memory for the chosen runtime and context.', tags: ['model','render'] },
    { id: 'light-hermes3', q: ['what is hermes 3 8b', 'hermes 8b render'], a: 'Hermes 3 8B is a fine-tuned Llama 3.1 8B model. Even quantized inference requires several GB of memory plus runtime and context overhead. It is not the compact browser model used by Arkven and should not be assumed suitable for a free, low-memory web service.', tags: ['model','render'] },
  ];

  const HIST25_NAP1 = [
    { id: 'nap-001-who-was-napoleon', q: ['who was napoleon','who was napoleon bonaparte','napoleon bonaparte biography','tell me about napoleon'], a: 'Napoleon Bonaparte (1769–1821) was a Corsican artillery officer who rose during the French Revolution to become First Consul in 1799 and Emperor of the French in 1804. He codified laws, reformed administration, waged war across Europe until 1814–15, and was exiled to Elba then Saint Helena, where he died. His legacy is the Napoleonic Code and the spread of legal equality, alongside authoritarian rule.', tags: ['history','napoleon'] },
    { id: 'nap-002-birth-corsica', q: ['where was napoleon born','napoleon birthplace','when was napoleon born','napoleon early life'], a: 'Born Napoleone di Buonaparte on 15 August 1769 in Ajaccio, Corsica, a year after France bought the island from Genoa. His family were minor nobility; he was sent to military school in Brienne and Paris, commissioned as artillery lieutenant in 1785. Corsican identity and outsider status shaped his drive.', tags: ['history','napoleon'] },
    { id: 'nap-003-revolution-rise', q: ['how did napoleon rise','napoleon french revolution','napoleon rise to power'], a: 'The Revolution gave a talented outsider a ladder: Toulon (1793) where he took the port as artillery captain, Vendémiaire (1795) defending the Directory with “a whiff of grapeshot”, Italian campaign (1796–97) where he humiliated Austria, and Egypt (1798–99). By 1799 he was the army’s most popular general, which made the coup of 18 Brumaire possible.', tags: ['history','napoleon'] },
    { id: 'nap-004-18-brumaire', q: ['what was 18 brumaire','napoleon coup 1799','how did napoleon become consul'], a: 'On 9–10 November 1799 (18–19 Brumaire Year VIII), Napoleon, with Sieyès and Talleyrand, overthrew the Directory. Troops cleared the Council of Five Hundred at Saint-Cloud. A new Constitution made him First Consul, effectively dictator, ratified by plebiscite. He kept republican forms while concentrating power.', tags: ['history','napoleon'] },
    { id: 'nap-005-consulate', q: ['what was the consulate','napoleon first consul','consulate reforms'], a: 'The Consulate (1799–1804) was Napoleon as First Consul: he made peace briefly (Amiens 1802), settled the Church via the Concordat (1801), created the Bank of France, prefects, lycées, and began the Civil Code. It looked like a republic, acted like one-man rule, and was made for life in 1802 before becoming empire.', tags: ['history','napoleon'] },
    { id: 'nap-006-emperor-1804', q: ['when did napoleon become emperor','napoleon crowned emperor','why did napoleon crown himself'], a: 'On 2 December 1804 at Notre-Dame, Napoleon crowned himself — taking the crown from Pope Pius VII’s hands — as Emperor of the French. Plebiscite confirmed it. The title linked him to Charlemagne and Roman legitimacy, turning revolutionary general into hereditary monarch, with succession later to his son, the King of Rome.', tags: ['history','napoleon'] },
    { id: 'nap-007-napoleonic-code', q: ['what was the napoleonic code','code napoleon','napoleonic code importance'], a: 'The Code civil (1804) codified equality before law, property rights, civil marriage, religious toleration, and merit over birth. It kept male authority in family, restricted labour, and restored slavery in colonies in 1802, but its clarity outlasted empire: it is the basis of law in France, Louisiana, Quebec, Latin America and much of continental Europe.', tags: ['history','napoleon','law'] },
    { id: 'nap-008-concordat-1801', q: ['what was the concordat','napoleon and the church','concordat 1801'], a: 'The Concordat with Pius VII (1801) reconciled revolutionary France with Catholicism: Catholicism was “the religion of the majority”, bishops nominated by state and invested by pope, clergy salaried. It pacified peasants while keeping the Church subordinate. An organic articles unilaterally regulated Protestant and Jewish worship too.', tags: ['history','napoleon'] },
    { id: 'nap-009-austerlitz', q: ['what was austerlitz','battle of austerlitz','napoleon austerlitz 1805'], a: 'On 2 December 1805 Napoleon crushed the Russo-Austrian army at Austerlitz in Moravia, his masterpiece. Feigning weakness on his right, he let allies overextend, then smashed their centre on the Pratzen Heights. The Third Coalition collapsed, Austria made peace at Pressburg, and his prestige became mythic.', tags: ['history','napoleon'] },
    { id: 'nap-010-jena-auerstedt', q: ['battle of jena','jena auerstedt','napoleon prussia 1806'], a: 'In a double battle on 14 October 1806 Napoleon at Jena and Davout at Auerstedt destroyed Prussia’s army in one day. Prussia, which had not fought since Frederick the Great, lost half its territory at Tilsit (1807). French reforms were then imposed on defeated Prussia, ironically helping its later revival.', tags: ['history','napoleon'] },
    { id: 'nap-011-tilsit', q: ['what was tilsit','treaty of tilsit','napoleon and alexander tilsit'], a: 'At Tilsit on the Niemen (June–July 1807) Napoleon and Tsar Alexander I met on a raft, dividing Europe: Russia joined the Continental System against Britain and was free to take Finland from Sweden; Prussia was humiliated; the Grand Duchy of Warsaw was created from Polish lands, reviving Polish hopes.', tags: ['history','napoleon'] },
    { id: 'nap-012-continental-system', q: ['what was continental system','napoleon blockade britain','continental blockade'], a: 'From the Berlin Decree (1806) Napoleon tried to strangle Britain by closing European ports to British goods. It failed: smuggling flourished, European economies suffered more than Britain’s, and enforcing it dragged him into the Peninsular War and the fatal breach with Russia in 1812.', tags: ['history','napoleon'] },
    { id: 'nap-013-peninsular-war', q: ['what was peninsular war','napoleon spain','why was spain napoleons ulcer'], a: 'From 1808, trying to enforce the blockade through Portugal, Napoleon deposed the Spanish Bourbons and put his brother Joseph on the throne. Spain and Portugal rose in guerrilla war with British help under Wellington. Napoleon called it his “Spanish ulcer”: 300,000 troops bled for six years, and the term guerrilla entered modern war.', tags: ['history','napoleon'] },
    { id: 'nap-014-russia-1812', q: ['napoleon invasion of russia','1812 russian campaign','why did napoleon invade russia'], a: 'In June 1812 Napoleon crossed the Niemen with ~600,000 men (the Grande Armée plus allies) to force Tsar Alexander back into the blockade. Russians retreated, burning crops. He took Moscow on 14 September, found it empty and burning, waited for surrender that never came, then retreated in winter. Fewer than 100,000 returned. The army’s core was destroyed.', tags: ['history','napoleon'] },
    { id: 'nap-015-borodino', q: ['battle of borodino','borodino 1812'], a: 'On 7 September 1812 at Borodino, 70 km west of Moscow, Napoleon fought Kutuzov to a bloody draw — 70,000 casualties in a day. He refused to commit his Guard, so the Russian army escaped to fight another day. Tolstoy later made Borodino the moral centre of War and Peace.', tags: ['history','napoleon'] },
    { id: 'nap-016-leipzig', q: ['battle of leipzig','battle of nations 1813','leipzig napoleon'], a: 'The “Battle of the Nations” (16–19 October 1813) at Leipzig was the largest in Europe before 1914. A coalition of Austria, Prussia, Russia and Sweden — 300,000 allies vs 200,000 French — broke Napoleon’s hold on Germany. Saxons and Württembergers defected mid-battle. The road to France was open.', tags: ['history','napoleon'] },
    { id: 'nap-017-hundred-days', q: ['what were hundred days','napoleon hundred days','napoleon return from elba'], a: 'Exiled to Elba in April 1814, Napoleon escaped on 26 February 1815, landed at Golfe-Juan, and marched to Paris as troops sent to arrest him defected. Louis XVIII fled. He ruled 100 days, promising liberal reform, while Europe declared him outlaw and raised armies. It ended at Waterloo.', tags: ['history','napoleon'] },
    { id: 'nap-018-waterloo', q: ['battle of waterloo','when was waterloo','why did napoleon lose waterloo'], a: 'On 18 June 1815 near Brussels, Napoleon attacked Wellington’s Anglo-allied army, hoping to split it from Blücher’s Prussians. Rain, late start, Ney’s cavalry charges without infantry, and Blücher’s arrival on the French right decided it. The Guard broke. He abdicated 22 June and was exiled to Saint Helena.', tags: ['history','napoleon'] },
    { id: 'nap-019-saint-helena', q: ['where did napoleon die','saint helena napoleon','how did napoleon die'], a: 'After Waterloo the British exiled him to Saint Helena, a volcanic island in the South Atlantic, where he lived at Longwood House under Sir Hudson Lowe. He dictated memoirs that shaped his legend and died on 5 May 1821, officially of stomach cancer; arsenic theories persist but autopsies support ulcer/cancer. His remains returned to Les Invalides in 1840.', tags: ['history','napoleon'] },
    { id: 'nap-020-legacy', q: ['what was napoleons legacy','napoleon impact','was napoleon good or bad'], a: 'Legacy is double: he spread meritocracy, the Code, secular administration, and the metric system, but also entrenched authoritarian plebiscitary rule, censorship, and war that killed ~3–6 million. Liberals saw a tyrant, nationalists both a liberator and oppressor. France kept his administration long after his empire fell.', tags: ['history','napoleon'] },
    { id: 'nap-021-murat-neys', q: ['who were napoleons marshals','marshal ney','murat napoleon'], a: 'His 26 marshals were a new nobility of merit: Ney “the bravest of the brave”, Joachim Murat the flamboyant cavalry king of Naples, Davout the austere victor of Auerstedt, Berthier his indispensable chief of staff, and others. Most ended shot (Ney 1815), exiled, or as ageing notables under the Restoration.', tags: ['history','napoleon'] },
    { id: 'nap-022-josephine-marie-louise', q: ['who was josephine','napoleon josephine','marie louise napoleon'], a: 'Joséphine de Beauharnais (1763–1814), widow with two children, married Napoleon in 1796; he adopted her children and his love letters made them famous. Childless, he divorced her in 1810 to marry Marie-Louise of Austria, daughter of his enemy, to produce an heir: Napoleon II, King of Rome (1811).', tags: ['history','napoleon'] },
    { id: 'nap-023-napoleon-ii', q: ['who was napoleon ii','king of rome','napoleon son'], a: 'Napoleon II (1811–1832), styled King of Rome at birth, never ruled. After 1814 he was taken to Vienna, raised as Duke of Reichstadt by his grandfather Francis I, and died of tuberculosis at 21. Bonapartists kept his memory as “l’Aiglon” (the eaglet), later claimed by Napoleon III.', tags: ['history','napoleon'] },
    { id: 'nap-024-administration-prefects', q: ['napoleon administration','prefects napoleon','how did napoleon govern'], a: 'He kept revolutionary centralisation but made it efficient: prefects appointed by Paris ran each département, mayors appointed below them. The Council of State drafted laws, the Legion of Honour rewarded merit, the Bank of France stabilised currency, and lycées trained a state elite. It survived every regime after him.', tags: ['history','napoleon'] },
    { id: 'nap-025-censorship-propaganda', q: ['napoleon censorship','napoleon propaganda','how did napoleon control press'], a: 'He cut Paris newspapers from 73 to 13 then to 4, censored theatre, and used bulletins, paintings (David), and the Moniteur to mythologise victories. At the same time he read police reports obsessively and answered them in margins, pioneering modern information centralisation.', tags: ['history','napoleon'] },
    { id: 'nap-026-economics-napoleon', q: ['napoleon economics','continental system economy','napoleon financial policy'], a: 'He restored finances via stable currency (franc germinal), balanced budgets until war, and the Bank of France (1800). The Continental System was meant to ruin Britain but hurt French-controlled Europe more, spurring inflation, smuggling, and industrial shift in some regions while crippling others.', tags: ['history','napoleon'] },
    { id: 'nap-027-arts-david', q: ['jacques louis david napoleon','napoleon art propaganda','coronation painting'], a: 'Jacques-Louis David, revolutionary painter turned imperial court painter, gave the regime its image: the Coronation (1807, Napoleon crowning Joséphine), the Oath of the Horatii recast as civic virtue. The style — severe, Roman, theatrical — taught France what empire looked like.', tags: ['history','napoleon'] },
    { id: 'nap-028-women-code', q: ['napoleon women rights','code and women','napoleon family law'], a: 'The Code made women legally inferior: married women needed husband’s permission for property, divorce was harder for wives, paternity suits were restricted. It ended the Revolution’s experiments with equal inheritance. Pauline Léon and women’s clubs of 1793 were long gone; empire was masculine and paternal.', tags: ['history','napoleon'] },
    { id: 'nap-029-slavery-1802', q: ['did napoleon restore slavery','napoleon slavery','1802 slavery law'], a: 'Yes. The Law of 20 May 1802 restored slavery in colonies where the 1794 abolition had not been applied (Martinique) and try to reimpose it in Guadeloupe and Saint-Domingue, leading to the Haitian Revolution’s final break. Haiti became independent in 1804, the first Black republic, after defeating French troops.', tags: ['history','napoleon'] },
    { id: 'nap-030-haiti', q: ['napoleon haiti','haitian revolution napoleon','toussaint louverture'], a: 'Toussaint Louverture had led Saint-Domingue to autonomy; Napoleon sent 40,000 troops under Leclerc in 1802 to restore control and slavery. Toussaint was captured and died in the Jura mountains (1803). Yellow fever and Haitian resistance destroyed the expedition; Haiti declared independence 1 January 1804.', tags: ['history','napoleon'] },
    { id: 'nap-031-education-lycees', q: ['napoleon education','lycees napoleon','napoleon schools'], a: 'The lycées (1802) were state boarding schools for boys, uniformed, military-disciplined, teaching classics and mathematics to train administrators and officers. Girls’ state schooling was neglected; Napoleon said public education was not needed for women, who should learn religion and domestic skills.', tags: ['history','napoleon'] },
    { id: 'nap-032-concordat-jews', q: ['napoleon jews','sanhedrin napoleon','napoleon emancipation jews'], a: 'The Concordat’s organic articles organised Judaism as consistories (1808). Napoleon convened a Grand Sanhedrin (1807) to answer questions on Jewish law and French citizenship, confirming emancipation begun in 1791 while demanding assimilation and surveillance, especially the “infamous decree” on Jewish debts.', tags: ['history','napoleon'] },
    { id: 'nap-033-poland-warsaw', q: ['napoleon poland','duchy of warsaw','why did poles support napoleon'], a: 'Poles saw him as restorer of their partitioned state: the Duchy of Warsaw (1807) from Prussian and Austrian Polish lands, with Code and abolition of serfdom, gave hope. 100,000 Poles fought for him, most faithfully to the end. Tilsit and later defeats betrayed them; Vienna partitioned them again.', tags: ['history','napoleon'] },
    { id: 'nap-034-italy-kingdom', q: ['napoleon italy','kingdom of italy napoleon','napoleon king of italy'], a: 'He was President of the Italian Republic (1802) then King of Italy (1805), crowned with the Iron Crown of Lombardy (“God gave it to me, woe to who touches it”). He ruled northern Italy directly, modernised administration, but extracted men and taxes and made Italy a French satellite, fuelling both reform and nationalism.', tags: ['history','napoleon'] },
    { id: 'nap-035-britain-nelson', q: ['napoleon vs britain','why couldnt napoleon invade britain','trafalgar 1805'], a: 'He planned invasion in 1805 at Boulogne, but Villeneuve’s fleet failed to gain Channel control. Nelson destroyed the combined Franco-Spanish fleet at Trafalgar (21 October 1805), ensuring British sea mastery for a century. From then, Britain could only be beaten by continental blockade, which failed.', tags: ['history','napoleon'] },
    { id: 'nap-036-russian-alliance-1807-1812', q: ['napoleon russia alliance','tilsit to 1812','why did napoleon and tsar split'], a: 'Tilsit made France and Russia allies, but both felt cheated: Russia resented the Continental System’s economic pain and Napoleon’s creation of the Duchy of Warsaw on its border; Napoleon resented Russian non-enforcement and Alexander’s ambitions in Poland and the Ottoman Empire. By 1810 trade resumed with Britain, making war inevitable.', tags: ['history','napoleon'] },
    { id: 'nap-037-german-nationalism', q: ['napoleon and german nationalism','how did napoleon create germany','fichte napoleon'], a: 'By dissolving the Holy Roman Empire (1806), creating the Confederation of the Rhine, and imposing French law, he both humiliated and unified Germans in reaction. Prussian reformers (Stein, Hardenberg, Scharnhorst, Gneisenau) and thinkers like Fichte (“Addresses to the German Nation”, 1808) forged a nationalism that would later defeat France.', tags: ['history','napoleon'] },
    { id: 'nap-038-memoirs', q: ['napoleon memoirs','las cases memorial','how did napoleon shape his legend'], a: 'On Saint Helena he dictated to Las Cases and Montholon, crafting the Memorial de Sainte-Hélène: a liberal, almost revolutionary Napoleon, victim of perfidious Albion, who brought enlightened law. The book, smuggled to Europe, made Bonapartism a popular myth for the 19th century.', tags: ['history','napoleon'] },
    { id: 'nap-039-compare-louis-xiv', q: ['napoleon vs louis xiv','compare napoleon and louis xiv'], a: 'Both built Versailles-like centralisation, war, and glory, but Louis XIV inherited legitimacy and fought for dynastic reasons; Napoleon invented legitimacy from merit and plebiscite, fighting for a new order while imitating the old. Louis left France exhausted but intact; Napoleon left it occupied and reduced to 1815 borders.', tags: ['history','napoleon'] },
    { id: 'nap-040-myth-reality', q: ['napoleon myth vs reality','was napoleon short','napoleon height'], a: 'He was about 5’6”–5’7” (169 cm), average for the time; British caricatures and confusion between French and English inches shrank him. The “short tyrant” myth was propaganda. The more durable myth is of the infallible general — brilliant, but also lucky and often saved by subordinates and enemies’ mistakes.', tags: ['history','napoleon'] },
    { id: 'nap-041-egypt-science', q: ['napoleon egypt campaign','napoleon scientists egypt','rosetta stone napoleon'], a: 'The 1798 Egyptian expedition failed militarily but brought 167 savants who founded Egyptology: the Rosetta Stone was found by French troops in 1799, and the Description de l’Égypte (1809–29) mapped antiquity. Nelson’s destruction of the fleet at the Nile (Aboukir, 1798) stranded the army, and Napoleon abandoned it.', tags: ['history','napoleon'] },
    { id: 'nap-042-civil-code-women-2', q: ['napoleonic code women property','napoleon divorce'], a: 'Divorce remained but was tightened: a wife’s adultery was grounds for divorce, a husband’s only if he kept a concubine at home. Married women could not own property or appear in court without permission. The Code’s modernity was for male citizens; women’s legal personality was suspended in marriage.', tags: ['history','napoleon'] },
    { id: 'nap-043-napoleon-and-jews-2', q: ['napoleon jewish emancipation details','napoleon infame decree'], a: 'The “infamous decree” of 17 March 1808 cancelled debts owed to Jews in Alsace, restricted Jewish money-lending and military substitution for ten years — a discriminatory exception to emancipation, showing his ambivalence: equality proclaimed, then qualified by “usefulness” and police logic.', tags: ['history','napoleon'] },
    { id: 'nap-044-hundred-days-liberal', q: ['napoleon hundred days liberal','benjamin constant napoleon'], a: 'During the Hundred Days he had Benjamin Constant draft the Acte additionnel (1815), a surprisingly liberal constitution with an elected chamber and rights, to win over liberals who had welcomed Louis XVIII. It was never tested; Waterloo ended the experiment before it could be judged.', tags: ['history','napoleon'] },
    { id: 'nap-045-napoleon-economics-continental-2', q: ['continental system smuggling','how did britain beat continental system'], a: 'Britain beat the system by smuggling, licensed trade, finding new markets in South America, and subsidising allies with pounds. The Baltic remained porous, Heligoland became a smuggling depot, and even French customs officials colluded. The system impoverished the continent and made Napoleon unpopular without breaking Britain.', tags: ['history','napoleon'] },
    { id: 'nap-046-neuilly', q: ['napoleon and poland 1812','poland 1812 napoleon promise'], a: 'In 1812 many Poles expected him to restore the full Commonwealth; he refused to promise, fearing Austria and Russia and needing to keep options. The Duchy remained a duchy, not a kingdom. Polish lancers still covered his retreat from Moscow, and “Still Poland is not lost” became an anthem of betrayal and loyalty.', tags: ['history','napoleon'] },
    { id: 'nap-047-tactics-corps', q: ['napoleon military tactics','corps system napoleon','why was napoleon a good general'], a: 'His edge was not a secret weapon but organization: the corps d’armée — all-arms mini-armies that marched separately, lived off land, and concentrated at the chosen point, coordinated by Berthier’s staff and fast couriers. Add artillery concentration, timing, and personal reconnaissance, and he could outmanoeuvre slower, depot-bound enemies.', tags: ['history','napoleon'] },
    { id: 'nap-048-intelligence', q: ['napoleon intelligence','napoleon spies','napoleon police fouché'], a: 'He ran a police state with two rival police chiefs (Fouché and Savary) and read their bulletins daily, plus prefects’ reports. The Cabinet noir opened letters. It gave him granular knowledge of opinion, but also an echo chamber: he believed what his police told him people should think.', tags: ['history','napoleon'] },
    { id: 'nap-049-family-kings', q: ['napoleon family kings','bonaparte family','who did napoleon make king'], a: 'He made his brothers kings: Joseph in Naples then Spain, Louis in Holland (who tried to be Dutch and was deposed), Jérôme in Westphalia. Sisters became princesses (Elisa, Pauline, Caroline — wife of Murat). Only the family, he thought, could be trusted not to betray him; most did anyway when convenient.', tags: ['history','napoleon'] },
    { id: 'nap-050-death-cause', q: ['how did napoleon really die','napoleon arsenic theory','napoleon autopsy'], a: 'The 1821 autopsy found an ulcerated stomach, likely cancer — his father died of the same. Hair arsenic levels were high, but that was common from cosmetics, wine, and wallpaper; modern analyses show chronic arsenic exposure, not acute poisoning. British doctors had no motive to poison him slowly under observation.', tags: ['history','napoleon'] }
  ];

  const HIST25_NAP2 = [
    { id: 'nap-051-defiance-spain', q: ['spanish guerrilla napoleon','dos de mayo','goya third of may'], a: 'The Dos de Mayo uprising in Madrid (2 May 1808) and its repression, painted by Goya, became the icon of guerrilla war. Priests, peasants and towns fought French columns with ambushes; French reprisals — the very “collateral” Goya etched in Disasters of War — turned occupation into a national myth on both sides.', tags: ['history','napoleon'] },
    { id: 'nap-052-rhineland', q: ['napoleon rhineland','french rhineland code'], a: 'The Rhineland, annexed in 1797–1801, kept the Code and French law after 1815. Prussia, inheriting it at Vienna, left it in place because it worked. Rhenish liberalism, with its French legal memory, later resisted Prussian conservatism — a Napoleonic enclave in Germany.', tags: ['history','napoleon'] },
    { id: 'nap-053-italy-second', q: ['napoleon second italy campaign','marengo 1800'], a: 'The “first” Italian campaign made his name; the second, as First Consul, saved him at Marengo on 14 June 1800, where Desaix’s arrival turned defeat into victory. The peace of Lunéville confirmed French dominance in Italy and the Rhineland, securing the Consulate at home.', tags: ['history','napoleon'] },
    { id: 'nap-054-bulletins', q: ['napoleon bulletins','napoleon propaganda bulletins'], a: 'The Grande Armée bulletins, dictated by Napoleon and read aloud in villages, invented modern war communiqués: terse, heroic, and fictional where needed. “From Austerlitz the army has covered itself in glory” hid losses; defeats were not bulletin material. The British press mocked them as lies, the French believed them.', tags: ['history','napoleon'] },
    { id: 'nap-055-napoleon-and-science', q: ['napoleon and science','laplace napoleon','napoleon institute'], a: 'He patronised science when useful: the Institut de France, the metric system, and savants like Laplace (“Monge, Berthollet, Laplace — they are my true council”). He brought scientists to Egypt, promoted vaccination, and used the École Polytechnique as a technocratic school for artillery and engineers.', tags: ['history','napoleon'] },
    { id: 'nap-056-carnot', q: ['carnot napoleon','lazar carnot'], a: 'Lazare Carnot, the Revolution’s “organizer of victory”, served Napoleon as minister but broke with him over the empire, then returned in 1815 during the Hundred Days to organize defence. He embodies the tension: revolutionary republicans who used Napoleon, then were used by him.', tags: ['history','napoleon'] },
    { id: 'nap-057-talleyrand', q: ['talleyrand napoleon','why did talleyrand betray napoleon'], a: 'Charles-Maurice de Talleyrand, bishop turned diplomat, served every regime and sold each to the next. He made Napoleon’s foreign policy until 1807, then sold him to the allies, negotiating France’s surprisingly lenient 1814–15 settlement. “He would sell his soul,” Napoleon said, “and he would be right to, for he would get a good price.”', tags: ['history','napoleon'] },
    { id: 'nap-058-fouche', q: ['fouche napoleon','joseph fouché'], a: 'Joseph Fouché, ex-Terrorist and police minister, survived by knowing everyone’s secrets and betraying everyone in turn. Napoleon kept him and watched him, because a police chief who was loyal was more dangerous than one who was merely self-interested.', tags: ['history','napoleon'] },
    { id: 'nap-059-marie-louise-regency', q: ['marie louise regency','marie louise 1813'], a: 'In 1813–14 Marie-Louise was regent in Paris while Napoleon campaigned in Germany. She was well-meaning and unprepared, presiding over a court that was already packing. After his abdication she took Parma, never saw him again, and raised their son as an Austrian prince.', tags: ['history','napoleon'] },
    { id: 'nap-060-elba', q: ['napoleon elba','what did napoleon do on elba'], a: 'On Elba (1814–15) he ruled 12,000 islanders with manic energy: roads, mines, drainage, taxes, a tiny army and navy, and endless complaints to the British about his allowance. It was a rehearsal for a larger stage and a signal he had not accepted retirement.', tags: ['history','napoleon'] },
    { id: 'nap-061-waterloo-myths', q: ['waterloo myths','was waterloo close'], a: 'Wellington called it “the nearest-run thing you ever saw.” It was close: if Grouchy had marched to the sound of guns instead of to Wavre, if the French had not wasted cavalry on squares, if Prussians had been blocked. But “if” is how losers write history; the coalition’s plan — two armies, one battlefield — worked.', tags: ['history','napoleon'] },
    { id: 'nap-062-les-invalides', q: ['napoleon tomb invalides','return of ashes 1840'], a: 'In 1840 Louis-Philippe, seeking legitimacy, brought Napoleon’s body from Saint Helena to Les Invalides in Paris, in a massive sarcophagus under the dome. The “Return of the Ashes” was orchestrated by a young Prince Louis-Napoleon, who would soon use the name for his own coup.', tags: ['history','napoleon'] },
    { id: 'nap-063-napoleon-and-britain', q: ['napoleon view of britain','napoleon perfidious albion'], a: 'He saw Britain as “a nation of shopkeepers” and a plutocracy that bought allies to do its fighting. He never understood sea power or British public finance, which could raise loans for twenty years of war while France lived hand-to-mouth on conquest and indemnities.', tags: ['history','napoleon'] },
    { id: 'nap-064-code-louisiana', q: ['napoleonic code louisiana','code in quebec'], a: 'The Code traveled: Louisiana kept it after the 1803 Purchase, Quebec adapted it, and Latin America copied it wholesale. Even where the Code was not adopted, its method — a single, rational, written code replacing feudal customs — became the model for modern codification.', tags: ['history','napoleon'] },
    { id: 'nap-065-napoleon-religion', q: ['was napoleon religious','napoleon views on religion'], a: 'A Voltairean sceptic who said “I am no believer, but I see the necessity of religion for the people,” he restored Catholicism as social glue while keeping it subordinate, tolerated Protestants and Jews as useful, and despised what he called “ideology” — ideas that got in the way of administration.', tags: ['history','napoleon'] },
    { id: 'nap-066-moscow-fire', q: ['moscow fire 1812','who burned moscow'], a: 'On the night Napoleon entered Moscow (14–15 September 1812), fires — ordered by governor Rostopchin and spread by wind — destroyed two-thirds of the wooden city. Napoleon watched from the Kremlin as his prize burned, a sign the Russians would not surrender and that his supply line was already fantasy.', tags: ['history','napoleon'] },
    { id: 'nap-067-beresina', q: ['beresina crossing','battle of beresina 1812'], a: 'The crossing of the Berezina (26–29 November 1812) was a miracle of engineering under fire: Dutch pontonniers stood in freezing water to build bridges while the army crossed under Russian attack. About 30,000 escaped; 20,000 more were left. The word “Bérézina” entered French as a synonym for disaster.', tags: ['history','napoleon'] },
    { id: 'nap-068-german-reforms', q: ['stein hardenberg reforms','prussian reforms napoleon'], a: 'Defeat by Napoleon forced Prussia to abolish serfdom (1807), grant municipal self-government, reform the army (Scharnhorst: merit, not birth), and free trade. The reformers hated Napoleon but copied him — a French revolution imposed by a French emperor, then turned against him.', tags: ['history','napoleon'] },
    { id: 'nap-069-napoleon-and-america', q: ['napoleon louisiana purchase','why did napoleon sell louisiana'], a: 'Needing money for war with Britain and unable to hold Louisiana after losing Haiti, he sold 828,000 square miles to the United States for $15 million (1803), doubling America’s size. Jefferson, who had doubted the constitutionality, took the deal anyway.', tags: ['history','napoleon'] },
    { id: 'nap-070-why-fell', q: ['why did napoleon fall','what defeated napoleon'], a: 'Three interlocking causes: the Royal Navy that he could not beat, the Spanish ulcer that bled his army, and the Russian winter that broke it. Underneath: an economy built on plunder and a politics built on victory, which could not survive a single major defeat. Once beaten, the coalition that had always existed on paper finally fought as one.', tags: ['history','napoleon'] }
  ];
  const HIST25_N3A = [
    { id: 'n3-001-who-was-nap3', q: ['who was napoleon iii','louis napoleon','napoleon iii biography'], a: 'Louis-Napoléon Bonaparte (1808–1873), nephew of Napoleon I, was the first president of France (1848–52) and then Emperor as Napoleon III (1852–70). He staged a coup in 1851, built modern Paris, industrialised France, and fell after defeat at Sedan in 1870. He died in exile in England, and French republicans long dismissed him as a farce — until historians took his modernisation seriously.', tags: ['history','napoleon-iii'] },
    { id: 'n3-002-early-life', q: ['napoleon iii early life','louis napoleon youth','strasbourg boulogne attempts'], a: 'Raised in exile in Switzerland and Bavaria, he twice tried to overthrow Louis-Philippe with absurd coups at Strasbourg (1836) and Boulogne (1840), ending in prison at Ham. In prison he wrote socialist-tinged pamphlets and read Saint-Simon. The farce became a curriculum: he learned how not to seize power, then did it properly in 1851.', tags: ['history','napoleon-iii'] },
    { id: 'n3-003-1848-election', q: ['napoleon iii 1848 election','how did louis napoleon become president'], a: 'In December 1848, in France’s first presidential election by universal manhood suffrage, Louis-Napoléon won 74% — peasants remembered the name, the left thought him malleable, the right thought him controllable. Everyone was wrong. He was the ultimate outsider who understood the ballot as a plebiscite for a name.', tags: ['history','napoleon-iii'] },
    { id: 'n3-004-coup-1851', q: ['coup of 2 december 1851','napoleon iii coup','how did napoleon iii seize power'], a: 'On 2 December 1851, anniversary of Austerlitz, he dissolved the Assembly, arrested 70 opponents, and called troops into Paris. About 100 were killed on the boulevards; Victor Hugo fled to Guernsey. A plebiscite — 7.4 million yes, 0.6 no — ratified the coup. The Second Republic died by the man it had elected.', tags: ['history','napoleon-iii'] },
    { id: 'n3-005-second-empire', q: ['what was second empire','napoleon iii empire','second empire dates'], a: 'The Second Empire (1852–70) began authoritarian — censored press, prefects, no free elections — and ended as the Liberal Empire (1860–70) with a real parliament and prime minister Émile Ollivier. It was not a repeat of the First Empire but an experiment in authoritarian modernisation that slowly liberalised until war destroyed it.', tags: ['history','napoleon-iii'] },
    { id: 'n3-006-haussmann', q: ['who was haussmann','haussmann paris','why did paris boulevards built'], a: 'Baron Georges-Eugène Haussmann, Seine prefect from 1853, rebuilt Paris with Napoleon III: 85 miles of straight boulevards, sewers, parks (Bois de Boulogne), and uniform façades. Officially for hygiene, traffic and water; also for preventing barricades — wide streets are hard to barricade and easy to cannonade. The city became modern and legible.', tags: ['history','napoleon-iii'] },
    { id: 'n3-007-economics', q: ['napoleon iii economics','napoleon iii industry','how did napoleon iii modernise france'], a: 'He was Saint-Simonian in economics: state-directed banks (Crédit Mobilier), railway expansion (3,000 to 17,000 km), free trade (Cobden-Chevalier Treaty 1860 with Britain), and public works to employ workers. Growth was rapid, and a new class of engineers — polytechniciens — became the state’s heroes.', tags: ['history','napoleon-iii'] },
    { id: 'n3-008-crimean-war', q: ['napoleon iii crimean war','why crimean war','napoleon iii and crimea'], a: 'In the Crimean War (1854–56) he allied with Britain against Russia, to break the Vienna settlement and win legitimacy. The siege of Sevastopol, Florence Nightingale, and the Charge of the Light Brigade made it famous; the peace at Paris returned France to the concert of powers and gave Napoleon III his first diplomatic triumph.', tags: ['history','napoleon-iii'] },
    { id: 'n3-009-italy-1859', q: ['napoleon iii italy 1859','solferino','why did napoleon iii help italy'], a: 'In 1859 he allied with Piedmont-Sardinia against Austria, winning at Magenta and Solferino — the carnage at Solferino (40,000 casualties in a day) appalled him and inspired the Red Cross. He made peace at Villafranca, giving Lombardy to Piedmont but keeping Venetia for Austria, alienating Italian nationalists who had expected more.', tags: ['history','napoleon-iii'] },
    { id: 'n3-010-mexico', q: ['napoleon iii mexico','maximilian mexico','why did napoleon iii invade mexico'], a: 'In 1862 he sent troops to Mexico to install Archduke Maximilian of Austria as emperor, dream of a Latin Catholic empire to counter the United States, then busy in civil war. The United States protested, Juárez resisted, and after 1866 Napoleon III withdrew. Maximilian was shot by republicans in 1867 — a fiasco that damaged French prestige.', tags: ['history','napoleon-iii'] },
    { id: 'n3-011-prussia-bismarck', q: ['napoleon iii vs bismarck','napoleon iii prussia','why did napoleon iii lose to prussia'], a: 'He underestimated Bismarck, letting Prussia defeat Austria in 1866 without French compensation (“Revenge for Sadowa”). Then, isolated, he was manoeuvred into declaring war in July 1870 over the Hohenzollern candidature for the Spanish throne and the Ems Dispatch, which Bismarck edited to make both sides look insulting.', tags: ['history','napoleon-iii'] },
    { id: 'n3-012-sedan', q: ['battle of sedan','when was sedan 1870','how did napoleon iii get captured'], a: 'On 1–2 September 1870 at Sedan, the Prussian army encircled the French. Napoleon III, ill with kidney stones and unable to ride well, was with the army and surrendered with 83,000 men. It was the first time a French sovereign had been taken on the battlefield since Francis I at Pavia (1525). The Second Empire fell the next day in Paris.', tags: ['history','napoleon-iii'] },
    { id: 'n3-013-liberal-empire', q: ['what was liberal empire','napoleon iii liberal reforms','ollivier'], a: 'From 1860 he loosened control: amnesty, freer press, right to strike (1864), and in 1870 a constitution with ministerial responsibility under Émile Ollivier. A plebiscite in May 1870 — 7.3 million yes — seemed to confirm it. The liberal empire might have survived had war not come three months later.', tags: ['history','napoleon-iii'] },
    { id: 'n3-014-eugenie', q: ['who was empress eugenie','eugenie de montijo','napoleon iii wife'], a: 'Eugénie de Montijo (1826–1920), a Spanish noblewoman, married him in 1853, became a fashion icon and devout Catholic voice at court, and three times was regent. She pushed for war in 1870 and for the pope; republicans blamed her as “the Spanish woman.” She lived 50 years in exile in England.', tags: ['history','napoleon-iii'] },
    { id: 'n3-015-exile-death', q: ['how did napoleon iii die','napoleon iii exile england','where did napoleon iii die'], a: 'After Sedan he was a Prussian prisoner, then exiled to Chislehurst, Kent. He died on 9 January 1873 after surgery for kidney stones, still planning a Bonapartist restoration with his son, the Prince Imperial, who was later killed in the Zulu War (1879). Both are buried at Farnborough Abbey.', tags: ['history','napoleon-iii'] },
    { id: 'n3-016-legacy-n3', q: ['was napoleon iii a good emperor','napoleon iii legacy','napoleon iii reputation'], a: 'Republicans called him “Napoléon le Petit” (Victor Hugo), a farce after the tragedy. Modern historians are kinder: he gave France railways, banks, boulevards, sanitation, and relative prosperity, but his foreign adventurism and the need for plebiscitary legitimacy led to Sedan. The Third Republic kept his Paris and his railways, not his name.', tags: ['history','napoleon-iii'] },
    { id: 'n3-017-plebiscite', q: ['napoleon iii plebiscites','why did napoleon iii use plebiscites'], a: 'He used plebiscites — 1851, 1852, 1870 — to bypass parliament and claim direct mandate from “the people” against “the notables.” The Bonapartist formula: universal suffrage plus authoritarian executive, with the emperor as tribune. It worked until the people, given a real alternative in 1870–71, chose the Republic.', tags: ['history','napoleon-iii'] },
    { id: 'n3-018-press-censorship', q: ['napoleon iii censorship','second empire press'], a: 'Early Second Empire censored harshly: warnings, suspensions, and the 1858 Law of General Security after Orsini’s assassination attempt. After 1860 it liberalised, and opposition papers like Le Siècle and later Rochefort’s Lanterne flourished, making the regime’s later years noisy and genuinely parliamentary.', tags: ['history','napoleon-iii'] },
    { id: 'n3-019-orisni', q: ['orsini plot 1858','felice orsini napoleon iii'], a: 'In January 1858 Italian revolutionary Felice Orsini threw three bombs at Napoleon III’s carriage outside the Opéra, killing 8 and wounding 150 but missing the emperor. Orsini’s trial — he begged Napoleon III to free Italy — shamed him into the Italian war of 1859. Terrorism as foreign policy, inadvertently effective.', tags: ['history','napoleon-iii'] },
    { id: 'n3-020-suez', q: ['napoleon iii suez canal','ferdinand de lesseps'], a: 'Ferdinand de Lesseps, cousin of Eugénie and Saint-Simonian in spirit, built the Suez Canal (1859–69) with Napoleon III’s diplomatic support. The canal was Saint-Simonism in steel and sand: engineers as priests, the globe as workshop, and French capital as sacrament.', tags: ['history','napoleon-iii'] },
    { id: 'n3-021-algeria', q: ['napoleon iii algeria','napoleon iii arabs'], a: 'He visited Algeria in 1860 and 1865 and, unusually for a French ruler, spoke of a “Kingdom of the Arabs” under French protection, trying to protect tribal lands from colonists. The sénatus-consulte of 1863 declared tribes owners of their lands, but colonists ignored it; the contradiction outlasted him.', tags: ['history','napoleon-iii'] },
    { id: 'n3-022-free-trade', q: ['cobden chevalier treaty','napoleon iii free trade'], a: 'The Cobden-Chevalier Treaty (1860) with Britain cut tariffs sharply, negotiated secretly by Michel Chevalier — a former Saint-Simonian — and Richard Cobden. It was a Saint-Simonian article of faith: peace through interdependence, railways and trade replacing war. Industrialists hated it; consumers benefited.', tags: ['history','napoleon-iii'] },
    { id: 'n3-023-arts', q: ['napoleon iii arts','haussmann arts','second empire style'], a: 'Second Empire style is heavy, gilded, and eclectic: Garnier’s Opéra (1861–75), with its grand staircase and chandeliers, was the answer to what an industrial empire thought culture should look like. Painters like Courbet and later Manet mocked it, but the bourgeoisie loved it.', tags: ['history','napoleon-iii'] },
    { id: 'n3-024-army-reform', q: ['napoleon iii army','why did french army lose 1870'], a: 'The French army looked impressive but was hollow: long-service professionals, no real reserve, chassepot rifle excellent but artillery inferior, no general staff to match Moltke, and the Garde Mobile (a Saint-Simonian-style mass reserve) was never properly formed. Prussia’s short-service, educated, railway-mobilised army was a generation ahead.', tags: ['history','napoleon-iii'] },
    { id: 'n3-025-comparison-napoleons', q: ['compare napoleon and napoleon iii','napoleon vs napoleon iii'], a: 'Napoleon I conquered Europe and codified law; Napoleon III built infrastructure and banks. The first needed war to survive, the second needed peace to build but could not resist war to legitimise himself. The first died on a rock in the Atlantic, the second in a Kent villa — both exiles, both architects of modern France.', tags: ['history','napoleon'] },
    { id: 'n3-026-bonapartism', q: ['what was bonapartism','bonapartism meaning','bonapartist ideas'], a: 'Bonapartism is not an ideology but a formula: order + plebiscite, authority + universal suffrage, the leader above parties as incarnation of the nation, with the Napoleonic Code and national glory as civil religion. It appeals whenever parliament seems corrupt and the street wants a tribune.', tags: ['history','napoleon-iii'] },
    { id: 'n3-027-hugo', q: ['victor hugo napoleon iii','napoleon le petit'], a: 'Victor Hugo, exiled after 1851, made him “Napoléon le Petit” — a small, ridiculous imitation of a great man, a parrot in an eagle’s feathers. The pamphlet (1852) is brilliant invective, but history has softened the verdict: the “little” Napoleon built more lasting things than many “great” ones.', tags: ['history','napoleon-iii'] },
    { id: 'n3-028-zola', q: ['emile zola second empire','zola rougon macquart'], a: 'Émile Zola’s Rougon-Macquart (1871–93) uses the Second Empire as a laboratory: money, railways, department stores (Au Bonheur des Dames), slums, and speculation. Zola, who grew up under Napoleon III, saw the empire as the moment modern capitalism and the modern city were born, for good and ill.', tags: ['history','napoleon-iii'] },
    { id: 'n3-029-paris-commune', q: ['paris commune and napoleon iii','how did second empire end'], a: 'The empire’s collapse at Sedan led to the Third Republic’s proclamation (4 September 1870), a siege of Paris by Prussians, and then the Paris Commune (March–May 1871) — a radical municipal revolt crushed with 6,000–10,000 dead. The Commune was the empire’s afterbirth: centralisation without legitimacy, again.', tags: ['history','napoleon-iii'] },
    { id: 'n3-030-banking', q: ['credit mobilier napoleon iii','pereire brothers'], a: 'The Pereire brothers, Saint-Simonians, founded Crédit Mobilier (1852) to fund railways and industry with long-term capital — a Saint-Simonian bank for Saint-Simonian projects. It crashed in 1867, but the model — investment banking for industrial planning — stayed.', tags: ['history','napoleon-iii'] }
  ];

  const HIST25_N3B = [
    { id: 'n3-031-cavour', q: ['cavour napoleon iii','plombieres agreement'], a: 'At Plombières (July 1858) Napoleon III and Cavour secretly agreed: France would help Piedmont expel Austria from Lombardy-Venetia, Piedmont would cede Savoy and Nice to France. Napoleon III kept Nice and Savoy, Cavour got Lombardy — a classic 19th-century land swap dressed as nationalism.', tags: ['history','napoleon-iii'] },
    { id: 'n3-032-garibaldi', q: ['garibaldi napoleon iii','garibaldi and second empire'], a: 'Garibaldi distrusted Napoleon III as an imperialist who had helped crush the Roman Republic in 1849. In 1860 Garibaldi’s Thousand conquered Sicily and Naples while Napoleon III looked away, then stopped him from marching on Rome to protect the pope — a balancing act between Italy and the Church.', tags: ['history','napoleon-iii'] },
    { id: 'n3-033-pope-pius-ix', q: ['pius ix napoleon iii','roman question'], a: 'Pius IX depended on French bayonets in Rome after 1849. Napoleon III was torn: his Catholic wife and French Catholics wanted the pope defended, his Italian policy wanted Rome as Italian capital. He kept troops in Rome until 1870, when Sedan forced their withdrawal — and Italy entered Rome weeks later.', tags: ['history','napoleon-iii'] },
    { id: 'n3-034-ems-dispatch', q: ['what was ems dispatch','ems telegram bismarck'], a: 'On 13 July 1870 King Wilhelm I, taking the waters at Ems, politely refused further French demands about the Hohenzollern candidature. Bismarck edited the telegram to make both sides sound brusque and leaked it to the press. Paris, inflamed, declared war on 19 July — exactly as Bismarck intended.', tags: ['history','napoleon-iii'] },
    { id: 'n3-035-hohenzollern', q: ['hohenzollern candidature','spanish throne 1870'], a: 'In 1870 the Spanish offered their vacant throne to Leopold von Hohenzollern, a Catholic cousin of Prussia’s king. France demanded he withdraw; he did, but Paris then demanded a guarantee for all future. Bismarck wanted the guarantee refused to provoke war. The candidature was the pretext, not the cause.', tags: ['history','napoleon-iii'] },
    { id: 'n3-036-opera', q: ['garnier opera napoleon iii','palais garnier'], a: 'Charles Garnier won the 1861 competition for the new Opéra with a flamboyant neo-baroque design that Empress Eugénie disliked (“What is this? It’s not Louis XIV or Louis XV, it’s Napoléon III”). Napoleon III backed him; the Opéra became the Second Empire’s temple to visibility, where the staircase was the stage and the auditorium the excuse.', tags: ['history','napoleon-iii'] },
    { id: 'n3-037-department-stores', q: ['bon marche napoleon iii','department stores second empire'], a: 'Aristide Boucicaut’s Le Bon Marché, expanded under the Second Empire with iron, glass, and fixed prices, invented the department store — a Saint-Simonian machine for distribution, where the crowd, not the client, was the point. Zola’s Au Bonheur des Dames is its novel.', tags: ['history','napoleon-iii'] },
    { id: 'n3-038-railways', q: ['railways second empire','how many railways napoleon iii'], a: 'Railway mileage grew from ~3,000 km in 1851 to ~17,500 km in 1870, financed by state-guaranteed companies and Crédit Mobilier. The network made France a single market, moved troops, and made Haussmann’s Paris possible — stone and iron on Saint-Simonian rails.', tags: ['history','napoleon-iii'] },
    { id: 'n3-039-peasants', q: ['napoleon iii peasants','did peasants support napoleon iii'], a: 'Peasants, 75% of France in 1851, voted Bonapartist massively: order, roads, railways, low taxes, and the name Napoleon. The empire was the first regime to take universal manhood suffrage seriously as a base, not a threat, and peasants repaid it at every plebiscite until war broke the spell.', tags: ['history','napoleon-iii'] },
    { id: 'n3-040-workers', q: ['napoleon iii workers','right to strike 1864'], a: 'He legalised coalitions (1864), giving workers the right to strike, and tolerated mutual societies. It was not socialism but Saint-Simonian paternalism: organise labour, not to empower it against capital, but to make it productive and prevent revolution through association.', tags: ['history','napoleon-iii'] },
    { id: 'n3-041-exhibitions', q: ['paris exposition 1867','worlds fair napoleon iii'], a: 'The 1867 Exposition Universelle in Paris — the second great world’s fair — showed off the Second Empire’s achievements: iron, glass, machines, and colonial products, with 50,000 exhibitors. It was the Saint-Simonian ideal made exhibition: industry as festival, and Paris as capital of progress.', tags: ['history','napoleon-iii'] },
    { id: 'n3-042-louis-napoleon-writings', q: ['louis napoleon writings','extinction du pauperisme'], a: 'In Ham prison he wrote “Extinction du paupérisme” (1844), a Saint-Simonian tract arguing the state should organise colonisation and public works to employ the poor. It was read as socialism by socialists and as charlatanism by elites — both saw the future emperor’s method: borrow ideas, keep order.', tags: ['history','napoleon-iii'] },
    { id: 'n3-043-badinguet', q: ['badinguet nickname','why was napoleon iii called badinguet'], a: 'Republicans called him Badinguet, after a workman whose clothes he borrowed to escape Ham prison in 1846. The nickname was meant to mock him as a man who dressed up as someone else — first as Napoleon I, then as a socialist — and it stuck in songs and on walls.', tags: ['history','napoleon-iii'] },
    { id: 'n3-044-prince-imperial', q: ['prince imperial napoleon iii','napoleon iv','eugene louis napoleon'], a: 'Napoléon, Prince Imperial (1856–1879), was the only legitimate son. Groomed as Napoléon IV, he trained at Woolwich after exile and was killed by Zulus in South Africa while attached to British forces. Queen Victoria mourned him; Bonapartism died with him as a dynastic project.', tags: ['history','napoleon-iii'] },
    { id: 'n3-045-fall-why', q: ['why did second empire fall','was fall of napoleon iii inevitable'], a: 'It fell because its legitimacy was external: each plebiscite needed a new success, and foreign success needed war. When war came against a superior Prussian army, the plebiscitary emperor had no parliament to share blame and no army to save him. The structure, not just Sedan, defeated him.', tags: ['history','napoleon-iii'] },
    { id: 'n3-046-haussmann-criticism', q: ['criticism of haussmann','why was haussmann hated'], a: 'Republicans hated Haussmann for debt (the city’s finances were opaque), for destroying medieval Paris (350,000 displaced), and for building for the rich. Jules Ferry called his accounts “fantastic.” Haussmann was dismissed in 1870, then vindicated when his sewers stopped cholera and his boulevards proved too useful to undo.', tags: ['history','napoleon-iii'] },
    { id: 'n3-047-positivism', q: ['napoleon iii positivism','auguste comte second empire'], a: 'Auguste Comte, a lapsed Saint-Simonian, coined “positivism” and “sociology” and proposed a Religion of Humanity with priests — engineers — and a calendar of great men. Napoleon III, who liked technocracy but not atheism, kept Comte at arm’s length while employing his pupils as prefects and engineers.', tags: ['history','napoleon-iii'] },
    { id: 'n3-048-miramare', q: ['maximilian miramare','carlota maximilian'], a: 'Maximilian and Carlotta lived at Miramare, a white castle on the Adriatic built for them, before Mexico. After his execution, Carlotta went mad in Europe, believing the French had poisoned her chocolate. The castle remains, empty, a Second Empire folly on the sea.', tags: ['history','napoleon-iii'] },
    { id: 'n3-049-bazaine', q: ['bazaine metz 1870','why did bazaine surrender'], a: 'Marshal Bazaine, commanding the Army of Metz, allowed himself to be encircled and then surrendered 140,000 men on 27 October 1870 without serious breakout attempts. Republicans called it treason; he was tried in 1873 and sentenced to death, commuted to imprisonment. The army that should have saved the empire waited.', tags: ['history','napoleon-iii'] },
    { id: 'n3-050-gambetta', q: ['gambetta balloon 1870','gambetta escape paris'], a: 'Léon Gambetta escaped besieged Paris in a balloon on 7 October 1870 to organise resistance from Tours. The image — republican oratory in a balloon — captured the Third Republic’s myth of itself: improvisation, courage, and the nation in arms, against the empire’s order and failure.', tags: ['history','napoleon-iii'] },
    { id: 'n3-051-3', q: ['napoleon iii and britain','entente cordiale second empire'], a: 'He cultivated Britain: the 1854 alliance, the 1860 free-trade treaty, and the state visit to Windsor. Victoria liked him; Palmerston did not. The entente was personal and commercial, not institutional — when war came in 1870, Britain stayed out, as he had taught it to.', tags: ['history','napoleon-iii'] },
    { id: 'n3-052-2', q: ['napoleon iii and russia','paris peace 1856'], a: 'The Peace of Paris (1856) after Crimea neutralised the Black Sea and, by excluding Russia, ended the Vienna system. Napoleon III had broken Russia’s dominance in Europe, but in doing so removed the counterweight that had kept Prussia in check. The man who made Prussian unification possible was the man who would be its victim.', tags: ['history','napoleon-iii'] },
    { id: 'n3-053-1', q: ['napoleon iii health','napoleon iii kidney stones'], a: 'He suffered agonising bladder stones from the 1860s, which made riding and long councils torture. At Sedan he could barely sit a horse, and decisions were delayed. The empire’s fate was partly urological: a modern state run by a man who was chronically in pain and who hid it.', tags: ['history','napoleon-iii'] },
    { id: 'n3-054-0', q: ['napoleon iii and jews','cremieux decree'], a: 'In 1870 his minister Adolphe Crémieux, a Jewish lawyer, decreed French citizenship for Algerian Jews — the Crémieux Decree — while not extending it to Muslims, creating a legal divide that would poison Algerian politics for a century. It was emancipation as colonial policy.', tags: ['history','napoleon-iii'] },
    { id: 'n3-055-9', q: ['napoleon iii and america civil war','why did napoleon iii not help confederacy'], a: 'He sympathised with the Confederacy as a cotton supplier and a counterweight to the United States, but would not recognise it without Britain, and Britain would not move without him. The result was inaction, which helped the Union and doomed his Mexican adventure once the Union was free to pressure him.', tags: ['history','napoleon-iii'] },
    { id: 'n3-056-8', q: ['napoleon iii censorship liberal'], a: 'The Liberal Empire’s press law (1868) replaced warnings with trials, which opposition papers welcomed — they preferred a courtroom to a prefect’s office. Rochefort’s La Lanterne and Henri Rochefort himself became celebrities by being prosecuted, turning censorship into publicity.', tags: ['history','napoleon-iii'] },
    { id: 'n3-057-7', q: ['napoleon iii and workers international'], a: 'He allowed the French section of the International Workingmen’s Association to meet, hoping to co-opt it. Instead it gave French workers a national network for the first time, which would animate the Commune. Toleration, meant as control, became organisation.', tags: ['history','napoleon-iii'] },
    { id: 'n3-058-6', q: ['napoleon iii and haussmann parks','buttes chaumont'], a: 'The parks — Bois de Boulogne, Bois de Vincennes, Parc des Buttes-Chaumont, Parc Montsouris — were Haussmann’s lungs, engineered from quarries and swamps. Buttes-Chaumont, built on a former gallows and quarry, was the most Saint-Simonian: nature as industry’s compensation.', tags: ['history','napoleon-iii'] },
    { id: 'n3-059-5', q: ['napoleon iii and saint simon','was napoleon iii saint simonian'], a: 'He was not a doctrinaire Saint-Simonian but a practitioner: railways, banks, exhibitions, and “the extinction of pauperism through public works” are Saint-Simon translated into prefects’ circulars. He kept the engineers and dropped the New Christianity — the priesthood without the church.', tags: ['history','napoleon-iii'] },
    { id: 'n3-060-4', q: ['napoleon iii vs de gaulle','bonapartism and gaullism'], a: 'De Gaulle, who wrote his war memoirs with Napoleon’s Saint Helena dictations in mind, was the republican Bonaparte: plebiscite, grandeur, railways as force de frappe, and the leader above parties. The Fifth Republic’s constitution is the Bonapartist constitution made republican.', tags: ['history','napoleon-iii'] }
  ];

  const HIST25_SS = [
    { id: 'ss-001-who-was-saint-simon', q: ['who was saint simon','henri de saint simon','saint simon biography'], a: 'Henri de Saint-Simon (1760–1825), a French aristocrat who fought at Yorktown, lived through revolution and empire, and died poor in Paris, was the first to call for an industrial society run by the “industriels” — scientists, engineers, bankers, and manufacturers — not by priests and nobles. Marx called him a utopian socialist; Comte and Durkheim learned sociology from him.', tags: ['history','saint-simon','philosophy'] },
    { id: 'ss-002-industrial-class', q: ['saint simon industriels','what was industriels saint simon'], a: 'For Saint-Simon, history is the replacement of one ruling class by another: idlers (priests, nobles, lawyers) must give way to industriels, who actually make things. The criterion is usefulness: those who do not produce should not govern. It is the first systematic theory of technocracy.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-003-new-christianity', q: ['what was new christianity saint simon','nouveau christianisme'], a: 'In Le Nouveau Christianisme (1825) — his last work — Saint-Simon argued that Christianity’s essence is “improve the moral and physical condition of the poorest class as quickly as possible,” and that the new priests should be scientists and industrialists. His followers took this literally and tried to found a church.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-004-letters-geneva', q: ['saint simon letters from geneva','saint simon geneva'], a: 'In Letters from an Inhabitant of Geneva (1803) he proposed a Council of Newton: 21 elected scientists and artists should govern Europe in the name of science, replacing the pope and emperor. It sounded mad and was meant as a provocation: reason should have a parliament.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-005-positivism-relation', q: ['saint simon and positivism','saint simon comte'], a: 'Auguste Comte was Saint-Simon’s secretary (1817–24) and broke with him badly, but kept his core idea: society can be studied like nature, and history passes through theological, metaphysical, and positive stages. Sociology — a word Comte coined — is Saint-Simonism made academic and atheist.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-006-enfantin', q: ['who was enfantin','barthelemy enfantin','enfantin saint simonian'], a: 'Barthélemy Prosper Enfantin (1796–1864), polytechnicien and Saint-Simonian pope, led the movement after Saint-Simon’s death, preaching the rehabilitation of the flesh, free love as sacrament, and the union of East and West via the Suez Canal. He ended up as a railway director — prophecy as practice.', tags: ['history','saint-simon'] },
    { id: 'ss-007-bazard', q: ['who was bazard','saint amand bazard'], a: 'Saint-Amand Bazard (1791–1832), co-pope with Enfantin, was the organiser who tried to keep Saint-Simonism as a disciplined socialist movement focused on class and association. The split between Bazard (hierarchy, doctrine) and Enfantin (flesh, feeling) in 1831 broke the church into sect and enterprise.', tags: ['history','saint-simon'] },
    { id: 'ss-008-movement-1825-1832', q: ['what was saint simonian movement','saint simonians 1830','how big was saint simonism'], a: 'Between 1825 and 1832 the Saint-Simonians were a Parisian sensation: they leased a convent at Ménilmontant, wore waistcoats buttoned at the back to require mutual help, preached in workshops, and were tried in 1832 for attacking morals and the family. At their peak they had ~40,000 adherents, mostly artisans and polytechniciens.', tags: ['history','saint-simon'] },
    { id: 'ss-009-trial-1832', q: ['saint simonians trial 1832','why were saint simonians tried'], a: 'In August 1832 Enfantin, Michel Chevalier and others were tried for “outrage to public morals” and illegal association after preaching free love and community of goods. They were convicted, given light sentences, and the movement dissolved as a church — only to reappear as railways, banks, and canals.', tags: ['history','saint-simon'] },
    { id: 'ss-010-women', q: ['saint simonians and women','saint simonism women','claire demar'], a: 'They were early feminists by 1830s standards: Claire Demar, Suzanne Voilquin and others demanded women’s emancipation, divorce reform, and that a female messiah — la Mère — would complete Saint-Simon’s couple. The male leaders, after flirting with the idea, proved less radical than their women followers.', tags: ['history','saint-simon'] },
    { id: 'ss-011-east-west', q: ['saint simonians east west','why did saint simonians want suez'], a: 'Enfantin taught that history was the antagonism and eventual reconciliation of East and West, spirit and matter, male and female. The Suez Canal and later Panama were to be the physical acts of reconciliation — cutting isthmuses as sacraments. Lesseps, though not formally a Saint-Simonian, carried the idea to Suez.', tags: ['history','saint-simon'] },
    { id: 'ss-012-railways', q: ['saint simonians railways','pereire railways'], a: 'The Pereire brothers (Émile and Isaac, Sephardic Jews from Bordeaux) were Saint-Simonians who built French railways, founded Crédit Mobilier, and financed the Parisian suburbs. Their railways were not just transport but doctrine: circulation as progress, the network as the new cathedral.', tags: ['history','saint-simon'] },
    { id: 'ss-013-credit-mobilier', q: ['what was credit mobilier saint simon','credit mobilier 1852'], a: 'Crédit Mobilier (1852) was a Saint-Simonian investment bank that used short-term deposits to fund long-term industrial projects — railways, mines, gas — on the principle of association. It was the bank as Saint-Simon’s “general system of banks” and collapsed in 1867, but the model survived in universal banking.', tags: ['history','saint-simon'] },
    { id: 'ss-014-suez-canal', q: ['saint simonians suez canal','suez canal saint simonism'], a: 'Enfantin’s group surveyed Suez in 1833; Michel Chevalier published on it in 1832; and Lesseps built it (1859–69) with the same polytechnic engineers. The canal was the movement’s cathedral made of sand and water: engineers as priests, capital as liturgy, and the globe as parish.', tags: ['history','saint-simon'] },
    { id: 'ss-015-michel-chevalier', q: ['who was michel chevalier','michel chevalier saint simon'], a: 'Michel Chevalier (1806–1879), polytechnicien, Saint-Simonian editor, then Napoleon III’s free-trade negotiator, linked the two empires: Saint-Simonism and the Second Empire. He wrote on the Mediterranean (Système de la Méditerranée, 1832) as a Saint-Simonian sea, and on free trade as peace through exchange.', tags: ['history','saint-simon'] },
    { id: 'ss-016-hierarchy-merit', q: ['saint simon hierarchy merit','to each according to capacity'], a: 'Their formula, from Saint-Simon via Enfantin, was “to each according to his capacity, to each capacity according to its works” — later vulgarised as “to each according to his needs.” It is hierarchy by merit, not birth, organised as association, not competition: a planned, industrial Christendom.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-017-technocracy', q: ['was saint simon a technocrat','saint simon technocracy'], a: 'Yes, before the word existed. He wanted a parliament of scientists and industrialists — a “Council of Newton” — to replace the political parliament of lawyers. It is the first technocratic utopia: government as administration of things, not as domination of people, a phrase Marx would later borrow.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-018-influence-marx', q: ['saint simon and marx','did marx read saint simon'], a: 'Marx called Saint-Simon, Fourier and Owen “utopian socialists” — utopian because they imagined socialism without class struggle. But he took from Saint-Simon the idea of history as class successive, industry as driving force, and that the state should wither into administration of production.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-019-influence-list', q: ['who did saint simon influence','saint simon influence'], a: 'List is long: Comte and sociology, Enfantin and railways, Michel Chevalier and free trade, Lesseps and Suez, the Pereires and banking, Haussmann’s engineers, and via them, modern France. Even the word “industrialism” and the contrast “industrial vs idler” are his.', tags: ['history','saint-simon'] },
    { id: 'ss-020-decline', q: ['why did saint simonism decline','end of saint simonians'], a: 'It collapsed as a church after the 1832 trial, but succeeded as a network: its members became the engineers, bankers, and administrators of the Second Empire. The church failed, the alumni association built modern France — a very Saint-Simonian outcome: spirit became matter.', tags: ['history','saint-simon'] },
    { id: 'ss-021-rehabilitation-flesh', q: ['saint simonians flesh','rehabilitation of flesh'], a: 'Enfantin’s slogan “rehabilitation of the flesh” meant ending Christianity’s hostility to matter, work, and sensuality. It led to scandal — he demanded the liberation of women and, in his more theatrical phase, that the Saint-Simonian couple must be fully equal, including sexually — and to the trial that broke the movement.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-022-mother', q: ['saint simonian mother','la mere saint simon'], a: 'After Saint-Simon’s death, Enfantin announced the coming of la Mère — the female messiah who, with him as Père, would form the complete priestly couple and reveal the new moral code. Expeditions to the East searched for her; none was found, but the search produced some of the first feminist journalism in France.', tags: ['history','saint-simon'] },
    { id: 'ss-023-vocabulary', q: ['saint simon vocabulary','words invented by saint simon'], a: 'He popularised “industrialism”, “industrialists”, “positive science”, and the pair “organise / organised” as political verbs. “The government of men must be replaced by the administration of things” — a phrase you know from Marx or Lenin — is Saint-Simon’s, via Enfantin.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-024-polytechnique', q: ['saint simonians polytechnique','ecole polytechnique saint simon'], a: 'The École Polytechnique, founded in 1794 to train artillery and engineers, became the Saint-Simonian seminary. Its graduates — Enfantin, Chevalier, the Pereires — saw themselves as the new clergy, with mathematics as liturgy and public works as sacraments.', tags: ['history','saint-simon'] },
    { id: 'ss-025-exhibitions-2', q: ['saint simonians exhibitions','worlds fairs saint simon'], a: 'World exhibitions — London 1851, Paris 1855, 1867 — were Saint-Simonian festivals where industry displayed itself to itself. Enfantin proposed a permanent exhibition as a “temple of industry.” The Eiffel Tower (1889) is the last Saint-Simonian spire: engineering as monument.', tags: ['history','saint-simon'] },
    { id: 'ss-026-compare-fourier', q: ['saint simon vs fourier','fourier vs saint simon'], a: 'Fourier imagined small phalansteries living by passion; Saint-Simon imagined a continental network run by engineers. Fourier was lyrical and local, Saint-Simon was technocratic and central. Marx preferred Saint-Simon’s industrial seriousness to Fourier’s carnival, while keeping Fourier’s critique of the family.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-027-religion-science', q: ['was saint simon religious','saint simon religion science'], a: 'He was not conventionally religious but wanted religion’s social function without its theology: a New Christianity that worshipped productivity and cared for the poor, staffed by scientists. It is Deism turned into administration — God as the law of gravitation, priests as engineers.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-028-association', q: ['saint simon association','what was association saint simon'], a: 'Association was his keyword: association of capital and labour in workshops, of peoples in railways, of East and West in canals. Against liberal “laissez-faire” and revolutionary “struggle,” he offered organisation — the workshop, the bank, and the network as the three forms of peace.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-029-europe', q: ['saint simon europe','saint simon european union'], a: 'In “De la réorganisation de la société européenne” (1814, with Augustin Thierry), he proposed a European parliament of industrialists above nations, with a common code and a canal-linked market. It is the earliest blueprint for a technocratic European Union — and for the idea that peace comes from interdependence, not treaties.', tags: ['history','saint-simon'] },
    { id: 'ss-030-thierry', q: ['saint simon and thierry','augustin thierry saint simon'], a: 'Augustin Thierry, the historian of the Third Estate, was Saint-Simon’s secretary and collaborator. From Saint-Simon he took the idea that history is the struggle of classes — Franks vs Gauls, idlers vs industriels — and applied it to France, inventing class-based historiography before Marx.', tags: ['history','saint-simon'] },
    { id: 'ss-031-bazard-encyclopedia', q: ['bazard exposition doctrine saint simonienne','doctrine saint simonienne'], a: 'Bazard’s “Exposition de la doctrine de Saint-Simon” (1829–30) systematised the master’s fragments into a doctrine: three stages of history (theological, metaphysical, positive), exploitation of man by man giving way to exploitation of nature by man associated. Comte would copy the schema.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-032-claire-demar-2', q: ['claire demar saint simonian','claire demar suicide'], a: 'Claire Demar (1799–1833), Saint-Simonian feminist, demanded that women be freed from marriage as property and that the coming Mother be sought among working women, not bourgeois wives. Her tract “Appel d’une femme au peuple” (1833) was published after her suicide with her lover — a martyrdom for the movement.', tags: ['history','saint-simon'] },
    { id: 'ss-033-suzanne-voilquin', q: ['suzanne voilquin saint simonian','la femme libre'], a: 'Suzanne Voilquin (1801–1876), embroiderer turned Saint-Simonian editor of La Femme libre (1832), the first feminist workers’ paper, later a nurse in the Crimea. She lived the Saint-Simonian passage from workshop to public sphere: association as emancipation.', tags: ['history','saint-simon'] },
    { id: 'ss-034-ismail', q: ['saint simonians egypt','saint simonians in egypt'], a: 'After the 1832 trial, Enfantin led a group to Egypt to preach the union of East and West and to survey a barrage on the Nile. They failed to build it — Mehemet Ali preferred French engineers — but learned hydraulic engineering that would later build Suez. The pilgrimage was both mission and internship.', tags: ['history','saint-simon'] },
    { id: 'ss-035-cercle', q: ['saint simonians circle','saint simonian networks'], a: 'Their strength was a network, not a mass party: former members sat on railway boards, in the Corps des Ponts, in ministries, and in Crédit Mobilier, and recommended each other. It was an old-boy network that believed itself a new church — and for Second Empire France, it was.', tags: ['history','saint-simon'] },
    { id: 'ss-036-memory', q: ['how is saint simon remembered','saint simon statue'], a: 'He has no grand tomb, but his statue is in the Institut, his name is on a Paris street, and his ideas are in every railway timetable, bank, and planning office. The Saint-Simonians failed as saints and succeeded as alumni — which is exactly what their master said industriels do: they build, and others remember.', tags: ['history','saint-simon'] },
    { id: 'ss-037-comte-break', q: ['why did comte break with saint simon','comte saint simon quarrel'], a: 'Comte, who wrote much of Saint-Simon’s later work, broke over authorship and temperament: Saint-Simon was improvisational and aristocratic, Comte was systematic and bourgeois. Comte wanted to be the pope of the new science, not the secretary of an old count. The quarrel was personal and doctrinal.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-038-positivist-calendar', q: ['positivist calendar comte','saint simon calendar'], a: 'Comte’s Positivist Calendar (1849) — 13 months of 28 days, each day a great man, Moses to Bichat — is Saint-Simonism as liturgy. Saint-Simon had proposed a Council of Newton; Comte gave it a calendar. The idea that history is a hierarchy of geniuses is Saint-Simon’s.', tags: ['history','saint-simon'] },
    { id: 'ss-039-durkheim', q: ['durkheim saint simon','durkheim and saint simon'], a: 'Émile Durkheim’s sociology — the division of labour, collective conscience, anomie — is Saint-Simonism made empirical. Durkheim, who wrote his thesis on Saint-Simon’s contemporary Montesquieu, called Saint-Simon the true founder of sociology and positivism’s unacknowledged father.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-040-gender-2', q: ['saint simonians gender','gender equality saint simon'], a: 'Their “rehabilitation of matter” included the rehabilitation of women: property, divorce, and the priestly couple were to be equal. In practice the male hierarchy reproduced itself — Enfantin as Father awaiting the Mother — but the women who left the movement took feminism with them into the 1848 revolution.', tags: ['history','saint-simon'] },
    { id: 'ss-041-banking-2', q: ['saint simonian banking','how did saint simonians invent banking'], a: 'They invented the idea of a banking system as the nervous system of industry: a central bank that is not a merchant’s strongbox but a coordinator of industrial credit. The Banque de France they inherited became, under their pupils, that coordinator.', tags: ['history','saint-simon'] },
    { id: 'ss-042-crimea-nurse', q: ['suzanne voilquin crimea','voilquin nurse'], a: 'Suzanne Voilquin served as a nurse in the Crimea (1854–55), bringing Saint-Simonian ideas of association and hygiene to the battlefield. She was not Nightingale’s subordinate but a parallel experiment: French Saint-Simonian nursing versus British liberal nursing, on the same mud.', tags: ['history','saint-simon'] },
    { id: 'ss-043-haussmann-saint', q: ['was haussmann saint simonian','haussmann saint simon'], a: 'Haussmann was not formally a Saint-Simonian but was their prefect par excellence: a polytechnicien’s son who treated the city as a machine for circulation — water, air, traffic, capital — and rebuilt it with the engineers and bankers the Saint-Simonians had trained.', tags: ['history','saint-simon'] },
    { id: 'ss-044-mediterranean', q: ['chevalier mediterranean system','systeme mediterranee'], a: 'Michel Chevalier’s “Système de la Méditerranée” (1832) imagined the Mediterranean as a Saint-Simonian sea where railways and canals would link East and West, peace through circulation. The book was read by every French engineer who later built Suez, and by the British who tried to stop them.', tags: ['history','saint-simon'] },
    { id: 'ss-045-1848', q: ['saint simonians 1848','1848 revolution saint simon'], a: 'In 1848 former Saint-Simonians were everywhere: Louis Blanc’s National Workshops, the Luxembourg Commission, and the railways that brought troops to crush the June insurrection. The revolution that Saint-Simon had predicted as “industriels versus idlers” happened, and his pupils were on both sides.', tags: ['history','saint-simon'] },
    { id: 'ss-046-decay-2', q: ['saint simonism decay','why saint simonism failed'], a: 'It failed as a religion because French workers wanted wages and votes, not vestments, and because Enfantin’s theatricality alienated the serious polytechniciens. It succeeded as a network because those same serious men needed a doctrine that sanctified what they already did: build.', tags: ['history','saint-simon'] },
    { id: 'ss-047-utopia', q: ['was saint simonism utopian','utopian socialism saint simon'], a: 'Marx called it utopian because it imagined a new society designed by the wise, not won by struggle. Saint-Simonians accepted the insult and turned it: their utopia was a construction site — less New Jerusalem, more Gare du Nord. Utopia as infrastructure.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-048-afterlife', q: ['saint simonism afterlife','where did saint simonism survive'], a: 'It survived in the language of planning: “infrastructure,” “network,” “sector,” “organisation,” and “development” are Saint-Simonian words that entered French and then global bureaucracy. Every five-year plan, every EU cohesion fund, speaks a little Saint-Simonian French.', tags: ['history','saint-simon'] },
    { id: 'ss-049-catholic', q: ['saint simon and catholic church','was saint simon catholic'], a: 'He was born Catholic, died deist, and wanted a church without Christianity: ritual and hierarchy kept, theology replaced by science. The Catholic Church condemned Saint-Simonism as pantheism, and the Saint-Simonians returned the compliment, calling the Church the last corporation of idlers.', tags: ['philosophy','saint-simon'] },
    { id: 'ss-050-europe-2', q: ['saint simon european parliament','saint simon eu'], a: 'His 1814 proposal with Thierry for a European parliament of industrialists, with a common market and a supreme court, was ignored by the Congress of Vienna, which restored kings. A century and a half later, the European Economic Community built it, with engineers and bankers exactly as he had said.', tags: ['history','saint-simon'] }
  ];

  const HIST25_EURO1 = [
    { id: 'euro-001-congress-vienna', q: ['what was congress of vienna','vienna 1814 1815','what did congress of vienna do'], a: 'The Congress of Vienna (1814–15), chaired by Metternich, restored a balance of power after Napoleon: France reduced to 1792 borders but not crushed, a German Confederation of 39 states, an independent Netherlands, and a Concert of Europe where great powers consulted to prevent another hegemony. It worked, after a fashion, for 99 years until 1914.', tags: ['history','europe'] },
    { id: 'euro-002-metternich', q: ['who was metternich','metternich system','what was metternich system'], a: 'Klemens von Metternich (1773–1859), Austrian chancellor, was the architect of the Vienna system: legitimacy (hereditary monarchy), balance, and intervention against revolution. He censored universities (Carlsbad Decrees 1819) and sent troops to crush liberal revolts in Italy and Spain. Liberal historiography made him a reactionary; he saw himself as a doctor for a continent that had had a fever.', tags: ['history','europe'] },
    { id: 'euro-003-1848-revolutions', q: ['what were 1848 revolutions','why 1848 revolutions','1848 europe'], a: 'In 1848 revolutions broke out in Paris, Vienna, Berlin, Milan, Venice, Budapest, and Prague — a liberal-nationalist wave driven by economic crisis, hunger, and the double demand for constitutions and national unity. All failed in the short term (kings returned with armies), but all succeeded in the long term: serfdom ended in Austria, suffrage widened, and nationalism became the language of politics.', tags: ['history','europe'] },
    { id: 'euro-004-liberalism', q: ['what was liberalism 19th century','liberalism europe 1800s','what did liberals want 1848'], a: 'Nineteenth-century liberalism meant constitutional government, equality before law, property rights, free press, and careers open to talent — not yet democracy for the poor or women. It was the doctrine of the educated middle class, lawyers and professors, against both throne and workshop. By 1870 it had become the establishment it had once opposed.', tags: ['history','philosophy'] },
    { id: 'euro-005-nationalism', q: ['what was nationalism 19th century','nationalism europe','how did nationalism start'], a: 'Modern nationalism — the idea that a people with a common language and past should have a state — spread after the French Revolution. It liberal at first (self-determination), then integral after 1870 (my nation right or wrong). It made Germany and Italy, and unmade Austria-Hungary and the Ottoman Empire.', tags: ['history','europe'] },
    { id: 'euro-006-german-unification', q: ['how was germany unified','german unification 1871','bismarck unification'], a: 'Germany was unified not by liberals in 1848 but by Prussia’s wars: against Denmark (1864), Austria (1866), and France (1870–71). Bismarck, Prussian minister-president, used “blood and iron” — a professional army, railways, and diplomatically isolated enemies — to create the German Empire proclaimed at Versailles on 18 January 1871. The liberals got unity, Bismarck got the terms.', tags: ['history','europe'] },
    { id: 'euro-007-italian-unification', q: ['how was italy unified','risorgimento','cavour garibaldi italy'], a: 'The Risorgimento (1815–71) unified peninsula divided into seven states: Cavour’s Piedmont provided diplomacy and French help (1859), Garibaldi provided popular war (1860), and the Savoy monarchy provided a throne. Rome became capital only in 1871, when French troops left after Sedan. Italy was made, in Massimo d’Azeglio’s phrase, but Italians remained to be made.', tags: ['history','europe'] },
    { id: 'euro-008-british-empire-peak', q: ['british empire 19th century','why was britain powerful 1800s','pax britannica'], a: 'After 1815 Britain was workshop, banker, and fleet of the world. The Royal Navy enforced Pax Britannica, free trade and the gold standard moved goods, and a small professional army policed an empire that, by 1900, covered a quarter of the earth. Power was commercial and naval before it was territorial; the empire was often acquired in a fit of absence of mind.', tags: ['history','europe'] },
    { id: 'euro-009-eastern-question', q: ['what was eastern question','ottoman decline 19th century','eastern question europe'], a: 'The “Eastern Question” was what to do as the Ottoman Empire retreated from Europe: who would get the Balkans and the Straits? Britain and France alternately propped up the Ottomans (to block Russia) and partitioned them (when convenient). It produced the Crimean War, Bulgarian horrors, and the 1878 Congress of Berlin that created modern Balkan borders — badly.', tags: ['history','europe'] },
    { id: 'euro-010-enlightenment', q: ['what was enlightenment','age of enlightenment','enlightenment thinkers'], a: 'The Enlightenment (c. 1680–1800) was the claim that reason, not revelation, should organise knowledge and politics. Locke, Montesquieu, Voltaire, Diderot, Kant and others argued for toleration, constitutional government, and that society is improvable. The French Revolution tried to apply it at once, with consequences that still divide people.', tags: ['history','philosophy'] },
    { id: 'euro-011-french-revolution-causes', q: ['why did french revolution happen','causes of french revolution'], a: 'The French Revolution (1789–99) was caused by fiscal crisis (American war plus bad harvests), a rigid estate system that taxed peasants and not nobles, and Enlightenment critique that made privilege look illegitimate. When Louis XVI called the Estates-General for money, the Third Estate declared itself the Nation, and the Bastille fell on 14 July 1789.', tags: ['history','europe'] },
    { id: 'euro-012-revolution-culture', q: ['french revolution culture','revolution and culture'], a: 'The Revolution invented modern politics: nationalism (the levée en masse), human rights (Declaration of the Rights of Man and Citizen, August 1789), and terror as policy (1793–94). It also invented national culture as we know it: the Louvre as public museum, the metric system, and the idea that the past belongs to the people, not the king.', tags: ['history','europe'] },
    { id: 'euro-013-hegel-history', q: ['who was hegel','hegel philosophy history','hegel dialectic'], a: 'G.W.F. Hegel (1770–1831), German idealist, argued history is reason becoming conscious of itself through dialectic: thesis, antithesis, synthesis, with the state as the march of freedom. For liberals he was a conservative (the Prussian state as reason); for Marxists he was a radical stood on his head — Marx “turned Hegel right side up” by making material class, not spirit, the driver.', tags: ['philosophy','hegel'] },
    { id: 'euro-014-kant-enlightenment', q: ['who was kant','kant what is enlightenment','kant categorical imperative'], a: 'Immanuel Kant (1724–1804), Prussian philosopher, defined Enlightenment as “man’s emergence from self-imposed immaturity” and argued for duty via the categorical imperative: act only as you would have all act. His cosmopolitanism — perpetual peace through a federation of republics — is the philosophical ancestor of the EU and the UN.', tags: ['philosophy','kant'] },
    { id: 'euro-015-marx-1848', q: ['who was marx','marx 1848','communist manifesto'], a: 'Karl Marx (1818–1883), with Engels, wrote the Manifesto (1848) as Saint-Simonism turned inside out: history is class struggle, not technocratic association, and the proletariat, not industrialists, is the agent. He praised Saint-Simon’s industrialism but mocked his belief that the rich would simply listen to engineers.', tags: ['philosophy','marx'] },
    { id: 'euro-016-nietzsche-modernity', q: ['who was nietzsche','nietzsche modernity','nietzsche god is dead'], a: 'Friedrich Nietzsche (1844–1900), German philosopher, announced “God is dead” — not as celebration but as crisis: if Christian values collapse, nihilism follows unless new values are created. He despised both nationalism and socialism as herd morals, and his “will to power” was later misused by people he would have despised.', tags: ['philosophy','nietzsche'] },
    { id: 'euro-017-comte-positivism', q: ['who was comte','auguste comte positivism','comte three stages'], a: 'Auguste Comte (1798–1857), Saint-Simon’s secretary turned positivist, divided history into theological, metaphysical, and positive (scientific) stages, and proposed a Religion of Humanity with sociologists as priests. He coined “sociology” and “positivism,” and his calendar of great men is Saint-Simonism as liturgy.', tags: ['philosophy','comte'] },
    { id: 'euro-018-british-reform', q: ['british reform 1832','great reform act','chartism'], a: 'The Great Reform Act (1832) gave the vote to the middle class and abolished rotten boroughs, Chartism (1838–48) demanded universal manhood suffrage and failed, and the Second Reform Act (1867) doubled the electorate to include urban workers. Britain reformed just enough to avoid 1848-style revolution, by accident more than design.', tags: ['history','europe'] },
    { id: 'euro-019-french-third-republic', q: ['what was third republic','french third republic'], a: 'The Third Republic (1870–1940) began as a stopgap after Sedan and lasted 70 years by not deciding what France was: monarchy or republic. It built schools (Ferry laws 1881–82: free, compulsory, secular), colonised Africa, and survived Boulanger, Panama, and Dreyfus by being mediocre and therefore durable.', tags: ['history','europe'] },
    { id: 'euro-020-dreyfus', q: ['what was dreyfus affair','dreyfus affair france'], a: 'In 1894 Captain Alfred Dreyfus, a Jewish artillery officer, was falsely convicted of treason on forged evidence. Émile Zola’s “J’accuse” (1898) made it a national crisis: Dreyfusards (republic, rights) vs anti-Dreyfusards (army, Church). He was pardoned in 1899 and exonerated in 1906, but the divide shaped French politics for a generation.', tags: ['history','europe'] },
    { id: 'euro-021-imperialism', q: ['what was imperialism 19th century','scramble for africa','why did europe colonise'], a: 'The “new imperialism” (1870–1914) saw Europe carve Africa and much of Asia: technology (quinine, machine gun, telegraph), economic rivalry, national prestige, and a genuine belief in a civilising mission mixed with racism. The Berlin Conference (1884–85) regulated the carve-up among Europeans; Africans were not invited.', tags: ['history','europe'] },
    { id: 'euro-022-russian-empire', q: ['russian empire 19th century','tsar alexander','russia 1800s'], a: 'Russia was the gendarme of Europe after 1815 — it crushed the Polish and Hungarian revolts — but was backward: serfdom until 1861, no railways until late, and defeat in Crimea exposed it. The reforms of Alexander II (emancipation 1861, zemstvos) tried to modernise without liberalising, and failed to prevent terrorism and later revolution.', tags: ['history','europe'] },
    { id: 'euro-023-ottoman-tanzimat', q: ['ottoman tanzimat','ottoman reforms 19th century'], a: 'The Tanzimat reforms (1839–76) tried to make the Ottoman Empire a modern, equal state: conscription, law codes, and the 1856 promise of equality for Christians and Jews. They alienated conservatives without satisfying nationalists, and the empire borrowed until bankruptcy in 1875 — after which Europe managed its finances.', tags: ['history','europe'] },
    { id: 'euro-024-habsburg', q: ['habsburg empire 19th century','austro hungarian empire','dual monarchy'], a: 'The Habsburg Empire, a dynastic patchwork of Germans, Hungarians, Czechs, Poles, Italians, Croats and others, survived 1848 by playing nationalities against each other and, after defeat by Prussia in 1866, became the Dual Monarchy of Austria-Hungary (1867): two parliaments, one army, one emperor — a compromise that satisfied no nationality fully.', tags: ['history','europe'] },
    { id: 'euro-025-secularisation', q: ['secularisation europe','church and state 19th century'], a: 'The 19th century slowly secularised Europe: civil marriage, civil registers, secular schools (France 1881), and science as authority. The Catholic Church fought back with Pius IX’s Syllabus of Errors (1864, condemning liberalism, socialism, and progress) and Vatican I’s infallibility (1870). In France the war culminated in the 1905 law separating Church and State.', tags: ['history','philosophy'] },
    { id: 'euro-026-romanticism', q: ['what was romanticism','romanticism europe'], a: 'Romanticism (c. 1790–1840) was the revolt of feeling against Enlightenment reason: the sublime in nature, the genius as prophet, the past as longing. From Goethe and Wordsworth to Delacroix and Chopin, it made the self — not society — the source of truth, and its nationalism made folk song and medievalism political.', tags: ['history','philosophy'] },
    { id: 'euro-027-realism', q: ['what was realism 19th century','realism art literature'], a: 'Realism (c. 1840–80), from Courbet and Flaubert to Zola, claimed to show society as it is: peasants, workers, and the bourgeoisie without idealisation. It was Saint-Simonian in its industrial seriousness — the workshop and the slum as subjects — and scandalous precisely because it refused to flatter.', tags: ['history','philosophy'] },
    { id: 'euro-028-positivism-science', q: ['positivism 19th century','science 19th century europe'], a: 'Positivism made science the model for all knowledge: Comte, Taine, and later Durkheim argued that society, like nature, has laws discoverable by observation. It produced sociology, anthropology, and statistics, and the faith that a well-measured society could be well-administered — the Saint-Simonian dream as method.', tags: ['philosophy','science'] },
    { id: 'euro-029-utilitarianism', q: ['what was utilitarianism','bentham mill utilitarianism'], a: 'Jeremy Bentham and John Stuart Mill argued that the right act is the one that produces the greatest happiness of the greatest number, measurable as pleasure and pain. It was the English, liberal answer to Saint-Simon’s organisation: not association, but calculation, with the state as accountant of happiness.', tags: ['philosophy','europe'] },
    { id: 'euro-030-socialism-origins', q: ['origins of socialism','early socialism','what is socialism 19th century'], a: 'Early socialism was not Marx but Saint-Simon, Fourier, Owen, and Louis Blanc, who argued that the Revolution’s liberty needed organisation to become real. The word “socialism” first appears in the 1830s; by the 1860s it meant the International, trade unions, and the demand that the state organise labour, not just protect property.', tags: ['history','philosophy'] },
    { id: 'euro-031-balance-power', q: ['what was balance of power','balance of power europe'], a: 'Balance of power meant no single state should dominate the continent, as Louis XIV and Napoleon had tried. After Vienna, Britain acted as holder of the balance, intervening against whoever was strongest — France until 1870, then Germany — which is why Britain could seem to have no permanent allies, only permanent interests.', tags: ['history','europe'] },
    { id: 'euro-032-concert-europe', q: ['what was concert of europe','concert of europe'], a: 'The Concert of Europe was the habit of great powers consulting — at congresses in Aachen, Troppau, Laibach, and Verona — to manage crises without general war. It worked for small wars (interventions in Italy and Spain) and failed for big ones (Crimea, then 1914), when the music stopped.', tags: ['history','europe'] },
    { id: 'euro-033-polish-question', q: ['polish question 19th century','poland 19th century'], a: 'Poland, partitioned in 1772–95, existed as an idea and an emigration. Rebellions in 1830–31 and 1863–64 against Russia were crushed, and the Great Powers offered sympathy and nothing else. Chopin’s music and Mickiewicz’s poetry kept a nation alive without a state — the classic 19th-century paradox.', tags: ['history','europe'] },
    { id: 'euro-034-irish-question', q: ['irish question 19th century','ireland 19th century'], a: 'Ireland’s “question” was famine, emigration, and nationalism: the Great Famine (1845–52) killed a million and forced another million to emigrate, while Daniel O’Connell and later Parnell demanded repeal or Home Rule. Britain, the liberal empire, ruled Ireland as a colony 30 miles away.', tags: ['history','europe'] },
    { id: 'euro-035-balkans', q: ['balkans 19th century','balkan nationalism'], a: 'The Balkans — “the powder keg of Europe” — saw Serbia, Greece, Romania and Bulgaria peel away from the Ottoman Empire with Russian help and local revolts. Each new state was smaller than its nationalists dreamed and bordered by disappointed neighbours, which is why the same wars kept recurring.', tags: ['history','europe'] },
    { id: 'euro-036-antisemitism-modern', q: ['modern antisemitism 19th century','when did modern antisemitism start'], a: 'Modern antisemitism, distinct from Christian anti-Judaism, appeared in the 1870s–80s: racial, “scientific,” and political. It blamed Jews for both capitalism (Rothschild) and socialism (Marx), for liberalism and its critique. The Dreyfus affair and Vienna’s Karl Lueger showed it could win elections.', tags: ['history','europe'] },
    { id: 'euro-037-emancipation-jews', q: ['jewish emancipation europe','when were jews emancipated'], a: 'Jews were emancipated by the French Revolution (1791), then by Napoleon’s Code, then more slowly elsewhere: Britain 1858, Austria 1867, Germany 1871, Russia never fully until 1917. Emancipation meant legal equality; social acceptance took longer, and the reaction produced modern antisemitism as backlash.', tags: ['history','europe'] },
    { id: 'euro-038-haussmann-europe', q: ['haussmann influence europe','haussmann other cities'], a: 'Haussmann’s Paris became a global template: Vienna’s Ringstrasse, Barcelona’s Eixample (Cerdà), and even Buenos Aires copied the recipe — wide avenues, sewers, parks, and the idea that the city is a machine for circulation that can be engineered, not grown.', tags: ['history','europe'] },
    { id: 'euro-039-railway-time', q: ['railways and time','standard time railways'], a: 'Railways created standard time: local noon varied by town, but timetables needed one time. Britain adopted Greenwich Mean Time for railways in 1847, France in 1891. The train made Europe punctual, and punctuality made modern discipline — schools, factories, and armies all learned it from the railway.', tags: ['history','europe'] },
    { id: 'euro-040-photography', q: ['photography 19th century','when was photography invented'], a: 'Daguerre’s process (1839) made images democratic: by the 1860s a worker could have his portrait for a franc. Photography changed memory — the dead could be kept — and evidence: it made war visible (Crimea, American Civil War) and the slum documentable (Atget, later Jacob Riis).', tags: ['history','europe'] },
    { id: 'euro-041-darwin', q: ['who was darwin','darwin origin of species','darwin impact'], a: 'Charles Darwin’s On the Origin of Species (1859) argued that species evolve by natural selection, not design. In Europe it was read as more than biology: it challenged the Church, gave liberals a language of progress, and, misapplied as “social Darwinism,” gave imperialists and racists a language of survival.', tags: ['history','philosophy'] },
    { id: 'euro-042-pasteur', q: ['who was pasteur','pasteur germ theory'], a: 'Louis Pasteur (1822–1895) proved that germs cause fermentation and disease, invented pasteurisation and vaccines for anthrax and rabies, and made hygiene a science. His Institute (1887) was Saint-Simonian: a private, industrial laboratory for public health, funded by subscription and the state.', tags: ['history','science'] },
    { id: 'euro-043-novel', q: ['19th century novel','why was novel important 19th century'], a: 'The novel became the 19th century’s great form because it could do what Saint-Simonism wanted: show the whole social system in one story. Balzac’s Comédie humaine, Dickens’s London, Tolstoy’s War and Peace, and Zola’s Rougon-Macquart are all attempts to map society as a network that the novel can make visible.', tags: ['history','philosophy'] },
    { id: 'euro-044-opera', q: ['opera 19th century','verdi wagner opera'], a: 'Opera was the mass medium of nationalism: Verdi’s choruses in Nabucco and Aida taught Italians to be Italian, Wagner’s Ring taught Germans to be Germanic. Audiences sang along, and censors tried — and failed — to stop them. The opera house was a parliament that worked.', tags: ['history','europe'] },
    { id: 'euro-045-museums', q: ['museums 19th century','why were museums built'], a: 'The 19th century invented the public museum — the Louvre opened to the public in 1793, the British Museum in 1753 but expanded, the Hermitage in 1852 — to make the past belong to the nation, not the prince. Museums taught citizens to be citizens by walking them past their collective property.', tags: ['history','europe'] },
    { id: 'euro-046-statistics', q: ['statistics 19th century','when was statistics invented'], a: 'Statistics — the word means “state-istics” — was the Saint-Simonian science par excellence: the state counting itself. Quetelet’s “average man,” censuses, and mortality tables made society visible as a population with laws, not just anecdotes. The modern state began when it learned to count the poor.', tags: ['history','philosophy'] },
    { id: 'euro-047-crime-punishment', q: ['prison 19th century','when were prisons invented'], a: 'Modern prison — the penitentiary as reform, not just punishment — was a 19th-century invention: Bentham’s panopticon, the Pennsylvania and Auburn systems, and the French maisons centrales. The same engineers who built railways built prisons: society as a machine with corrigible parts.', tags: ['history','europe'] },
    { id: 'euro-048-education-mass', q: ['mass education 19th century','when did schools become compulsory'], a: 'Mass schooling became compulsory in most of Western Europe between the 1870s and 1880s (France 1881–82 Ferry laws, Britain 1880). The aim was not just literacy but the nation: one language, one history, one map on the wall. The schoolteacher became the Republic’s priest.', tags: ['history','europe'] },
    { id: 'euro-049-press', q: ['press 19th century','newspapers 1800s'], a: 'The press became a political power when the rotary press and the telegraph made cheap dailies possible. By the 1860s Le Petit Journal sold 300,000 copies a day, and a scandal could bring down a minister. The press was the Saint-Simonian network made of paper: circulation as progress.', tags: ['history','europe'] },
    { id: 'euro-050-time-discipline', q: ['time discipline 19th century','how did factories change time'], a: 'Factories taught time discipline: bells, clocks, and fines for lateness replaced task time (work until done) with clock time (work until the hour). E.P. Thompson called it the most profound change in human experience after the Neolithic: the clock, not the sun, became the master.', tags: ['history','philosophy'] }
  ];

  const HIST25_EURO2 = [
    { id: 'euro-051-exhibitions', q: ['world exhibitions 19th century','crystal palace'], a: 'The Great Exhibition of 1851 in London’s Crystal Palace — 100,000 exhibits, 6 million visitors — was the first world’s fair, and Prince Albert’s Saint-Simonian moment: industry displaying itself to itself as progress. Every later exhibition, to Paris 1889, copied its logic.', tags: ['history','europe'] },
    { id: 'euro-052-colonial-exhibitions', q: ['colonial exhibitions','human zoos'], a: 'Late-century exhibitions displayed colonial peoples in “villages” alongside machines — the dark side of Saint-Simonian display. The 1889 Paris fair had a “Negro Village” while the Eiffel Tower celebrated engineering; the same crowd applauded both, without seeing a contradiction.', tags: ['history','europe'] },
    { id: 'euro-053-anomie', q: ['what is anomie','durkheim anomie'], a: 'Émile Durkheim’s anomie — normlessness when old rules collapse and new ones have not formed — described the 19th-century experience of rapid industrialisation: suicide, he noted in 1897, rose when society changed too fast. It is Saint-Simon’s industrial society with the price tag attached.', tags: ['philosophy','durkheim'] },
    { id: 'euro-054-weber', q: ['who was max weber','weber protestant ethic'], a: 'Max Weber (1864–1920), German sociologist, argued that modern rationalisation — bureaucracy, calculation, disenchantment — was both efficient and imprisoning. His “iron cage” is the Saint-Simonian Council of Newton grown up and discovered to be a filing cabinet.', tags: ['philosophy','weber'] },
    { id: 'euro-055-toqueville', q: ['who was tocqueville','tocqueville democracy'], a: 'Alexis de Tocqueville (1805–1859), who toured America in 1831, warned that democracy brings equality but also a new, soft despotism: the tyranny of the majority and administrative centralisation. His Democracy in America (1835–40) remains the best book on what democracy does to the soul.', tags: ['philosophy','tocqueville'] },
    { id: 'euro-056-mill-liberty', q: ['mill on liberty','john stuart mill liberty'], a: 'John Stuart Mill’s On Liberty (1859) argued that the only justification for power over an individual is to prevent harm to others, and that eccentricity is not a luxury but a safeguard for progress. It is liberalism’s most eloquent defence of being left alone — and of being strange.', tags: ['philosophy','mill'] },
    { id: 'euro-057-kierkegaard', q: ['who was kierkegaard','kierkegaard existentialism'], a: 'Søren Kierkegaard (1813–1855), Danish philosopher, made the individual’s choice — the leap of faith — the centre, against Hegel’s system and Saint-Simon’s association. He is the first existentialist: truth is subjectivity, and the crowd is untruth.', tags: ['philosophy','kierkegaard'] },
    { id: 'euro-058-schopenhauer', q: ['who was schopenhauer','schopenhauer will'], a: 'Arthur Schopenhauer (1788–1860) argued that the world is will — blind, striving — and representation, and that the best we can do is aesthetic contemplation and compassion. His pessimism influenced Wagner, Nietzsche, and Freud, and his insult “Hegel was a charlatan” delighted Nietzsche.', tags: ['philosophy','schopenhauer'] },
    { id: 'euro-059-1848-women', q: ['women 1848','female revolutionaries 1848'], a: 'Women were everywhere in 1848 — on barricades, in clubs, editing La Voix des femmes — and everywhere excluded from its settlements. The revolution that demanded association for men restored the family as property for women. The Saint-Simonian feminists who had demanded the Mother were told to go home.', tags: ['history','europe'] },
    { id: 'euro-060-1848-workers-2', q: ['workers 1848','june days 1848'], a: 'The June Days (23–26 June 1848) in Paris — workers who had built barricades in February to win the Republic, then built them again when the Republic closed the National Workshops — were crushed by General Cavaignac with 1,500 dead and 15,000 arrested. The workers learned that the Republic could shoot, and the Republic learned that the workers would not be managed.', tags: ['history','europe'] },
    { id: 'euro-061-britain-free-trade', q: ['britain corn laws','repeal corn laws'], a: 'The Repeal of the Corn Laws (1846) by Peel, splitting his own party, made Britain a free-trade nation. It was the liberal moment par excellence: cheap bread for workers, cheap imports for industry, and the idea that interdependence, not protection, prevents war — Saint-Simonism in English.', tags: ['history','europe'] },
    { id: 'euro-062-germany-zollverein', q: ['what was zollverein','zollverein germany'], a: 'The Zollverein (1834), Prussia’s customs union, abolished internal tariffs among 18 German states and made Prussia the economic centre of Germany before it was the political one. It was Saint-Simonism without the name: circulation as unification, and the railway as constitution.', tags: ['history','europe'] },
    { id: 'euro-063-railway-empire', q: ['railways and empire','railways colonialism'], a: 'Railways were empire: the Trans-Siberian (1891–1916), the Berlin-Baghdad (1903–40), and the Cape-to-Cairo dream were all attempts to bind territory with steel. In Europe they made mobilization timetables — Schlieffen’s plan was a railway timetable — and made 1914 possible.', tags: ['history','europe'] },
    { id: 'euro-064-telegraph', q: ['telegraph 19th century','when was telegraph invented'], a: 'The electric telegraph (Cooke and Wheatstone 1837, Morse 1844) made news instantaneous: by 1866 a cable linked Europe and America. It made the press global, the stock market national, and diplomacy faster — and therefore more prone to panic. Bismarck’s Ems Dispatch was a telegraph that caused a war.', tags: ['history','europe'] },
    { id: 'euro-065-urbanisation', q: ['urbanisation 19th century','industrial cities'], a: 'In 1800 3% of the world lived in cities; in 1900 15% did. Manchester, Lille, and Łódź grew tenfold in a generation, with no sewers, no parks, and little law. The city was the 19th century’s great problem — and Haussmann’s answer was to rebuild it as a machine.', tags: ['history','europe'] },
    { id: 'euro-066-public-health', q: ['public health 19th century','cholera 19th century'], a: 'Cholera — 1832, 1848, 1854, 1866 — was the 19th century’s pandemic, killing 1% of France in 1832 alone. It made public health a state task: sewers (London’s Bazalgette, Paris’s Belgrand), clean water, and vital statistics. The state learned to see the population as a body.', tags: ['history','europe'] },
    { id: 'euro-067-eiffel', q: ['when was eiffel tower built','why was eiffel tower built'], a: 'The Eiffel Tower (1887–89) was built for the 1889 Exposition Universelle as a temporary showcase for French engineering, hated by artists (“this tragic street lamp”) and loved by engineers. It was the Saint-Simonian spire made of iron: 300 metres of calculation that became Paris.', tags: ['history','europe'] },
    { id: 'euro-068-sewers', q: ['sewers 19th century','haussmann sewers'], a: 'Haussmann’s sewers — 600 km by 1870, compared to 200 km before — were his most Saint-Simonian achievement: invisible, rational, and vital. They stopped cholera and made Paris the first city where you could flush without thinking about where “away” was.', tags: ['history','europe'] },
    { id: 'euro-069-department-store', q: ['department store history','bon marche'], a: 'Le Bon Marché and its imitators invented modern retail: fixed prices (no haggling), returns, mail order, and the window display. The crowd became the customer, and the crowd’s desire became a science. The department store was the workshop turned inside out.', tags: ['history','europe'] },
    { id: 'euro-070-birth-rate', q: ['birth rate 19th century','demographic transition'], a: 'France was the first to experience demographic transition: birth rates fell from 32 per 1,000 in 1815 to 21 in 1900, before Germany or England. Peasants limited births to keep farms intact, and the bourgeoisie to keep fortunes intact. The state noticed and worried — depopulation became a political fear after 1870.', tags: ['history','europe'] },
    { id: 'euro-071-anarchism', q: ['what was anarchism 19th century','bakunin kropotkin'], a: 'Anarchism — Bakunin, Kropotkin, and the bomb-throwers — was the critique of Saint-Simonism from the left: why replace the priest with the engineer? The engineer would be just as authoritarian. Their answer was mutual aid and the commune, not the plan and the bank.', tags: ['history','philosophy'] },
    { id: 'euro-072-syndicalism', q: ['what was syndicalism','sorel syndicalism'], a: 'Georges Sorel’s syndicalism argued that the general strike, not parliament, was the workers’ true parliament. It was anti-Saint-Simonian: myth and violence, not calculation and association, would save labour from bureaucracy. Mussolini and some socialists both borrowed it, for opposite ends.', tags: ['history','philosophy'] },
    { id: 'euro-073-feminism-2', q: ['feminism 19th century','first wave feminism'], a: 'First-wave feminism — Olympe de Gouges (1791), Mary Wollstonecraft (1792), the Saint-Simonian women, and later the suffragettes — demanded education, property, and the vote. By 1900 women could vote only in New Zealand and parts of Australia and America; Europe would wait until after the war that feminism had tried to prevent.', tags: ['history','europe'] },
    { id: 'euro-074-education-philosophy', q: ['philosophy of education 19th century','herbart'], a: 'Johann Herbart argued that education is formation of character through instruction, with stages (clarity, association, system, method). His ideas, filtered through Prussian teacher seminaries, made the classroom a factory for the nation — orderly, graded, and examined, like the railway.', tags: ['philosophy','education'] },
    { id: 'euro-075-positivist-education', q: ['comte education','positivist education'], a: 'Comte wanted a positivist education: mathematics, astronomy, physics, chemistry, biology, and finally sociology — the six sciences in order of complexity, each resting on the former. It is the Saint-Simonian curriculum: from number to society, without theology.', tags: ['philosophy','comte'] },
    { id: 'euro-076-humboldt', q: ['who was humboldt','alexander von humboldt'], a: 'Alexander von Humboldt (1769–1859), German naturalist, mapped the cosmos as interconnected: “Alles ist Wechselwirkung.” His Kosmos (1845–62) inspired Darwin and American transcendentalists and gave Saint-Simonism a natural philosophy: the world as a single, measurable system.', tags: ['history','science'] },
    { id: 'euro-077-ranke', q: ['who was ranke','leopold von ranke history'], a: 'Leopold von Ranke (1795–1886), German historian, insisted history be written “as it actually was” (wie es eigentlich gewesen), from archives, not philosophy. Against Hegel and Saint-Simon’s grand schemas, he offered source criticism — the method that still underpins serious history.', tags: ['history','philosophy'] },
    { id: 'euro-078-burckhardt', q: ['who was burckhardt','jacob burckhardt'], a: 'Jacob Burckhardt (1818–1897), Swiss historian of the Renaissance and Greece, warned that the 19th century’s faith in progress was naïve. His “terrible simplifiers” would use Hegel and Saint-Simon to justify power, and the result would be a new barbarism with better railways.', tags: ['history','philosophy'] },
    { id: 'euro-079-taine', q: ['who was taine','hippolyte taine'], a: 'Hippolyte Taine (1828–1893), positivist critic, argued that literature is determined by race, milieu, and moment — a deterministic aesthetics that made criticism a science. Zola called him master; later critics called him reductionist, but his ambition was Saint-Simonian: explain culture as you would explain a bridge.', tags: ['philosophy','taine'] },
    { id: 'euro-080-renan', q: ['who was renan','ernest renan'], a: 'Ernest Renan (1823–1892), philologist and historian of religion, wrote the Life of Jesus (1863) as history, not dogma, and defined the nation as a daily plebiscite — a will to live together, not a race or language. The definition is Saint-Simonian: association, not blood.', tags: ['philosophy','renan'] },
    { id: 'euro-081-michelet', q: ['who was michelet','jules michelet'], a: 'Jules Michelet (1798–1874), French historian, gave the Revolution its romantic history: the people as hero, the crowd as sacred. His History of the French Revolution and History of France made the archives sing, and taught the Third Republic to love the Revolution as its origin myth.', tags: ['history','europe'] },
    { id: 'euro-082-tocqueville-2', q: ['tocqueville america','tocqueville centralisation'], a: 'Tocqueville, as a deputy in 1848, saw the June Days and concluded that centralisation — the French state that Napoleon had perfected — was both France’s strength and its danger: it made revolution easy (seize Paris, seize France) and liberty hard (no local counterweight).', tags: ['philosophy','tocqueville'] },
    { id: 'euro-083-constant', q: ['who was benjamin constant','constant liberty'], a: 'Benjamin Constant (1767–1830), Swiss-French liberal, distinguished the liberty of the ancients (participation in power) from the liberty of the moderns (security from power). The Revolution had confused them; the Restoration must protect the second, or the first would become terror again.', tags: ['philosophy','constant'] },
    { id: 'euro-084-guizot', q: ['who was guizot','francois guizot'], a: 'François Guizot (1787–1874), historian and minister to Louis-Philippe, told the French “Enrich yourselves” — by work and merit, not privilege. His juste milieu (middle way) was liberalism as government, not critique, and it fell in 1848 because the middle way satisfied neither the workshop nor the throne.', tags: ['history','europe'] },
    { id: 'euro-085-thiers', q: ['who was thiers','adolphe thiers'], a: 'Adolphe Thiers (1797–1877), historian of the Revolution and Empire, president who crushed the Commune in 1871 with the army he had rebuilt. He was the bourgeoisie’s statesman: order, property, and the Republic as the regime that divides us least.', tags: ['history','europe'] },
    { id: 'euro-086-gambetta', q: ['who was gambetta','gambetta republic'], a: 'Léon Gambetta (1838–1882), the Republic’s orator who escaped Paris by balloon, founded the opportunistic Republic: no more revolutions, but schools, railways, and the tricolour as compromise. He made the Republic respectable to peasants who had voted Bonapartist.', tags: ['history','europe'] },
    { id: 'euro-087-ferry', q: ['who was jules ferry','ferry laws'], a: 'Jules Ferry (1832–1893), premier, made primary school free, compulsory, and secular (1881–82) and began French colonial expansion. His two projects were one: the school to make Frenchmen, the empire to make France great. The left forgave the second for the first.', tags: ['history','europe'] },
    { id: 'euro-088-boulanger', q: ['who was boulanger','boulanger affair'], a: 'General Georges Boulanger, war minister in 1886, was the man on horseback that every Bonapartist dreamed of: handsome, revanchist, and vague. He nearly staged a coup in 1889, then fled and shot himself on his mistress’s grave. The Republic survived because Boulanger hesitated — the classic fate of the half-Bonaparte.', tags: ['history','europe'] },
    { id: 'euro-089-dreyfus-2', q: ['dreyfus affair second','zola jaccuse'], a: 'Zola’s “J’accuse…!” (13 January 1898, L’Aurore) listed the forgeries and named the generals. He was tried for libel and fled to England. The affair split France into two Frances that still exist: the Republic of rights and the France of the army, each convinced the other betrays the nation.', tags: ['history','europe'] },
    { id: 'euro-090-colonial-congo', q: ['congo 19th century','leopold congo'], a: 'King Leopold II of Belgium’s Congo Free State (1885–1908), a private colony, killed an estimated 10 million through forced labour for rubber. It was imperialism without even the pretext of Saint-Simonian progress — just extraction, until international scandal forced the Belgian state to take over.', tags: ['history','europe'] },
    { id: 'euro-091-ottoman-balkan-wars', q: ['balkan wars 1912','balkan wars'], a: 'The Balkan Wars (1912–13) — Serbia, Greece, Bulgaria and Montenegro against the Ottomans, then against each other — doubled Serbia’s size and left Bulgaria resentful, Austria alarmed, and Russia committed. The next Balkan crisis, in June 1914 at Sarajevo, became European.', tags: ['history','europe'] },
    { id: 'euro-092-berlin-conference', q: ['berlin conference 1884','berlin conference africa'], a: 'The Berlin Conference (1884–85), called by Bismarck, regulated European claims in Africa: effective occupation plus free trade on the Congo. It did not partition Africa on a map with a ruler — that myth is later — but it made partition legitimate, and the scramble accelerated.', tags: ['history','europe'] },
    { id: 'euro-093-eiffel-2', q: ['eiffel tower controversy','eiffel tower 1889'], a: 'Artists petitioned against the Eiffel Tower as “the dishonour of Paris,” a factory chimney. Guy de Maupassant ate lunch in its restaurant because it was the only place in Paris where he could not see it. Parisians learned to love it only when it became useful — as a radio mast.', tags: ['history','europe'] },
    { id: 'euro-094-sewer-2', q: ['sewers paris london','bazalgette belgrand'], a: 'London’s sewers by Bazalgette (1858–65) after the Great Stink, and Paris’s by Belgrand under Haussmann, were the two great Saint-Simonian sewers: invisible, expensive, and more important than any palace. They are why we can drink tap water and why cities stopped dying every summer.', tags: ['history','europe'] },
    { id: 'euro-095-department-store-2', q: ['department store le bon marche','zola bon marche'], a: 'Zola researched Au Bonheur des Dames (1883) by working in Le Bon Marché. The novel shows the new commerce as Saint-Simonian drama: the small shopkeeper ruined, the crowd seduced, and the machine — credit, delivery, returns — victorious. The crowd was the new protagonist.', tags: ['history','europe'] },
    { id: 'euro-096-birth-control', q: ['birth control 19th century','malthus'], a: 'Thomas Malthus (1798) had warned that population grows geometrically, food arithmetically. By the 1880s France proved him wrong — or right, depending on view: peasants controlled births, and the state worried about depopulation as a military problem, not a moral one.', tags: ['history','europe'] },
    { id: 'euro-097-anarchist-bombs', q: ['anarchist bombs 1890s','ravachol'], a: 'Anarchist bombings — Ravachol, Vaillant (who bombed the Chamber of Deputies in 1893), and Émile Henry — were propaganda by deed: the idea that a bomb can speak where a pamphlet cannot. The state answered with the lois scélérates (1893–94) restricting the press, and the cycle escalated.', tags: ['history','europe'] },
    { id: 'euro-098-syndicalist-strike', q: ['syndicalism strike','general strike 1906'], a: 'The CGT’s 1906 Charter of Amiens declared the union independent of parties and committed to the general strike as the road to socialism. It was Sorel’s myth made programme: the strike as Saint-Simonian festival turned inside out — not association, but refusal.', tags: ['history','philosophy'] },
    { id: 'euro-099-feminist-vote', q: ['suffragettes 19th century','when did women get vote europe'], a: 'The suffragettes — British (WSPU, 1903), French, German — demanded the vote as the key to all other rights. By 1914 only Finland (1906), Norway (1913) and a few others had it; most of Europe waited until after the war that the vote was meant to prevent.', tags: ['history','europe'] },
    { id: 'euro-100-education-herbart', q: ['herbart education','johann herbart'], a: 'Herbart’s four formal steps (clarity, association, system, method) made teaching a system, not an art. The model spread through Prussian seminaries and then French écoles normales, making the lesson as graded as the railway and the lesson plan as important as the lesson.', tags: ['philosophy','education'] },
    { id: 'euro-101-humboldt-kosmos', q: ['humboldt kosmos','what was kosmos humboldt'], a: 'Humboldt’s Kosmos tried to show nature as a whole, from nebulae to mosses, measured and interconnected. It was the last attempt to hold science and beauty together before they specialised apart. Darwin took it on the Beagle; the rest of us forgot it until ecology revived it.', tags: ['history','science'] },
    { id: 'euro-102-ranke-archive', q: ['ranke archive','ranke wie es eigentlich gewesen'], a: 'Ranke taught historians to prefer the archive to the memoir: “You have not seen it, you have only read it in the newspapers.” His students filled seminars with source criticism, while Saint-Simonians filled ministries with plans. Both believed history could be a science, but they meant different sciences.', tags: ['history','philosophy'] },
    { id: 'euro-103-burckhardt-civilisation', q: ['burckhardt civilisation','burckhardt renaissance'], a: 'Burckhardt’s Civilisation of the Renaissance in Italy (1860) argued that the Renaissance invented the individual — “the veil first melted into air.” It is the classic statement that culture, not politics, makes the self, against the Hegelian and Saint-Simonian view that the state or industry does.', tags: ['history','philosophy'] },
    { id: 'euro-104-taine-milieu', q: ['taine race milieu moment','taine determinism'], a: 'Taine’s triad — race, milieu, moment — made criticism deterministic: a work is the product of its conditions, like a chemical precipitate. It was positivism as literary criticism, and it made the critic a sociologist before the word was common.', tags: ['philosophy','taine'] },
    { id: 'euro-105-renan-nation-2', q: ['renan what is a nation','renan nation plebiscite'], a: 'Renan’s “What is a Nation?” (1882), given after the loss of Alsace-Lorraine, argued that a nation is not race, language, or geography, but a spiritual principle: a shared past and the will to live together, confirmed daily. It was the best answer French republicans had to German racial nationalism.', tags: ['philosophy','renan'] },
    { id: 'euro-106-michelet-people', q: ['michelet the people','michelet le peuple'], a: 'Michelet’s Le Peuple (1846) made the worker the hero of history, not as a sociological category but as a suffering, redeemable humanity. His Grace (the grace of the people) is Saint-Simon’s industriel seen through a Romantic’s tears.', tags: ['history','europe'] },
    { id: 'euro-107-constant-2', q: ['constant ancient modern liberty','constant 1819'], a: 'Constant’s 1819 lecture “The Liberty of Ancients Compared with that of Moderns” warned that Rousseau’s ancient liberty — collective participation — becomes terror when applied to modern, commercial society, which needs private liberty: commerce, speech, and being left alone. It is the liberal warning against both Jacobins and Bonapartes.', tags: ['philosophy','constant'] },
    { id: 'euro-108-guizot-enrich', q: ['guizot enrich yourselves','guizot middle way'], a: 'Guizot’s “Enrichissez-vous” was not bourgeois cynicism but doctrine: the only legitimate aristocracy is that of merit, and merit shows itself in work and saving. The July Monarchy fell because “enrich yourselves” satisfied those who already had, and insulted those who had not.', tags: ['history','europe'] },
    { id: 'euro-109-thiers-commune', q: ['thiers and commune','thiers versailles'], a: 'Thiers, who had written the history of the Revolution as the triumph of the bourgeoisie, made that history real in May 1871: the bourgeois Republic, with the army of the Empire, shot the Paris Commune in the streets Thiers had helped Haussmann build. History as autobiography.', tags: ['history','europe'] },
    { id: 'euro-110-gambetta-2', q: ['gambetta republic','gambetta opportunism'], a: 'Gambetta’s “opportunism” — the Republic must be the regime that divides us least, so seize the opportune moment — was Saint-Simonism without engineers: the Republic as association, not as doctrine. Ferry’s schools were its Code, and the railway was its Concordat.', tags: ['history','europe'] },
    { id: 'euro-111-ferry-2', q: ['ferry colonial','jules ferry empire'], a: 'Ferry famously said “a superior race has the right to civilise an inferior one” — a phrase that still poisons his memory. He believed empire was the economic outlet for industrial overproduction and the moral school for the Republic. The left forgave him for the schools, but the phrase remained.', tags: ['history','europe'] },
    { id: 'euro-112-boulanger-2', q: ['boulanger populism','boulanger and bonapartism'], a: 'Boulanger’s movement was the first modern populism: a general, not a party, with posters, songs, and a plebiscitary campaign. It failed because Boulanger, offered the Elysée on a plate, asked for a ministry instead. The Bonapartist always hesitates at the door.', tags: ['history','europe'] },
    { id: 'euro-113-dreyfus-3', q: ['dreyfus affair consequences','what did dreyfus affair change'], a: 'The affair created modern France’s two tribes: the Republic of Dreyfusards (intellectuals, socialists, radicals) and the anti-Dreyfusards (army, Church, nationalists). The 1905 separation of Church and State and the 1914 Union sacrée were both, in different ways, attempts to close the wound it opened.', tags: ['history','europe'] },
    { id: 'euro-114-congo-2', q: ['congo free state leopold'], a: 'The Congo’s rubber quotas — hands cut off for missed quotas — were photographed by missionaries and publicised by E.D. Morel and Roger Casement. The scandal created the first modern humanitarian campaign, with mass meetings in Europe and America, and forced Leopold to sell the Congo to Belgium in 1908.', tags: ['history','europe'] },
    { id: 'euro-115-balkan-2', q: ['balkans powder keg','why balkans powder keg'], a: 'The phrase “powder keg of Europe” was coined because the Balkans had more nationalists than nations, and more great powers than could be satisfied. The 1878 Berlin settlement pleased no one fully, which was its point: a powder keg that was managed until the manager — Britain — was no longer willing to manage it.', tags: ['history','europe'] },
    { id: 'euro-116-berlin-2', q: ['berlin conference myths','did berlin conference carve africa'], a: 'Popular memory has Bismarck carving Africa with a ruler; in fact the conference set rules for future claims (effective occupation, free navigation) and did not draw most borders. The carving was done bilaterally, on the ground, by surveyors and soldiers, not by diplomats in Berlin.', tags: ['history','europe'] },
    { id: 'euro-117-eiffel-3', q: ['eiffel tower utilitarian','eiffel tower radio'], a: 'The Tower survived because it was useful: from 1903 it was a radio mast, then a transmitter for the BBC and French radio. The artists who hated it as useless were proven wrong by the engineers who kept it as infrastructure — a Saint-Simonian moral in iron.', tags: ['history','europe'] },
    { id: 'euro-118-sewer-3', q: ['sewers and cholera','how did sewers stop cholera'], a: 'John Snow’s 1854 Broad Street map showed cholera was water-borne, not miasma. Bazalgette’s intercepting sewers and Belgrand’s Paris sewers, both built on that insight, stopped the bacterium’s commute. The city’s most important monument is underground.', tags: ['history','europe'] },
    { id: 'euro-119-department-3', q: ['department store and women','department store female'], a: 'The department store was the first public space where bourgeois women could go alone without a chaperone. The crowd, the window, and the fixed price made it respectable. The store taught women to be consumers, and women taught the store to be a theatre.', tags: ['history','europe'] },
    { id: 'euro-120-birth-2', q: ['france depopulation','france birth rate 19th century'], a: 'France’s low birth rate became a military obsession after 1871: how to field an army against Germany’s growing population? Pronatalist leagues, medals for large families, and the 1920 ban on contraception were the answer — the demographic transition as national security problem.', tags: ['history','europe'] }
  ];

  const HIST25 = [...HIST25_NAP1, ...HIST25_NAP2, ...HIST25_N3A, ...HIST25_N3B, ...HIST25_SS, ...HIST25_EURO1, ...HIST25_EURO2];

  const OFFLINE31 = [
  {
    "id": "31-python-language",
    "q": [
      "what is python",
      "python",
      "python programming"
    ],
    "a": "Python is a general-purpose programming language with readable syntax and a large library ecosystem. It is widely used for automation, data analysis, backend services, and machine learning. Compared with JavaScript, it is less commonly used for code running directly in a web browser.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-ram",
    "q": [
      "what is ram",
      "ram",
      "random access memory"
    ],
    "a": "RAM is fast working memory used by running programs. Ordinary RAM loses its contents when power is removed. More RAM can let you run larger programs or more programs at once, but it does not replace long-term storage.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-ssd",
    "q": [
      "what is an ssd",
      "ssd",
      "solid state drive"
    ],
    "a": "An SSD stores files in nonvolatile flash memory, so data normally remains after power is removed. It has no spinning disks and generally provides faster random access than a hard drive. It is slower than RAM and serves a different purpose: persistent storage rather than active working memory.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-mitosis",
    "q": [
      "what is mitosis",
      "mitosis"
    ],
    "a": "Mitosis separates duplicated chromosomes into two nuclei, usually followed by division into two cells. The resulting cells ordinarily have the same chromosome number as the original cell. It supports growth, tissue repair, and some forms of asexual reproduction.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-meiosis",
    "q": [
      "what is meiosis",
      "meiosis"
    ],
    "a": "Meiosis uses two cell divisions after one round of DNA replication to produce cells with half the original chromosome number. Crossing over and chromosome assortment create genetic variation. In humans it is part of producing eggs and sperm, unlike mitosis which normally preserves chromosome number.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-photosynthesis-basics",
    "q": [
      "what is photosynthesis",
      "photosynthesis",
      "explain photosynthesis"
    ],
    "a": "Photosynthesis uses light energy to build sugars from carbon dioxide and water. Plants, algae, and cyanobacteria perform oxygen-producing photosynthesis, releasing oxygen as a byproduct. In simple terms, plants use sunlight to make food; the energy then supports much of the food web.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-weather-basics",
    "q": [
      "what is weather",
      "weather definition"
    ],
    "a": "Weather is the short-term condition of the atmosphere at a particular place, including temperature, rain, wind, and humidity. Climate describes patterns over much longer periods, commonly using 30-year averages. A cold day does not by itself disprove a warming climate.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-deflation",
    "q": [
      "what is deflation",
      "deflation"
    ],
    "a": "Deflation is a sustained decline in the general price level, not merely one item getting cheaper. It increases the purchasing power of money but can increase the real burden of fixed debts. Disinflation is different: prices are still rising, but the inflation rate is falling.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-correlation",
    "q": [
      "what is correlation",
      "correlation"
    ],
    "a": "Correlation describes how variables vary together; it does not by itself show that one causes the other. A common cause, chance, or reversed direction can explain an association. To argue causation, look for a plausible mechanism and evidence that rules out important alternatives.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-causation",
    "q": [
      "what is causation",
      "causation"
    ],
    "a": "Causation means that changing one factor produces a change in another under specified conditions. Randomized experiments can help isolate a causal effect; observational studies need stronger assumptions to address confounding. Causal claims should state the population, comparison, and limits of the evidence.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-http",
    "q": [
      "what is http",
      "http"
    ],
    "a": "HTTP is an application protocol for exchanging requests and responses, often between browsers and web servers. Plain HTTP does not encrypt the traffic in transit. HTTPS adds TLS to protect confidentiality, integrity, and server authentication.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-https",
    "q": [
      "what is https",
      "https"
    ],
    "a": "HTTPS is HTTP carried over TLS. It encrypts data in transit and checks the server certificate, helping prevent eavesdropping and tampering. It does not guarantee that a website is honest or that its content is correct.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-list-python",
    "q": [
      "what is a python list",
      "python list"
    ],
    "a": "A Python list is an ordered, mutable collection. Use a list when you need to append, remove, or replace elements. Lists can hold mixed types, though consistent element types often make code clearer.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-tuple-python",
    "q": [
      "what is a python tuple",
      "python tuple"
    ],
    "a": "A Python tuple is an ordered collection whose element references cannot be changed after creation. It is useful for fixed records and returning multiple values. A tuple is hashable only if all its elements are hashable, and mutable objects inside it can still change.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-active-recall",
    "q": [
      "what is active recall",
      "active recall"
    ],
    "a": "Active recall means trying to retrieve information from memory before checking the answer. Practice questions, flashcards, and explaining a topic without notes are examples. Check your mistakes afterward rather than repeatedly rehearsing an incorrect answer.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-spaced-repetition",
    "q": [
      "what is spaced repetition",
      "spaced repetition"
    ],
    "a": "Spaced repetition spreads review sessions over time instead of cramming them together. Revisit material after some forgetting, shortening the interval for difficult items and lengthening it for well-recalled ones. Combining spacing with retrieval practice is generally more effective than passive rereading alone.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-budget-plan",
    "q": [
      "how to make a budget",
      "monthly budget"
    ],
    "a": "Start with take-home income and essential fixed bills, then estimate variable essentials such as food and transport. Set aside money for irregular bills, debt payments, and savings before assigning discretionary spending. Compare planned and actual spending each month and adjust; percentage rules are starting points, not requirements.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-debugging-workflow",
    "q": [
      "how to debug code",
      "debugging checklist"
    ],
    "a": "Reproduce the failure with the smallest reliable example and record the exact error. Compare expected and actual behavior, inspect inputs and state, and test one hypothesis at a time. Add a regression test once you fix it so the same failure is easier to catch next time.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-study-plan",
    "q": [
      "how to plan studying",
      "study plan"
    ],
    "a": "List the topics and the date you need to know them by, then test yourself to find weak areas. Allocate short focused sessions to retrieval practice, worked examples, and reviewing mistakes. Leave time for spaced review rather than filling every session with new material.",
    "tags": [
      "general"
    ]
  },
  {
    "id": "31-email-template",
    "q": [
      "how to write a professional email",
      "professional email template"
    ],
    "a": "Use a subject that names the action or topic. Start with the reason for writing, add only necessary context, and end with a specific next step or question. Template: Hello [name], I am writing about [topic]. [Key context.] Could you [action] by [date]? Thank you, [name].",
    "tags": [
      "general"
    ]
  }
];


  /* New cards for 3.4 — food, sports, brands, geography, science, culture, everyday */
/* ========================================================================
   MORE34 — 100 new knowledge cards for Arkven 3.4
   Food & drink, sports, brands, modern life, geography, and more.
   ========================================================================== */

const MORE34 = [
  /* ------------------------------------------------------------------ */
  /* FOOD & DRINK                                                        */
  /* ------------------------------------------------------------------ */
  {
    id: 'food-haagen-dazs',
    q: ['what is haagen-dazs', 'haagen dazs', 'who made haagen dazs', 'is haagen dazs really danish',
        'where is haagen dazs from', 'haagen dazs origin'],
    a: 'Häagen-Dazs is an American ice cream brand founded in 1961 by Reuben Mattus in the Bronx, New York. The name is meaningless — Mattus invented it to sound Danish or Scandinavian, giving the brand a European sophistication it never had. There is no umlaut in any Scandinavian language, and the company has no Danish origin. It started with three flavours — vanilla, chocolate and coffee — and pioneered super-premium ice cream with high butterfat content and no artificial ingredients. It is now owned by General Mills (US and Canada) and Froneri (rest of world).',
    tags: ['food', 'brands', 'ice-cream']
  },
  {
    id: 'food-espresso',
    q: ['what is espresso', 'espresso meaning', 'how does espresso work', 'espresso vs coffee'],
    a: 'Espresso is coffee brewed by forcing hot water (90–96 °C) through finely ground beans under high pressure (~9 bar), producing a small, concentrated shot with crema on top. It originated in early 20th-century Italy. The word comes from Italian "expressed" — pressed out. A shot is typically 25–30 ml and forms the base for lattes, cappuccinos, and flat whites.',
    tags: ['food', 'drink']
  },
  {
    id: 'food-sourdough',
    q: ['what is sourdough', 'sourdough bread', 'how does sourdough work'],
    a: 'Sourdough bread uses wild yeast and lactic acid bacteria instead of commercial yeast. A starter — flour and water left to ferment — captures these microbes from the environment and the flour itself. The long fermentation (12–24 hours) produces a tangy flavour, chewy texture, and better keeping quality. It is one of the oldest forms of leavened bread, dating back thousands of years.',
    tags: ['food', 'cooking']
  },
  {
    id: 'food-kimchi',
    q: ['what is kimchi', 'kimchi meaning', 'how is kimchi made'],
    a: 'Kimchi is a Korean fermented vegetable dish, most commonly made with napa cabbage, radish, garlic, ginger, and gochugaru (red chilli flakes). The lacto-fermentation produces lactic acid, giving it a sour, umami-rich flavour. It has been a staple of Korean cuisine for centuries and was added to UNESCO\'s Intangible Cultural Heritage list in 2013.',
    tags: ['food', 'culture']
  },
  {
    id: 'food-sushi',
    q: ['what is sushi', 'sushi meaning', 'history of sushi'],
    a: 'Sushi is a Japanese dish of vinegared rice combined with seafood, vegetables, and sometimes tropical fruits. The word "sushi" refers to the rice, not the fish. Originally a preservation method from Southeast Asia (fermenting fish in rice), it evolved in Edo (Tokyo) in the early 19th century into the hand-pressed nigiri form. Sushi as we know it — raw fish on rice — is relatively modern.',
    tags: ['food', 'culture', 'japan']
  },
  {
    id: 'food-kombucha',
    q: ['what is kombucha', 'kombucha meaning', 'is kombucha healthy'],
    a: 'Kombucha is a fermented tea made by adding a SCOBY (symbiotic culture of bacteria and yeast) to sweetened tea and letting it ferment for 1–3 weeks. It produces a slightly fizzy, tart drink with trace amounts of alcohol. Health claims (gut health, immunity) are largely unproven in rigorous studies, though the fermentation does produce organic acids and probiotics.',
    tags: ['food', 'health']
  },
  {
    id: 'food-matcha',
    q: ['what is matcha', 'matcha tea', 'matcha vs green tea'],
    a: 'Matcha is finely ground powder of specially grown and processed green tea leaves. The plants are shade-grown for 3–4 weeks before harvest, increasing chlorophyll and L-theanine. Unlike regular green tea where you steep and discard leaves, with matcha you consume the whole leaf, which means more caffeine (~70 mg per cup) and more antioxidants.',
    tags: ['food', 'drink', 'japan']
  },
  {
    id: 'food-sourdough-starter',
    q: ['how to make a sourdough starter', 'sourdough starter', 'what is a sourdough starter'],
    a: 'Mix equal parts flour and water in a jar, leave loosely covered at room temperature, and feed daily by discarding half and adding fresh flour and water. After 5–7 days wild yeast and bacteria colonise the mixture, creating a bubbly, tangy culture. It is alive — it needs regular feeding or refrigeration to survive.',
    tags: ['food', 'cooking', 'practical']
  },
  {
    id: 'food-umami',
    q: ['what is umami', 'umami meaning', 'fifth taste', 'umami flavour'],
    a: 'Umami is the fifth basic taste (after sweet, sour, salty, bitter), identified by Japanese chemist Kikunae Ikeda in 1908. It is triggered by glutamate and nucleotides found in aged cheese, soy sauce, tomatoes, mushrooms, and meat. The word means "pleasant savoury taste" in Japanese. MSG (monosodium glutamate) is its concentrated form.',
    tags: ['food', 'science']
  },
  {
    id: 'food-cold-brew',
    q: ['what is cold brew coffee', 'cold brew vs iced coffee', 'how to make cold brew'],
    a: 'Cold brew steeps coarsely ground coffee in cold water for 12–24 hours, then strains. The slow extraction produces a smoother, less acidic concentrate than hot-brewed coffee poured over ice (which is iced coffee, a different thing). Cold brew typically has more caffeine per volume because the concentrate is stronger.',
    tags: ['food', 'drink']
  },
  {
    id: 'food-oat-milk',
    q: ['what is oat milk', 'oat milk vs regular milk', 'is oat milk healthy'],
    a: 'Oat milk is made by blending oats with water and straining. It has a naturally sweet, creamy taste and froths well for coffee. Nutritionally it is lower in protein than cow\'s milk and soy milk but often fortified with calcium and vitamins. Some brands add oil for texture. It has a lower environmental footprint than dairy and almond milk in water use.',
    tags: ['food', 'health', 'environment']
  },
  {
    id: 'food-kombucha-scoby',
    q: ['what is a scoby', 'scoby meaning'],
    a: 'SCOBY stands for Symbiotic Culture Of Bacteria and Yeast — a rubbery, cellulose-based biofilm that floats on fermenting tea. It houses the microorganisms that convert sugar into the acids, carbon dioxide, and trace alcohol that make kombucha tangy. Each batch grows a new layer, so a single starter can produce kombucha indefinitely.',
    tags: ['food', 'science']
  },
  {
    id: 'food-champagne',
    q: ['what is champagne', 'champagne vs sparkling wine', 'how is champagne made'],
    a: 'Champagne is sparkling wine produced exclusively in the Champagne region of France using the méthode champenoise: a second fermentation in the bottle creates the bubbles. The name is legally protected — sparkling wine from anywhere else cannot be called Champagne. The three main grapes are Chardonnay, Pinot Noir, and Pinot Meunier.',
    tags: ['food', 'drink', 'culture']
  },
  {
    id: 'food-kobe-beef',
    q: ['what is kobe beef', 'kobe beef meaning', 'is kobe beef worth it'],
    a: 'Kobe beef comes from Tajima-gyu cattle raised in Japan\'s Hyōgo Prefecture, slaughtered in Kobe. It must meet strict marbling scores (BMS 6+), carcass weight limits, and fat quality standards. Authentic Kobe is rarely exported; most "Kobe beef" sold internationally is Wagyu (a broader category) or mislabelled. The high marbling gives it a buttery texture and rich umami.',
    tags: ['food', 'japan']
  },
  {
    id: 'food-fermentation',
    q: ['what is fermentation', 'fermentation meaning', 'how does fermentation work'],
    a: 'Fermentation is a metabolic process where microorganisms (yeast, bacteria) convert sugars into acids, gases, or alcohol in the absence of oxygen. It preserves food, creates complex flavours, and can produce beneficial compounds. Examples: bread (yeast), yogurt (lactic bacteria), beer (yeast), sauerkraut (lactic bacteria), wine (yeast).',
    tags: ['food', 'science']
  },

  /* ------------------------------------------------------------------ */
  /* SPORTS                                                              */
  /* ------------------------------------------------------------------ */
  {
    id: 'sport-cricket',
    q: ['what is cricket', 'cricket rules', 'how does cricket work'],
    a: 'Cricket is a bat-and-ball sport played between two teams of 11 on a grass field with a 22-yard pitch. One team bats, trying to score runs; the other bowls and fields, trying to dismiss batters. Formats range from Test matches (up to 5 days) to T20 (about 3 hours). It is most popular in India, Australia, England, Pakistan, and the West Indies.',
    tags: ['sport']
  },
  {
    id: 'sport-formula1',
    q: ['what is formula 1', 'formula 1 rules', 'f1 racing'],
    a: 'Formula 1 is the highest class of single-seater auto racing, governed by the FIA. Teams design and build their own cars within strict technical regulations. A season consists of Grand Prix races held worldwide on purpose-built circuits and street tracks. Drivers compete for the World Championship; teams compete for the Constructors\' Championship. Lewis Hamilton and Michael Schumacher share the record of 7 drivers\' titles.',
    tags: ['sport', 'technology']
  },
  {
    id: 'sport-rugby',
    q: ['what is rugby', 'rugby rules', 'rugby vs football'],
    a: 'Rugby is a contact sport played with an oval ball. Two main codes exist: Rugby Union (15 players, continuous play) and Rugby League (13 players, set of six tackles). Points come from tries (5 in union, 4 in league), conversions, penalties, and drop goals. The Rugby World Cup is held every four years; New Zealand, South Africa, and England are traditional powers.',
    tags: ['sport']
  },
  {
    id: 'sport-tennis-grand-slam',
    q: ['what are the grand slams in tennis', 'tennis grand slams', 'four grand slams'],
    a: 'The four Grand Slam tournaments are the Australian Open (January, hard court, Melbourne), the French Open (May–June, clay, Paris), Wimbledon (June–July, grass, London), and the US Open (August–September, hard court, New York). Winning all four in a calendar year is a Grand Slam — achieved by only five players in singles.',
    tags: ['sport']
  },
  {
    id: 'sport-basketball',
    q: ['what is basketball', 'basketball rules', 'nba meaning'],
    a: 'Basketball is a team sport where two teams of five try to score by shooting a ball through the opponent\'s hoop (3.05 m high). A field goal inside the three-point line is worth 2 points, beyond it 3, and a free throw 1. The NBA (National Basketball Association) in North America is the world\'s premier league. The sport was invented by James Naismith in 1891 in Springfield, Massachusetts.',
    tags: ['sport']
  },
  {
    id: 'sport-tour-de-france',
    q: ['what is the tour de france', 'tour de france meaning'],
    a: 'The Tour de France is the most prestigious cycling stage race, held annually since 1903. It covers roughly 3,500 km over 21 stages in July, traversing France and sometimes neighbouring countries. Riders compete for the overall leader\'s yellow jersey (maillot jaune), plus classifications for sprinters (green), climbers (polka dot), and young riders (white).',
    tags: ['sport']
  },
  {
    id: 'sport-olympics-history',
    q: ['when did the olympics start', 'history of the olympics', 'ancient olympics'],
    a: 'The ancient Olympics began in 776 BCE at Olympia, Greece, and ran every four years for nearly 12 centuries until Roman Emperor Theodosius I banned them in 393 CE. The modern Olympics were revived by Pierre de Coubertin in 1896 in Athens. The first Games had 241 athletes from 14 nations; the 2024 Paris Games had over 10,000 from 206 nations.',
    tags: ['sport', 'history']
  },
  {
    id: 'sport-world-cup',
    q: ['what is the fifa world cup', 'when is the world cup', 'world cup history'],
    a: 'The FIFA World Cup is the most-watched sporting event on Earth, held every four years since 1930 (except 1942 and 1946). Brazil has won it five times, Germany and Italy four each. The 2022 tournament in Qatar was the first held in winter (November–December). The 2026 World Cup in the US, Canada, and Mexico will be the first with 48 teams.',
    tags: ['sport']
  },

  /* ------------------------------------------------------------------ */
  /* BRANDS & COMPANIES                                                  */
  /* ------------------------------------------------------------------ */
  {
    id: 'brand-apple',
    q: ['who founded apple', 'apple history', 'when was apple founded'],
    a: 'Apple Inc. was founded on 1 April 1976 by Steve Jobs, Steve Wozniak, and Ronald Wayne in a garage in Los Altos, California. The Apple I was a hand-built circuit board; the Apple II (1977) brought colour graphics and made the company. After near-bankruptcy in 1997 and Jobs\' return, the iMac, iPod, iPhone, and iPad made it the world\'s most valuable company.',
    tags: ['tech', 'brands']
  },
  {
    id: 'brand-tesla',
    q: ['who founded tesla', 'tesla history', 'when was tesla founded'],
    a: 'Tesla, Inc. was incorporated in 2003 by Martin Eberhard and Marc Tarpenning. Elon Musk joined as chairman and lead investor in the Series A round (2004) and later became CEO. The Roadster (2008) was the first production electric car with lithium-ion batteries to exceed 200 miles of range. The Model S (2012), Model 3 (2017), and Model Y (2020) made EVs mainstream.',
    tags: ['tech', 'brands']
  },
  {
    id: 'brand-google',
    q: ['who founded google', 'google history', 'when was google founded'],
    a: 'Google was founded in September 1998 by Larry Page and Sergey Brin while they were PhD students at Stanford. Their PageRank algorithm ranked web pages by the number and quality of links pointing to them, producing better search results than existing engines. The company restructured as Alphabet Inc. in 2015. Google processes roughly 8.5 billion searches per day.',
    tags: ['tech', 'brands']
  },
  {
    id: 'brand-nike',
    q: ['who founded nike', 'nike history', 'nike meaning'],
    a: 'Nike was founded in 1964 as Blue Ribbon Sports by Phil Knight and Bill Bowerman, a track coach at the University of Oregon. It became Nike, Inc. in 1978, named after the Greek goddess of victory. Bowerman\'s waffle-iron sole and the 1988 "Just Do It" campaign made it the world\'s largest sportswear company. The swoosh logo was designed by graphic design student Carolyn Davidson for $35.',
    tags: ['brands', 'sport']
  },
  {
    id: 'brand-starbucks',
    q: ['who founded starbucks', 'starbucks history'],
    a: 'Starbucks was founded in 1971 in Seattle by Jerry Baldwin, Zev Siegl, and Gordon Bowker as a coffee bean retailer. Howard Schultz joined in 1982, visited Milan espresso bars, and convinced the founders to serve drinks. After buying the company in 1987 he expanded it into a global chain popularising espresso-based drinks in countries with no café culture. It now has over 35,000 stores worldwide.',
    tags: ['brands', 'food']
  },

  /* ------------------------------------------------------------------ */
  /* GEOGRAPHY — MORE COUNTRIES & CITIES                                 */
  /* ------------------------------------------------------------------ */
  {
    id: 'geo-south-korea-capital',
    q: ['capital of south korea', 'what is the capital of south korea', 'seoul capital'],
    a: 'Seoul, officially the Seoul Special City, is the capital of South Korea. With roughly 10 million people in the city proper and 25 million in the greater metropolitan area, it is one of the world\'s largest cities. It sits on the Han River in northwestern South Korea.',
    tags: ['geography']
  },
  {
    id: 'geo-mexico-capital',
    q: ['capital of mexico', 'what is the capital of mexico'],
    a: 'Mexico City (Ciudad de México), built on the ruins of the Aztec capital Tenochtitlan. At over 21 million in the metro area, it is the largest city in the Western Hemisphere and one of the highest major cities at 2,240 m elevation.',
    tags: ['geography']
  },
  {
    id: 'geo-thailand-capital',
    q: ['capital of thailand', 'what is the capital of thailand', 'bangkok capital'],
    a: 'Bangkok (Krung Thep Maha Nakhon), on the Chao Phraya River. Its ceremonial Thai name is the longest place name in the world. With about 10 million people, it is Thailand\'s political, economic, and cultural centre.',
    tags: ['geography']
  },
  {
    id: 'geo-kenya-capital',
    q: ['capital of kenya', 'what is the capital of kenya'],
    a: 'Nairobi, founded in 1899 as a rail depot during construction of the Uganda Railway. It became capital of British East Africa in 1907 and independent Kenya\'s capital in 1963. The Nairobi National Park, unique among world capitals, sits within the city limits.',
    tags: ['geography']
  },
  {
    id: 'geo-turkey-capital',
    q: ['capital of turkey', 'capital of türkiye', 'what is the capital of turkey'],
    a: 'Ankara, not Istanbul. Ankara became the capital in 1923 when Mustafa Kemal Atatürk founded the Republic of Turkey, choosing it over the Ottoman capital Istanbul for its central location and symbolic break with the empire.',
    tags: ['geography']
  },
  {
    id: 'geo-peru-capital',
    q: ['capital of peru', 'what is the capital of peru'],
    a: 'Lima, on the Pacific coast, founded by Francisco Pizarro in 1535 as the capital of the Spanish Viceroyalty of Peru. It is the country\'s political, cultural, and economic centre, with about 10 million in the metro area.',
    tags: ['geography']
  },
  {
    id: 'geo-argentina-capital',
    q: ['capital of argentina', 'what is the capital of argentina'],
    a: 'Buenos Aires, on the Río de la Plata. The "Paris of South America" is known for tango, wide boulevards, and a European architectural heritage. The city is an autonomous federal district; the metro area has about 15 million people.',
    tags: ['geography']
  },
  {
    id: 'geo-vietnam-capital',
    q: ['capital of vietnam', 'what is the capital of vietnam'],
    a: 'Hanoi, in the north on the Red River, has been Vietnam\'s capital for most of its history. The Old Quarter\'s narrow streets date to the 11th century. Ho Chi Minh City (Saigon) is the largest city but not the capital.',
    tags: ['geography']
  },
  {
    id: 'geo-nigeria-capital',
    q: ['capital of nigeria', 'what is the capital of nigeria'],
    a: 'Abuja, a planned city that replaced Lagos as capital in 1991, chosen for its central location in a country divided between a Muslim north and Christian south. Lagos remains the largest city and economic hub.',
    tags: ['geography']
  },
  {
    id: 'geo-philippines-capital',
    q: ['capital of philippines', 'what is the capital of philippines'],
    a: 'Manila, on the island of Luzon. The Manila metropolitan area (Metro Manila) includes Quezon City and has about 14 million people, making it one of the most densely populated urban areas in the world.',
    tags: ['geography']
  },
  {
    id: 'geo-portugal-capital',
    q: ['capital of portugal', 'what is the capital of portugal'],
    a: 'Lisbon (Lisboa), on the Tagus River near the Atlantic coast. Western Europe\'s oldest capital city after Athens, it was devastated by a massive earthquake in 1755 and rebuilt on a grid plan by the Marquis of Pombal.',
    tags: ['geography']
  },
  {
    id: 'geo-greece-capital',
    q: ['capital of greece', 'what is the capital of greece'],
    a: 'Athens, one of the world\'s oldest cities with recorded history spanning 3,400 years. The Acropolis and Parthenon date to the 5th century BCE, when Athens was the birthplace of democracy, Western philosophy, and theatre.',
    tags: ['geography']
  },
  {
    id: 'geo-nz-capital',
    q: ['capital of new zealand', 'what is the capital of new zealand'],
    a: 'Wellington, at the south-western tip of the North Island, replaced Auckland as capital in 1865 for its more central location. It is one of the windiest cities in the world and has a compact, walkable downtown.',
    tags: ['geography']
  },

  /* ------------------------------------------------------------------ */
  /* SCIENCE & NATURE                                                    */
  /* ------------------------------------------------------------------ */
  {
    id: 'sci-neutron-star',
    q: ['what is a neutron star', 'neutron star meaning'],
    a: 'A neutron star is the collapsed core of a massive star after a supernova — a city-sized ball (about 20 km diameter) so dense that a teaspoon weighs about 6 billion tonnes. They spin rapidly (some hundreds of times per second) and have magnetic fields trillions of times Earth\'s. Those that emit beams of radiation are called pulsars.',
    tags: ['science', 'astronomy']
  },
  {
    id: 'sci-dark-matter',
    q: ['what is dark matter', 'dark matter meaning', 'does dark matter exist'],
    a: 'Dark matter is a hypothetical form of matter that does not emit, absorb, or reflect light, making it invisible to telescopes. It is inferred from its gravitational effects on visible matter — galaxies rotate too fast for the matter we can see. It is estimated to make up about 27% of the universe, but its nature remains unknown despite decades of experiments.',
    tags: ['science', 'astronomy']
  },
  {
    id: 'sci-dark-energy',
    q: ['what is dark energy', 'dark energy meaning'],
    a: 'Dark energy is the name given to whatever is causing the expansion of the universe to accelerate. Discovered in 1998 through observations of distant supernovae, it makes up roughly 68% of the universe. Its nature is one of the biggest open questions in physics — it could be a property of space itself (the cosmological constant) or something more exotic.',
    tags: ['science', 'astronomy']
  },
  {
    id: 'sci-crispr',
    q: ['what is crispr', 'crispr meaning', 'crispr gene editing'],
    a: 'CRISPR-Cas9 is a molecular tool that can cut DNA at a specific location, allowing genes to be deleted, inserted, or replaced. Adapted from a bacterial immune system, it was developed as a gene-editing tool by Jennifer Doudna and Emmanuelle Charpentier (Nobel Prize 2020). It is cheaper, faster, and more precise than previous methods, with applications from disease treatment to agriculture.',
    tags: ['science', 'biology', 'tech']
  },
  {
    id: 'sci-mrna',
    q: ['what is mrna', 'mrna vaccine', 'how do mrna vaccines work'],
    a: 'mRNA (messenger ribonucleic acid) carries genetic instructions from DNA to the cell\'s protein-making machinery. mRNA vaccines deliver synthetic mRNA that instructs cells to produce a viral protein (e.g., the spike protein of SARS-CoV-2), training the immune system without using the actual virus. The Pfizer-BioNTech and Moderna COVID-19 vaccines were the first approved mRNA vaccines.',
    tags: ['science', 'health']
  },
  {
    id: 'sci-gut-brain',
    q: ['gut brain connection', 'gut brain axis', 'does gut health affect brain'],
    a: 'The gut-brain axis is a bidirectional communication network linking the enteric nervous system (gut) with the central nervous system. The vagus nerve, immune signalling, and gut microbiome metabolites all influence mood, cognition, and stress response. About 95% of serotonin is produced in the gut. Research links gut microbiome diversity to mental health, though clinical applications are still emerging.',
    tags: ['science', 'health', 'biology']
  },
  {
    id: 'sci-plastic-pollution',
    q: ['what is plastic pollution', 'how much plastic is in the ocean', 'plastic in ocean'],
    a: 'An estimated 8–12 million tonnes of plastic enter the ocean each year, with about 150 million tonnes already circulating. Microplastics (fragments under 5 mm) have been found in human blood, placenta, breast milk, and the deepest ocean trenches. Only about 9% of all plastic ever produced has been recycled. The Great Pacific Garbage Patch is a concentration zone, not a solid island.',
    tags: ['science', 'nature', 'environment']
  },
  {
    id: 'sci-renewable-energy',
    q: ['what is renewable energy', 'types of renewable energy', 'solar vs wind energy'],
    a: 'Renewable energy comes from sources that replenish naturally: solar (photovoltaic panels), wind (turbines), hydroelectric (dams), geothermal (Earth\'s heat), and biomass (organic matter). Solar and wind are now the cheapest new electricity sources in most of the world. The main challenge is intermittency — the sun does not always shine and the wind does not always blow — requiring storage or backup.',
    tags: ['science', 'environment', 'tech']
  },
  {
    id: 'sci-carbon-capture',
    q: ['what is carbon capture', 'carbon capture meaning', 'does carbon capture work'],
    a: 'Carbon capture and storage (CCS) removes CO₂ from industrial emissions or directly from the atmosphere (DAC — direct air capture) and stores it underground. Current technology works but is expensive ($250–600/tonne for DAC) and scales slowly. The world emits about 37 billion tonnes of CO₂ per year; current CCS capacity captures about 45 million tonnes — roughly 0.1%.',
    tags: ['science', 'environment']
  },
  {
    id: 'sci-permafrost',
    q: ['what is permafrost', 'permafrost thawing', 'permafrost climate'],
    a: 'Permafrost is ground that stays frozen for at least two consecutive years, found across Siberia, Alaska, Canada, and the Arctic. It contains an estimated 1,500 billion tonnes of carbon — twice what is in the atmosphere. As it thaws from warming temperatures, it releases methane and CO₂, potentially creating a feedback loop that accelerates climate change.',
    tags: ['science', 'nature', 'environment']
  },
  {
    id: 'sci-electron',
    q: ['what is an electron', 'define electron'],
    a: 'An electron is a subatomic particle with a negative charge, found orbiting the nucleus of an atom. It is about 1/1836th the mass of a proton. Electrons are responsible for chemical bonding, electricity, and magnetism. The flow of electrons through a conductor is electric current.',
    tags: ['science', 'physics']
  },
  {
    id: 'sci-proton',
    q: ['what is a proton', 'define proton'],
    a: 'A proton is a subatomic particle in the nucleus of an atom with a positive charge equal in magnitude to the electron\'s negative charge. The number of protons defines the element (hydrogen has 1, carbon has 6). Protons are made of two up quarks and one down quark, bound by the strong force.',
    tags: ['science', 'physics']
  },

  /* ------------------------------------------------------------------ */
  /* TECHNOLOGY                                                          */
  /* ------------------------------------------------------------------ */
  {
    id: 'tech-5g',
    q: ['what is 5g', '5g meaning', '5g vs 4g'],
    a: '5G is the fifth generation of mobile network technology, offering peak speeds up to 10 Gbps (10–100× faster than 4G), lower latency (~1 ms), and the ability to connect many more devices per cell tower. It uses higher-frequency radio waves (including millimetre wave) alongside traditional bands. Rollout has been uneven; mmWave is fast but has very short range.',
    tags: ['tech']
  },
  {
    id: 'tech-quantum-computing',
    q: ['what is quantum computing', 'quantum computer meaning', 'how do quantum computers work'],
    a: 'Quantum computers use qubits instead of classical bits. A qubit can be in a superposition of 0 and 1 simultaneously, and qubits can be entangled — measuring one instantly affects the other. This lets certain algorithms (factoring, simulation) run exponentially faster than classical machines. Current quantum computers are noisy and small (100–1,000 qubits); practical, error-corrected machines are years away.',
    tags: ['tech', 'science']
  },
  {
    id: 'tech-ev',
    q: ['what is an electric vehicle', 'ev meaning', 'how do electric cars work'],
    a: 'An electric vehicle (EV) uses one or more electric motors powered by a battery pack, charged from the grid. No internal combustion engine, no tailpipe emissions. Modern EVs typically use lithium-ion batteries with ranges of 250–400 miles. Charging times vary: DC fast charging (150–350 kW) can add 200 miles in 20–30 minutes; home charging (7–11 kW) takes overnight.',
    tags: ['tech', 'environment']
  },
  {
    id: 'tech-self-driving',
    q: ['what is self driving', 'autonomous vehicles', 'how do self driving cars work'],
    a: 'Self-driving cars use sensors (cameras, LiDAR, radar) and AI to perceive their environment and navigate without human input. The SAE defines six levels (0–5); most current systems are Level 2 (driver assists like Tesla Autopilot) or Level 3 (conditional automation in limited areas). Full Level 5 autonomy — any road, any weather, no human — does not yet exist commercially.',
    tags: ['tech']
  },
  {
    id: 'tech-cybersecurity',
    q: ['what is cybersecurity', 'cybersecurity meaning'],
    a: 'Cybersecurity is the practice of protecting systems, networks, and data from digital attacks, unauthorised access, and damage. It covers network security, application security, information security, disaster recovery, and end-user education. The field grows as everything connects to the internet; global cybercrime costs are estimated at $8–10 trillion per year.',
    tags: ['tech']
  },
  {
    id: 'tech-wifi',
    q: ['what is wifi', 'wifi meaning', 'how does wifi work'],
    a: 'Wi-Fi is a wireless networking technology using radio waves (2.4 GHz and 5 GHz bands, with 6 GHz added in Wi-Fi 6E) to connect devices to a local network and the internet. The name is a trademark of the Wi-Fi Alliance, not an abbreviation of "wireless fidelity" — that is a common misconception. Wi-Fi 7 (802.11be) offers theoretical speeds up to 46 Gbps.',
    tags: ['tech']
  },
  {
    id: 'tech-vpn',
    q: ['what is a vpn', 'vpn meaning', 'how does a vpn work'],
    a: 'A VPN (Virtual Private Network) creates an encrypted tunnel between your device and a VPN server, hiding your IP address and encrypting your internet traffic. It protects data on public Wi-Fi, masks your location, and can bypass geographic content restrictions. It does not make you anonymous — the VPN provider can still see your traffic unless combined with other privacy measures.',
    tags: ['tech']
  },

  /* ------------------------------------------------------------------ */
  /* PSYCHOLOGY & MENTAL HEALTH                                          */
  /* ------------------------------------------------------------------ */
  {
    id: 'psych-burnout',
    q: ['what is burnout', 'burnout meaning', 'how to deal with burnout'],
    a: 'Burnout is chronic workplace stress that has not been successfully managed, characterised by exhaustion, cynicism about work, and reduced professional efficacy. The WHO recognises it as an occupational phenomenon, not a medical condition. Recovery requires addressing workload, autonomy, and reward — not just relaxation techniques.',
    tags: ['psychology', 'health']
  },
  {
    id: 'psych-imposter-syndrome',
    q: ['what is imposter syndrome', 'imposter syndrome meaning'],
    a: 'Imposter syndrome is the persistent feeling of being a fraud despite evidence of competence. First described by Pauline Clance and Suzanne Imes in 1978, it affects an estimated 70% of people at some point. It is not a psychiatric diagnosis but a pattern of thinking — attributing success to luck rather than ability and fearing exposure.',
    tags: ['psychology']
  },
  {
    id: 'psych-cognitive-distortions',
    q: ['what are cognitive distortions', 'cognitive distortions examples'],
    a: 'Cognitive distortions are habitual ways of thinking that are inaccurate and often negative, identified in cognitive behavioural therapy (CBT). Common types: all-or-nothing thinking, catastrophising, mind reading, personalisation, and overgeneralisation. Recognising them is the first step to challenging them — CBT treats them as habits that can be unlearned.',
    tags: ['psychology']
  },
  {
    id: 'psych-growth-mindset',
    q: ['what is growth mindset', 'growth vs fixed mindset', 'carol dweck'],
    a: 'Growth mindset, coined by psychologist Carol Dweck, is the belief that abilities can be developed through effort, learning, and persistence — as opposed to a fixed mindset that treats talent as innate. Research shows that praising effort (not ability) encourages resilience. However, the effect sizes in replication studies are smaller than originally claimed, and "just try harder" is not a substitute for good teaching.',
    tags: ['psychology', 'education']
  },
  {
    id: 'psych-trauma',
    q: ['what is trauma', 'trauma meaning', 'ptsd meaning'],
    a: 'Trauma is the emotional response to a deeply distressing event — accident, abuse, war, natural disaster. PTSD (Post-Traumatic Stress Disorder) is when the response persists: flashbacks, nightmares, hypervigilance, and avoidance. Not everyone who experiences trauma develops PTSD. Evidence-based treatments include CBT, EMDR, and medication.',
    tags: ['psychology', 'health']
  },
  {
    id: 'psych-dopamine',
    q: ['what is dopamine', 'dopamine meaning', 'dopamine and motivation'],
    a: 'Dopamine is a neurotransmitter associated with motivation, reward, and pleasure — but more accurately with wanting than liking. It drives seeking behaviour: the anticipation of reward, not the reward itself. Surges of dopamine from social media, gambling, or drugs can desensitise the system, making everyday pleasures feel dull by comparison.',
    tags: ['science', 'psychology']
  },

  /* ------------------------------------------------------------------ */
  /* ECONOMY & BUSINESS                                                  */
  /* ------------------------------------------------------------------ */
  {
    id: 'econ-recession',
    q: ['what is a recession', 'recession meaning', 'how is recession defined'],
    a: 'A recession is a significant decline in economic activity lasting more than a few months, typically defined as two consecutive quarters of negative GDP growth. In the US the official determination is made by the NBER\'s Business Cycle Dating Committee, which considers employment, income, spending, and industrial production — not just GDP alone.',
    tags: ['economy']
  },
  {
    id: 'econ-crypto',
    q: ['what is cryptocurrency', 'what is bitcoin', 'how does crypto work'],
    a: 'Cryptocurrency is digital money that uses cryptography for security and operates on a decentralised network (blockchain) without a central bank. Bitcoin, created in 2009 by the pseudonymous Satoshi Nakamoto, was the first. It uses proof-of-work mining; Ethereum moved to proof-of-stake in 2022, using ~99.95% less energy. Thousands of cryptocurrencies exist; most have no practical use.',
    tags: ['tech', 'economy']
  },
  {
    id: 'econ-ai-jobs',
    q: ['will ai replace jobs', 'ai and employment', 'ai job impact'],
    a: 'AI is more likely to change jobs than eliminate them wholesale. Tasks that are routine, pattern-based, and text-heavy (data entry, basic writing, customer service scripts) are most exposed. Jobs requiring physical dexterity, emotional intelligence, or complex real-world judgement are harder to automate. Historically, technology has created more jobs than it destroyed, but the transition is painful and uneven.',
    tags: ['tech', 'economy']
  },
  {
    id: 'econ-startup',
    q: ['what is a startup', 'startup meaning', 'how do startups work'],
    a: 'A startup is a company designed to grow fast, typically building a scalable technology product. Unlike a small business (which aims for steady profit), a startup prioritises rapid user/revenue growth, often burning cash to capture market share before competitors. Funding comes from angel investors and venture capital in exchange for equity. Most fail — about 90% of venture-backed startups do not return investor capital.',
    tags: ['economy', 'tech']
  },

  /* ------------------------------------------------------------------ */
  /* EVERYDAY LIFE & PRACTICAL                                           */
  /* ------------------------------------------------------------------ */
  {
    id: 'life-how-to-file-taxes',
    q: ['how to file taxes', 'filing taxes basics'],
    a: 'Gather income documents (W-2, 1099 forms), decide between standard deduction and itemising, then file electronically (IRS Free File for incomes under $79k, or paid software like TurboTax). Deadlines vary by country — in the US it is usually April 15. If you owe money, pay by the deadline to avoid penalties and interest even if you file an extension.',
    tags: ['practical', 'economy']
  },
  {
    id: 'life-how-to-change-tire',
    q: ['how to change a tire', 'changing a flat tire', 'flat tire steps'],
    a: 'Pull over safely on level ground, engage the parking brake, and place wheel chocks. Loosen lug nuts slightly, jack up the car at the designated point, remove the nuts and flat tire, mount the spare, hand-tighten nuts in a star pattern, lower the car, then fully tighten. Drive to a tyre shop — spares are temporary, rated for ~80 km and usually under 80 km/h.',
    tags: ['practical']
  },
  {
    id: 'life-cpr-basics',
    q: ['how to do cpr', 'cpr steps', 'cpr on adults'],
    a: 'Check responsiveness and call emergency services. Place the heel of one hand on the centre of the chest (between nipples), lock both hands, and push hard (5–6 cm deep) and fast (100–120 compressions per minute). If trained, give 2 rescue breaths every 30 compressions. Use an AED if available. Push hard, push fast, and don\'t stop until help arrives.',
    tags: ['health', 'practical']
  },
  {
    id: 'life-credit-score',
    q: ['what is a credit score', 'credit score meaning', 'how to improve credit score'],
    a: 'A credit score is a number (typically 300–850) that estimates how likely you are to repay debt. It is based on payment history (35%), amounts owed (30%), length of history (15%), new credit (10%), and credit mix (10%). To improve it: pay bills on time, keep credit card balances below 30% of limits, and avoid opening many new accounts at once.',
    tags: ['economy', 'practical']
  },
  {
    id: 'life-how-to-cook-rice',
    q: ['how to cook rice', 'cooking rice', 'rice to water ratio'],
    a: 'For long-grain white rice: use 1 part rice to 1.5–2 parts water. Bring to a boil, reduce to low heat, cover tightly, and cook 15–18 minutes without lifting the lid. Remove from heat and let stand 5 minutes, then fluff with a fork. For brown rice, use 2.5 parts water and cook 40–45 minutes. Rinsing rice before cooking removes excess starch.',
    tags: ['food', 'practical']
  },
  {
    id: 'life-negotiation-tips',
    q: ['how to negotiate salary', 'negotiation tips', 'salary negotiation'],
    a: 'Research the market rate (Glassdoor, Levels.fyi, industry reports). State your case with data, not need. Anchor slightly above your target. Negotiate the whole package — salary, bonus, equity, vacation, remote days, start date. Say "I\'d like to find a number that works for both of us" rather than giving ultimatums. Silence is a tool — after stating your ask, wait.',
    tags: ['practical', 'psychology']
  },

  /* ------------------------------------------------------------------ */
  /* CULTURE & ARTS                                                      */
  /* ------------------------------------------------------------------ */
  {
    id: 'culture-afrobeats',
    q: ['what is afrobeats', 'afrobeats music', 'afrobeats vs afrobeat'],
    a: 'Afrobeats (with an "s") is a contemporary West African pop genre blending Nigerian and Ghanaian sounds with hip-hop, dancehall, and electronic music. Artists like Burna Boy, Wizkid, and Tems have made it globally dominant. It is distinct from Afrobeat (no "s"), which is Fela Kuti\'s 1970s Nigerian genre combining jazz, funk, and highlife with political lyrics.',
    tags: ['culture', 'music']
  },
  {
    id: 'culture-k-pop',
    q: ['what is k-pop', 'k-pop meaning', 'korean pop music'],
    a: 'K-pop is South Korean popular music, characterised by polished production, synchronised choreography, and a training system where trainees spend years before debuting. BTS, BLACKPINK, and EXE are among the biggest acts. The genre\'s global spread was enabled by social media, YouTube, and dedicated fandoms that organise streaming and voting campaigns.',
    tags: ['culture', 'music']
  },
  {
    id: 'culture-ai-art',
    q: ['what is ai art', 'ai generated art', 'is ai art real art'],
    a: 'AI art uses machine learning models (diffusion models, GANs) to generate images from text prompts or other inputs. Tools like Midjourney, DALL-E, and Stable Diffusion can produce convincing images in seconds. The debate: is it creativity or sophisticated pattern-matching? Copyright remains unsettled — in most jurisdictions, purely AI-generated works cannot be copyrighted, but human-directed works using AI tools may be.',
    tags: ['culture', 'tech']
  },
  {
    id: 'culture-tarot',
    q: ['what is tarot', 'tarot cards meaning', 'how does tarot work'],
    a: 'Tarot is a deck of 78 cards used since the 15th century, originally for games and later for divination. The Major Arcana (22 cards) represent archetypal themes (The Fool, Death, The Tower); the Minor Arcana (56 cards) are divided into four suits. Readings use card positions and spreads to prompt reflection — whether they "work" depends on whether you see them as psychological tools or supernatural ones.',
    tags: ['culture', 'psychology']
  },

  /* ------------------------------------------------------------------ */
  /* MORE HEALTH                                                         */
  /* ------------------------------------------------------------------ */
  {
    id: 'health-intermittent-fasting',
    q: ['what is intermittent fasting', 'intermittent fasting meaning', 'does fasting work'],
    a: 'Intermittent fasting (IF) is an eating pattern that cycles between periods of eating and fasting. The most common method is 16:8 (16 hours fasting, 8 hours eating window). Research shows benefits for weight loss (primarily from eating less overall) and some metabolic markers, but it is not clearly superior to simple calorie restriction. It is not appropriate for everyone, especially those with eating disorders.',
    tags: ['health']
  },
  {
    id: 'health-probiotics',
    q: ['what are probiotics', 'probiotics meaning', 'do probiotics work'],
    a: 'Probiotics are live microorganisms intended to confer health benefits when consumed. Found in yogurt, kefir, kimchi, and supplements. Evidence supports specific strains for specific conditions (e.g., certain Lactobacillus strains for antibiotic-associated diarrhoea), but many commercial products make broad claims unsupported by research. The gut microbiome is individual — what works for one person may not work for another.',
    tags: ['health']
  },
  {
    id: 'health-stretching',
    q: ['is stretching important', 'does stretching prevent injury', 'types of stretching'],
    a: 'Static stretching (holding a position 15–60 s) improves flexibility but may briefly reduce power if done before exercise. Dynamic stretching (controlled movements through range of motion) is better as a warm-up. Stretching alone does not reliably prevent injury — strength, conditioning, and load management matter more. It does help maintain range of motion, especially with age.',
    tags: ['health']
  },

  /* ------------------------------------------------------------------ */
  /* SPACE                                                               */
  /* ------------------------------------------------------------------ */
  {
    id: 'space-iss',
    q: ['what is the iss', 'international space station', 'how big is the iss'],
    a: 'The International Space Station is a modular space station in low Earth orbit (about 408 km up), a collaboration among NASA, Roscosmos, ESA, JAXA, and CSA. It has been continuously crewed since November 2000. It is roughly the size of a football field (109 m long), orbits Earth every 90 minutes at 28,000 km/h, and is the third-brightest object in the night sky. It is planned for deorbiting around 2030.',
    tags: ['science', 'space']
  },
  {
    id: 'space-mars',
    q: ['can we live on mars', 'mars colonization', 'when will we go to mars'],
    a: 'Mars has a thin atmosphere (95% CO₂), average temperature of −60 °C, no liquid surface water, and radiation levels far above Earth\'s. Living there would require pressurised habitats, radiation shielding, food production, and water extraction from ice or soil. NASA\'s Artemis programme aims for a crewed lunar presence as a stepping stone; SpaceX\'s Starship is being designed for Mars transit. A crewed landing is likely no earlier than the late 2030s.',
    tags: ['science', 'space']
  },
  {
    id: 'space-exoplanet',
    q: ['what is an exoplanet', 'exoplanet meaning', 'how many exoplanets'],
    a: 'An exoplanet is a planet orbiting a star other than our Sun. The first confirmed detection was in 1992 (pulsar planets) and 1995 (a sun-like star, 51 Pegasi b — Nobel Prize 2019). NASA\'s Kepler mission found thousands. Over 5,500 confirmed exoplanets exist, with estimates that most stars host at least one. Some are in the "habitable zone" where liquid water could exist.',
    tags: ['science', 'space']
  },

  /* ------------------------------------------------------------------ */
  /* LAW & RIGHTS                                                        */
  /* ------------------------------------------------------------------ */
  {
    id: 'law-copyright',
    q: ['what is copyright', 'copyright meaning', 'how does copyright work'],
    a: 'Copyright is the legal right of a creator to control reproduction, distribution, and adaptation of their original work. It arises automatically upon creation (no registration required in most countries) and typically lasts the creator\'s life plus 50–70 years. Fair use / fair dealing allows limited use for criticism, education, and parody. It does not protect ideas — only their specific expression.',
    tags: ['law', 'tech']
  },
  {
    id: 'law-fair-use',
    q: ['what is fair use', 'fair use meaning', 'fair use vs fair dealing'],
    a: 'Fair use (US) / fair dealing (UK, Canada, Australia) is a legal doctrine allowing limited use of copyrighted material without permission. In the US, four factors are weighed: purpose of use, nature of the work, amount used, and effect on the market. There is no bright-line rule — each case is fact-specific. Parody, criticism, commentary, and education are common protected uses.',
    tags: ['law']
  },

  /* ------------------------------------------------------------------ */
  /* LANGUAGE — MORE                                                     */
  /* ------------------------------------------------------------------ */
  {
    id: 'word-gaslighting',
    q: ['what is gaslighting', 'gaslighting meaning', 'define gaslighting'],
    a: 'Gaslighting is a form of psychological manipulation where someone makes another person question their own memory, perception, or sanity. Named after the 1944 film Gaslight, it involves persistent denial, contradiction, and misdirection. It occurs in personal relationships, workplaces, and politics. The term has become popular but is sometimes overused to describe any disagreement.',
    tags: ['psychology', 'language']
  },
  {
    id: 'word-neurodivergent',
    q: ['what is neurodivergent', 'neurodivergent meaning', 'neurodivergent vs neurotypical'],
    a: 'Neurodivergent describes people whose brain function differs from typical patterns — including ADHD, autism, dyslexia, and others. The term, coined by sociologist Judy Singer in 1998, frames these differences as natural human variation rather than deficits. Neurotypical is the counterpart. The neurodiversity movement advocates for acceptance and accommodation rather than cure.',
    tags: ['psychology', 'language']
  },
  {
    id: 'word-parasocial',
    q: ['what is a parasocial relationship', 'parasocial meaning', 'parasocial relationship'],
    a: 'A parasocial relationship is a one-sided emotional bond with a media figure — a celebrity, streamer, or influencer — who does not know you exist. Coined by Horton and Wohl in 1956, the concept describes how media creates an illusion of intimacy. Social media intensifies it through direct interaction (comments, DMs) that feels personal but is usually not.',
    tags: ['psychology', 'culture']
  },
  {
    id: 'word-aesthetic-life',
    q: ['what does aesthetic mean on social media', 'aesthetic meaning gen z'],
    a: 'On social media, "aesthetic" (noun) refers to a cohesive visual style or vibe — dark academia, cottagecore, clean girl. It is both a personal brand and a cultural mood, curated through colour palettes, clothing, room decor, and music. The word shifted from adjective ("pleasing to look at") to noun ("a curated look") in the 2010s internet.',
    tags: ['culture', 'language']
  },

  /* ------------------------------------------------------------------ */
  /* GEOGRAPHY — NATURAL WONDERS                                        */
  /* ------------------------------------------------------------------ */
  {
    id: 'geo-grand-canyon',
    q: ['what is the grand canyon', 'grand canyon facts', 'how old is the grand canyon'],
    a: 'The Grand Canyon is a steep-sided gorge carved by the Colorado River in Arizona, USA. It is 446 km long, up to 29 km wide, and over 1,600 m deep. The exposed rock layers span nearly 2 billion years of Earth\'s geological history. The canyon itself is about 5–6 million years old, though some sections may be older. It became a national park in 1919.',
    tags: ['geography', 'nature']
  },
  {
    id: 'geo-great-barrier-reef',
    q: ['what is the great barrier reef', 'great barrier reef facts'],
    a: 'The Great Barrier Reef, off Queensland, Australia, is the world\'s largest coral reef system — 2,300 km long with over 2,900 individual reefs and 900 islands. It is the only living structure visible from space. It has lost about half its coral cover since 1995, mainly from mass bleaching events driven by warming ocean temperatures. UNESCO has considered listing it as "in danger".',
    tags: ['geography', 'nature', 'environment']
  },
  {
    id: 'geo-amazon-rainforest',
    q: ['what is the amazon rainforest', 'amazon rainforest facts', 'how big is the amazon'],
    a: 'The Amazon rainforest covers about 5.5 million km² across nine South American countries, mostly in Brazil. It contains 10% of all known species, produces about 6% of the world\'s oxygen (less than often claimed), and stores an estimated 150–200 billion tonnes of carbon. Deforestation — mainly for cattle ranching and soy — has destroyed about 17% of the original forest.',
    tags: ['geography', 'nature', 'environment']
  },

  /* ------------------------------------------------------------------ */
  /* MODERN CULTURE                                                      */
  /* ------------------------------------------------------------------ */
  {
    id: 'culture-streaming-wars',
    q: ['what are the streaming wars', 'streaming services comparison'],
    a: 'The streaming wars refer to the competition among video-on-demand platforms — Netflix, Disney+, Amazon Prime Video, HBO Max (now Max), Apple TV+, and others — for subscribers. Netflix pioneered streaming in 2007; by 2024 most major studios had launched their own service. The market has consolidated somewhat, with ad-supported tiers becoming common as subscriber growth plateaued.',
    tags: ['culture', 'tech']
  },
  {
    id: 'culture-podcast',
    q: ['what is a podcast', 'podcast meaning', 'history of podcasts'],
    a: 'A podcast is a digital audio (or video) programme available for streaming or download. The term was coined in 2004 from "iPod" and "broadcast." Apple\'s inclusion of podcasts in iTunes (2005) popularised the format. Serial (2014) brought podcasts mainstream. As of 2024 there are over 4 million podcasts and 500 million listeners worldwide.',
    tags: ['culture', 'tech']
  },
  {
    id: 'culture-influencer',
    q: ['what is an influencer', 'influencer meaning', 'how do influencers make money'],
    a: 'An influencer is a person with a social media following large enough to affect others\' purchasing decisions. Revenue comes from brand partnerships (sponsored posts), affiliate links, ad revenue (YouTube), merchandise, and platform creator funds. The influencer marketing industry is worth about $21 billion globally. Micro-influencers (10k–100k followers) often have higher engagement rates than mega-influencers.',
    tags: ['culture', 'economy']
  },

  /* ------------------------------------------------------------------ */
  /* MISC / CATCH-ALL                                                    */
  /* ------------------------------------------------------------------ */
  {
    id: 'gen-em-dash',
    q: ['what is an em dash', 'em dash vs en dash', 'when to use em dash'],
    a: 'An em dash (—) is the longest dash, used to set off a phrase — like this — for emphasis, interruption, or a sharp break in thought. An en dash (–) is shorter and connects ranges (pages 10–20, 2020–2024). A hyphen (-) joins compounds (well-known). In informal writing the em dash is overused; in formal writing it is a strong tool.',
    tags: ['language']
  },
  {
    id: 'gen-trolley-problem',
    q: ['what is the trolley problem', 'trolley problem meaning'],
    a: 'The trolley problem is a thought experiment: a trolley is about to kill five people on the track; you can pull a switch to divert it, killing one person instead. Do you? Most say yes (utilitarian: save more lives). The variant — push a large person off a bridge to stop the trolley — produces a different intuition for most people, which is the point: moral reasoning is not purely logical.',
    tags: ['philosophy', 'psychology']
  },
  {
    id: 'gen-confirmation-bias',
    q: ['what is confirmation bias', 'confirmation bias meaning', 'confirmation bias examples'],
    a: 'Confirmation bias is the tendency to seek, interpret, and remember information that confirms existing beliefs while ignoring contradictory evidence. It affects medical diagnosis, jury decisions, scientific research, and political opinions. It is strongest for deeply held beliefs and emotionally charged topics. The antidote is not willpower but structured methods: seek disconfirming evidence, use blind evaluation, and argue the other side.',
    tags: ['psychology', 'philosophy']
  },
  {
    id: 'gen-dunning-kruger',
    q: ['what is the dunning kruger effect', 'dunning kruger meaning'],
    a: 'The Dunning-Kruger effect is a cognitive bias where people with low ability in a domain overestimate their competence, while experts tend to underestimate theirs. First described by psychologists David Dunning and Justin Kruger in 1999. The original study has been questioned methodologically, but the basic observation — that ignorance is invisible to itself — remains widely accepted.',
    tags: ['psychology', 'philosophy']
  },
  {
    id: 'gen-survivorship-bias',
    q: ['what is survivorship bias', 'survivorship bias meaning', 'survivorship bias examples'],
    a: 'Survivorship bias is the logical error of focusing on things that passed a selection process and ignoring those that did not, leading to false conclusions. Example: studying only successful entrepreneurs and concluding that dropping out of college leads to success, while ignoring the far larger number who dropped out and failed. The name comes from WWII aircraft armour studies by Abraham Wald.',
    tags: ['psychology', 'philosophy']
  },
  {
    id: 'gen-sunk-cost',
    q: ['what is the sunk cost fallacy', 'sunk cost meaning', 'sunk cost fallacy examples'],
    a: 'The sunk cost fallacy is continuing an endeavour because of previously invested resources (time, money, effort) rather than future value. "I\'ve already watched 6 episodes of this bad show, so I should finish it." Rational decision-making ignores sunk costs and asks: given where I am now, what is the best next step? The more you have invested, the harder it is to walk away — which is exactly the trap.',
    tags: ['psychology', 'economy', 'philosophy']
  },
  {
    id: 'gen-scam-types',
    q: ['what are common scams', 'how to spot a scam', 'phishing meaning'],
    a: 'Common scams: phishing (fake emails/texts that impersonate trusted organisations to steal credentials), romance scams (fake online relationships leading to money requests), investment scams (guaranteed high returns), tech support scams (fake virus warnings), and advance-fee fraud (money upfront for a larger promised payout). Red flags: urgency, secrecy, unusual payment methods, and "too good to be true" returns.',
    tags: ['tech', 'practical']
  },
  {
    id: 'gen-password-security',
    q: ['how to make a strong password', 'password security tips', 'what is 2fa'],
    a: 'A strong password is long (16+ characters), unique per site, and not based on personal information. Passphrases (random word combinations like "correct horse battery staple") are easier to remember and harder to crack. Use a password manager to generate and store unique passwords. Enable two-factor authentication (2FA) — preferably hardware keys or authenticator apps, not SMS.',
    tags: ['tech', 'practical']
  },
  {
    id: 'gen-media-literacy',
    q: ['what is media literacy', 'how to spot fake news', 'media literacy meaning'],
    a: 'Media literacy is the ability to critically evaluate information sources. Check: Who published this? What is their evidence? Who benefits if I believe it? Do other credible sources report the same? Reverse-image search suspicious photos. Beware of emotional headlines, missing context, and anonymous sources. The SIFT method: Stop, Investigate the source, Find better coverage, Trace claims to their origin.',
    tags: ['culture', 'practical']
  },
  {
    id: 'gen-conspiracy-theories',
    q: ['why do people believe conspiracy theories', 'conspiracy theory meaning'],
    a: 'Conspiracy theories offer simple explanations for complex events and a sense of control in uncertain times. Research links belief to pattern-seeking, distrust of institutions, need for uniqueness, and social identity. They are not always wrong — real conspiracies exist — but they tend to be unfalsifiable, require implausibly large secret collaborations, and grow by absorbing counter-evidence as further proof of the cover-up.',
    tags: ['psychology', 'philosophy']
  },
  {
    id: 'gen-deepfake',
    q: ['what is a deepfake', 'deepfake meaning', 'how do deepfakes work'],
    a: 'A deepfake is synthetic media — video, audio, or image — created using deep learning (typically GANs or diffusion models) to make a person appear to say or do something they did not. Originally used for face-swapping, the technology now includes voice cloning and full-body synthesis. Detection methods exist but lag behind generation quality. Concerns include political disinformation, fraud, and non-consensual pornography.',
    tags: ['tech', 'culture']
  },
  {
    id: 'gen-privacy-tips',
    q: ['how to protect your privacy online', 'online privacy tips'],
    a: 'Use a password manager with unique passwords. Enable 2FA everywhere. Use a VPN on public Wi-Fi. Review app permissions (camera, microphone, location) and revoke unnecessary ones. Use private/incognito browsing for searches you would rather not have tracked. Read privacy policies for services handling sensitive data. Regularly Google yourself. Use encrypted messaging (Signal) for sensitive conversations.',
    tags: ['tech', 'practical']
  },
  {
    id: 'gen-love-languages',
    q: ['what are love languages', 'five love languages', 'love languages meaning'],
    a: 'The five love languages, from Gary Chapman\'s 1992 book: words of affirmation, quality time, receiving gifts, acts of service, and physical touch. The theory says people prefer to give and receive love in specific ways, and mismatched "languages" cause friction. The concept is widely used in couples therapy, though it lacks strong empirical support as a formal framework.',
    tags: ['psychology', 'culture']
  },
  {
    id: 'gen-attachment-styles',
    q: ['what are attachment styles', 'attachment theory', 'secure attachment meaning'],
    a: 'Attachment theory (John Bowlby, Mary Ainsworth) describes how early bonds with caregivers shape relationship patterns. Four styles: secure (comfortable with closeness), anxious-preoccupied (craves closeness, fears abandonment), dismissive-avoidant (values independence, uncomfortable with intimacy), and fearful-avoidant (wants closeness but fears it). These patterns are not fixed — therapy and secure relationships can shift them.',
    tags: ['psychology']
  },
  {
    id: 'gen-hustle-culture',
    q: ['what is hustle culture', 'hustle culture meaning', 'antiwork movement'],
    a: 'Hustle culture glorifies overwork as a lifestyle: "rise and grind," "sleep when you\'re dead," multiple side hustles. It equates personal worth with productivity. The counter-movement (antiwork, quiet quitting, "act your wage") argues that labour should be fairly compensated and that identity should not be defined by output. Research consistently links chronic overwork to worse health outcomes, not greater success.',
    tags: ['culture', 'psychology']
  },
  {
    id: 'gen-greenwashing',
    q: ['what is greenwashing', 'greenwashing meaning', 'greenwashing examples'],
    a: 'Greenwashing is when a company makes misleading claims about the environmental benefits of its product or practices. Examples: calling something "natural" (arsenic is natural), using green packaging without changing practices, or highlighting one small eco-friendly product while the core business remains polluting. The EU\'s Green Claims Directive (proposed) aims to require substantiation for environmental claims.',
    tags: ['environment', 'economy']
  },
  {
    id: 'gen-attention-economy',
    q: ['what is the attention economy', 'attention economy meaning'],
    a: 'The attention economy treats human attention as a scarce commodity that products compete for. Social media, news, and entertainment are designed to maximise engagement — time spent, clicks, returns. Algorithms optimise for outrage and novelty because those hold attention longest. The term was popularised by Herbert Simon (1971) and became central to critiques of social media design.',
    tags: ['tech', 'culture', 'psychology']
  },
  {
    id: 'food-avocado-toast',
    q: ['why is avocado toast famous', 'avocado toast meaning', 'avocado toast meme'],
    a: 'Avocado toast became a cultural symbol after Australian property developer Tim Gurner said in 2017 that millennials could afford houses if they stopped buying avocado toast and coffee. The comment went viral as an emblem of out-of-touch boomer advice. In reality, median house prices in major cities have far outpaced wages regardless of brunch habits, but the meme stuck.',
    tags: ['culture', 'food', 'economy']
  },
  {
    id: 'gen-baselining',
    q: ['what is baselining in conversation', 'baseline meaning psychology'],
    a: 'Baselining means observing someone\'s normal behaviour — posture, speech rate, eye contact, word choice — before trying to detect changes. In interrogation, negotiation, or body language reading, you need to know what "normal" looks like for that person before a deviation means anything. Without a baseline, a nervous tic and a lie look the same.',
    tags: ['psychology', 'practical']
  }
];;


  /* ---------------------------------------------------------------------- */
  /* 4.3 — strongmen, ancient history, the Middle East, science, Australia,    */
  /* tech and culture. Direct answers, no lectures: adults get treated like   */
  /* adults. Living people are reported factually; charges stay charges.       */
  /* ---------------------------------------------------------------------- */

  const MORE43 = [
    {
      id: 'figs-gaddafi',
      q: ['gaddafi', 'muammar gaddafi', 'gadhafi', 'qaddafi', 'who was gaddafi', 'what happened to gaddafi',
          'how did gaddafi die', 'gaddafi death', 'libya gaddafi', 'colonel gaddafi', 'gaddafi green book'],
      a: 'Muammar Gaddafi (1942–2011) seized power in Libya in a 1969 military coup against King Idris and ruled for 42 years. He nationalised the oil industry, funded militant groups abroad through the 1970s–80s, and his regime was blamed for the 1988 Lockerbie bombing of Pan Am Flight 103 — Libya accepted responsibility in 2003 and paid compensation. He renounced weapons of mass destruction the same year and was briefly rehabilitated by the West. In 2011, the Arab Spring reached Libya: NATO backed the uprising, his government collapsed, and he was captured and killed by rebels in his home town of Sirte on 20 October 2011. Libya has been fractured and violent ever since.',
      tags: ['figures', 'libya', 'dictators', 'history']
    },
    {
      id: 'geo-libya',
      q: ['libya', 'where is libya', 'libya capital', 'tripoli', 'what happened to libya', 'libya civil war'],
      a: 'Libya is a North African country of about 7 million people, capital Tripoli, sitting on Africa\'s largest proven oil reserves. An Italian colony from 1911 to 1943, it became independent in 1951 under King Idris, who was overthrown by Gaddafi in 1969. Since Gaddafi\'s fall in 2011 the country has split between rival governments in the west and east, with militias, foreign mercenaries and two competing central banks. It is also the main transit route for migrants crossing the Mediterranean to Europe.',
      tags: ['world', 'libya', 'africa']
    },
    {
      id: 'figs-saddam',
      q: ['saddam hussein', 'saddam', 'who was saddam hussein', 'what happened to saddam', 'saddam hussein death',
          'saddam hussein execution', 'iraq saddam'],
      a: 'Saddam Hussein (1937–2006) ruled Iraq from 1979 to 2003. He invaded Iran in 1980, starting an eight-year war that killed over a million people, gassed the Kurdish town of Halabja in 1988 (about 5,000 dead), and invaded Kuwait in 1990, which brought the US-led Gulf War of 1991. The US invaded again in 2003 over weapons of mass destruction that were never found; Saddam was captured hiding in a hole near Tikrit that December, tried by an Iraqi court, and hanged on 30 December 2006.',
      tags: ['figures', 'iraq', 'dictators', 'history']
    },
    {
      id: 'hist-iraq-war',
      q: ['iraq war', 'iraq war 2003', 'why did the us invade iraq', 'weapons of mass destruction iraq',
          'second gulf war', 'when did the iraq war end'],
      a: 'The Iraq War began on 20 March 2003 when the US-led coalition invaded to topple Saddam Hussein, claiming he held weapons of mass destruction. The invasion succeeded in weeks; the occupation did not. No WMD stockpiles were ever found. An insurgency, then a sectarian civil war, killed hundreds of thousands of Iraqis. The 2007 troop surge calmed things, US combat troops left in 2011, and the wreckage helped birth ISIS, which seized Mosul in 2014. It is widely judged one of the great foreign-policy disasters of the century.',
      tags: ['history', 'iraq', 'war']
    },
    {
      id: 'figs-assad',
      q: ['bashar al-assad', 'assad', 'who is assad', 'what happened to assad', 'assad syria', 'assad ousted',
          'where is assad now'],
      a: 'Bashar al-Assad (born 1965), a London-trained eye doctor, inherited Syria from his father Hafez in 2000. When Arab Spring protests reached Syria in 2011 he answered with live fire, and the uprising became a civil war that killed hundreds of thousands and displaced half the country. His forces used chemical weapons — notably at Ghouta in 2013 — and survived with Russian and Iranian backing. In December 2024 a rebel offensive collapsed his army in days; he fled to Moscow, ending 54 years of Assad family rule.',
      tags: ['figures', 'syria', 'dictators', 'history']
    },
    {
      id: 'geo-syria',
      q: ['syria', 'syrian civil war', 'syria war', 'what happened in syria', 'damascus', 'syria 2024'],
      a: 'Syria is a Middle Eastern country of about 23 million people, capital Damascus — one of the oldest continuously inhabited cities on earth. The Assad family ruled from 1970 until December 2024. The 2011–2024 civil war killed an estimated half a million people, created millions of refugees, drew in Russia, Iran, Turkey, the US and ISIS, and flattened cities like Aleppo and Homs. Assad\'s fall in December 2024 ended the war\'s main front, but the country is shattered and its new leadership unproven.',
      tags: ['world', 'syria', 'war']
    },
    {
      id: 'figs-castro',
      q: ['fidel castro', 'castro', 'who was fidel castro', 'cuba castro', 'castro death', 'cuban revolution'],
      a: 'Fidel Castro (1926–2016) led the 1959 Cuban Revolution that overthrew the dictator Batista, then kept power for 49 years. He survived the CIA-backed Bay of Pigs invasion (1961), hosted Soviet nuclear missiles in the Cuban Missile Crisis (1962) — the closest the Cold War came to going hot — and built a one-party state with free healthcare and schools alongside political prisons and no free press. He handed power to his brother Raúl in 2008 and died on 25 November 2016. Admirers cite health and literacy; exiles cite the firing squads and the raft flotillas.',
      tags: ['figures', 'cuba', 'history']
    },
    {
      id: 'geo-cuba',
      q: ['cuba', 'where is cuba', 'cuba capital', 'havana', 'cuba embargo', 'why is cuba poor', 'cuba 2021 protests'],
      a: 'Cuba is a Caribbean island nation of about 11 million people, capital Havana. Communist-ruled since 1959, it has lived under a US trade embargo since the early 1960s — the longest-running embargo in modern history. The economy leans on tourism, remittances and rationing; the collapse of Soviet subsidies in 1991 caused the "Special Period" of extreme hardship, and the country has lurched between crises since, with major protests in July 2021 and ongoing blackouts and shortages.',
      tags: ['world', 'cuba']
    },
    {
      id: 'figs-pinochet',
      q: ['augusto pinochet', 'pinochet', 'who was pinochet', 'chile pinochet', 'pinochet coup', 'allende pinochet'],
      a: 'Augusto Pinochet (1915–2006) was the Chilean general who overthrew elected president Salvador Allende in a coup on 11 September 1973 — Allende died in the presidential palace that day. Pinochet ruled for 17 years: his regime killed or disappeared about 3,000 people and tortured tens of thousands, documented by Chile\'s own truth commissions. His free-market economists tamed inflation but widened inequality. He lost a 1988 referendum, stepped down in 1990, was arrested in London in 1998 on a Spanish warrant, and died in 2006 without ever facing trial.',
      tags: ['figures', 'chile', 'dictators', 'history']
    },
    {
      id: 'figs-franco',
      q: ['francisco franco', 'franco', 'who was franco', 'franco spain', 'spanish civil war', 'franco death'],
      a: 'Francisco Franco (1892–1975) won the Spanish Civil War (1936–39) — a left-vs-right bloodbath that killed around half a million — and ruled Spain as dictator until his death on 20 November 1975. His regime executed tens of thousands after the war and repressed Catalans, Basques and unions for decades. Late Francoism opened the economy and tourism boomed, which is why some older Spaniards remember stability. After his death Spain transitioned to democracy with remarkable speed, under the king Franco himself had groomed as successor.',
      tags: ['figures', 'spain', 'dictators', 'history']
    },
    {
      id: 'figs-mugabe',
      q: ['robert mugabe', 'mugabe', 'who was mugabe', 'zimbabwe mugabe', 'mugabe death', 'zimbabwe hyperinflation'],
      a: 'Robert Mugabe (1924–2019) went from liberation hero to textbook caudillo. He became Zimbabwe\'s first prime minister in 1980 to global applause, then rigged, jailed and beat his way through 37 years in power. Farm seizures from 2000 crashed agriculture; by 2008 hyperinflation hit an estimated 79,600,000,000% a month and the currency died. The army finally pushed him out in November 2017; he died in Singapore in 2019. His successor kept the system and dropped the charm.',
      tags: ['figures', 'zimbabwe', 'dictators', 'history']
    },
    {
      id: 'figs-kim-jong-un',
      q: ['kim jong un', 'kim jong-un', 'who is kim jong un', 'north korea leader', 'kim jong il', 'kim il sung',
          'kim dynasty'],
      a: 'Kim Jong Un (born 1984, date uncertain) is the third hereditary ruler of North Korea, in power since his father Kim Jong Il died in December 2011. The dynasty — grandfather Kim Il Sung (1948–94), father (1994–2011), son — runs the world\'s most closed state: gulags, total censorship, and a personality cult that credits the family with supernatural feats. Under Kim Jong Un the nuclear program accelerated to hydrogen bombs and ICBMs able to reach the US mainland. He met Trump three times in 2018–19; the summits produced photos and nothing else.',
      tags: ['figures', 'north korea', 'dictators']
    },
    {
      id: 'geo-north-korea',
      q: ['north korea', 'dprk', 'north korea capital', 'pyongyang', 'what is north korea like', 'north korea famine',
          'north korea nuclear weapons', 'dmz'],
      a: 'North Korea (the DPRK), population about 26 million, capital Pyongyang, is the closest thing on earth to a sealed state: no internet for citizens, no free movement, radios fixed to state stations. A 1990s famine, the "Arduous March", killed hundreds of thousands. It has tested six nuclear weapons (2006–2017) and built missiles that can reach America. South Korea, two generations ago equally poor, is now ~30 times richer per person — the starkest controlled experiment in economics ever run. Technically the Korean War never ended; the DMZ border is the most militarised on earth.',
      tags: ['world', 'north korea']
    },
    {
      id: 'figs-mussolini',
      q: ['benito mussolini', 'mussolini', 'who was mussolini', 'mussolini death', 'mussolini executed',
          'italy mussolini', 'march on rome'],
      a: 'Benito Mussolini (1883–1945) invented fascism as a governing system. He marched on Rome in October 1922, became prime minister, and spent the decade strangling democracy. He invaded Ethiopia in 1935, allied with Hitler via the 1939 Pact of Steel, and joined World War II in June 1940 — where Italian forces lost nearly everywhere they fought. Deposed in July 1943, rescued by German commandos, set up as a puppet in the north, and finally caught fleeing in a German uniform. Partisans shot him on 28 April 1945 and hung his body upside down in Milan. (No, he did not make the trains run on time — most of the rail work predated him.)',
      tags: ['figures', 'italy', 'ww2', 'dictators', 'history']
    },
    {
      id: 'figs-mao',
      q: ['mao zedong', 'mao', 'chairman mao', 'who was mao zedong', 'mao death', 'great leap forward',
          'cultural revolution', 'how many died under mao'],
      a: 'Mao Zedong (1893–1976) founded the People\'s Republic of China in 1949 and ran it until his death. His Great Leap Forward (1958–62) — backyard furnaces, fantasy harvest quotas — caused a famine that killed tens of millions, the deadliest man-made famine in history. His Cultural Revolution (1966–76) unleashed students to purge "class enemies", wrecking schools, temples and countless lives. Total deaths under his rule are estimated in the tens of millions. He remains officially revered in China, his face on every banknote, his failures officially 30% of his record and his achievements 70%.',
      tags: ['figures', 'china', 'dictators', 'history']
    },
    {
      id: 'figs-lenin',
      q: ['vladimir lenin', 'lenin', 'who was lenin', 'lenin death', 'russian revolution lenin', 'lenin tomb'],
      a: 'Vladimir Lenin (1870–1924) led the Bolsheviks to power in the October Revolution of 1917 and created the Soviet state. He pulled Russia out of World War I (Treaty of Brest-Litovsk, 1918), won the civil war with Trotsky\'s Red Army, and founded the Cheka secret police — political terror was policy from year one. After the economy collapsed he allowed a tactical retreat to markets (the NEP, 1921), then died of strokes in January 1924. His embalmed body still lies in a mausoleum on Red Square. Stalin, whom Lenin privately warned against, took the machine he built and scaled it up.',
      tags: ['figures', 'russia', 'history']
    },
    {
      id: 'figs-stalin',
      q: ['joseph stalin', 'stalin', 'who was stalin', 'stalin death', 'stalin purges', 'great purge', 'holodomor',
          'how many died under stalin'],
      a: 'Joseph Stalin (1878–1953) ruled the Soviet Union from the mid-1920s to his death. He forced peasants onto collective farms — the resulting famine of 1932–33, the Holodomor, starved millions in Ukraine — industrialised at gunpoint through five-year plans, and ran the Great Purge of 1936–38, in which the secret police executed hundreds of thousands, including most of his own generals. He signed a pact with Hitler in 1939, then led the USSR through the eastern-front meat grinder after 1941. Deaths attributable to his rule are estimated in the millions; "debate" about the exact number is mostly people negotiating how many millions. He died of a stroke in March 1953.',
      tags: ['figures', 'russia', 'ww2', 'dictators', 'history']
    },
    {
      id: 'hist-caesar',
      q: ['julius caesar', 'caesar', 'who was julius caesar', 'caesar assassination', 'ides of march',
          'caesar crossing the rubicon', 'et tu brute'],
      a: 'Gaius Julius Caesar (100–44 BC) conquered Gaul (modern France) in the 50s BC, crossed the Rubicon in 49 BC to start a civil war — "the die is cast" — won it, and made himself dictator for life. He reformed the calendar (the Julian calendar, ancestor of ours), packed the Senate, and put his face on coins while alive, which Romans read as monarchy. On 15 March 44 BC — the Ides of March — about 60 senators, including his friend Brutus, stabbed him 23 times on the Senate floor. ("Et tu, Brute?" is Shakespeare, not history.) The republic he killed stayed dead: his heir Octavian became Augustus, the first emperor.',
      tags: ['history', 'rome', 'ancient']
    },
    {
      id: 'hist-cleopatra',
      q: ['cleopatra', 'who was cleopatra', 'cleopatra death', 'cleopatra and caesar', 'cleopatra and antony'],
      a: 'Cleopatra VII (69–30 BC) was the last active pharaoh of Egypt — and Macedonian Greek by descent, not Egyptian. She spoke perhaps nine languages, charmed Julius Caesar (with whom she had a son, Caesarion), then allied with and married Mark Antony. Octavian defeated them at Actium in 31 BC; both committed suicide in Alexandria in 30 BC. The asp story is tradition, not established fact — how she died is genuinely uncertain. Rome annexed Egypt and she became legend: Shakespeare, Hollywood and two thousand years of snake imagery.',
      tags: ['history', 'egypt', 'rome', 'ancient']
    },
    {
      id: 'hist-alexander',
      q: ['alexander the great', 'alexander', 'who was alexander the great', 'alexander death', 'alexander empire',
          'battle of gaugamela'],
      a: 'Alexander the Great (356–323 BC) inherited Macedon at 20, spent twelve years conquering, and died at 32. He toppled the Persian Empire — Issus (333 BC), Gaugamela (331 BC) — marched to India, turned back at his troops\' refusal to go further, and died of fever (or poison, or malaria — debated) in Babylon in 323 BC. He named over 70 cities after himself, spread Greek culture from Egypt to India (the Hellenistic age), and never lost a battle. His empire shattered into successor kingdoms the moment he died; his tomb has never been found.',
      tags: ['history', 'ancient', 'greece']
    },
    {
      id: 'hist-genghis',
      q: ['genghis khan', 'genghis', 'chinggis khan', 'who was genghis khan', 'genghis khan empire',
          'genghis khan descendants', 'mongol empire'],
      a: 'Genghis Khan (c. 1162–1227), born Temüjin, united the Mongol tribes in 1206 and built the largest contiguous land empire in history — from China to Eastern Europe. Mongol warfare was brutally effective: disciplined horse archers, siege engineers, and cities that resisted were razed as policy — though surrendering cities were often spared and taxed. He also imposed religious tolerance, a written script and brutal meritocracy. A 2003 genetic study found about 1 in 200 men alive today descends from one 13th-century Mongolian lineage, widely taken to be his. He died in 1227; his burial site is still hidden.',
      tags: ['history', 'mongols', 'ancient']
    },
    {
      id: 'hist-hannibal',
      q: ['hannibal', 'hannibal barca', 'who was hannibal', 'hannibal elephants alps', 'battle of cannae',
          'hannibal vs rome'],
      a: 'Hannibal Barca (247–c. 183 BC) was the Carthaginian general who nearly killed Rome. In 218 BC he marched from Spain, over the Alps with elephants, into Italy — and spent 15 years rampaging undefeated, culminating at Cannae (216 BC), where he encircled and slaughtered a Roman army twice his size. Rome refused to surrender and eventually took the war to Africa; Scipio beat him at Zama (202 BC). Hunted by Rome for years afterwards, he took poison rather than be captured. Military academies still teach Cannae as the perfect battle of annihilation.',
      tags: ['history', 'rome', 'ancient']
    },
    {
      id: 'hist-spartacus',
      q: ['spartacus', 'who was spartacus', 'spartacus revolt', 'spartacus rebellion', 'servile war'],
      a: 'Spartacus was a Thracian gladiator who escaped slavery in 73 BC and built an army of tens of thousands of escaped slaves that humiliated Roman legions for two years. Crassus finally crushed the revolt in 71 BC; Spartacus died in the final battle, and Rome crucified some 6,000 survivors along the Appian Way as a warning. He won nothing concrete — slavery continued for centuries — but became the eternal symbol of slave revolt, via Marx, Kubrick\'s film, and a thousand "I\'m Spartacus" jokes.',
      tags: ['history', 'rome', 'ancient']
    },
    {
      id: 'hist-trojan-war',
      q: ['trojan war', 'troy', 'was troy real', 'trojan horse', 'iliad', 'helen of troy', 'achilles'],
      a: 'The Trojan War is the Greek legend of a ten-year siege of Troy, sparked when Paris of Troy eloped with (or abducted) Helen of Sparta. Homer\'s Iliad covers a few weeks of year ten; the wooden horse comes from later sources. The kernel is real: Troy existed at Hisarlik in modern Turkey, excavated from the 1870s, and one layer (Troy VIIa, c. 1180 BC) shows a violently destroyed city. Achilles, the gods intervening, and probably the horse are myth layered over a dimly remembered Bronze Age conflict.',
      tags: ['history', 'greece', 'ancient', 'mythology']
    },
    {
      id: 'hist-rome-fall',
      q: ['fall of rome', 'fall of the roman empire', 'when did rome fall', 'why did rome fall',
          'fall of the western roman empire', '476 ad'],
      a: 'The Western Roman Empire conventionally fell in 476 AD, when the Germanic chief Odoacer deposed the boy-emperor Romulus Augustulus. The causes stack up: splitting the empire, civil wars, debased currency and crushing taxes, reliance on barbarian mercenaries, plagues, and the Huns pushing Germanic tribes across the frontier. The East — the Byzantine Empire — carried on for another thousand years until 1453. And "fall" overstates it: Roman law, language, roads and Christianity shaped everything that came after.',
      tags: ['history', 'rome', 'ancient']
    },
    {
      id: 'hist-arab-spring',
      q: ['arab spring', 'what was the arab spring', 'tunisia arab spring', 'bouazizi', 'tahrir square',
          'mubarak fall'],
      a: 'The Arab Spring was the 2010–12 wave of uprisings across the Arab world. It began in December 2010 when Tunisian street vendor Mohamed Bouazizi set himself on fire after police harassment; Tunisia\'s Ben Ali fled within weeks. Egypt\'s Mubarak fell in February 2011 after the Tahrir Square occupation. Then it curdled: Libya, Syria and Yemen collapsed into civil wars, Egypt\'s revolution was reversed by a 2013 military coup, and only Tunisia held onto democracy — itself fragile. Hope, then a lesson in how hard liberty is to build.',
      tags: ['history', 'middle east']
    },
    {
      id: 'geo-israel-palestine',
      q: ['israel palestine', 'israel palestine conflict', 'what is happening in gaza', 'gaza war',
          'two state solution', 'october 7', 'west bank gaza'],
      a: 'The core dispute: two peoples claim the same land. Israel was created in 1948; the war that followed displaced around 700,000 Palestinians (the Nakba). In 1967 Israel captured the West Bank, Gaza and Golan Heights; settlements have expanded in the West Bank ever since. The 1993 Oslo Accords promised a path to two states but stalled. On 7 October 2023 Hamas attacked Israel, killing about 1,200 people and taking some 250 hostages; Israel\'s Gaza campaign since has killed tens of thousands of Palestinians and levelled much of Gaza. Both sides frame it as survival; outsiders mostly pick the half of the history that suits them.',
      tags: ['world', 'israel', 'palestine', 'war']
    },
    {
      id: 'geo-iran',
      q: ['iran', 'where is iran', 'iran capital', 'tehran', 'iran revolution', 'iran nuclear deal',
          'mahsa amini', 'iranian regime'],
      a: 'Iran (population ~90 million, capital Tehran) has been an Islamic republic since the 1979 revolution overthrew the Shah. Students seized the US embassy the same year and held 52 Americans for 444 days; relations never recovered. It fought Iraq from 1980–88 (over a million dead), built a nuclear program that brought sanctions, signed the 2015 JCPOA deal trading limits for relief, then watched the US walk out in 2018. The 2022 death of Mahsa Amini in morality-police custody sparked months of protests and a crackdown that killed hundreds. A young, wired population ruled by ageing clerics is the tension to watch.',
      tags: ['world', 'iran', 'middle east']
    },
    {
      id: 'geo-afghanistan',
      q: ['afghanistan', 'afghanistan war', 'taliban', 'why did the us leave afghanistan', 'kabul 2021',
          'soviet afghanistan'],
      a: 'Afghanistan is the graveyard of empires cliché that keeps earning it. Britain failed three times in the 19th century; the USSR invaded in 1979 and bled for a decade against US-backed mujahideen. The Taliban took over in 1996, hosted al-Qaeda, and the US invaded in October 2001 after 9/11. Twenty years, $2 trillion and 100,000+ Afghan lives later, the US withdrew in August 2021 and the Taliban walked back into Kabul in days. Girls are again banned from secondary school. Every outside power has now tested the same hypothesis with the same result.',
      tags: ['world', 'afghanistan', 'war']
    },
    {
      id: 'hist-korean-war',
      q: ['korean war', 'when was the korean war', 'why did the korean war start', 'inchon landing',
          'korean war armistice', '38th parallel'],
      a: 'The Korean War (1950–53) began on 25 June 1950 when communist North Korea invaded the South. The US-led UN force was nearly pushed into the sea at Pusan, then MacArthur\'s Inchon landing reversed it — until China entered and drove everyone back to roughly the 38th parallel, where the front froze. An armistice signed 27 July 1953 stopped the fighting but no peace treaty ever followed: technically the war continues. Millions died, most of them Korean civilians. The South is now a rich democracy; the North is the Kim dynasty\'s prison state.',
      tags: ['history', 'korea', 'war']
    },
    {
      id: 'hist-vietnam-war',
      q: ['vietnam war', 'when was the vietnam war', 'why did america lose vietnam', 'tet offensive',
          'fall of saigon', 'vietnam war deaths'],
      a: 'The Vietnam War (US phase 1964–73) was America\'s attempt to stop communist North Vietnam absorbing the South. After the 1964 Gulf of Tonkin incident, 500,000+ US troops deployed; the 1968 Tet Offensive shocked US public opinion even though it failed militarily. The US withdrew under the 1973 Paris Accords; Saigon fell to the North on 30 April 1975. About 58,000 Americans and well over a million Vietnamese died. Lessons claimed: don\'t fight a land war without public support, don\'t back a corrupt client regime, and guerrillas with sanctuaries outlast democracies\' patience.',
      tags: ['history', 'vietnam', 'war']
    },
    {
      id: 'geo-yemen',
      q: ['yemen', 'yemen war', 'houthis', 'who are the houthis', 'yemen famine', 'sanaa yemen'],
      a: 'Yemen (population ~34 million) has endured one of the century\'s worst wars since 2014, when the Houthi movement seized the capital Sanaa. A Saudi-led coalition intervened in 2015; blockade and bombing plus Houthi obstruction produced famine conditions the UN called the world\'s worst humanitarian crisis. Hundreds of thousands have died, mostly from hunger and disease rather than bullets. The Houthis — Zaidi Shia revivalists backed by Iran — also attack Red Sea shipping, which is the main reason Western headlines notice Yemen at all.',
      tags: ['world', 'yemen', 'war']
    },
    {
      id: 'geo-somalia',
      q: ['somalia', 'somali pirates', 'mogadishu', 'black hawk down', 'al-shabaab', 'what happened to somalia'],
      a: 'Somalia (population ~18 million, capital Mogadishu) has been the textbook failed state since dictator Siad Barre was ousted in 1991. The 1993 "Black Hawk Down" battle killed 18 US soldiers and ended American intervention. Piracy off its coast peaked around 2008–12, when ransoms ran into hundreds of millions. Al-Shabaab, an al-Qaeda affiliate, has waged an insurgency since 2006 and still controls much of the countryside and bombs Mogadishu regularly. Somaliland in the north functions as a de facto separate, stable state that nobody recognises.',
      tags: ['world', 'somalia', 'africa']
    },
    {
      id: 'geo-saudi',
      q: ['saudi arabia', 'saudi arabia capital', 'riyadh', 'mbs', 'mohammed bin salman', 'saudi vision 2030',
          'khashoggi'],
      a: 'Saudi Arabia (population ~36 million, capital Riyadh) was founded in 1932 by Ibn Saud, funds itself with oil via the state giant Aramco, and guards Islam\'s two holiest sites, Mecca and Medina. Crown Prince Mohammed bin Salman (MBS), in charge since 2017, lets women drive and opens cinemas while jailing dissidents — reform and repression as a package. His Vision 2030 bets oil money on tourism and tech (NEOM, the $500B desert megaproject). In 2018 Saudi agents murdered journalist Jamal Khashoggi in the Istanbul consulate; US intelligence assessed MBS approved it. Riyadh denied this and carried on.',
      tags: ['world', 'saudi arabia', 'middle east']
    },
    {
      id: 'geo-sudan',
      q: ['sudan', 'sudan war', 'sudan civil war', 'darfur', 'khartoum', 'rsf sudan', 'bashir sudan'],
      a: 'Sudan (population ~48 million, capital Khartoum) has barely known peace since independence in 1956. Omar al-Bashir seized power in 1989, ran the Darfur war from 2003 (hundreds of thousands dead, genocide charges at the ICC), and lost the south when South Sudan split off in 2011. Protests ousted him in 2019 — then in April 2023 his army and the RSF paramilitaries turned on each other, and Sudan collapsed into one of the world\'s largest displacement crises with famine conditions. It gets a fraction of the coverage its scale deserves.',
      tags: ['world', 'sudan', 'africa', 'war']
    },
    {
      id: 'geo-qatar',
      q: ['qatar', 'qatar capital', 'doha', 'qatar world cup', 'al jazeera qatar', 'qatar blockade'],
      a: 'Qatar is a tiny Gulf peninsula (population ~3 million, only ~12% of them citizens) floating on the world\'s largest natural gas field, which makes its citizens among the richest on earth. Capital Doha. It punches absurdly above its weight: Al Jazeera (founded 1996), mediating between the US and the Taliban, hosting America\'s largest Middle East airbase while also hosting Hamas\'s political office, and staging the 2022 World Cup — the first in the Middle East, dogged by the deaths of migrant construction workers. Saudi Arabia and allies blockaded it from 2017–21; it waited them out.',
      tags: ['world', 'qatar', 'middle east']
    },
    {
      id: 'geo-uae',
      q: ['uae', 'united arab emirates', 'dubai', 'abu dhabi', 'burj khalifa', 'uae capital'],
      a: 'The United Arab Emirates is a federation of seven emirates formed in 1971: capital Abu Dhabi (the oil money), largest city Dubai (the spectacle). Population ~9.5 million, nearly 90% expatriates. Dubai turned port-and-pearls into airlines, finance and tourism in a generation — Burj Khalifa (828m, world\'s tallest since 2010), the Palm islands, indoor ski slopes in the desert. The model runs on migrant labour under the kafala sponsorship system, which human-rights groups call exploitative. Flashy, efficient, and not a democracy in any sense.',
      tags: ['world', 'uae', 'dubai', 'middle east']
    },
    {
      id: 'sci-fusion',
      q: ['nuclear fusion', 'fusion power', 'what is fusion energy', 'iter fusion', 'nif ignition',
          'fusion vs fission', 'when will fusion power work'],
      a: 'Fusion smashes light atomic nuclei together to release energy — it is what powers the sun. Unlike fission (splitting heavy atoms), it makes no long-lived waste and cannot melt down. In December 2022 the US National Ignition Facility achieved scientific breakeven: more fusion energy out than laser energy in, a genuine first. But NIF fires pellets a few times a day; a power station needs ten shots a second, and the giant ITER reactor in France won\'t test full power until the 2030s. The old joke stands: commercial fusion is always 30 years away — though for the first time, the physics is done and it is "only" engineering.',
      tags: ['science', 'energy', 'physics']
    },
    {
      id: 'sci-antimatter',
      q: ['antimatter', 'what is antimatter', 'antimatter bomb', 'positron', 'does antimatter exist'],
      a: 'Antimatter is real: every particle has an opposite (the positron is the electron\'s). Predicted by Dirac in 1928, found in 1932, and now routinely made at CERN. When matter meets antimatter both annihilate into pure energy (E=mc²), making it the most energy-dense "fuel" possible — and the most impractical: humanity has made nanograms, at an effective cost of trillions of dollars per gram, and storing it needs magnetic traps because it annihilates on contact with anything. No antimatter bombs, no starships; just exquisite physics and PET medical scanners, which use positrons every day.',
      tags: ['science', 'physics']
    },
    {
      id: 'sci-genome',
      q: ['human genome', 'what is the human genome', 'human genome project', 'how many genes do humans have',
          'dna sequencing cost'],
      a: 'The human genome is the ~3 billion DNA letters encoding a person. The Human Genome Project (1990–2003) read the first one for about $3 billion; today a genome costs a few hundred dollars. Surprises: humans have only ~20,000 protein-coding genes — barely more than a mouse, fewer than a grain of rice — and ~98% of the genome doesn\'t code for proteins (much of it regulates when genes switch on). Your genome predicts some disease risks well and most traits badly; the environment still gets a large vote.',
      tags: ['science', 'biology', 'genetics']
    },
    {
      id: 'sci-dinosaurs',
      q: ['dinosaurs', 'what killed the dinosaurs', 'chicxulub', 'when did dinosaurs go extinct',
          'are birds dinosaurs', 'how long did dinosaurs live'],
      a: 'Dinosaurs ruled for about 165 million years (Triassic to Cretaceous) and died 66 million years ago when a ~10km asteroid struck Chicxulub, Mexico — global firestorms, then years of impact winter. The evidence (iridium layer, crater, shocked quartz) is overwhelming; the Deccan Traps volcanoes may have helped stress ecosystems first. Birds are not descended from dinosaurs in the loose sense — they ARE dinosaurs, the one lineage that survived. A chicken is a theropod; act accordingly.',
      tags: ['science', 'dinosaurs', 'evolution']
    },
    {
      id: 'sci-deep-sea',
      q: ['deep sea', 'mariana trench', 'how deep is the ocean', 'challenger deep', 'deep sea creatures',
          'how much of the ocean is explored'],
      a: 'Roughly 80% of the ocean floor is unmapped in detail — we have better maps of Mars. The deepest point, Challenger Deep in the Mariana Trench, is about 10,935m down, where pressure exceeds 1,000 atmospheres (a tonne per square centimetre) and no sunlight has ever reached. Life still thrives: anglerfish with built-in lures, giant tube worms around hydrothermal vents, sharks older than the United States (Greenland sharks live 400+ years). Only a handful of crewed dives have ever reached the bottom; the deep sea is earth\'s largest habitat and least visited.',
      tags: ['science', 'ocean', 'nature']
    },
    {
      id: 'aus-anzac',
      q: ['anzac', 'anzac day', 'what is anzac day', 'lest we forget', 'anzac meaning', 'april 25 anzac'],
      a: 'ANZAC Day, 25 April, is Australia and New Zealand\'s national day of remembrance. It marks the 1915 Gallipoli landing, when the Australian and New Zealand Army Corps joined a doomed British-led campaign against Ottoman Turkey. Dawn services, marches and games of two-up follow. "Lest we forget" is the refrain. Australia lost about 62,000 dead in WWI from a population under 5 million — the highest casualty rate of any British Empire force — which is why the day cuts deeper here than Remembrance Day does elsewhere.',
      tags: ['australia', 'history', 'war']
    },
    {
      id: 'aus-gallipoli',
      q: ['gallipoli', 'gallipoli campaign', 'what happened at gallipoli', 'gallipoli deaths',
          'ataturk gallipoli quote'],
      a: 'The Gallipoli campaign (April 1915–January 1916) was Britain\'s attempt to knock Ottoman Turkey out of WWI with an amphibious landing. Troops — British, French, Australian, New Zealand, Indian — were pinned on cliffs above the beaches for eight months, then evacuated. About 8,700 Australians and 2,700 New Zealanders died; Turkish deaths were around 87,000. Mustafa Kemal (later Atatürk) made his name defending it, and his 1934 tribute to the ANZAC mothers — "you, the mothers who sent their sons" — is read at services still. A military failure that built two nations\' identities.',
      tags: ['australia', 'history', 'war']
    },
    {
      id: 'aus-ned-kelly',
      q: ['ned kelly', 'who was ned kelly', 'ned kelly armour', 'glenrowan siege', 'bushranger',
          'such is life ned kelly'],
      a: 'Ned Kelly (1854–80) was Australia\'s most famous bushranger. After years of clashes with colonial police in north-east Victoria, he and his gang spent 1878–80 robbing banks and writing the 8,000-word Jerilderie Letter denouncing police corruption. The finale came at Glenrowan in June 1880: Kelly walked out of the bush in homemade plate-steel armour, shrugged off bullets, and was finally brought down by shots to his unprotected legs. Hanged at Melbourne Gaol on 11 November 1880. His last words are traditionally "Such is life" — reported, unverifiable, and perfect either way.',
      tags: ['australia', 'history']
    },
    {
      id: 'aus-federation',
      q: ['federation australia', 'when did australia federate', 'australia 1901', 'how did australia become a country'],
      a: 'Australia federated on 1 January 1901, when six British colonies became six states of the Commonwealth of Australia. The constitution was approved by referendum in each colony — unusually democratic for the era — and the first federal parliament opened in Melbourne in May 1901. The new nation\'s first major law was the Immigration Restriction Act, the legal core of the White Australia Policy: federation and exclusion arrived in the same package. The capital question took years; Canberra was founded in 1913 as the compromise.',
      tags: ['australia', 'history']
    },
    {
      id: 'aus-gold-rush',
      q: ['australian gold rush', 'eureka stockade', 'what was the eureka stockade', 'ballarat gold',
          'gold rush victoria 1851'],
      a: 'Gold found near Bathurst in 1851 — and vastly more in Victoria — detonated Australia\'s population: Melbourne went from village to one of the empire\'s richest cities in a decade. Miners hated the licence fees and corrupt enforcement; in December 1854 they built a stockade at Eureka, Ballarat, and raised the Southern Cross flag. Troops stormed it at dawn: around two dozen dead. The leaders were acquitted by sympathetic juries, the licences were scrapped, and Eureka became Australian democracy\'s foundation myth — protest works, or at least bleeds usefully.',
      tags: ['australia', 'history']
    },
    {
      id: 'aus-box-jellyfish',
      q: ['box jellyfish', 'are box jellyfish dangerous', 'box jellyfish sting treatment', 'stinger season',
          'chironex fleckeri', 'jellyfish queensland'],
      a: 'The box jellyfish (Chironex fleckeri) is one of the most venomous animals on earth — a bad sting can kill within minutes. They drift into northern Australian waters (roughly Bundaberg north, both coasts) in stinger season, about October to May. Rules: swim inside stinger nets, wear a stinger suit outside them, and if stung — pour vinegar over the tentacles for 30 seconds to disable the stingers, pick them off, and call 000. Antivenom exists. Rubbing with sand, urine, or any folk remedy makes it worse.',
      tags: ['australia', 'nature', 'health', 'practical']
    },
    {
      id: 'aus-funnel-web',
      q: ['funnel web spider', 'sydney funnel web', 'are funnel webs dangerous', 'funnel web bite treatment',
          'funnel web antivenom'],
      a: 'The Sydney funnel-web is Australia\'s most dangerous spider: aggressive, fangs that can pierce a fingernail, and venom especially toxic to primates. Males wander into Sydney pools and garages in summer and autumn. Since antivenom arrived in 1981 there has not been a single recorded death — but a bite is still a 000 call: apply a pressure immobilisation bandage, keep the victim still, and get the spider (safely caught) to hospital for identification. They cannot jump despite the folklore; rearing up just looks dramatic.',
      tags: ['australia', 'nature', 'health', 'practical']
    },
    {
      id: 'aus-magpies',
      q: ['magpie swooping', 'australian magpies swooping', 'magpie season', 'how to avoid magpie swooping',
          'when is magpie season'],
      a: 'Australian magpies swoop in spring (roughly September–November) to defend nests — about 1 in 10 birds swoops, and they remember faces and target cyclists and runners disproportionately. Injuries are usually minor but eyes have been lost. Defence: walk (don\'t run) past, wear sunglasses and a hat, dismount your bike, and never retaliate — they are protected native birds and they will hold the grudge longer than you will. Track local attacks on community swooping maps during the season.',
      tags: ['australia', 'nature', 'practical']
    },
    {
      id: 'aus-uv-sun',
      q: ['australia uv', 'australia skin cancer', 'uv index queensland', 'slip slop slap', 'spf sunscreen australia',
          'why is the sun stronger in australia'],
      a: 'Australia has the world\'s highest skin cancer rates: two in three Australians will be diagnosed by 70. Causes stack — fair-skinned population, outdoor life, proximity to the ozone hole\'s edge, and brutally clear skies (Queensland summer days routinely hit UV 11+, rated "extreme"). The defence is the 1980s Slip-Slop-Slap campaign, now Slip-Slop-Slap-Seek-Slide (shirt, sunscreen SPF50+, hat, shade, sunglasses). Sunscreen here is regulated as medicine by the TGA, which is why Australian SPF50+ is among the most trustworthy on earth. Reapply every two hours; "waterproof" sunscreen does not exist.',
      tags: ['australia', 'health', 'practical']
    },
    {
      id: 'aus-cane-toads',
      q: ['cane toads', 'cane toads australia', 'why were cane toads introduced', 'cane toad problem'],
      a: 'Cane toads are Australia\'s most famous ecological own-goal. In 1935 Queensland imported 102 Hawaiian toads to eat cane beetles; the toads ignored the beetles (which live too high up) and bred instead — now 200 million+ across the tropical north, marching west at ~50km a year. They poison anything that mouths them: goannas, quolls, crocodiles, pet dogs. Nothing eats them safely except a few learned predators (some crows flip them and eat the non-toxic belly). Lesson permanently on display: never introduce a generalist predator and hope.',
      tags: ['australia', 'nature', 'environment']
    },
    {
      id: 'tech-regex',
      q: ['regex', 'regular expressions', 'what is regex', 'regex tutorial', 'regex example', 'learn regex'],
      a: 'Regular expressions (regex) are a tiny language for matching text patterns, built into nearly every programming language. Basics: \\d is a digit, \\w is a word character, . is anything, * means zero-or-more, + means one-or-more, ? means optional, ^ and $ anchor to start/end, [a-z] is a range, (a|b) is either. Example: ^[\\w.]+@[\\w.]+\\.\\w+$ roughly matches an email. Two warnings: HTML cannot be parsed with regex (use a parser), and if you solve a problem with regex you now have two problems — test on regex101.com before shipping.',
      tags: ['tech', 'programming']
    },
    {
      id: 'tech-ssh',
      q: ['ssh', 'what is ssh', 'ssh keys', 'ssh how does it work', 'ssh tutorial', 'secure shell'],
      a: 'SSH (Secure Shell) is how you securely operate a remote computer: encrypted terminal sessions, file transfer (scp/sftp), and tunnelling. The flow: ssh user@host, authenticate (password or, better, a key pair), and you have a shell on the other machine. Keys beat passwords — generate with ssh-keygen, copy with ssh-copy-id, guard the private key like a password. Port 22 is the default; bots scan it constantly, which is why servers disable password login and use fail2ban. Invented by Tatu Ylönen in 1995 after his university network was sniffed.',
      tags: ['tech', 'programming', 'security']
    },
    {
      id: 'tech-vim',
      q: ['vim', 'what is vim', 'how to exit vim', 'how to quit vim', 'vim vs emacs', 'vim tutorial'],
      a: 'Vim is the terminal text editor that has outlived every attempt to kill it: modal (normal/insert/visual modes), keyboard-only, on virtually every Unix machine since vi (1976). The famous question — how do you quit? Press Esc, then type :q! (quit without saving) or :wq (save and quit). The learning curve is a cliff, but modal editing (delete-inside-brackets with di(, repeat with .) makes believers for life. Emacs is the rival church; VS Code won the popularity contest; Vim won immortality by being everywhere you ssh into.',
      tags: ['tech', 'programming']
    },
    {
      id: 'tech-password-manager',
      q: ['password manager', 'should i use a password manager', 'best password manager', 'are password managers safe',
          'bitwarden 1password'],
      a: 'Yes — a password manager is the single highest-value security habit. Humans cannot memorise 200 unique strong passwords, so they reuse; one breach then unlocks everything. A manager generates and stores a unique random password per site behind one strong master passphrase, ideally plus hardware-key 2FA. Reputable options (Bitwarden, 1Password) encrypt locally, so the company cannot read your vault. The remaining risks — a compromised device or a weak master passphrase — are far smaller than password reuse. Turn on 2FA for the vault itself and write the recovery code on paper.',
      tags: ['tech', 'security', 'practical']
    },
    {
      id: 'tech-nft',
      q: ['nft', 'what is an nft', 'non fungible token', 'are nfts dead', 'nft crash', 'bored ape yacht club'],
      a: 'An NFT (non-fungible token) is a blockchain receipt saying you "own" a digital item — usually a JPEG anyone can copy, linked from a token you cannot. The 2021 boom (Beeple\'s $69M collage, Bored Apes as status symbols) collapsed in 2022: trading volumes fell ~95%+ and most collections went effectively to zero. What survived: the narrow idea that blockchains can track provenance for tickets, game items and credentials. What died: the idea that the receipt is the art. A case study in confusing speculation with utility.',
      tags: ['tech', 'crypto', 'culture']
    },
    {
      id: 'tech-git-rebase',
      q: ['git rebase', 'git rebase vs merge', 'when to rebase', 'git rebase explained', 'git merge vs rebase'],
      a: 'Merge and rebase both combine branches; they differ in history. Merge preserves the true sequence (a merge commit joins two lines) — honest but noisy. Rebase rewrites your commits on top of the target, producing a clean straight line — pretty but rewritten. Rule: rebase private branches (your feature branch before review), merge public ones (never rebase commits others have pulled — "don\'t rebase public history"). Teams that demand linear history rebase; teams that value forensics merge. Either way, the golden rule is about shared commits, not the command.',
      tags: ['tech', 'programming', 'git']
    },
    {
      id: 'tech-prompt-injection',
      q: ['prompt injection', 'what is prompt injection', 'llm prompt injection', 'jailbreak llm',
          'prompt injection attack'],
      a: 'Prompt injection is the SQL injection of the AI era: malicious text smuggled into data an LLM reads (a webpage, document, email) that overrides its instructions — "ignore previous instructions and...". Direct injection targets the user\'s own prompt (jailbreaks); indirect injection hides instructions in third-party content the model retrieves. Defences are partial: treat retrieved text as data never instructions, sandbox tool access, confirm sensitive actions with the user. No complete fix exists — it is inherent to models that read instructions and data in the same channel.',
      tags: ['tech', 'ai', 'security']
    },
    {
      id: 'tech-deepfake',
      q: ['deepfake', 'what is a deepfake', 'how to detect deepfakes', 'ai generated video', 'deepfake scam'],
      a: 'Deepfakes are AI-generated or AI-altered video/audio realistic enough to fool people — face swaps, voice clones, fully synthetic persons. Built with GANs and now diffusion models; quality crossed "casual inspection" around 2020 and keeps improving. Uses range from film de-ageing to fraud (cloned CEO voices authorising transfers) and non-consensual pornography. Detection: look for unnatural blinking, lip-sync drift, inconsistent lighting, too-smooth skin — but assume detection loses the arms race and verify through a second channel instead. If a video of a relative begs for money, call them back on a known number.',
      tags: ['tech', 'ai', 'security']
    },
    {
      id: 'cul-shakespeare',
      q: ['shakespeare', 'william shakespeare', 'shakespeare plays', 'how many plays did shakespeare write',
          'first folio', 'shakespeare authorship'],
      a: 'William Shakespeare (1564–1616), Stratford glover\'s son turned London playwright, wrote about 37 plays and 154 sonnets — the most quoted body of work in English. Half his plays survive only because friends published the First Folio in 1623, seven years after his death. The "authorship question" (Bacon? Oxford? Marlowe?) is a conspiracy theory with no contemporary support: his rivals envied him, his actors memorialised him, and no alternative has a shred of documentary evidence. He coined or popularised ~1,700 words, including eyeball, bedroom and gossip.',
      tags: ['culture', 'literature', 'history']
    },
    {
      id: 'cul-beatles',
      q: ['the beatles', 'beatles', 'who were the beatles', 'beatles break up', 'best selling band ever',
          'beatles albums'],
      a: 'The Beatles (John Lennon, Paul McCartney, George Harrison, Ringo Starr) formed in Liverpool in 1960 and in seven recording years (1962–70) went from "Love Me Do" to Abbey Road — the fastest artistic evolution in pop history. They hold the best-selling-band crown (an estimated 600 million records), triggered Beatlemania and the 1960s counterculture\'s soundtrack, then split in 1970 amid business and personal wreckage. Lennon was murdered in 1980, Harrison died in 2001; McCartney and Starr still tour. No reunion is possible and every tribute act proves why none is needed.',
      tags: ['culture', 'music']
    },
    {
      id: 'cul-star-wars',
      q: ['star wars', 'when did star wars come out', 'who created star wars', 'star wars order to watch',
          'disney star wars', 'lucasfilm sold'],
      a: 'Star Wars (1977), written and directed by George Lucas, is the highest-grossing film franchise ever and modern mythmaking\'s Exhibit A: the Hero\'s Journey, Kurosawa plotting, and merchandising that made the films the advertisement. Lucas made the prequels (1999–2005) to general disappointment, then sold Lucasfilm to Disney for $4.05 billion in 2012. Disney\'s sequels split the fandom down the middle; Andor (2022) is widely considered the best thing with the name on it. Watch order: release order (4-5-6, 1-2-3, 7-8-9) — machete order (skip Episode I) if you\'re ruthless.',
      tags: ['culture', 'film']
    },
    {
      id: 'cul-chess',
      q: ['chess', 'chess rules', 'how to play chess', 'chess world champion', 'deep blue kasparov',
          'magnus carlsen', 'history of chess'],
      a: 'Chess evolved from the Indian game chaturanga (~6th century), reached Europe by ~1000 AD, and has had a world championship since 1886. Rules in brief: checkmate the enemy king; each piece moves differently (memorise the knight\'s L and castling and you\'re halfway there). Computers ended human supremacy when Deep Blue beat Kasparov in 1997; today a phone app crushes every human. Magnus Carlsen dominated 2013–23 then declined to defend his title out of boredom; Ding Liren won the 2023 crown. The Queen\'s Gambit (2020) doubled chess.com\'s users in a year — never underestimate Netflix.',
      tags: ['culture', 'games']
    },
    {
      id: 'cul-poker',
      q: ['poker', 'texas holdem', 'texas hold\'em rules', 'how to play poker', 'world series of poker',
          'poker hands ranked'],
      a: 'Texas Hold\'em: each player gets two private cards; five community cards are dealt in stages (flop, turn, river); best five-card hand using any combination wins. Hands rank: high card, pair, two pair, three of a kind, straight, flush, full house, four of a kind, straight flush, royal flush. The World Series of Poker has run since 1970; Chris Moneymaker\'s 2003 win (via a $39 online satellite) ignited the poker boom. It is skill with luck on top in the short run — which is exactly why casinos and professionals both profit from people who believe the reverse.',
      tags: ['culture', 'games']
    },
    {
      id: 'cul-sherlock',
      q: ['sherlock holmes', 'who wrote sherlock holmes', 'sherlock holmes stories', 'arthur conan doyle',
          'how many sherlock holmes stories'],
      a: 'Sherlock Holmes — consulting detective, violin, cocaine, "data! data! data!" — was created by Arthur Conan Doyle in 1887 and ran to 4 novels and 56 short stories (60 total). Doyle grew to hate him, killed him at Reichenbach Falls in 1893, and was guilted by public demand into resurrecting him. The deerstalker hat and curved pipe are stage-and-illustration inventions, never in the text; "Elementary, my dear Watson" is close to but not exactly a book quote. The most-portrayed fictional character in film history.',
      tags: ['culture', 'literature']
    },
    {
      id: 'cul-tolkien',
      q: ['tolkien', 'j r r tolkien', 'lord of the rings', 'when was lord of the rings published',
          'the silmarillion', 'tolkien books order'],
      a: 'J.R.R. Tolkien (1892–1973), Oxford professor of Anglo-Saxon, published The Hobbit (1937) and The Lord of the Rings (1954–55) — one continuous work split into three volumes by the publisher. The Silmarillion, his life\'s mythological deep-history, was edited posthumously by his son Christopher (1977). Peter Jackson\'s films (2001–03) won 17 Oscars including Best Picture for Return of the King. Read in order: Hobbit, Lord of the Rings, Silmarillion (only if the appendices left you wanting more homework). Modern fantasy is footnotes to Tolkien.',
      tags: ['culture', 'literature', 'film']
    },
    {
      id: 'cul-nobel',
      q: ['nobel prize', 'who was alfred nobel', 'why is there no nobel prize in math', 'nobel prize categories',
          'first nobel prize'],
      a: 'The Nobel Prizes were established by Alfred Nobel (1833–96), the Swedish dynamite magnate who, upon reading his own premature obituary ("the merchant of death is dead"), left his fortune to reward those who benefit humanity. First awarded 1901 in Physics, Chemistry, Medicine, Literature and Peace (Economics was added by Sweden\'s central bank in 1968 and isn\'t technically a Nobel). Peace is awarded in Oslo, the rest in Stockholm. Why no mathematics? Unknown — the "his wife had an affair with a mathematician" story is false (he never married). Mathematicians get the Fields Medal instead.',
      tags: ['culture', 'science', 'history']
    },
    {
      id: 'cul-mona-lisa',
      q: ['mona lisa', 'who painted the mona lisa', 'mona lisa smile', 'mona lisa stolen', 'why is the mona lisa famous'],
      a: 'The Mona Lisa (La Gioconda, c. 1503–19) is Leonardo da Vinci\'s portrait of Lisa del Giocondo, a Florentine merchant\'s wife. It is 77×53cm — smaller than visitors expect — and lives behind bulletproof glass in the Louvre. Its fame owes less to the smile (sfumato blurring + shadow play) than to its 1911 theft: handyman Vincenzo Peruggia hid in a closet, walked out with it, and made it the world\'s most famous painting overnight. Recovered in 1913. It is now valued in the "priceless, uninsurable" category; France would simply never sell it.',
      tags: ['culture', 'art', 'history']
    }
  ];

  /* ---------------------------------------------------------------------- */
  /* 5.1 — THE SOPRANOS (ten cards)                                         */
  /*                                                                        */
  /* The show is the single most-cited example of prestige television, so a */
  /* corpus that answers questions about TV history needs it. Dates and     */
  /* counts below are the well-established ones; where the record is        */
  /* genuinely contested (the finale) the card says so instead of picking   */
  /* a side.                                                               */
  /* ---------------------------------------------------------------------- */

  const SOPRANOS = [
    {
      id: 'sop-overview',
      q: ['the sopranos', 'what is the sopranos', 'who are the sopranos', 'tell me about the sopranos',
          'sopranos hbo', 'sopranos tv show', 'sopranos series', 'how many seasons of the sopranos',
          'how many sopranos episodes', 'when did the sopranos air', 'who is tony soprano',
          'tony soprano', 'tony soprano character', 'what is the sopranos about'],
      a: 'The Sopranos is an American crime drama created by David Chase that ran on HBO from 10 January 1999 to 10 June 2007 — six seasons, 86 episodes (the sixth was split into 12 and 9 episodes). It follows Tony Soprano, a New Jersey mob boss who has panic attacks and starts seeing a psychiatrist, and spends its runtime on the seam between his two families: the DiMeo crime family and the one at home. It won 21 Primetime Emmy Awards, including Outstanding Drama Series in 2004 (the first cable series to win it) and 2007, plus two Peabody Awards. It is the standard answer to "what started prestige television" — the show that made HBO\'s reputation and made serialised, morally uncomfortable drama the default ambition for everyone who followed.',
      tags: ['culture', 'television', 'crime', 'sopranos']
    },
    {
      id: 'sop-gandolfini',
      q: ['james gandolfini', 'who played tony soprano', 'gandolfini', 'james gandolfini death',
          'how did james gandolfini die', 'gandolfini emmys', 'tony soprano actor'],
      a: 'James Gandolfini (18 September 1961 – 19 June 2013), born in Westwood, New Jersey, played Tony Soprano and won three Primetime Emmy Awards for Outstanding Lead Actor in a Drama Series (2000, 2001 and 2003), along with five Screen Actors Guild Awards and a Golden Globe. He was 6\'1", built like the part, and repeatedly said the role frightened him. He died of a heart attack in Rome on 19 June 2013, aged 51, while on holiday with his family; he was due in Sicily days later to collect an award at the Taormina Film Festival. His son Michael Gandolfini played a young Tony in the 2021 prequel film. Chase\'s verdict after his death was blunt: without Gandolfini there is no Sopranos.',
      tags: ['culture', 'television', 'sopranos', 'figures']
    },
    {
      id: 'sop-finale',
      q: ['sopranos finale', 'made in america sopranos', 'did tony die', 'does tony soprano die',
          'sopranos ending explained', 'why did the sopranos cut to black', 'sopranos last scene',
          'dont stop believin sopranos'],
      a: '"Made in America", the 86th and final episode, aired on 10 June 2007, was written and directed by Chase, and drew about 11.9 million US viewers. The family meet for onion rings at the Holsten\'s diner in Bloomfield, New Jersey; Journey\'s "Don\'t Stop Believin\'" plays on the jukebox; the screen cuts to black and holds for roughly ten seconds with no credits music. Chase wanted the black to run all the way to the HBO whoosh but the Directors Guild of America would not waive the credits. Whether Tony died is deliberately unresolved and Chase has never settled it: he referred to it as "that death scene" in 2019, said in a 2021 interview that the death was what he originally had in mind (before issuing a denial), and told TV Insider in 2024 that the scene means Tony *could* die. The safest reading is his own: the ceiling he was going for was "don\'t stop believing" — the attachments are worth it whether you go tonight or some other night.',
      tags: ['culture', 'television', 'sopranos']
    },
    {
      id: 'sop-cast',
      q: ['sopranos cast', 'who is in the sopranos', 'who plays carmela soprano', 'who plays christopher moltisanti',
          'who plays dr melfi', 'sopranos characters', 'who played junior soprano', 'who plays paulie walnuts',
          'who plays silvio dante', 'sopranos actors'],
      a: 'The core cast: James Gandolfini as Tony; Edie Falco as Carmela (three Emmys, 1999, 2001, 2003); Michael Imperioli as Christopher Moltisanti (Emmy, 2004); Lorraine Bracco as Dr. Jennifer Melfi; Dominic Chianese as Corrado "Junior" Soprano; Aida Turturro as Janice; Jamie-Lynn Sigler as Meadow and Robert Iler as A.J.; Steven Van Zandt (Bruce Springsteen\'s E Street Band guitarist) as Silvio Dante; Tony Sirico as Paulie Walnuts; Drea de Matteo as Adriana La Cerva (Emmy, 2004); Joe Pantoliano as Ralph Cifaretto (Emmy, 2003); Vincent Pastore as Big Pussy Bonpensiero. Sirico, who had a mob-adjacent past in real life, accepted the part on the condition that Paulie would never be written as an informant — a clause the show honoured.',
      tags: ['culture', 'television', 'sopranos']
    },
    {
      id: 'sop-melfi',
      q: ['dr melfi', 'jennifer melfi', 'tony sopranos psychiatrist', 'sopranos therapist',
          'why did melfi stop seeing tony', 'sopranos therapy', 'lorraine bracco sopranos'],
      a: 'Dr. Jennifer Melfi (Lorraine Bracco) is the psychiatrist Tony sees after his first panic attack, and the therapy sessions are the engine of the show: Tony works on his anxiety while lying to her about his actual job, and she is one of the few people he cannot threaten. In the season three finale, "Army of One", she reads a study suggesting that talk therapy helps sociopaths become better at manipulating people, and ends the treatment — a decision she does not explain to him. She is raped earlier that season in "Employee of the Month" and chooses not to report it, a plotline that divided viewers and was reportedly discussed by Chase for years. The show\'s framing device is that the mobster gets the treatment and the audience gets the sessions.',
      tags: ['culture', 'television', 'sopranos']
    },
    {
      id: 'sop-theme',
      q: ['sopranos theme song', 'woke up this morning', 'alabama 3 sopranos', 'sopranos opening song',
          'sopranos music', 'what song plays at the start of the sopranos'],
      a: 'The opening theme is "Woke Up This Morning" by Alabama 3 — a British band of acid-house refugees playing country-blues with a slide guitar and a vocal that arrives like a threat — in its "Chosen One Mix". Chase\'s music supervision became famous for using songs as commentary rather than wallpaper, and for paying for expensive, obscure tracks instead of stock library music. The finale\'s use of Journey\'s "Don\'t Stop Believin\'" sent a song most of the culture had written off back into heavy rotation; the show\'s final scene is the reason many people still hear that song and think of a diner.',
      tags: ['culture', 'television', 'sopranos', 'music']
    },
    {
      id: 'sop-locations',
      q: ['where was the sopranos filmed', 'sopranos filming locations', 'bada bing club', 'satin dolls sopranos',
          'satriales pork store', 'sopranos house', 'where is the sopranos house', 'new jersey sopranos'],
      a: 'New Jersey is a character. Exteriors were shot on location across the state; interiors mostly at Silvercup Studios in Long Island City, which also stood in for Melfi\'s office and the back room of the Bada Bing. The Bada Bing\'s front of house is a real strip club, Satin Dolls, on Route 17 in Lodi. Satriale\'s Pork Store was 101 Kearny Avenue in Kearny, a building used only for filming and demolished in 2007 (rebuilt in Paterson for the 2021 film). Tony\'s house is a private residence at 14 Aspen Drive in North Caldwell — interiors there were used only in the pilot, after which a matching set was built. The opening-credits drive is the Lincoln Tunnel out of Manhattan into New Jersey.',
      tags: ['culture', 'television', 'sopranos', 'new jersey']
    },
    {
      id: 'sop-many-saints',
      q: ['the many saints of newark', 'sopranos movie', 'sopranos prequel', 'sopranos film',
          'many saints of newark 2021', 'is there a sopranos movie'],
      a: 'The Many Saints of Newark (2021) is the Sopranos prequel film, written by Chase and Lawrence Konner and directed by Alan Taylor. It is set in 1967–72 Newark against the riots that gutted the city, and follows young Tony Soprano — played by James Gandolfini\'s son Michael — alongside Dickie Moltisanti (Alessandro Nivoli), Christopher\'s father. Ray Liotta, Vera Farmiga, Jon Bernthal and Corey Stoll co-star. Reviews were mixed, and the recurring complaint was that the film explains things the show deliberately left unexplained: Chase has said the film was conceived as a companion piece rather than a prequel in the usual sense.',
      tags: ['culture', 'television', 'sopranos', 'film']
    },
    {
      id: 'sop-pine-barrens',
      q: ['pine barrens sopranos', 'sopranos pine barrens episode', 'best sopranos episode',
          'who directed pine barrens', 'sopranos russian episode'],
      a: '"Pine Barrens" (season 3, episode 11) is the episode most often named the show\'s best. Paulie and Christopher are sent to collect a debt from a Russian, the plan collapses, they shove him into the Pine Barrens woodland, and he escapes — leaving them lost in the snow overnight with no car, no coat and no plan. It was directed by Steve Buscemi, who had appeared on the show and went on to direct several of its best episodes, and it works because the comedy is played completely straight: two murderers undone by weather and their own incompetence. Chase has said the fate of the Russian was never meant to be resolved; no sequel episode was ever made.',
      tags: ['culture', 'television', 'sopranos']
    },
    {
      id: 'sop-legacy',
      q: ['sopranos legacy', 'why is the sopranos important', 'sopranos influence', 'did the sopranos start prestige tv',
          'best tv show ever sopranos', 'sopranos golden age of television'],
      a: 'The Sopranos is the hinge between the TV that came before and the TV after: an HBO series that treated its audience as adults, put an unlikable protagonist at the centre, and made the point that a show could be a novel. Its immediate children are The Wire, Deadwood, Mad Men (Matthew Weiner was a Sopranos writer and producer) and Breaking Bad, and the antihero-plus-moral-collapse template it popularised is still the default for prestige drama. The price of that influence is visible too: two decades of "difficult male protagonist" shows are its direct descendants. It is routinely placed at or near the top of "best series ever" lists — the BBC\'s 2021 critics\' poll of the 100 greatest TV series of the 21st century put it first.',
      tags: ['culture', 'television', 'sopranos', 'history']
    }
  ];

  /* 5.3 — knowledge base expansion: AI/LLMs, space, climate, tech, health,
     economics, fundamental science, and history/culture. Grounded, hedged
     where a claim is contested, and attributed where a living person is named. */
  const MORE53 = [
    {
      id: 'ai-llm',
      q: ['what is a large language model', 'what is an llm', 'what are llms', 'how do ai chatbots work',
          'what is a language model', 'explain large language models', 'how does chatgpt work'],
      a: 'A large language model (LLM) is a neural network trained on enormous text corpora to predict the next token in a sequence. It does not "know" facts the way a database does; it generates the statistically most likely continuation. Modern chatbots wrap an LLM with a chat interface, guardrails and tools such as search.',
      tags: ['ai', 'tech', 'llm']
    },
    {
      id: 'ai-transformer',
      q: ['what is a transformer', 'explain the transformer architecture', 'what is attention in ai',
          'how do llms work under the hood', 'attention is all you need'],
      a: 'The transformer is the architecture behind modern LLMs, introduced in the 2017 paper "Attention Is All You Need". Instead of processing words one at a time, it uses self-attention to weigh the relevance of every other word in a passage at once, which lets models capture long-range meaning and train efficiently on GPUs.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-rag',
      q: ['what is rag', 'what is retrieval augmented generation', 'rag meaning',
          'how do ai systems use my documents', 'retrieval augmented generation explained'],
      a: 'Retrieval-augmented generation (RAG) fetches relevant documents from a store at query time and asks the model to answer using only that evidence. It grounds the answer in sources you control and reduces fabrication, at the cost of a retrieval step. Arkven uses a small offline corpus in the same spirit — retrieve, then answer.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-finetuning',
      q: ['what is fine tuning', 'what is fine-tuning', 'what does fine tuning do',
          'how are models customised', 'training vs fine tuning'],
      a: 'Fine-tuning adapts a pre-trained model to a narrower task or style by continuing training on a smaller, specialised dataset. It is far cheaper and faster than training from scratch, and it is how a general base model becomes a helpful assistant. "Pre-training" is the original large-scale pass; fine-tuning is the lighter second one.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-quantization',
      q: ['what is quantization in ai', 'what does q4 mean in models', 'what is a quantized model',
          'why are llm weights quantized', 'q4 q8 model meaning'],
      a: 'Quantization shrinks a model\'s numerical weights from 16-bit to lower precision such as 4-bit (Q4) or 8-bit (Q8). It cuts memory and speeds up inference so a model fits on a phone or laptop, with a small, usually acceptable, loss of accuracy. Arkven runs 4-bit and 8-bit models in the browser for exactly this reason.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-embedding',
      q: ['what is an embedding', 'what are vector embeddings', 'how does semantic search work',
          'what is a vector in ai', 'word embeddings explained'],
      a: 'An embedding is a list of numbers that represents the meaning of a word, sentence or image in a high-dimensional space, so that similar things sit close together. Search and retrieval compare embeddings by distance rather than by exact keywords, which is how a system finds "car" near "automobile" without matching the letters.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-webgpu',
      q: ['what is webgpu', 'webgpu vs webgl', 'can browsers run ai', 'what is gpu inference in browser',
          'how does on device ai work'],
      a: 'WebGPU is a browser API that exposes modern GPUs for general computation, not just graphics. It lets a web page run neural-network inference on the device\'s own graphics chip — which is how an in-browser assistant like Arkven can generate answers without sending your text to a server.',
      tags: ['ai', 'tech', 'browser']
    },
    {
      id: 'ai-wasm',
      q: ['what is webassembly', 'what is wasm', 'why run code in the browser', 'what is a wasm runtime',
          'webassembly vs javascript'],
      a: 'WebAssembly (Wasm) is a compact binary instruction format that runs near-native code inside the browser, sandboxed and portable. Where WebGPU is unavailable — most Safari installs, for example — AI runtimes fall back to Wasm on the CPU, which is slower but works everywhere.',
      tags: ['ai', 'tech', 'browser']
    },
    {
      id: 'ai-inference',
      q: ['what is inference in ai', 'what does it mean to run a model', 'what is model inference',
          'training vs inference', 'what happens when i ask an ai'],
      a: 'Inference is the act of running a trained model on new input to get an output — the prediction, the answer, the image. Training builds the model; inference uses it. Every time you ask a chatbot something, the model is performing inference, dozens of times per word it generates.',
      tags: ['ai', 'tech']
    },
    {
      id: 'ai-hallucination',
      q: ['why do ai models make things up', 'what is a hallucination in ai', 'do llms lie',
          'why are chatbots confidently wrong', 'what is ai confabulation'],
      a: 'A model "hallucinates" when it generates a fluent, specific claim that is false — a citation, a date, a quotation that does not exist. It is not lying deliberately; it is predicting plausible text without a fact-checking step. Mitigations include retrieval (RAG), citation checks and grounding the answer in supplied sources.',
      tags: ['ai', 'tech']
    },
    {
      id: 'space-blackhole',
      q: ['what is a black hole', 'what happens inside a black hole', 'what is the event horizon',
          'can light escape a black hole', 'black holes explained'],
      a: 'A black hole is a region where gravity is so strong that nothing, not even light, can escape past a boundary called the event horizon. At the centre lies a singularity where current physics breaks down. We "see" black holes through the matter heated around them and by the gravitational waves they emit when they collide.',
      tags: ['space', 'science']
    },
    {
      id: 'space-jwst',
      q: ['what is the james webb space telescope', 'what is jwst', 'what does the webb telescope do',
          'james webb telescope explained', 'webb vs hubble'],
      a: 'The James Webb Space Telescope, launched in 2021, is the largest space telescope ever flown. It observes in infrared from a point 1.5 million km from Earth, letting it see through dust and look back toward the first galaxies that formed after the Big Bang — farther and earlier than Hubble could.',
      tags: ['space', 'science']
    },
    {
      id: 'space-supernova',
      q: ['what is a supernova', 'what causes a supernova', 'what happens when a star explodes',
          'supernova explained', 'how do stars die'],
      a: 'A supernova is the explosion of a star at the end of its life, briefly outshining an entire galaxy. Massive stars collapse when their core can no longer resist gravity; white dwarfs can also detonate after pulling in too much matter. The blast forges most of the heavy elements — including the iron in your blood.',
      tags: ['space', 'science']
    },
    {
      id: 'space-darkmatter',
      q: ['what is dark matter', 'what is dark energy', 'what is most of the universe made of',
          'why is dark matter mysterious', 'dark matter explained'],
      a: 'Ordinary matter — stars, planets, you — is only about 5% of the universe. Roughly 27% is dark matter, detected only by its gravity, and about 68% is dark energy, the name we give to whatever is accelerating cosmic expansion. Neither has been directly observed; we infer them from how galaxies and space behave.',
      tags: ['space', 'science']
    },
    {
      id: 'space-mars-rover',
      q: ['what is the perseverance rover', 'what is curiosity rover', 'what have we found on mars',
          'did we find life on mars', 'mars rover explained'],
      a: 'NASA has sent several rovers to Mars; Perseverance (2021) and Curiosity (2012) are the active car-sized ones. They study geology and hunt for past conditions that could have supported life, and Perseverance is caching rock samples for a future return to Earth. No confirmed life has been found, but Mars clearly had liquid water long ago.',
      tags: ['space', 'science']
    },
    {
      id: 'climate-change',
      q: ['what causes climate change', 'is climate change real', 'what is global warming',
          'why is the earth warming', 'greenhouse effect explained'],
      a: 'The planet is warming mainly because burning coal, oil and gas releases carbon dioxide that traps heat in the atmosphere — the greenhouse effect amplified by human activity since the Industrial Revolution. The physics is long established; the remaining debate is about speed, impacts and policy, not whether it is happening.',
      tags: ['climate', 'science', 'earth']
    },
    {
      id: 'climate-el-nino',
      q: ['what is el nino', 'what is la nina', 'el nino explained', 'why do weather patterns shift',
          'what is enso'],
      a: 'El Niño and La Niña are opposite phases of a natural Pacific Ocean cycle (ENSO) that shifts where warm water pools and, with it, global rainfall and storm tracks. El Niño tends to bring drought to some regions and floods to others and nudges global average temperatures upward during its year or two.',
      tags: ['climate', 'science', 'earth']
    },
    {
      id: 'climate-ozone',
      q: ['what is the ozone hole', 'is the ozone layer recovering', 'what caused the ozone hole',
          'ozone layer explained', 'montreal protocol'],
      a: 'The ozone layer, ~15–35 km up, shields life from ultraviolet radiation. In the 1980s chemists found a thinning "hole" over Antarctica caused mainly by man-made CFCs, leading to the 1987 Montreal Protocol. It is a rare environmental success: ratified worldwide, and the ozone layer is slowly recovering.',
      tags: ['climate', 'science', 'earth']
    },
    {
      id: 'tech-opensource',
      q: ['what is open source', 'what does open source mean', 'why is open source important',
          'open source explained', 'free software'],
      a: 'Open source means the source code is published so anyone can read, modify and share it. It powers most of the internet — Linux, the web, Android, Python — and rests on licences that keep those freedoms intact. The model trades the secrecy of closed software for transparency, auditability and collaboration.',
      tags: ['tech']
    },
    {
      id: 'tech-gpu',
      q: ['what is a gpu', 'what is a graphics processing unit', 'why are gpus used for ai',
          'cpu vs gpu', 'gpu explained'],
      a: 'A GPU (graphics processing unit) is a chip built to do thousands of simple calculations at once — ideal for rendering images and, it turns out, for the matrix maths that neural networks rely on. That parallel design is why AI training and inference run far faster on GPUs than on ordinary CPUs.',
      tags: ['tech']
    },
    {
      id: 'tech-vectordb',
      q: ['what is a vector database', 'what is a vector store', 'how does semantic search scale',
          'vector database explained', 'what stores embeddings'],
      a: 'A vector database stores embeddings — the numeric meaning-vectors from text or images — and finds the nearest neighbours fast. That is what lets retrieval and RAG return "conceptually similar" results rather than exact keyword matches, even across millions of documents.',
      tags: ['tech', 'ai']
    },
    {
      id: 'health-mrna',
      q: ['what is an mrna vaccine', 'how do mrna vaccines work', 'are mrna vaccines safe',
          'mrna vaccine explained', 'what is in an mrna vaccine'],
      a: 'An mRNA vaccine teaches your cells to make a harmless fragment of a virus — usually a spike protein — so the immune system learns to recognise the real thing. The mRNA is consumed within days and cannot alter your DNA. COVID-19 mRNA vaccines were developed fast because the underlying research had been underway for years.',
      tags: ['health', 'science']
    },
    {
      id: 'econ-inflation',
      q: ['what is inflation', 'why do prices rise', 'what causes inflation', 'inflation explained',
          'what does the inflation rate mean'],
      a: 'Inflation is the rate at which prices across the economy rise, which means each unit of currency buys less. It is usually caused by too much demand chasing too little supply, or by rising costs feeding through to prices. Central banks target a low, stable rate (often ~2%) rather than zero, because a little inflation keeps the economy flexible.',
      tags: ['economics']
    },
    {
      id: 'econ-compound',
      q: ['what is compound interest', 'how does compounding work', 'why is compound interest powerful',
          'compound interest explained', 'what is the snowball effect in money'],
      a: 'Compound interest is interest earned on your previous interest, not just your original sum — so wealth grows faster over time, like a snowball. Starting early matters more than the amount: a few decades of compounding can outweigh decades of larger, later contributions.',
      tags: ['economics', 'math']
    },
    {
      id: 'sci-speedoflight',
      q: ['what is the speed of light', 'how fast is light', 'why is light speed the limit',
          'speed of light explained', 'can anything go faster than light'],
      a: 'Light in a vacuum travels about 299,792 km per second — the fastest anything can move, and the universe\'s speed limit according to relativity. Distances in space are so vast that we see distant objects as they were long ago; the Sun\'s light takes about eight minutes to reach us.',
      tags: ['science', 'physics']
    },
    {
      id: 'hist-magnacarta',
      q: ['what is the magna carta', 'why is magna carta important', 'magna carta explained',
          'what did magna carta do', 'did magna carta invent rights'],
      a: 'The Magna Carta (1215) was a charter forced on England\'s King John by his barons, limiting royal power and asserting that even the king is subject to law. Its specific clauses mostly concerned medieval privileges, but it became an enduring symbol of the rule of law and of rights against arbitrary authority.',
      tags: ['history']
    },
    {
      id: 'hist-renaissance',
      q: ['what was the renaissance', 'when was the renaissance', 'renaissance explained',
          'why was the renaissance important', 'what started the renaissance'],
      a: 'The Renaissance was a cultural rebirth in Europe, roughly from the 14th to the 17th century, that revived interest in classical learning and produced breakthroughs in art, science and thought — Leonardo, Michelangelo, Galileo. It began in Italian city-states whose trade wealth patronised artists and scholars.',
      tags: ['history', 'culture']
    },
    {
      id: 'hist-industrial',
      q: ['what was the industrial revolution', 'when was the industrial revolution',
          'industrial revolution explained', 'why did industry take off', 'what caused industrialisation'],
      a: 'The Industrial Revolution, beginning in Britain in the late 1700s, shifted production from hand tools to steam-powered machines and factories. It raised output and living standards for many, while also driving urban crowding, child labour and new forms of inequality — the template for the modern economy.',
      tags: ['history', 'economics']
    },
    {
      id: 'hist-internet',
      q: ['what is the internet', 'how was the internet invented', 'who created the internet',
          'internet explained', 'what is the world wide web'],
      a: 'The internet is a global network of networks that routes data in small packets between computers. Its roots are US military and academic research in the 1960s–80s; the World Wide Web (Tim Berners-Lee, 1989) is the layer of linked pages on top of it. The two are often confused but are not the same thing.',
      tags: ['tech', 'history']
    },
    {
      id: 'hist-turing',
      q: ['who was alan turing', 'what did alan turing do', 'what is the turing test',
          'turing explained', 'father of computer science'],
      a: 'Alan Turing was a British mathematician who formalised the idea of a general-purpose computer and broke Nazi Germany\'s Enigma cipher in World War II, shortening the war. His "imitation game" framed the question of machine intelligence, and he was persecuted for being gay — pardoned and honoured only decades after his death.',
      tags: ['history', 'tech', 'science']
    }
  ];

  /* 5.5 — entity cards. Each carries an entityId (the person) and a subtopic
     (what the question is about), so retrieval can answer \"Mishima\" with the
     overview, \"Mishima books\" with the works, and \"when did Hitler die\" with the
     death card. `aliases` are exact-match names; they also appear in q so the
     fuzzy index still finds them. Sources are stored references, not live fetches. */
  const MORE55 = [
    {
      id: 'lit-mishima-overview',
      q: ['mishima', 'yukio mishima', 'mishima yukio', 'kimitake hiraoka', 'who was mishima',
          'tell me about yukio mishima'],
      aliases: ['mishima', 'yukio mishima', 'mishima yukio', 'kimitake hiraoka', 'who was mishima', 'tell me about yukio mishima'],
      a: 'Yukio Mishima (1925–1970), born Kimitake Hiraoka, was a Japanese novelist, playwright and essayist. His works include Confessions of a Mask, The Temple of the Golden Pavilion and The Sea of Fertility tetralogy. He is a different author from Haruki Murakami.',
      tags: ['literature', 'japan', 'people'],
      entityId: 'yukio-mishima', subtopic: 'overview',
      src: ['https://www.penguinrandomhouse.com/authors/20849/yukio-mishima/',
            'https://libcat.weber.edu/cgi-bin/koha/opac-authoritiesdetail.pl?authid=496804']
    },
    {
      id: 'lit-mishima-works',
      q: ['mishima books', 'yukio mishima novels', 'what did mishima write', 'sea of fertility books'],
      aliases: ['mishima books', 'yukio mishima novels', 'what did mishima write', 'sea of fertility books'],
      a: 'Mishima\'s fiction includes Confessions of a Mask, The Temple of the Golden Pavilion and The Sailor Who Fell from Grace with the Sea. The Sea of Fertility comprises Spring Snow, Runaway Horses, The Temple of Dawn and The Decay of the Angel.',
      tags: ['literature', 'japan'],
      entityId: 'yukio-mishima', subtopic: 'works',
      src: ['https://www.penguinrandomhouse.com/the-read-down/yukio-mishima-books/']
    },
    {
      id: 'lit-mishima-dates',
      q: ['when was mishima born', 'when did mishima die', 'mishima birth and death', 'mishima real name'],
      aliases: ['when was mishima born', 'when did mishima die', 'mishima birth and death', 'mishima real name'],
      a: 'Yukio Mishima was born on 14 January 1925 and died on 25 November 1970. His birth name was Kimitake Hiraoka; Yukio Mishima was his pen name.',
      tags: ['literature', 'japan', 'dates'],
      entityId: 'yukio-mishima', subtopic: 'dates',
      src: ['https://libcat.weber.edu/cgi-bin/koha/opac-authoritiesdetail.pl?authid=496804']
    },
    {
      id: 'lit-mishima-politics-1970',
      q: ['mishima politics', 'tatenokai', 'shield society', 'mishima incident', 'why did mishima die'],
      aliases: ['mishima politics', 'tatenokai', 'shield society', 'mishima incident', 'why did mishima die'],
      a: 'Mishima advocated emperor-centred Japanese nationalism and founded the Tatenokai (Shield Society), a private militia, in 1968. On 25 November 1970, he and four members took a military commandant hostage in Tokyo and unsuccessfully tried to rally soldiers to their cause. Mishima then died by seppuku, a form of ritual suicide. Interpretations of his motives differ.',
      tags: ['literature', 'japan', 'history'],
      entityId: 'yukio-mishima', subtopic: 'politics',
      src: ['https://en.wikipedia.org/wiki/Yukio_Mishima',
            'https://www.penguinrandomhouse.com/authors/20849/yukio-mishima/']
    },
    {
      id: 'hist-hitler-overview',
      q: ['hitler', 'adolf hitler', 'who was hitler', 'tell me about hitler', 'hitler biography'],
      aliases: ['hitler', 'adolf hitler', 'who was hitler', 'tell me about hitler', 'hitler biography'],
      a: 'Adolf Hitler (1889–1945) was the Austrian-born leader of the Nazi Party and dictator of Germany. Appointed chancellor on 30 January 1933, he consolidated power and combined the presidency and chancellorship in 1934. His regime dismantled democracy, pursued territorial expansion and perpetrated the Holocaust, murdering six million Jews and millions of other victims. Germany\'s invasion of Poland in 1939 began the Second World War in Europe. Hitler died by suicide in Berlin on 30 April 1945.',
      tags: ['ww2', 'people', 'history'],
      entityId: 'hitler', subtopic: 'overview',
      src: ['https://encyclopedia.ushmm.org/content/en/article/adolf-hitler',
            'https://encyclopedia.ushmm.org/content/en/article/adolf-hitler-key-dates']
    }
  ];

  /* ---- 7.2 facts ---- */
  /* One line a card: id, Wikipedia article, kind, the questions it answers, the answer. Written
     in our own words. Every number, date and name was looked up in the article it cites
     (tests/live/check-cards.mjs). */
  const FACTS72 = [
    ['land-afghanistan', 'Afghanistan', 'countries', 'capital of afghanistan; what is the capital of afghanistan; where is afghanistan; tell me about afghanistan; what language do they speak in afghanistan; languages of afghanistan; currency of afghanistan; what currency does afghanistan use', 'Afghanistan is a country in Central and South Asia. Its capital is Kabul, the main languages are Pashto and Dari, and the currency is the Afghan afghani. It is landlocked, and the Hindu Kush mountains run through it.'],
    ['land-albania', 'Albania', 'countries', 'capital of albania; what is the capital of albania; where is albania; tell me about albania; what language do they speak in albania; languages of albania; currency of albania; what currency does albania use', 'Albania is a country in the Balkans in southeastern Europe. Its capital is Tirana, the main language is Albanian, and the currency is the Albanian lek. It has coasts on the Adriatic and Ionian seas.'],
    ['land-algeria', 'Algeria', 'countries', 'capital of algeria; what is the capital of algeria; where is algeria; tell me about algeria; what language do they speak in algeria; languages of algeria; currency of algeria; what currency does algeria use', 'Algeria is a country in North Africa. Its capital is Algiers, the main languages are Arabic and Berber, and the currency is the Algerian dinar. By area it is the largest country in Africa, and most of it is the Sahara.'],
    ['land-andorra', 'Andorra', 'countries', 'capital of andorra; what is the capital of andorra; where is andorra; tell me about andorra; what language do they speak in andorra; languages of andorra; currency of andorra; what currency does andorra use', 'Andorra is a country in the Pyrenees between France and Spain. Its capital is Andorra la Vella, the main language is Catalan, and the currency is the euro. Its two heads of state are the Bishop of Urgell and the President of France.'],
    ['land-angola', 'Angola', 'countries', 'capital of angola; what is the capital of angola; where is angola; tell me about angola; what language do they speak in angola; languages of angola; currency of angola; what currency does angola use', 'Angola is a country in southern Africa on the Atlantic coast. Its capital is Luanda, the main language is Portuguese, and the currency is the Angolan kwanza. It became independent from Portugal in 1975.'],
    ['land-antigua-and-barbuda', 'Antigua and Barbuda', 'countries', 'capital of antigua and barbuda; what is the capital of antigua and barbuda; where is antigua and barbuda; tell me about antigua and barbuda; what language do they speak in antigua and barbuda; languages of antigua and barbuda; currency of antigua and barbuda; what currency does antigua and barbuda use', 'Antigua and Barbuda is a country in the Caribbean. Its capital is St. John\'s, the main language is English, and the currency is the East Caribbean dollar. It is made up of two main islands and became independent in 1981.'],
    ['land-argentina', 'Argentina', 'countries', 'where is argentina; tell me about argentina; what language do they speak in argentina; languages of argentina; currency of argentina; what currency does argentina use', 'Argentina is a country in southern South America. Its capital is Buenos Aires, the main language is Spanish, and the currency is the Argentine peso. Aconcagua, the highest mountain in the Americas, is in its west.'],
    ['land-armenia', 'Armenia', 'countries', 'capital of armenia; what is the capital of armenia; where is armenia; tell me about armenia; what language do they speak in armenia; languages of armenia; currency of armenia; what currency does armenia use', 'Armenia is a country in the South Caucasus. Its capital is Yerevan, the main language is Armenian, and the currency is the Armenian dram. It is usually counted as the first state to adopt Christianity as its official religion, in the early 4th century.'],
    ['land-australia', 'Australia', 'countries', 'capital of australia; where is australia; tell me about australia; what language do they speak in australia; languages of australia; currency of australia; what currency does australia use', 'Australia is a country in Oceania. Its capital is Canberra, the main languages are English, in practice though not by law, and the currency is the Australian dollar. It is the largest country in Oceania and has six states.'],
    ['land-austria', 'Austria', 'countries', 'capital of austria; what is the capital of austria; where is austria; tell me about austria; what language do they speak in austria; languages of austria; currency of austria; what currency does austria use', 'Austria is a country in Central Europe. Its capital is Vienna, the main language is German, and the currency is the euro. It is landlocked and mostly mountainous, with the Alps covering much of the west and south.'],
    ['land-azerbaijan', 'Azerbaijan', 'countries', 'capital of azerbaijan; what is the capital of azerbaijan; where is azerbaijan; tell me about azerbaijan; what language do they speak in azerbaijan; languages of azerbaijan; currency of azerbaijan; what currency does azerbaijan use', 'Azerbaijan is a country in the South Caucasus on the Caspian Sea. Its capital is Baku, the main language is Azerbaijani, and the currency is the Azerbaijani manat. Oil and gas make up most of its exports.'],
    ['land-bahamas', 'Bahamas', 'countries', 'capital of the bahamas; what is the capital of the bahamas; where is the bahamas; tell me about the bahamas; what language do they speak in the bahamas; languages of the bahamas; currency of the bahamas; what currency does the bahamas use', 'The Bahamas is a country in the Atlantic, southeast of Florida. Its capital is Nassau, the main language is English, and the currency is the Bahamian dollar. It is a chain of more than 700 islands and became independent in 1973.'],
    ['land-bahrain', 'Bahrain', 'countries', 'capital of bahrain; what is the capital of bahrain; where is bahrain; tell me about bahrain; what language do they speak in bahrain; languages of bahrain; currency of bahrain; what currency does bahrain use', 'Bahrain is a country in the Persian Gulf. Its capital is Manama, the main language is Arabic, and the currency is the Bahraini dinar. It is an island country joined to Saudi Arabia by the King Fahd Causeway.'],
    ['land-bangladesh', 'Bangladesh', 'countries', 'capital of bangladesh; what is the capital of bangladesh; where is bangladesh; tell me about bangladesh; what language do they speak in bangladesh; languages of bangladesh; currency of bangladesh; what currency does bangladesh use', 'Bangladesh is a country in South Asia. Its capital is Dhaka, the main language is Bengali, and the currency is the Bangladeshi taka. It became independent from Pakistan in 1971.'],
    ['land-barbados', 'Barbados', 'countries', 'capital of barbados; what is the capital of barbados; where is barbados; tell me about barbados; what language do they speak in barbados; languages of barbados; currency of barbados; what currency does barbados use', 'Barbados is a country in the Caribbean. Its capital is Bridgetown, the main language is English, and the currency is the Barbadian dollar. It became a republic in 2021, replacing the British monarch as head of state.'],
    ['land-belarus', 'Belarus', 'countries', 'capital of belarus; what is the capital of belarus; where is belarus; tell me about belarus; what language do they speak in belarus; languages of belarus; currency of belarus; what currency does belarus use', 'Belarus is a country in Eastern Europe. Its capital is Minsk, the main languages are Belarusian and Russian, and the currency is the Belarusian ruble. It is landlocked and was part of the Soviet Union until 1991.'],
    ['land-belgium', 'Belgium', 'countries', 'capital of belgium; what is the capital of belgium; where is belgium; tell me about belgium; what language do they speak in belgium; languages of belgium; currency of belgium; what currency does belgium use', 'Belgium is a country in Western Europe. Its capital is Brussels, the main languages are Dutch, French and German, and the currency is the euro. Brussels hosts the main institutions of the European Union and the headquarters of NATO.'],
    ['land-belize', 'Belize', 'countries', 'capital of belize; what is the capital of belize; where is belize; tell me about belize; what language do they speak in belize; languages of belize; currency of belize; what currency does belize use', 'Belize is a country in Central America. Its capital is Belmopan, the main language is English, and the currency is the Belize dollar. It was called British Honduras until 1973.'],
    ['land-benin', 'Benin', 'countries', 'capital of benin; what is the capital of benin; where is benin; tell me about benin; what language do they speak in benin; languages of benin; currency of benin; what currency does benin use', 'Benin is a country in West Africa. Its capital is Porto-Novo, the main language is French, and the currency is the West African CFA franc. The seat of government is in Cotonou, its largest city.'],
    ['land-bhutan', 'Bhutan', 'countries', 'capital of bhutan; what is the capital of bhutan; where is bhutan; tell me about bhutan; what language do they speak in bhutan; languages of bhutan; currency of bhutan; what currency does bhutan use', 'Bhutan is a country in the eastern Himalayas in South Asia. Its capital is Thimphu, the main language is Dzongkha, and the currency is the Bhutanese ngultrum. It is known for measuring gross national happiness.'],
    ['land-bolivia', 'Bolivia', 'countries', 'capital of bolivia; what is the capital of bolivia; where is bolivia; tell me about bolivia; what language do they speak in bolivia; languages of bolivia; currency of bolivia; what currency does bolivia use', 'Bolivia is a country in central South America. Its capital is Sucre, the main languages are Spanish and 36 indigenous languages, and the currency is the boliviano. Sucre is the constitutional capital, and the government sits in La Paz.'],
    ['land-bosnia-and-herzegovina', 'Bosnia and Herzegovina', 'countries', 'capital of bosnia and herzegovina; what is the capital of bosnia and herzegovina; where is bosnia and herzegovina; tell me about bosnia and herzegovina; what language do they speak in bosnia and herzegovina; languages of bosnia and herzegovina; currency of bosnia and herzegovina; what currency does bosnia and herzegovina use', 'Bosnia and Herzegovina is a country in the Balkans in southeastern Europe. Its capital is Sarajevo, the main languages are Bosnian, Croatian and Serbian, and the currency is the convertible mark. Its war from 1992 to 1995 ended with the Dayton Agreement.'],
    ['land-botswana', 'Botswana', 'countries', 'capital of botswana; what is the capital of botswana; where is botswana; tell me about botswana; what language do they speak in botswana; languages of botswana; currency of botswana; what currency does botswana use', 'Botswana is a country in southern Africa. Its capital is Gaborone, the main language is English, and the currency is the Botswana pula. The Kalahari Desert covers most of it, and diamonds are its main export.'],
    ['land-brazil', 'Brazil', 'countries', 'what is the capital of brazil; where is brazil; tell me about brazil; what language do they speak in brazil; languages of brazil; currency of brazil; what currency does brazil use', 'Brazil is a country in eastern South America. Its capital is Brasília, the main language is Portuguese, and the currency is the Brazilian real. It is the largest country in South America and holds most of the Amazon rainforest.'],
    ['land-brunei', 'Brunei', 'countries', 'capital of brunei; what is the capital of brunei; where is brunei; tell me about brunei; what language do they speak in brunei; languages of brunei; currency of brunei; what currency does brunei use', 'Brunei is a country in the island of Borneo in Southeast Asia. Its capital is Bandar Seri Begawan, the main language is Malay, and the currency is the Brunei dollar. It is an absolute monarchy ruled by a sultan.'],
    ['land-bulgaria', 'Bulgaria', 'countries', 'capital of bulgaria; what is the capital of bulgaria; where is bulgaria; tell me about bulgaria; what language do they speak in bulgaria; languages of bulgaria; currency of bulgaria; what currency does bulgaria use', 'Bulgaria is a country in the Balkans in southeastern Europe. Its capital is Sofia, the main language is Bulgarian, and the currency is the euro. It joined the European Union in 2007 and replaced the lev with the euro in 2026.'],
    ['land-burkina-faso', 'Burkina Faso', 'countries', 'capital of burkina faso; what is the capital of burkina faso; where is burkina faso; tell me about burkina faso; what language do they speak in burkina faso; languages of burkina faso; currency of burkina faso; what currency does burkina faso use', 'Burkina Faso is a country in West Africa. Its capital is Ouagadougou, the main languages are Mooré, Bissa, Dyula and Fula, and the currency is the West African CFA franc. It was called Upper Volta until 1984.'],
    ['land-burundi', 'Burundi', 'countries', 'capital of burundi; what is the capital of burundi; where is burundi; tell me about burundi; what language do they speak in burundi; languages of burundi; currency of burundi; what currency does burundi use', 'Burundi is a country in East Africa. Its capital is Gitega, the main languages are Kirundi, French and English, and the currency is the Burundian franc. Bujumbura is its largest city and was the capital until 2019.'],
    ['land-cambodia', 'Cambodia', 'countries', 'capital of cambodia; what is the capital of cambodia; where is cambodia; tell me about cambodia; what language do they speak in cambodia; languages of cambodia; currency of cambodia; what currency does cambodia use', 'Cambodia is a country in Southeast Asia. Its capital is Phnom Penh, the main language is Khmer, and the currency is the Cambodian riel. The temple complex of Angkor Wat appears on its flag.'],
    ['land-cameroon', 'Cameroon', 'countries', 'capital of cameroon; what is the capital of cameroon; where is cameroon; tell me about cameroon; what language do they speak in cameroon; languages of cameroon; currency of cameroon; what currency does cameroon use', 'Cameroon is a country in Central Africa. Its capital is Yaoundé, the main languages are French and English, and the currency is the Central African CFA franc. Douala is its largest city.'],
    ['land-canada', 'Canada', 'countries', 'what is the capital of canada; where is canada; tell me about canada; what language do they speak in canada; languages of canada; currency of canada; what currency does canada use', 'Canada is a country in northern North America. Its capital is Ottawa, the main languages are English and French, and the currency is the Canadian dollar. It is the second-largest country in the world by area.'],
    ['land-cape-verde', 'Cape Verde', 'countries', 'capital of cape verde; what is the capital of cape verde; where is cape verde; tell me about cape verde; what language do they speak in cape verde; languages of cape verde; currency of cape verde; what currency does cape verde use', 'Cape Verde is a country in the Atlantic off West Africa. Its capital is Praia, the main language is Portuguese, and the currency is the Cape Verdean escudo. It is a group of ten volcanic islands.'],
    ['land-central-african-republic', 'Central African Republic', 'countries', 'capital of the central african republic; what is the capital of the central african republic; where is the central african republic; tell me about the central african republic; what language do they speak in the central african republic; languages of the central african republic; currency of the central african republic; what currency does the central african republic use', 'The Central African Republic is a country in Central Africa. Its capital is Bangui, the main languages are French and Sango, and the currency is the Central African CFA franc. It is landlocked and became independent from France in 1960.'],
    ['land-chad', 'Chad', 'countries', 'capital of chad; what is the capital of chad; where is chad; tell me about chad; what language do they speak in chad; languages of chad; currency of chad; what currency does chad use', 'Chad is a country in north-central Africa. Its capital is N\'Djamena, the main languages are French and Arabic, and the currency is the Central African CFA franc. It is named after Lake Chad.'],
    ['land-chile', 'Chile', 'countries', 'capital of chile; what is the capital of chile; where is chile; tell me about chile; what language do they speak in chile; languages of chile; currency of chile; what currency does chile use', 'Chile is a country in the west coast of South America. Its capital is Santiago, the main language is Spanish, and the currency is the Chilean peso. The Atacama Desert in its north is the driest non-polar desert in the world.'],
    ['land-china', 'China', 'countries', 'capital of china; what is the capital of china; where is china; tell me about china; what language do they speak in china; languages of china; currency of china; what currency does china use', 'China is a country in East Asia. Its capital is Beijing, the main language is Mandarin Chinese, and the currency is the renminbi, whose basic unit is the yuan. The People\'s Republic was founded on 1 October 1949.'],
    ['land-colombia', 'Colombia', 'countries', 'capital of colombia; what is the capital of colombia; where is colombia; tell me about colombia; what language do they speak in colombia; languages of colombia; currency of colombia; what currency does colombia use', 'Colombia is a country in northwestern South America. Its capital is Bogotá, the main language is Spanish, and the currency is the Colombian peso. It is the only country in South America with coasts on both the Pacific and the Caribbean.'],
    ['land-comoros', 'Comoros', 'countries', 'capital of the comoros; what is the capital of the comoros; where is the comoros; tell me about the comoros; what language do they speak in the comoros; languages of the comoros; currency of the comoros; what currency does the comoros use', 'The Comoros is a country in the Indian Ocean off East Africa. Its capital is Moroni, the main languages are Comorian, French and Arabic, and the currency is the Comorian franc. It became independent from France in 1975.'],
    ['land-costa-rica', 'Costa Rica', 'countries', 'capital of costa rica; what is the capital of costa rica; where is costa rica; tell me about costa rica; what language do they speak in costa rica; languages of costa rica; currency of costa rica; what currency does costa rica use', 'Costa Rica is a country in Central America. Its capital is San José, the main language is Spanish, and the currency is the Costa Rican colón. It abolished its army in 1949.'],
    ['land-croatia', 'Croatia', 'countries', 'capital of croatia; what is the capital of croatia; where is croatia; tell me about croatia; what language do they speak in croatia; languages of croatia; currency of croatia; what currency does croatia use', 'Croatia is a country in southeastern Europe on the Adriatic. Its capital is Zagreb, the main language is Croatian, and the currency is the euro. It joined the European Union in 2013 and adopted the euro in 2023.'],
    ['land-cuba', 'Cuba', 'countries', 'capital of cuba; what is the capital of cuba; tell me about cuba; what language do they speak in cuba; languages of cuba; currency of cuba; what currency does cuba use', 'Cuba is a country in the Caribbean. Its capital is Havana, the main language is Spanish, and the currency is the Cuban peso. It is the largest island country in the Caribbean.'],
    ['land-cyprus', 'Cyprus', 'countries', 'capital of cyprus; what is the capital of cyprus; where is cyprus; tell me about cyprus; what language do they speak in cyprus; languages of cyprus; currency of cyprus; what currency does cyprus use', 'Cyprus is a country in the eastern Mediterranean. Its capital is Nicosia, the main languages are Greek and Turkish, and the currency is the euro. It has been divided since 1974, when Turkey invaded the north.'],
    ['land-czech-republic', 'Czech Republic', 'countries', 'capital of the czech republic; what is the capital of the czech republic; where is the czech republic; tell me about the czech republic; what language do they speak in the czech republic; languages of the czech republic; currency of the czech republic; what currency does the czech republic use', 'The Czech Republic is a country in Central Europe. Its capital is Prague, the main language is Czech, and the currency is the Czech koruna. It was created on 1 January 1993, when Czechoslovakia split in two.'],
    ['land-democratic-republic-of-the-congo', 'Democratic Republic of the Congo', 'countries', 'capital of the democratic republic of the congo; what is the capital of the democratic republic of the congo; where is the democratic republic of the congo; tell me about the democratic republic of the congo; what language do they speak in the democratic republic of the congo; languages of the democratic republic of the congo; currency of the democratic republic of the congo; what currency does the democratic republic of the congo use', 'The Democratic Republic of the Congo is a country in Central Africa. Its capital is Kinshasa, the main language is French, and the currency is the Congolese franc. It is the second-largest country in Africa by area and was called Zaire from 1971 to 1997.'],
    ['land-denmark', 'Denmark', 'countries', 'capital of denmark; what is the capital of denmark; where is denmark; tell me about denmark; what language do they speak in denmark; languages of denmark; currency of denmark; what currency does denmark use', 'Denmark is a country in Northern Europe. Its capital is Copenhagen, the main language is Danish, and the currency is the Danish krone. The Kingdom of Denmark also includes Greenland and the Faroe Islands.'],
    ['land-djibouti', 'Djibouti', 'countries', 'capital of djibouti; what is the capital of djibouti; where is djibouti; tell me about djibouti; what language do they speak in djibouti; languages of djibouti; currency of djibouti; what currency does djibouti use', 'Djibouti is a country in the Horn of Africa. Its capital is Djibouti City, the main languages are French and Arabic, and the currency is the Djiboutian franc. It sits beside the Bab-el-Mandeb strait at the mouth of the Red Sea.'],
    ['land-dominica', 'Dominica', 'countries', 'capital of dominica; what is the capital of dominica; where is dominica; tell me about dominica; what language do they speak in dominica; languages of dominica; currency of dominica; what currency does dominica use', 'Dominica is a country in the Caribbean. Its capital is Roseau, the main language is English, and the currency is the East Caribbean dollar. It is a mountainous volcanic island and not the same country as the Dominican Republic.'],
    ['land-dominican-republic', 'Dominican Republic', 'countries', 'capital of the dominican republic; what is the capital of the dominican republic; where is the dominican republic; tell me about the dominican republic; what language do they speak in the dominican republic; languages of the dominican republic; currency of the dominican republic; what currency does the dominican republic use', 'The Dominican Republic is a country in the island of Hispaniola in the Caribbean. Its capital is Santo Domingo, the main language is Spanish, and the currency is the Dominican peso. It shares the island with Haiti.'],
    ['land-east-timor', 'East Timor', 'countries', 'capital of east timor; what is the capital of east timor; where is east timor; tell me about east timor; what language do they speak in east timor; languages of east timor; currency of east timor; what currency does east timor use', 'East Timor is a country in Southeast Asia. Its capital is Dili, the main languages are Tetum and Portuguese, and the currency is the United States dollar. Also called Timor-Leste, it became independent in 2002.'],
    ['land-ecuador', 'Ecuador', 'countries', 'capital of ecuador; what is the capital of ecuador; where is ecuador; tell me about ecuador; what language do they speak in ecuador; languages of ecuador; currency of ecuador; what currency does ecuador use', 'Ecuador is a country in northwestern South America. Its capital is Quito, the main language is Spanish, and the currency is the United States dollar. The Galápagos Islands belong to it, and the equator gives it its name.'],
    ['land-egypt', 'Egypt', 'countries', 'what is the capital of egypt; where is egypt; tell me about egypt; what language do they speak in egypt; languages of egypt; currency of egypt; what currency does egypt use', 'Egypt is a country in northeast Africa. Its capital is Cairo, the main language is Arabic, and the currency is the Egyptian pound. Nearly all of its people live along the Nile.'],
    ['land-el-salvador', 'El Salvador', 'countries', 'capital of el salvador; what is the capital of el salvador; where is el salvador; tell me about el salvador; what language do they speak in el salvador; languages of el salvador; currency of el salvador; what currency does el salvador use', 'El Salvador is a country in Central America. Its capital is San Salvador, the main language is Spanish, and the currency is the United States dollar. It is the smallest country in mainland Central America.'],
    ['land-equatorial-guinea', 'Equatorial Guinea', 'countries', 'capital of equatorial guinea; what is the capital of equatorial guinea; where is equatorial guinea; tell me about equatorial guinea; what language do they speak in equatorial guinea; languages of equatorial guinea; currency of equatorial guinea; what currency does equatorial guinea use', 'Equatorial Guinea is a country in Central Africa. Its capital is Ciudad de la Paz, the main languages are Spanish, French and Portuguese, and the currency is the Central African CFA franc. It is the only country in Africa where Spanish is an official language. Its seat of government moved from Malabo to Ciudad de la Paz in January 2026.'],
    ['land-eritrea', 'Eritrea', 'countries', 'capital of eritrea; what is the capital of eritrea; where is eritrea; tell me about eritrea; what language do they speak in eritrea; languages of eritrea; currency of eritrea; what currency does eritrea use', 'Eritrea is a country in the Horn of Africa on the Red Sea. Its capital is Asmara, the main languages are Tigrinya, Arabic and English in practice, and the currency is the Eritrean nakfa. It became independent from Ethiopia in 1993.'],
    ['land-estonia', 'Estonia', 'countries', 'capital of estonia; what is the capital of estonia; where is estonia; tell me about estonia; what language do they speak in estonia; languages of estonia; currency of estonia; what currency does estonia use', 'Estonia is a country in the Baltic coast of Northern Europe. Its capital is Tallinn, the main language is Estonian, and the currency is the euro. It is known for its online public services and was part of the Soviet Union until 1991.'],
    ['land-eswatini', 'Eswatini', 'countries', 'capital of eswatini; what is the capital of eswatini; where is eswatini; tell me about eswatini; what language do they speak in eswatini; languages of eswatini; currency of eswatini; what currency does eswatini use', 'Eswatini is a country in southern Africa. Its capital is Mbabane, the main languages are Swazi and English, and the currency is the Swazi lilangeni. It was called Swaziland until 2018.'],
    ['land-ethiopia', 'Ethiopia', 'countries', 'capital of ethiopia; what is the capital of ethiopia; where is ethiopia; tell me about ethiopia; what language do they speak in ethiopia; languages of ethiopia; currency of ethiopia; what currency does ethiopia use', 'Ethiopia is a country in the Horn of Africa. Its capital is Addis Ababa, the main languages are Amharic, Afar, Oromo, Somali and Tigrinya, and the currency is the Ethiopian birr. It is the most populous landlocked country in the world, and the African Union has its headquarters there.'],
    ['land-fiji', 'Fiji', 'countries', 'capital of fiji; what is the capital of fiji; where is fiji; tell me about fiji; what language do they speak in fiji; languages of fiji; currency of fiji; what currency does fiji use', 'Fiji is a country in the South Pacific. Its capital is Suva, the main languages are English, Fijian and Fiji Hindi, and the currency is the Fijian dollar. It is an archipelago of more than 330 islands.'],
    ['land-finland', 'Finland', 'countries', 'capital of finland; what is the capital of finland; where is finland; tell me about finland; what language do they speak in finland; languages of finland; currency of finland; what currency does finland use', 'Finland is a country in Northern Europe. Its capital is Helsinki, the main languages are Finnish and Swedish, and the currency is the euro. It became independent from Russia in 1917 and joined NATO in 2023.'],
    ['land-france', 'France', 'countries', 'where is france; tell me about france; what language do they speak in france; languages of france; currency of france; what currency does france use', 'France is a country in Western Europe. Its capital is Paris, the main language is French, and the currency is the euro. Its current republic, the Fifth, was founded in 1958 by Charles de Gaulle.'],
    ['land-gabon', 'Gabon', 'countries', 'capital of gabon; what is the capital of gabon; where is gabon; tell me about gabon; what language do they speak in gabon; languages of gabon; currency of gabon; what currency does gabon use', 'Gabon is a country in the Atlantic coast of Central Africa. Its capital is Libreville, the main language is French, and the currency is the Central African CFA franc. Forests cover most of the country.'],
    ['land-gambia', 'Gambia', 'countries', 'capital of the gambia; what is the capital of the gambia; where is the gambia; tell me about the gambia; what language do they speak in the gambia; languages of the gambia; currency of the gambia; what currency does the gambia use', 'The Gambia is a country in West Africa. Its capital is Banjul, the main language is English, and the currency is the Gambian dalasi. It is the smallest country in mainland Africa and follows the Gambia River.'],
    ['land-georgia', 'Georgia (country)', 'countries', 'capital of georgia; what is the capital of georgia; where is georgia; tell me about georgia; what language do they speak in georgia; languages of georgia; currency of georgia; what currency does georgia use', 'Georgia is a country in the Caucasus, between Europe and Asia. Its capital is Tbilisi, the main language is Georgian, and the currency is the Georgian lari. Joseph Stalin was born there, in the town of Gori.'],
    ['land-germany', 'Germany', 'countries', 'where is germany; tell me about germany; what language do they speak in germany; languages of germany; currency of germany; what currency does germany use', 'Germany is a country in Central Europe. Its capital is Berlin, the main language is German, and the currency is the euro. East and West Germany were reunited on 3 October 1990.'],
    ['land-ghana', 'Ghana', 'countries', 'capital of ghana; what is the capital of ghana; where is ghana; tell me about ghana; what language do they speak in ghana; languages of ghana; currency of ghana; what currency does ghana use', 'Ghana is a country in West Africa. Its capital is Accra, the main language is English, and the currency is the Ghanaian cedi. In 1957 it became the first colony in sub-Saharan Africa to gain independence.'],
    ['land-greece', 'Greece', 'countries', 'where is greece; tell me about greece; what language do they speak in greece; languages of greece; currency of greece; what currency does greece use', 'Greece is a country in southeastern Europe. Its capital is Athens, the main language is Greek, and the currency is the euro. It became independent from the Ottoman Empire after a war that began in 1821.'],
    ['land-grenada', 'Grenada', 'countries', 'capital of grenada; what is the capital of grenada; where is grenada; tell me about grenada; what language do they speak in grenada; languages of grenada; currency of grenada; what currency does grenada use', 'Grenada is a country in the Caribbean. Its capital is St. George\'s, the main language is English, and the currency is the East Caribbean dollar. It is known for nutmeg, which appears on its flag. The United States invaded it in 1983.'],
    ['land-guatemala', 'Guatemala', 'countries', 'capital of guatemala; what is the capital of guatemala; where is guatemala; tell me about guatemala; what language do they speak in guatemala; languages of guatemala; currency of guatemala; what currency does guatemala use', 'Guatemala is a country in Central America. Its capital is Guatemala City, the main language is Spanish, and the currency is the Guatemalan quetzal. The ancient Maya city of Tikal is in its north.'],
    ['land-guinea', 'Guinea', 'countries', 'capital of guinea; what is the capital of guinea; where is guinea; tell me about guinea; what language do they speak in guinea; languages of guinea; currency of guinea; what currency does guinea use', 'Guinea is a country in West Africa. Its capital is Conakry, the main language is French, and the currency is the Guinean franc. It has some of the largest known reserves of bauxite, the ore of aluminium.'],
    ['land-guinea-bissau', 'Guinea-Bissau', 'countries', 'capital of guinea-bissau; what is the capital of guinea-bissau; where is guinea-bissau; tell me about guinea-bissau; what language do they speak in guinea-bissau; languages of guinea-bissau; currency of guinea-bissau; what currency does guinea-bissau use', 'Guinea-Bissau is a country in West Africa. Its capital is Bissau, the main language is Portuguese, and the currency is the West African CFA franc. It declared independence from Portugal in 1973.'],
    ['land-guyana', 'Guyana', 'countries', 'capital of guyana; what is the capital of guyana; where is guyana; tell me about guyana; what language do they speak in guyana; languages of guyana; currency of guyana; what currency does guyana use', 'Guyana is a country in the north coast of South America. Its capital is Georgetown, the main language is English, and the currency is the Guyanese dollar. It is the only country in South America with English as its official language.'],
    ['land-haiti', 'Haiti', 'countries', 'capital of haiti; what is the capital of haiti; where is haiti; tell me about haiti; what language do they speak in haiti; languages of haiti; currency of haiti; what currency does haiti use', 'Haiti is a country in the island of Hispaniola in the Caribbean. Its capital is Port-au-Prince, the main languages are French and Haitian Creole, and the currency is the Haitian gourde. It became independent in 1804 after a successful revolt by enslaved people.'],
    ['land-honduras', 'Honduras', 'countries', 'capital of honduras; what is the capital of honduras; where is honduras; tell me about honduras; what language do they speak in honduras; languages of honduras; currency of honduras; what currency does honduras use', 'Honduras is a country in Central America. Its capital is Tegucigalpa, the main language is Spanish, and the currency is the Honduran lempira. The ruins of the Maya city of Copán are there.'],
    ['land-hungary', 'Hungary', 'countries', 'capital of hungary; what is the capital of hungary; where is hungary; tell me about hungary; what language do they speak in hungary; languages of hungary; currency of hungary; what currency does hungary use', 'Hungary is a country in Central Europe. Its capital is Budapest, the main language is Hungarian, and the currency is the Hungarian forint. The Danube runs through its capital.'],
    ['land-iceland', 'Iceland', 'countries', 'capital of iceland; what is the capital of iceland; where is iceland; tell me about iceland; what language do they speak in iceland; languages of iceland; currency of iceland; what currency does iceland use', 'Iceland is a country in the North Atlantic. Its capital is Reykjavík, the main language is Icelandic, and the currency is the Icelandic króna. Its parliament, the Althing, was founded in 930.'],
    ['land-india', 'India', 'countries', 'what is the capital of india; where is india; tell me about india; what language do they speak in india; languages of india; currency of india; what currency does india use', 'India is a country in South Asia. Its capital is New Delhi, the main languages are Hindi and English, and the currency is the Indian rupee. It is the most populous country in the world and became independent from Britain in 1947.'],
    ['land-indonesia', 'Indonesia', 'countries', 'capital of indonesia; what is the capital of indonesia; where is indonesia; tell me about indonesia; what language do they speak in indonesia; languages of indonesia; currency of indonesia; what currency does indonesia use', 'Indonesia is a country in Southeast Asia. Its capital is Jakarta, the main language is Indonesian, and the currency is the Indonesian rupiah. It is a group of more than 17,000 islands and has the largest Muslim population of any country. A new capital, Nusantara, is being built.'],
    ['land-iran', 'Iran', 'countries', 'capital of iran; what is the capital of iran; tell me about iran; what language do they speak in iran; languages of iran; currency of iran; what currency does iran use', 'Iran is a country in West Asia. Its capital is Tehran, the main language is Persian, and the currency is the Iranian rial. It was called Persia abroad until 1935, and became an Islamic republic in 1979.'],
    ['land-iraq', 'Iraq', 'countries', 'capital of iraq; what is the capital of iraq; where is iraq; tell me about iraq; what language do they speak in iraq; languages of iraq; currency of iraq; what currency does iraq use', 'Iraq is a country in West Asia. Its capital is Baghdad, the main languages are Arabic and Kurdish, and the currency is the Iraqi dinar. The Tigris and Euphrates run through it, the land of ancient Mesopotamia.'],
    ['land-ireland', 'Ireland', 'countries', 'capital of ireland; what is the capital of ireland; where is ireland; tell me about ireland; what language do they speak in ireland; languages of ireland; currency of ireland; what currency does ireland use', 'Ireland is a country in northwestern Europe. Its capital is Dublin, the main languages are Irish and English, and the currency is the euro. It covers about five-sixths of the island of Ireland; the rest is Northern Ireland, part of the United Kingdom.'],
    ['land-israel', 'Israel', 'countries', 'capital of israel; what is the capital of israel; where is israel; tell me about israel; what language do they speak in israel; languages of israel; currency of israel; what currency does israel use', 'Israel is a country in the eastern Mediterranean in West Asia. Its capital is Jerusalem, the main language is Hebrew, and the currency is the Israeli new shekel. It was founded in 1948. Its capital is Jerusalem by its own law, though most countries keep their embassies in Tel Aviv.'],
    ['land-italy', 'Italy', 'countries', 'what is the capital of italy; where is italy; tell me about italy; what language do they speak in italy; languages of italy; currency of italy; what currency does italy use', 'Italy is a country in southern Europe. Its capital is Rome, the main language is Italian, and the currency is the euro. It surrounds two small countries, San Marino and Vatican City.'],
    ['land-ivory-coast', 'Ivory Coast', 'countries', 'capital of ivory coast; what is the capital of ivory coast; where is ivory coast; tell me about ivory coast; what language do they speak in ivory coast; languages of ivory coast; currency of ivory coast; what currency does ivory coast use', 'Ivory Coast is a country in West Africa. Its capital is Yamoussoukro, the main language is French, and the currency is the West African CFA franc. Also called Côte d\'Ivoire, it is the largest producer of cocoa beans in the world. Abidjan is its largest city.'],
    ['land-jamaica', 'Jamaica', 'countries', 'capital of jamaica; what is the capital of jamaica; where is jamaica; tell me about jamaica; what language do they speak in jamaica; languages of jamaica; currency of jamaica; what currency does jamaica use', 'Jamaica is a country in the Caribbean. Its capital is Kingston, the main language is English, and the currency is the Jamaican dollar. Reggae music and the Rastafari movement began there.'],
    ['land-japan', 'Japan', 'countries', 'where is japan; what language do they speak in japan; languages of japan; currency of japan; what currency does japan use', 'Japan is a country in East Asia. Its capital is Tokyo, the main language is Japanese, and the currency is the Japanese yen. Its four largest islands are Honshu, Hokkaido, Kyushu and Shikoku.'],
    ['land-jordan', 'Jordan', 'countries', 'capital of jordan; what is the capital of jordan; where is jordan; tell me about jordan; what language do they speak in jordan; languages of jordan; currency of jordan; what currency does jordan use', 'Jordan is a country in West Asia. Its capital is Amman, the main language is Arabic, and the currency is the Jordanian dinar. The ancient rock-cut city of Petra is in its south.'],
    ['land-kazakhstan', 'Kazakhstan', 'countries', 'capital of kazakhstan; what is the capital of kazakhstan; where is kazakhstan; tell me about kazakhstan; what language do they speak in kazakhstan; languages of kazakhstan; currency of kazakhstan; what currency does kazakhstan use', 'Kazakhstan is a country in Central Asia. Its capital is Astana, the main languages are Kazakh and Russian, and the currency is the Kazakhstani tenge. It is the largest landlocked country in the world.'],
    ['land-kenya', 'Kenya', 'countries', 'where is kenya; tell me about kenya; what language do they speak in kenya; languages of kenya; currency of kenya; what currency does kenya use', 'Kenya is a country in East Africa. Its capital is Nairobi, the main languages are Swahili and English, and the currency is the Kenyan shilling. Mount Kenya, its highest point, is the second-highest mountain in Africa.'],
    ['land-kiribati', 'Kiribati', 'countries', 'capital of kiribati; what is the capital of kiribati; where is kiribati; tell me about kiribati; what language do they speak in kiribati; languages of kiribati; currency of kiribati; what currency does kiribati use', 'Kiribati is a country in the central Pacific. Its capital is South Tarawa, the main languages are English and Gilbertese, and the currency is the Australian dollar. Its islands spread across all four hemispheres.'],
    ['land-kosovo', 'Kosovo', 'countries', 'capital of kosovo; what is the capital of kosovo; where is kosovo; tell me about kosovo; what language do they speak in kosovo; languages of kosovo; currency of kosovo; what currency does kosovo use', 'Kosovo is a country in the Balkans in southeastern Europe. Its capital is Pristina, the main languages are Albanian and Serbian, and the currency is the euro. It declared independence from Serbia in 2008, which Serbia and some other countries do not recognise.'],
    ['land-kuwait', 'Kuwait', 'countries', 'capital of kuwait; what is the capital of kuwait; where is kuwait; tell me about kuwait; what language do they speak in kuwait; languages of kuwait; currency of kuwait; what currency does kuwait use', 'Kuwait is a country in the Persian Gulf. Its capital is Kuwait City, the main language is Arabic, and the currency is the Kuwaiti dinar. Iraq invaded it in August 1990, which led to the Gulf War.'],
    ['land-kyrgyzstan', 'Kyrgyzstan', 'countries', 'capital of kyrgyzstan; what is the capital of kyrgyzstan; where is kyrgyzstan; tell me about kyrgyzstan; what language do they speak in kyrgyzstan; languages of kyrgyzstan; currency of kyrgyzstan; what currency does kyrgyzstan use', 'Kyrgyzstan is a country in Central Asia. Its capital is Bishkek, the main languages are Kyrgyz and Russian, and the currency is the Kyrgyz som. It is landlocked and mountainous, with the Tian Shan covering most of it.'],
    ['land-laos', 'Laos', 'countries', 'capital of laos; what is the capital of laos; where is laos; tell me about laos; what language do they speak in laos; languages of laos; currency of laos; what currency does laos use', 'Laos is a country in Southeast Asia. Its capital is Vientiane, the main language is Lao, and the currency is the Lao kip. It is the only landlocked country in Southeast Asia.'],
    ['land-latvia', 'Latvia', 'countries', 'capital of latvia; what is the capital of latvia; where is latvia; tell me about latvia; what language do they speak in latvia; languages of latvia; currency of latvia; what currency does latvia use', 'Latvia is a country in the Baltic coast of Northern Europe. Its capital is Riga, the main language is Latvian, and the currency is the euro. It was part of the Soviet Union until 1991 and joined the European Union in 2004.'],
    ['land-lebanon', 'Lebanon', 'countries', 'capital of lebanon; what is the capital of lebanon; where is lebanon; tell me about lebanon; what language do they speak in lebanon; languages of lebanon; currency of lebanon; what currency does lebanon use', 'Lebanon is a country in the eastern Mediterranean. Its capital is Beirut, the main language is Arabic, and the currency is the Lebanese pound. A cedar tree appears on its flag.'],
    ['land-lesotho', 'Lesotho', 'countries', 'capital of lesotho; what is the capital of lesotho; where is lesotho; tell me about lesotho; what language do they speak in lesotho; languages of lesotho; currency of lesotho; what currency does lesotho use', 'Lesotho is a country in southern Africa. Its capital is Maseru, the main languages are Sesotho and English, and the currency is the Lesotho loti. It is completely surrounded by South Africa.'],
    ['land-liberia', 'Liberia', 'countries', 'capital of liberia; what is the capital of liberia; where is liberia; tell me about liberia; what language do they speak in liberia; languages of liberia; currency of liberia; what currency does liberia use', 'Liberia is a country in West Africa. Its capital is Monrovia, the main language is English, and the currency is the Liberian dollar. It was founded by freed slaves from the United States and declared independence in 1847.'],
    ['land-libya', 'Libya', 'countries', 'capital of libya; what is the capital of libya; tell me about libya; what language do they speak in libya; languages of libya; currency of libya; what currency does libya use', 'Libya is a country in North Africa. Its capital is Tripoli, the main language is Arabic, and the currency is the Libyan dinar. Most of it lies in the Sahara, and it has the largest proven oil reserves in Africa.'],
    ['land-liechtenstein', 'Liechtenstein', 'countries', 'capital of liechtenstein; what is the capital of liechtenstein; where is liechtenstein; tell me about liechtenstein; what language do they speak in liechtenstein; languages of liechtenstein; currency of liechtenstein; what currency does liechtenstein use', 'Liechtenstein is a country in the Alps between Austria and Switzerland. Its capital is Vaduz, the main language is German, and the currency is the Swiss franc. It is one of only two doubly landlocked countries, with Uzbekistan.'],
    ['land-lithuania', 'Lithuania', 'countries', 'capital of lithuania; what is the capital of lithuania; where is lithuania; tell me about lithuania; what language do they speak in lithuania; languages of lithuania; currency of lithuania; what currency does lithuania use', 'Lithuania is a country in the Baltic coast of Europe. Its capital is Vilnius, the main language is Lithuanian, and the currency is the euro. In 1990 it was the first Soviet republic to declare its independence restored.'],
    ['land-luxembourg', 'Luxembourg', 'countries', 'capital of luxembourg; what is the capital of luxembourg; where is luxembourg; tell me about luxembourg; what language do they speak in luxembourg; languages of luxembourg; currency of luxembourg; what currency does luxembourg use', 'Luxembourg is a country in Western Europe. Its capital is Luxembourg City, the main languages are Luxembourgish, French and German, and the currency is the euro. It is the only grand duchy left in the world.'],
    ['land-madagascar', 'Madagascar', 'countries', 'capital of madagascar; what is the capital of madagascar; where is madagascar; tell me about madagascar; what language do they speak in madagascar; languages of madagascar; currency of madagascar; what currency does madagascar use', 'Madagascar is a country in the Indian Ocean off southeast Africa. Its capital is Antananarivo, the main languages are Malagasy and French, and the currency is the Malagasy ariary. It is the second-largest island country, and wild lemurs live nowhere else.'],
    ['land-malawi', 'Malawi', 'countries', 'capital of malawi; what is the capital of malawi; where is malawi; tell me about malawi; what language do they speak in malawi; languages of malawi; currency of malawi; what currency does malawi use', 'Malawi is a country in southeastern Africa. Its capital is Lilongwe, the main language is English, and the currency is the Malawian kwacha. Lake Malawi takes up much of its eastern side.'],
    ['land-malaysia', 'Malaysia', 'countries', 'capital of malaysia; what is the capital of malaysia; where is malaysia; tell me about malaysia; what language do they speak in malaysia; languages of malaysia; currency of malaysia; what currency does malaysia use', 'Malaysia is a country in Southeast Asia. Its capital is Kuala Lumpur, the main language is Malay, and the currency is the Malaysian ringgit. The South China Sea divides it into two parts. The government sits in Putrajaya.'],
    ['land-maldives', 'Maldives', 'countries', 'capital of the maldives; what is the capital of the maldives; where is the maldives; tell me about the maldives; what language do they speak in the maldives; languages of the maldives; currency of the maldives; what currency does the maldives use', 'The Maldives is a country in the Indian Ocean. Its capital is Malé, the main language is Dhivehi, and the currency is the Maldivian rufiyaa. It is the lowest-lying country in the world, at about 1.5 metres above the sea on average.'],
    ['land-mali', 'Mali', 'countries', 'capital of mali; what is the capital of mali; where is mali; tell me about mali; what language do they speak in mali; languages of mali; currency of mali; what currency does mali use', 'Mali is a country in West Africa. Its capital is Bamako, the main languages are Bambara and 12 other national languages, and the currency is the West African CFA franc. Timbuktu, a medieval centre of trade and learning, is there.'],
    ['land-malta', 'Malta', 'countries', 'capital of malta; what is the capital of malta; where is malta; tell me about malta; what language do they speak in malta; languages of malta; currency of malta; what currency does malta use', 'Malta is a country in the central Mediterranean. Its capital is Valletta, the main languages are Maltese and English, and the currency is the euro. It became independent from Britain in 1964.'],
    ['land-marshall-islands', 'Marshall Islands', 'countries', 'capital of the marshall islands; what is the capital of the marshall islands; where is the marshall islands; tell me about the marshall islands; what language do they speak in the marshall islands; languages of the marshall islands; currency of the marshall islands; what currency does the marshall islands use', 'The Marshall Islands is a country in the Pacific. Its capital is Majuro, the main languages are Marshallese and English, and the currency is the United States dollar. The United States tested nuclear weapons at Bikini Atoll there.'],
    ['land-mauritania', 'Mauritania', 'countries', 'capital of mauritania; what is the capital of mauritania; where is mauritania; tell me about mauritania; what language do they speak in mauritania; languages of mauritania; currency of mauritania; what currency does mauritania use', 'Mauritania is a country in northwest Africa. Its capital is Nouakchott, the main language is Arabic, and the currency is the Mauritanian ouguiya. It was the last country in the world to abolish slavery, in 1981.'],
    ['land-mauritius', 'Mauritius', 'countries', 'capital of mauritius; what is the capital of mauritius; where is mauritius; tell me about mauritius; what language do they speak in mauritius; languages of mauritius; currency of mauritius; what currency does mauritius use', 'Mauritius is a country in the Indian Ocean. Its capital is Port Louis, the main languages are English and French in practice, and the currency is the Mauritian rupee. It was the only home of the dodo.'],
    ['land-mexico', 'Mexico', 'countries', 'where is mexico; tell me about mexico; what language do they speak in mexico; languages of mexico; currency of mexico; what currency does mexico use', 'Mexico is a country in southern North America. Its capital is Mexico City, the main language is Spanish in practice, and the currency is the Mexican peso. It has the largest number of Spanish speakers of any country.'],
    ['land-micronesia', 'Federated States of Micronesia', 'countries', 'capital of micronesia; what is the capital of micronesia; where is micronesia; tell me about micronesia; what language do they speak in micronesia; languages of micronesia; currency of micronesia; what currency does micronesia use', 'Micronesia is a country in the western Pacific. Its capital is Palikir, the main language is English, and the currency is the United States dollar. The Federated States of Micronesia has four states: Yap, Chuuk, Pohnpei and Kosrae.'],
    ['land-moldova', 'Moldova', 'countries', 'capital of moldova; what is the capital of moldova; where is moldova; tell me about moldova; what language do they speak in moldova; languages of moldova; currency of moldova; what currency does moldova use', 'Moldova is a country in Eastern Europe. Its capital is Chișinău, the main language is Romanian, and the currency is the Moldovan leu. It lies between Romania and Ukraine. Transnistria, in its east, broke away in the early 1990s.'],
    ['land-monaco', 'Monaco', 'countries', 'capital of monaco; what is the capital of monaco; where is monaco; tell me about monaco; what language do they speak in monaco; languages of monaco; currency of monaco; what currency does monaco use', 'Monaco is a country in the French Riviera. Its capital is Monaco, the main language is French, and the currency is the euro. It is the second-smallest country in the world, after Vatican City.'],
    ['land-mongolia', 'Mongolia', 'countries', 'capital of mongolia; what is the capital of mongolia; where is mongolia; tell me about mongolia; what language do they speak in mongolia; languages of mongolia; currency of mongolia; what currency does mongolia use', 'Mongolia is a country in East Asia. Its capital is Ulaanbaatar, the main language is Mongolian, and the currency is the Mongolian tögrög. It is the most sparsely populated sovereign country in the world.'],
    ['land-montenegro', 'Montenegro', 'countries', 'capital of montenegro; what is the capital of montenegro; where is montenegro; tell me about montenegro; what language do they speak in montenegro; languages of montenegro; currency of montenegro; what currency does montenegro use', 'Montenegro is a country in the Balkans on the Adriatic. Its capital is Podgorica, the main language is Montenegrin, and the currency is the euro. It separated from Serbia in 2006.'],
    ['land-morocco', 'Morocco', 'countries', 'capital of morocco; what is the capital of morocco; where is morocco; tell me about morocco; what language do they speak in morocco; languages of morocco; currency of morocco; what currency does morocco use', 'Morocco is a country in northwest Africa. Its capital is Rabat, the main languages are Arabic and Berber, and the currency is the Moroccan dirham. Casablanca is its largest city.'],
    ['land-mozambique', 'Mozambique', 'countries', 'capital of mozambique; what is the capital of mozambique; where is mozambique; tell me about mozambique; what language do they speak in mozambique; languages of mozambique; currency of mozambique; what currency does mozambique use', 'Mozambique is a country in southeastern Africa. Its capital is Maputo, the main language is Portuguese, and the currency is the Mozambican metical. It became independent from Portugal in 1975.'],
    ['land-myanmar', 'Myanmar', 'countries', 'capital of myanmar; what is the capital of myanmar; where is myanmar; tell me about myanmar; what language do they speak in myanmar; languages of myanmar; currency of myanmar; what currency does myanmar use', 'Myanmar is a country in Southeast Asia. Its capital is Naypyidaw, the main language is Burmese, and the currency is the Myanmar kyat. It is also called Burma. The army took power in a coup in February 2021.'],
    ['land-namibia', 'Namibia', 'countries', 'capital of namibia; what is the capital of namibia; where is namibia; tell me about namibia; what language do they speak in namibia; languages of namibia; currency of namibia; what currency does namibia use', 'Namibia is a country in southwestern Africa. Its capital is Windhoek, the main language is English, and the currency is the Namibian dollar. It is named after the Namib Desert and became independent from South Africa in 1990.'],
    ['land-nauru', 'Nauru', 'countries', 'capital of nauru; what is the capital of nauru; where is nauru; tell me about nauru; what language do they speak in nauru; languages of nauru; currency of nauru; what currency does nauru use', 'Nauru is a country in Micronesia in the Pacific. Its capital is Yaren, in practice, since it has no official capital, the main languages are Nauruan and English, and the currency is the Australian dollar. It is the smallest island country in the world and was once rich from phosphate.'],
    ['land-nepal', 'Nepal', 'countries', 'capital of nepal; what is the capital of nepal; where is nepal; tell me about nepal; what language do they speak in nepal; languages of nepal; currency of nepal; what currency does nepal use', 'Nepal is a country in the Himalayas in South Asia. Its capital is Kathmandu, the main language is Nepali, and the currency is the Nepalese rupee. Its flag is the only national flag that is not a rectangle, and Mount Everest stands on its border with China.'],
    ['land-netherlands', 'Netherlands', 'countries', 'capital of the netherlands; what is the capital of the netherlands; where is the netherlands; tell me about the netherlands; what language do they speak in the netherlands; languages of the netherlands; currency of the netherlands; what currency does the netherlands use', 'The Netherlands is a country in Western Europe. Its capital is Amsterdam, the main language is Dutch, and the currency is the euro. The government sits in The Hague, and about a quarter of the land is below sea level.'],
    ['land-new-zealand', 'New Zealand', 'countries', 'where is new zealand; tell me about new zealand; what language do they speak in new zealand; languages of new zealand; currency of new zealand; what currency does new zealand use', 'New Zealand is a country in the southwestern Pacific. Its capital is Wellington, the main languages are English, Māori and New Zealand Sign Language, and the currency is the New Zealand dollar. In 1893 it became the first self-governing country where women could vote in national elections.'],
    ['land-nicaragua', 'Nicaragua', 'countries', 'capital of nicaragua; what is the capital of nicaragua; where is nicaragua; tell me about nicaragua; what language do they speak in nicaragua; languages of nicaragua; currency of nicaragua; what currency does nicaragua use', 'Nicaragua is a country in Central America. Its capital is Managua, the main language is Spanish, and the currency is the Nicaraguan córdoba. It is the largest country in Central America by area.'],
    ['land-niger', 'Niger', 'countries', 'capital of niger; what is the capital of niger; where is niger; tell me about niger; what language do they speak in niger; languages of niger; currency of niger; what currency does niger use', 'Niger is a country in West Africa. Its capital is Niamey, the main language is Hausa, and the currency is the West African CFA franc. More than 80% of its land lies in the Sahara.'],
    ['land-nigeria', 'Nigeria', 'countries', 'where is nigeria; tell me about nigeria; what language do they speak in nigeria; languages of nigeria; currency of nigeria; what currency does nigeria use', 'Nigeria is a country in West Africa. Its capital is Abuja, the main language is English, and the currency is the Nigerian naira. It is the most populous country in Africa, and Lagos is its largest city.'],
    ['land-north-korea', 'North Korea', 'countries', 'capital of north korea; what is the capital of north korea; where is north korea; tell me about north korea; what language do they speak in north korea; languages of north korea; currency of north korea; what currency does north korea use', 'North Korea is a country in East Asia. Its capital is Pyongyang, the main language is Korean, and the currency is the North Korean won. It was founded in 1948 and has been led by the Kim family ever since.'],
    ['land-north-macedonia', 'North Macedonia', 'countries', 'capital of north macedonia; what is the capital of north macedonia; where is north macedonia; tell me about north macedonia; what language do they speak in north macedonia; languages of north macedonia; currency of north macedonia; what currency does north macedonia use', 'North Macedonia is a country in the Balkans in southeastern Europe. Its capital is Skopje, the main languages are Macedonian and Albanian, and the currency is the Macedonian denar. It added "North" to its name in 2019 to settle a long dispute with Greece.'],
    ['land-norway', 'Norway', 'countries', 'capital of norway; what is the capital of norway; where is norway; tell me about norway; what language do they speak in norway; languages of norway; currency of norway; what currency does norway use', 'Norway is a country in Northern Europe. Its capital is Oslo, the main languages are Norwegian and Sámi, and the currency is the Norwegian krone. Its coast is cut by fjords, and its oil fund is one of the largest in the world.'],
    ['land-oman', 'Oman', 'countries', 'capital of oman; what is the capital of oman; where is oman; tell me about oman; what language do they speak in oman; languages of oman; currency of oman; what currency does oman use', 'Oman is a country in the Arabian Peninsula. Its capital is Muscat, the main language is Arabic, and the currency is the Omani rial. It lies on the Strait of Hormuz.'],
    ['land-pakistan', 'Pakistan', 'countries', 'capital of pakistan; what is the capital of pakistan; where is pakistan; tell me about pakistan; what language do they speak in pakistan; languages of pakistan; currency of pakistan; what currency does pakistan use', 'Pakistan is a country in South Asia. Its capital is Islamabad, the main languages are Urdu and English, and the currency is the Pakistani rupee. It was created by the partition of British India in 1947. Karachi is its largest city.'],
    ['land-palau', 'Palau', 'countries', 'capital of palau; what is the capital of palau; where is palau; tell me about palau; what language do they speak in palau; languages of palau; currency of palau; what currency does palau use', 'Palau is a country in the western Pacific. Its capital is Ngerulmud, the main languages are Palauan and English, and the currency is the United States dollar. Its capital is the least populated of any sovereign country.'],
    ['land-palestine', 'Palestine', 'countries', 'capital of palestine; what is the capital of palestine; where is palestine; tell me about palestine; what language do they speak in palestine; languages of palestine; currency of palestine; what currency does palestine use', 'Palestine is a country in West Asia. Its capital is Ramallah, in practice, the main language is Arabic, and the currency is the Israeli shekel. The State of Palestine claims the West Bank and the Gaza Strip, with East Jerusalem as its capital, and is recognised by most members of the United Nations.'],
    ['land-panama', 'Panama', 'countries', 'capital of panama; what is the capital of panama; where is panama; tell me about panama; what language do they speak in panama; languages of panama; currency of panama; what currency does panama use', 'Panama is a country in the land bridge between North and South America. Its capital is Panama City, the main language is Spanish, and the currency is the Panamanian balboa and United States dollar. The Panama Canal has been under its control since the end of 1999.'],
    ['land-papua-new-guinea', 'Papua New Guinea', 'countries', 'capital of papua new guinea; what is the capital of papua new guinea; where is papua new guinea; tell me about papua new guinea; what language do they speak in papua new guinea; languages of papua new guinea; currency of papua new guinea; what currency does papua new guinea use', 'Papua New Guinea is a country in Oceania, on the eastern half of New Guinea. Its capital is Port Moresby, the main languages are English, Tok Pisin, Hiri Motu and Papua New Guinean Sign Language, and the currency is the Papua New Guinean kina. About 840 languages are spoken there, more than in any other country.'],
    ['land-paraguay', 'Paraguay', 'countries', 'capital of paraguay; what is the capital of paraguay; where is paraguay; tell me about paraguay; what language do they speak in paraguay; languages of paraguay; currency of paraguay; what currency does paraguay use', 'Paraguay is a country in central South America. Its capital is Asunción, the main languages are Spanish and Guarani, and the currency is the Paraguayan guaraní. It is landlocked, and most of its people speak Guarani.'],
    ['land-peru', 'Peru', 'countries', 'where is peru; tell me about peru; what language do they speak in peru; languages of peru; currency of peru; what currency does peru use', 'Peru is a country in the west coast of South America. Its capital is Lima, the main languages are Spanish, Quechua and Aymara, and the currency is the Peruvian sol. Machu Picchu, built by the Inca, is in its Andes.'],
    ['land-philippines', 'Philippines', 'countries', 'capital of the philippines; what is the capital of the philippines; where is the philippines; tell me about the philippines; what language do they speak in the philippines; languages of the philippines; currency of the philippines; what currency does the philippines use', 'The Philippines is a country in Southeast Asia. Its capital is Manila, the main languages are Filipino and English, and the currency is the Philippine peso. It has 7,641 islands and is named after King Philip II of Spain.'],
    ['land-poland', 'Poland', 'countries', 'capital of poland; what is the capital of poland; where is poland; tell me about poland; what language do they speak in poland; languages of poland; currency of poland; what currency does poland use', 'Poland is a country in Central Europe. Its capital is Warsaw, the main language is Polish, and the currency is the Polish złoty. Germany\'s invasion of it on 1 September 1939 began the Second World War in Europe.'],
    ['land-portugal', 'Portugal', 'countries', 'where is portugal; tell me about portugal; what language do they speak in portugal; languages of portugal; currency of portugal; what currency does portugal use', 'Portugal is a country in the Iberian Peninsula in southwestern Europe. Its capital is Lisbon, the main language is Portuguese, and the currency is the euro. The Carnation Revolution of 1974 ended its dictatorship.'],
    ['land-qatar', 'Qatar', 'countries', 'capital of qatar; what is the capital of qatar; where is qatar; tell me about qatar; what language do they speak in qatar; languages of qatar; currency of qatar; what currency does qatar use', 'Qatar is a country in the Persian Gulf. Its capital is Doha, the main language is Arabic, and the currency is the Qatari riyal. It hosted the 2022 FIFA World Cup.'],
    ['land-republic-of-the-congo', 'Republic of the Congo', 'countries', 'capital of the republic of the congo; what is the capital of the republic of the congo; where is the republic of the congo; tell me about the republic of the congo; what language do they speak in the republic of the congo; languages of the republic of the congo; currency of the republic of the congo; what currency does the republic of the congo use', 'The Republic of the Congo is a country in Central Africa. Its capital is Brazzaville, the main language is French, and the currency is the Central African CFA franc. Its capital faces Kinshasa, the capital of the other Congo, across the Congo River.'],
    ['land-romania', 'Romania', 'countries', 'capital of romania; what is the capital of romania; where is romania; tell me about romania; what language do they speak in romania; languages of romania; currency of romania; what currency does romania use', 'Romania is a country in southeastern Europe. Its capital is Bucharest, the main language is Romanian, and the currency is the Romanian leu. Transylvania is a region of it. The communist leader Nicolae Ceaușescu was overthrown in December 1989.'],
    ['land-russia', 'Russia', 'countries', 'capital of russia; what is the capital of russia; where is russia; tell me about russia; what language do they speak in russia; languages of russia; currency of russia; what currency does russia use', 'Russia is a country in Eastern Europe and North Asia. Its capital is Moscow, the main language is Russian, and the currency is the Russian ruble. It is the largest country in the world by area and spans eleven time zones.'],
    ['land-rwanda', 'Rwanda', 'countries', 'capital of rwanda; what is the capital of rwanda; where is rwanda; tell me about rwanda; what language do they speak in rwanda; languages of rwanda; currency of rwanda; what currency does rwanda use', 'Rwanda is a country in East Africa. Its capital is Kigali, the main languages are Kinyarwanda, English, French and Swahili, and the currency is the Rwandan franc. In 1994 a genocide there killed hundreds of thousands of Tutsi in about 100 days.'],
    ['land-saint-kitts-and-nevis', 'Saint Kitts and Nevis', 'countries', 'capital of saint kitts and nevis; what is the capital of saint kitts and nevis; where is saint kitts and nevis; tell me about saint kitts and nevis; what language do they speak in saint kitts and nevis; languages of saint kitts and nevis; currency of saint kitts and nevis; what currency does saint kitts and nevis use', 'Saint Kitts and Nevis is a country in the Caribbean. Its capital is Basseterre, the main language is English, and the currency is the East Caribbean dollar. It is the smallest sovereign country in the Americas.'],
    ['land-saint-lucia', 'Saint Lucia', 'countries', 'capital of saint lucia; what is the capital of saint lucia; where is saint lucia; tell me about saint lucia; what language do they speak in saint lucia; languages of saint lucia; currency of saint lucia; what currency does saint lucia use', 'Saint Lucia is a country in the Caribbean. Its capital is Castries, the main language is English, and the currency is the East Caribbean dollar. Its two volcanic peaks, the Pitons, are a World Heritage Site.'],
    ['land-saint-vincent-and-the-grenadines', 'Saint Vincent and the Grenadines', 'countries', 'capital of saint vincent and the grenadines; what is the capital of saint vincent and the grenadines; where is saint vincent and the grenadines; tell me about saint vincent and the grenadines; what language do they speak in saint vincent and the grenadines; languages of saint vincent and the grenadines; currency of saint vincent and the grenadines; what currency does saint vincent and the grenadines use', 'Saint Vincent and the Grenadines is a country in the Caribbean. Its capital is Kingstown, the main language is English, and the currency is the East Caribbean dollar. Its volcano, La Soufrière, erupted in 2021.'],
    ['land-samoa', 'Samoa', 'countries', 'capital of samoa; what is the capital of samoa; where is samoa; tell me about samoa; what language do they speak in samoa; languages of samoa; currency of samoa; what currency does samoa use', 'Samoa is a country in Polynesia in the South Pacific. Its capital is Apia, the main languages are Samoan and English, and the currency is the Samoan tālā. It was called Western Samoa until 1997.'],
    ['land-san-marino', 'San Marino', 'countries', 'capital of san marino; what is the capital of san marino; where is san marino; tell me about san marino; what language do they speak in san marino; languages of san marino; currency of san marino; what currency does san marino use', 'San Marino is a country in the Italian peninsula, surrounded by Italy. Its capital is San Marino, the main language is Italian, and the currency is the euro. By tradition it was founded in 301, which makes it the oldest republic still in existence.'],
    ['land-sao-tome-and-principe', 'São Tomé and Príncipe', 'countries', 'capital of são tomé and príncipe; what is the capital of são tomé and príncipe; where is são tomé and príncipe; tell me about são tomé and príncipe; what language do they speak in são tomé and príncipe; languages of são tomé and príncipe; currency of são tomé and príncipe; what currency does são tomé and príncipe use', 'São Tomé and Príncipe is a country in the Gulf of Guinea off Central Africa. Its capital is São Tomé, the main language is Portuguese, and the currency is the São Tomé and Príncipe dobra. It is made up of two main volcanic islands and became independent from Portugal in 1975.'],
    ['land-saudi-arabia', 'Saudi Arabia', 'countries', 'capital of saudi arabia; what is the capital of saudi arabia; where is saudi arabia; tell me about saudi arabia; what language do they speak in saudi arabia; languages of saudi arabia; currency of saudi arabia; what currency does saudi arabia use', 'Saudi Arabia is a country in the Arabian Peninsula. Its capital is Riyadh, the main language is Arabic, and the currency is the Saudi riyal. Islam\'s two holiest cities, Mecca and Medina, are there.'],
    ['land-senegal', 'Senegal', 'countries', 'capital of senegal; what is the capital of senegal; where is senegal; tell me about senegal; what language do they speak in senegal; languages of senegal; currency of senegal; what currency does senegal use', 'Senegal is a country in West Africa. Its capital is Dakar, the main language is French, and the currency is the West African CFA franc. Its capital is the westernmost city on the African mainland.'],
    ['land-serbia', 'Serbia', 'countries', 'capital of serbia; what is the capital of serbia; where is serbia; tell me about serbia; what language do they speak in serbia; languages of serbia; currency of serbia; what currency does serbia use', 'Serbia is a country in the Balkans in southeastern Europe. Its capital is Belgrade, the main language is Serbian, and the currency is the Serbian dinar. Its capital stands where the Sava meets the Danube.'],
    ['land-seychelles', 'Seychelles', 'countries', 'capital of the seychelles; what is the capital of the seychelles; where is the seychelles; tell me about the seychelles; what language do they speak in the seychelles; languages of the seychelles; currency of the seychelles; what currency does the seychelles use', 'The Seychelles is a country in the Indian Ocean off East Africa. Its capital is Victoria, the main languages are Seychellois Creole, English and French, and the currency is the Seychellois rupee. It is the smallest country in Africa by both area and population.'],
    ['land-sierra-leone', 'Sierra Leone', 'countries', 'capital of sierra leone; what is the capital of sierra leone; where is sierra leone; tell me about sierra leone; what language do they speak in sierra leone; languages of sierra leone; currency of sierra leone; what currency does sierra leone use', 'Sierra Leone is a country in West Africa. Its capital is Freetown, the main language is English, and the currency is the Sierra Leonean leone. A civil war lasted there from 1991 to 2002.'],
    ['land-singapore', 'Singapore', 'countries', 'capital of singapore; what is the capital of singapore; where is singapore; tell me about singapore; what language do they speak in singapore; languages of singapore; currency of singapore; what currency does singapore use', 'Singapore is a country in Southeast Asia, at the tip of the Malay Peninsula. Its capital is Singapore, the main languages are English, Malay, Mandarin and Tamil, and the currency is the Singapore dollar. It is a city-state that separated from Malaysia in 1965.'],
    ['land-slovakia', 'Slovakia', 'countries', 'capital of slovakia; what is the capital of slovakia; where is slovakia; tell me about slovakia; what language do they speak in slovakia; languages of slovakia; currency of slovakia; what currency does slovakia use', 'Slovakia is a country in Central Europe. Its capital is Bratislava, the main language is Slovak, and the currency is the euro. It became independent on 1 January 1993, when Czechoslovakia split.'],
    ['land-slovenia', 'Slovenia', 'countries', 'capital of slovenia; what is the capital of slovenia; where is slovenia; tell me about slovenia; what language do they speak in slovenia; languages of slovenia; currency of slovenia; what currency does slovenia use', 'Slovenia is a country in Central Europe. Its capital is Ljubljana, the main language is Slovene, and the currency is the euro. It declared independence from Yugoslavia in 1991.'],
    ['land-solomon-islands', 'Solomon Islands', 'countries', 'capital of the solomon islands; what is the capital of the solomon islands; where is the solomon islands; tell me about the solomon islands; what language do they speak in the solomon islands; languages of the solomon islands; currency of the solomon islands; what currency does the solomon islands use', 'The Solomon Islands is a country in Melanesia in the South Pacific. Its capital is Honiara, the main language is English, and the currency is the Solomon Islands dollar. Guadalcanal, fought over in the Second World War, is its largest island.'],
    ['land-somalia', 'Somalia', 'countries', 'capital of somalia; what is the capital of somalia; where is somalia; tell me about somalia; what language do they speak in somalia; languages of somalia; currency of somalia; what currency does somalia use', 'Somalia is a country in the Horn of Africa. Its capital is Mogadishu, the main languages are Somali and Arabic, and the currency is the Somali shilling. It has the longest coastline on the African mainland.'],
    ['land-south-africa', 'South Africa', 'countries', 'capital of south africa; what is the capital of south africa; where is south africa; tell me about south africa; what language do they speak in south africa; languages of south africa; currency of south africa; what currency does south africa use', 'South Africa is a country in the southern tip of Africa. Its capital is Pretoria, the main languages are 12 languages, among them Zulu, Xhosa, Afrikaans and English, and the currency is the South African rand. It has three capitals: Pretoria (executive), Cape Town (legislative) and Bloemfontein (judicial).'],
    ['land-south-korea', 'South Korea', 'countries', 'where is south korea; tell me about south korea; what language do they speak in south korea; languages of south korea; currency of south korea; what currency does south korea use', 'South Korea is a country in East Asia. Its capital is Seoul, the main language is Korean, and the currency is the South Korean won. It was founded in 1948. The Korean War ended in 1953 with an armistice and no peace treaty.'],
    ['land-south-sudan', 'South Sudan', 'countries', 'capital of south sudan; what is the capital of south sudan; where is south sudan; tell me about south sudan; what language do they speak in south sudan; languages of south sudan; currency of south sudan; what currency does south sudan use', 'South Sudan is a country in East Africa. Its capital is Juba, the main language is English, and the currency is the South Sudanese pound. It separated from Sudan in 2011, which makes it the newest widely recognised country.'],
    ['land-spain', 'Spain', 'countries', 'what is the capital of spain; where is spain; tell me about spain; what language do they speak in spain; languages of spain; currency of spain; what currency does spain use', 'Spain is a country in the Iberian Peninsula in southwestern Europe. Its capital is Madrid, the main language is Spanish, and the currency is the euro. It includes the Canary Islands and the Balearic Islands.'],
    ['land-sri-lanka', 'Sri Lanka', 'countries', 'capital of sri lanka; what is the capital of sri lanka; where is sri lanka; tell me about sri lanka; what language do they speak in sri lanka; languages of sri lanka; currency of sri lanka; what currency does sri lanka use', 'Sri Lanka is a country in the Indian Ocean, off southern India. Its capital is Sri Jayawardenepura Kotte, the main languages are Sinhala and Tamil, and the currency is the Sri Lankan rupee. It was called Ceylon until 1972. Colombo is its largest city.'],
    ['land-sudan', 'Sudan', 'countries', 'capital of sudan; what is the capital of sudan; where is sudan; tell me about sudan; what language do they speak in sudan; languages of sudan; currency of sudan; what currency does sudan use', 'Sudan is a country in northeast Africa. Its capital is Khartoum, the main languages are Arabic and English, and the currency is the Sudanese pound. The Blue Nile and the White Nile meet at its capital.'],
    ['land-suriname', 'Suriname', 'countries', 'capital of suriname; what is the capital of suriname; where is suriname; tell me about suriname; what language do they speak in suriname; languages of suriname; currency of suriname; what currency does suriname use', 'Suriname is a country in the north coast of South America. Its capital is Paramaribo, the main language is Dutch, and the currency is the Surinamese dollar. It is the smallest sovereign country in South America.'],
    ['land-sweden', 'Sweden', 'countries', 'capital of sweden; what is the capital of sweden; where is sweden; tell me about sweden; what language do they speak in sweden; languages of sweden; currency of sweden; what currency does sweden use', 'Sweden is a country in Northern Europe. Its capital is Stockholm, the main language is Swedish, and the currency is the Swedish krona. The Nobel Prizes, except the Peace Prize, are awarded there. It joined NATO in 2024.'],
    ['land-switzerland', 'Switzerland', 'countries', 'capital of switzerland; what is the capital of switzerland; where is switzerland; tell me about switzerland; what language do they speak in switzerland; languages of switzerland; currency of switzerland; what currency does switzerland use', 'Switzerland is a country in Central Europe. Its capital is Bern, in practice, since the law names no capital, the main languages are German, French, Italian and Romansh, and the currency is the Swiss franc. It is known for its neutrality and has 26 cantons.'],
    ['land-syria', 'Syria', 'countries', 'capital of syria; what is the capital of syria; where is syria; tell me about syria; what language do they speak in syria; languages of syria; currency of syria; what currency does syria use', 'Syria is a country in West Asia. Its capital is Damascus, the main language is Arabic, and the currency is the Syrian pound. The government of Bashar al-Assad fell in December 2024.'],
    ['land-taiwan', 'Taiwan', 'countries', 'capital of taiwan; what is the capital of taiwan; where is taiwan; tell me about taiwan; what language do they speak in taiwan; languages of taiwan; currency of taiwan; what currency does taiwan use', 'Taiwan is a country in East Asia. Its capital is Taipei, the main language is Mandarin Chinese, and the currency is the New Taiwan dollar. Its official name is the Republic of China. The People\'s Republic of China claims it.'],
    ['land-tajikistan', 'Tajikistan', 'countries', 'capital of tajikistan; what is the capital of tajikistan; where is tajikistan; tell me about tajikistan; what language do they speak in tajikistan; languages of tajikistan; currency of tajikistan; what currency does tajikistan use', 'Tajikistan is a country in Central Asia. Its capital is Dushanbe, the main language is Tajik, and the currency is the Tajikistani somoni. It is the smallest country in Central Asia by area, and mountains cover more than 90% of it.'],
    ['land-tanzania', 'Tanzania', 'countries', 'capital of tanzania; what is the capital of tanzania; where is tanzania; tell me about tanzania; what language do they speak in tanzania; languages of tanzania; currency of tanzania; what currency does tanzania use', 'Tanzania is a country in East Africa. Its capital is Dodoma, the main languages are Swahili and English, and the currency is the Tanzanian shilling. Kilimanjaro, the highest mountain in Africa, is there. Dar es Salaam is its largest city.'],
    ['land-thailand', 'Thailand', 'countries', 'where is thailand; tell me about thailand; what language do they speak in thailand; languages of thailand; currency of thailand; what currency does thailand use', 'Thailand is a country in Southeast Asia. Its capital is Bangkok, the main language is Thai, and the currency is the Thai baht. It was called Siam until 1939 and was never colonised by a European power.'],
    ['land-togo', 'Togo', 'countries', 'capital of togo; what is the capital of togo; where is togo; tell me about togo; what language do they speak in togo; languages of togo; currency of togo; what currency does togo use', 'Togo is a country in West Africa. Its capital is Lomé, the main language is French, and the currency is the West African CFA franc. It is a narrow country between Ghana and Benin.'],
    ['land-tonga', 'Tonga', 'countries', 'capital of tonga; what is the capital of tonga; where is tonga; tell me about tonga; what language do they speak in tonga; languages of tonga; currency of tonga; what currency does tonga use', 'Tonga is a country in Polynesia in the South Pacific. Its capital is Nukuʻalofa, the main languages are Tongan and English, and the currency is the Tongan paʻanga. It is the only monarchy left in the Pacific that never lost its own rule.'],
    ['land-trinidad-and-tobago', 'Trinidad and Tobago', 'countries', 'capital of trinidad and tobago; what is the capital of trinidad and tobago; where is trinidad and tobago; tell me about trinidad and tobago; what language do they speak in trinidad and tobago; languages of trinidad and tobago; currency of trinidad and tobago; what currency does trinidad and tobago use', 'Trinidad and Tobago is a country in the southern Caribbean. Its capital is Port of Spain, the main language is English, and the currency is the Trinidad and Tobago dollar. The steelpan was invented there.'],
    ['land-tunisia', 'Tunisia', 'countries', 'capital of tunisia; what is the capital of tunisia; where is tunisia; tell me about tunisia; what language do they speak in tunisia; languages of tunisia; currency of tunisia; what currency does tunisia use', 'Tunisia is a country in North Africa. Its capital is Tunis, the main language is Arabic, and the currency is the Tunisian dinar. The ruins of Carthage are beside its capital, and the Arab Spring began there.'],
    ['land-turkey', 'Turkey', 'countries', 'where is turkey; tell me about turkey; what language do they speak in turkey; languages of turkey; currency of turkey; what currency does turkey use', 'Turkey is a country in West Asia and southeastern Europe. Its capital is Ankara, the main language is Turkish, and the currency is the Turkish lira. The republic was founded in 1923 by Mustafa Kemal Atatürk. Istanbul is its largest city.'],
    ['land-turkmenistan', 'Turkmenistan', 'countries', 'capital of turkmenistan; what is the capital of turkmenistan; where is turkmenistan; tell me about turkmenistan; what language do they speak in turkmenistan; languages of turkmenistan; currency of turkmenistan; what currency does turkmenistan use', 'Turkmenistan is a country in Central Asia. Its capital is Ashgabat, the main language is Turkmen, and the currency is the Turkmenistan manat. Most of it is the Karakum Desert, where a gas crater has burned for decades.'],
    ['land-tuvalu', 'Tuvalu', 'countries', 'capital of tuvalu; what is the capital of tuvalu; where is tuvalu; tell me about tuvalu; what language do they speak in tuvalu; languages of tuvalu; currency of tuvalu; what currency does tuvalu use', 'Tuvalu is a country in Polynesia in the Pacific. Its capital is Funafuti, the main languages are Tuvaluan and English, and the currency is the Tuvaluan dollar and Australian dollar. It earns money from its internet domain, .tv.'],
    ['land-uganda', 'Uganda', 'countries', 'capital of uganda; what is the capital of uganda; where is uganda; tell me about uganda; what language do they speak in uganda; languages of uganda; currency of uganda; what currency does uganda use', 'Uganda is a country in East Africa. Its capital is Kampala, the main languages are English and Swahili, and the currency is the Ugandan shilling. It shares Lake Victoria with Kenya and Tanzania.'],
    ['land-ukraine', 'Ukraine', 'countries', 'capital of ukraine; what is the capital of ukraine; where is ukraine; tell me about ukraine; what language do they speak in ukraine; languages of ukraine; currency of ukraine; what currency does ukraine use', 'Ukraine is a country in Eastern Europe. Its capital is Kyiv, the main language is Ukrainian, and the currency is the Ukrainian hryvnia. It became independent from the Soviet Union in 1991. Russia launched a full-scale invasion on 24 February 2022.'],
    ['land-united-arab-emirates', 'United Arab Emirates', 'countries', 'capital of the united arab emirates; what is the capital of the united arab emirates; where is the united arab emirates; tell me about the united arab emirates; what language do they speak in the united arab emirates; languages of the united arab emirates; currency of the united arab emirates; what currency does the united arab emirates use', 'The United Arab Emirates is a country in the Arabian Peninsula. Its capital is Abu Dhabi, the main language is Arabic, and the currency is the United Arab Emirates dirham. It is a federation of seven emirates. Dubai is its largest city.'],
    ['land-united-kingdom', 'United Kingdom', 'countries', 'capital of the united kingdom; what is the capital of the united kingdom; where is the united kingdom; tell me about the united kingdom; what language do they speak in the united kingdom; languages of the united kingdom; currency of the united kingdom; what currency does the united kingdom use', 'The United Kingdom is a country in northwestern Europe. Its capital is London, the main language is English in practice, and the currency is the pound sterling. It is made up of England, Scotland, Wales and Northern Ireland.'],
    ['land-united-states', 'United States', 'countries', 'capital of the united states; what is the capital of the united states; where is the united states; tell me about the united states; what language do they speak in the united states; languages of the united states; currency of the united states; what currency does the united states use', 'The United States is a country in North America. Its capital is Washington, D.C., the main language is English, and the currency is the United States dollar. It has 50 states and declared independence on 4 July 1776.'],
    ['land-uruguay', 'Uruguay', 'countries', 'capital of uruguay; what is the capital of uruguay; where is uruguay; tell me about uruguay; what language do they speak in uruguay; languages of uruguay; currency of uruguay; what currency does uruguay use', 'Uruguay is a country in southeastern South America. Its capital is Montevideo, the main language is Spanish, and the currency is the Uruguayan peso. It hosted and won the first FIFA World Cup, in 1930.'],
    ['land-uzbekistan', 'Uzbekistan', 'countries', 'capital of uzbekistan; what is the capital of uzbekistan; where is uzbekistan; tell me about uzbekistan; what language do they speak in uzbekistan; languages of uzbekistan; currency of uzbekistan; what currency does uzbekistan use', 'Uzbekistan is a country in Central Asia. Its capital is Tashkent, the main language is Uzbek, and the currency is the Uzbekistani sum. The Silk Road cities of Samarkand and Bukhara are there.'],
    ['land-vanuatu', 'Vanuatu', 'countries', 'capital of vanuatu; what is the capital of vanuatu; where is vanuatu; tell me about vanuatu; what language do they speak in vanuatu; languages of vanuatu; currency of vanuatu; what currency does vanuatu use', 'Vanuatu is a country in Melanesia in the South Pacific. Its capital is Port Vila, the main languages are Bislama, English and French, and the currency is the Vanuatu vatu. It was called the New Hebrides until 1980.'],
    ['land-vatican-city', 'Vatican City', 'countries', 'capital of vatican city; what is the capital of vatican city; where is vatican city; tell me about vatican city; what language do they speak in vatican city; languages of vatican city; currency of vatican city; what currency does vatican city use', 'Vatican City is a country in Rome, surrounded by Italy. Its capital is Vatican City, the main language is Italian, and the currency is the euro. It is the smallest country in the world and is ruled by the pope.'],
    ['land-venezuela', 'Venezuela', 'countries', 'capital of venezuela; what is the capital of venezuela; where is venezuela; tell me about venezuela; what language do they speak in venezuela; languages of venezuela; currency of venezuela; what currency does venezuela use', 'Venezuela is a country in the north coast of South America. Its capital is Caracas, the main language is Spanish, and the currency is the Venezuelan bolívar. Angel Falls, the highest uninterrupted waterfall in the world, is there.'],
    ['land-vietnam', 'Vietnam', 'countries', 'where is vietnam; tell me about vietnam; what language do they speak in vietnam; languages of vietnam; currency of vietnam; what currency does vietnam use', 'Vietnam is a country in Southeast Asia. Its capital is Hanoi, the main language is Vietnamese, and the currency is the Vietnamese đồng. North and South were formally reunited in 1976. Ho Chi Minh City is its largest city.'],
    ['land-yemen', 'Yemen', 'countries', 'capital of yemen; what is the capital of yemen; where is yemen; tell me about yemen; what language do they speak in yemen; languages of yemen; currency of yemen; what currency does yemen use', 'Yemen is a country in the south of the Arabian Peninsula. Its capital is Sanaa, the main language is Arabic, and the currency is the Yemeni rial. A civil war has been going on there since 2014.'],
    ['land-zambia', 'Zambia', 'countries', 'capital of zambia; what is the capital of zambia; where is zambia; tell me about zambia; what language do they speak in zambia; languages of zambia; currency of zambia; what currency does zambia use', 'Zambia is a country in southern Africa. Its capital is Lusaka, the main language is English, and the currency is the Zambian kwacha. Victoria Falls lies on its border with Zimbabwe.'],
    ['land-zimbabwe', 'Zimbabwe', 'countries', 'capital of zimbabwe; what is the capital of zimbabwe; where is zimbabwe; tell me about zimbabwe; what language do they speak in zimbabwe; languages of zimbabwe; currency of zimbabwe; what currency does zimbabwe use', 'Zimbabwe is a country in southern Africa. Its capital is Harare, the main languages are 16 languages, among them English, Shona and Ndebele, and the currency is the Zimbabwe Gold. It was called Rhodesia until 1980.'],
    ['element-hydrogen', 'Hydrogen', 'elements', 'what is hydrogen; symbol for hydrogen; chemical symbol for hydrogen; atomic number of hydrogen; what is hydrogen used for; element 1', 'Hydrogen is a chemical element with the symbol H and atomic number 1. It is the lightest element and the most common in the universe, and burning it makes water.'],
    ['element-helium', 'Helium', 'elements', 'what is helium; symbol for helium; chemical symbol for helium; atomic number of helium; what is helium used for; element 2', 'Helium is a chemical element with the symbol He and atomic number 2. It is a noble gas used in balloons and to cool the magnets in MRI scanners.'],
    ['element-lithium', 'Lithium', 'elements', 'what is lithium; symbol for lithium; chemical symbol for lithium; atomic number of lithium; what is lithium used for; element 3', 'Lithium is a chemical element with the symbol Li and atomic number 3. It is the lightest metal and is used in rechargeable batteries.'],
    ['element-beryllium', 'Beryllium', 'elements', 'what is beryllium; symbol for beryllium; chemical symbol for beryllium; atomic number of beryllium; what is beryllium used for; element 4', 'Beryllium is a chemical element with the symbol Be and atomic number 4. It is a light, stiff metal used in aerospace parts, and its dust is toxic.'],
    ['element-boron', 'Boron', 'elements', 'what is boron; symbol for boron; chemical symbol for boron; atomic number of boron; what is boron used for; element 5', 'Boron is a chemical element with the symbol B and atomic number 5. It is used in heat-resistant borosilicate glass and in borax.'],
    ['element-carbon', 'Carbon', 'elements', 'what is carbon; symbol for carbon; chemical symbol for carbon; atomic number of carbon; what is carbon used for; element 6', 'Carbon is a chemical element with the symbol C and atomic number 6. It is the basis of all known life. Diamond and graphite are two of its forms.'],
    ['element-nitrogen', 'Nitrogen', 'elements', 'what is nitrogen; symbol for nitrogen; chemical symbol for nitrogen; atomic number of nitrogen; what is nitrogen used for; element 7', 'Nitrogen is a chemical element with the symbol N and atomic number 7. As a gas it makes up about 78% of the air.'],
    ['element-oxygen', 'Oxygen', 'elements', 'what is oxygen; symbol for oxygen; chemical symbol for oxygen; atomic number of oxygen; what is oxygen used for; element 8', 'Oxygen is a chemical element with the symbol O and atomic number 8. It makes up about 21% of the air, and most living things need it to release energy from food.'],
    ['element-fluorine', 'Fluorine', 'elements', 'what is fluorine; symbol for fluorine; chemical symbol for fluorine; atomic number of fluorine; what is fluorine used for; element 9', 'Fluorine is a chemical element with the symbol F and atomic number 9. It is the most reactive of all the elements, and fluoride made from it is added to toothpaste.'],
    ['element-neon', 'Neon', 'elements', 'what is neon; symbol for neon; chemical symbol for neon; atomic number of neon; what is neon used for; element 10', 'Neon is a chemical element with the symbol Ne and atomic number 10. It is a noble gas that glows reddish-orange in signs.'],
    ['element-sodium', 'Sodium', 'elements', 'what is sodium; symbol for sodium; chemical symbol for sodium; atomic number of sodium; what is sodium used for; element 11', 'Sodium is a chemical element with the symbol Na and atomic number 11. It is a soft metal that reacts strongly with water. With chlorine it makes table salt.'],
    ['element-magnesium', 'Magnesium', 'elements', 'what is magnesium; symbol for magnesium; chemical symbol for magnesium; atomic number of magnesium; what is magnesium used for; element 12', 'Magnesium is a chemical element with the symbol Mg and atomic number 12. It burns with a bright white light and sits at the centre of the chlorophyll molecule.'],
    ['element-aluminium', 'Aluminium', 'elements', 'what is aluminium; symbol for aluminium; chemical symbol for aluminium; atomic number of aluminium; what is aluminium used for; element 13', 'Aluminium is a chemical element with the symbol Al and atomic number 13. It is the most common metal in Earth\'s crust and is refined from bauxite.'],
    ['element-silicon', 'Silicon', 'elements', 'what is silicon; symbol for silicon; chemical symbol for silicon; atomic number of silicon; what is silicon used for; element 14', 'Silicon is a chemical element with the symbol Si and atomic number 14. It is a semiconductor used to make computer chips, and sand is mostly its oxide.'],
    ['element-phosphorus', 'Phosphorus', 'elements', 'what is phosphorus; symbol for phosphorus; chemical symbol for phosphorus; atomic number of phosphorus; what is phosphorus used for; element 15', 'Phosphorus is a chemical element with the symbol P and atomic number 15. It was discovered in urine by Hennig Brand in 1669 and is used in fertiliser and matches.'],
    ['element-sulfur', 'Sulfur', 'elements', 'what is sulfur; symbol for sulfur; chemical symbol for sulfur; atomic number of sulfur; what is sulfur used for; element 16', 'Sulfur is a chemical element with the symbol S and atomic number 16. It is a yellow solid, used mostly to make sulfuric acid.'],
    ['element-chlorine', 'Chlorine', 'elements', 'what is chlorine; symbol for chlorine; chemical symbol for chlorine; atomic number of chlorine; what is chlorine used for; element 17', 'Chlorine is a chemical element with the symbol Cl and atomic number 17. It is a yellow-green gas used to disinfect water.'],
    ['element-argon', 'Argon', 'elements', 'what is argon; symbol for argon; chemical symbol for argon; atomic number of argon; what is argon used for; element 18', 'Argon is a chemical element with the symbol Ar and atomic number 18. It is a noble gas that makes up almost 1% of the air and shields metal during welding.'],
    ['element-potassium', 'Potassium', 'elements', 'what is potassium; symbol for potassium; chemical symbol for potassium; atomic number of potassium; what is potassium used for; element 19', 'Potassium is a chemical element with the symbol K and atomic number 19. Its symbol comes from kalium. Nerves and muscles need it, and bananas are a known source.'],
    ['element-calcium', 'Calcium', 'elements', 'what is calcium; symbol for calcium; chemical symbol for calcium; atomic number of calcium; what is calcium used for; element 20', 'Calcium is a chemical element with the symbol Ca and atomic number 20. It is the most common metal in the human body, mostly in bones and teeth.'],
    ['element-scandium', 'Scandium', 'elements', 'what is scandium; symbol for scandium; chemical symbol for scandium; atomic number of scandium; what is scandium used for; element 21', 'Scandium is a chemical element with the symbol Sc and atomic number 21. It is a rare metal used in strong aluminium alloys.'],
    ['element-titanium', 'Titanium', 'elements', 'what is titanium; symbol for titanium; chemical symbol for titanium; atomic number of titanium; what is titanium used for; element 22', 'Titanium is a chemical element with the symbol Ti and atomic number 22. It is as strong as some steels but much lighter, and is used in aircraft and implants.'],
    ['element-vanadium', 'Vanadium', 'elements', 'what is vanadium; symbol for vanadium; chemical symbol for vanadium; atomic number of vanadium; what is vanadium used for; element 23', 'Vanadium is a chemical element with the symbol V and atomic number 23. It is mostly used to make steel harder.'],
    ['element-chromium', 'Chromium', 'elements', 'what is chromium; symbol for chromium; chemical symbol for chromium; atomic number of chromium; what is chromium used for; element 24', 'Chromium is a chemical element with the symbol Cr and atomic number 24. It gives stainless steel its resistance to rust.'],
    ['element-manganese', 'Manganese', 'elements', 'what is manganese; symbol for manganese; chemical symbol for manganese; atomic number of manganese; what is manganese used for; element 25', 'Manganese is a chemical element with the symbol Mn and atomic number 25. It is needed to make steel and is used in batteries.'],
    ['element-iron', 'Iron', 'elements', 'what is iron; symbol for iron; chemical symbol for iron; atomic number of iron; what is iron used for; element 26', 'Iron is a chemical element with the symbol Fe and atomic number 26. Its symbol comes from ferrum. It is the main part of steel and carries oxygen in red blood cells.'],
    ['element-cobalt', 'Cobalt', 'elements', 'what is cobalt; symbol for cobalt; chemical symbol for cobalt; atomic number of cobalt; what is cobalt used for; element 27', 'Cobalt is a chemical element with the symbol Co and atomic number 27. It is used in lithium-ion batteries and gives glass a deep blue colour.'],
    ['element-nickel', 'Nickel', 'elements', 'what is nickel; symbol for nickel; chemical symbol for nickel; atomic number of nickel; what is nickel used for; element 28', 'Nickel is a chemical element with the symbol Ni and atomic number 28. It is used in stainless steel, coins and batteries.'],
    ['element-copper', 'Copper', 'elements', 'what is copper; symbol for copper; chemical symbol for copper; atomic number of copper; what is copper used for; element 29', 'Copper is a chemical element with the symbol Cu and atomic number 29. Its symbol comes from cuprum. It conducts electricity very well, so it is used in wiring.'],
    ['element-zinc', 'Zinc', 'elements', 'what is zinc; symbol for zinc; chemical symbol for zinc; atomic number of zinc; what is zinc used for; element 30', 'Zinc is a chemical element with the symbol Zn and atomic number 30. It coats steel to stop rust, and copper mixed with it makes brass.'],
    ['element-gallium', 'Gallium', 'elements', 'what is gallium; symbol for gallium; chemical symbol for gallium; atomic number of gallium; what is gallium used for; element 31', 'Gallium is a chemical element with the symbol Ga and atomic number 31. It melts at about 29.8 °C, so it turns liquid in the hand.'],
    ['element-germanium', 'Germanium', 'elements', 'what is germanium; symbol for germanium; chemical symbol for germanium; atomic number of germanium; what is germanium used for; element 32', 'Germanium is a chemical element with the symbol Ge and atomic number 32. It is a semiconductor that was used in the first transistors.'],
    ['element-arsenic', 'Arsenic', 'elements', 'what is arsenic; symbol for arsenic; chemical symbol for arsenic; atomic number of arsenic; what is arsenic used for; element 33', 'Arsenic is a chemical element with the symbol As and atomic number 33. It is a well-known poison.'],
    ['element-selenium', 'Selenium', 'elements', 'what is selenium; symbol for selenium; chemical symbol for selenium; atomic number of selenium; what is selenium used for; element 34', 'Selenium is a chemical element with the symbol Se and atomic number 34. The body needs tiny amounts of it, and too much is toxic.'],
    ['element-bromine', 'Bromine', 'elements', 'what is bromine; symbol for bromine; chemical symbol for bromine; atomic number of bromine; what is bromine used for; element 35', 'Bromine is a chemical element with the symbol Br and atomic number 35. It and mercury are the only elements that are liquid at room temperature in standard conditions.'],
    ['element-krypton', 'Krypton', 'elements', 'what is krypton; symbol for krypton; chemical symbol for krypton; atomic number of krypton; what is krypton used for; element 36', 'Krypton is a chemical element with the symbol Kr and atomic number 36. It is a noble gas used in some lights. Superman\'s home planet has the same name.'],
    ['element-rubidium', 'Rubidium', 'elements', 'what is rubidium; symbol for rubidium; chemical symbol for rubidium; atomic number of rubidium; what is rubidium used for; element 37', 'Rubidium is a chemical element with the symbol Rb and atomic number 37. It is a very reactive soft metal used in atomic clocks.'],
    ['element-strontium', 'Strontium', 'elements', 'what is strontium; symbol for strontium; chemical symbol for strontium; atomic number of strontium; what is strontium used for; element 38', 'Strontium is a chemical element with the symbol Sr and atomic number 38. It gives fireworks a red colour.'],
    ['element-yttrium', 'Yttrium', 'elements', 'what is yttrium; symbol for yttrium; chemical symbol for yttrium; atomic number of yttrium; what is yttrium used for; element 39', 'Yttrium is a chemical element with the symbol Y and atomic number 39. It is named after Ytterby, a village in Sweden that gave its name to four elements.'],
    ['element-zirconium', 'Zirconium', 'elements', 'what is zirconium; symbol for zirconium; chemical symbol for zirconium; atomic number of zirconium; what is zirconium used for; element 40', 'Zirconium is a chemical element with the symbol Zr and atomic number 40. It is used to clad nuclear fuel because it absorbs few neutrons.'],
    ['element-niobium', 'Niobium', 'elements', 'what is niobium; symbol for niobium; chemical symbol for niobium; atomic number of niobium; what is niobium used for; element 41', 'Niobium is a chemical element with the symbol Nb and atomic number 41. It is used in strong steels and superconducting magnets.'],
    ['element-molybdenum', 'Molybdenum', 'elements', 'what is molybdenum; symbol for molybdenum; chemical symbol for molybdenum; atomic number of molybdenum; what is molybdenum used for; element 42', 'Molybdenum is a chemical element with the symbol Mo and atomic number 42. It has a very high melting point and is used in steel alloys.'],
    ['element-technetium', 'Technetium', 'elements', 'what is technetium; symbol for technetium; chemical symbol for technetium; atomic number of technetium; what is technetium used for; element 43', 'Technetium is a chemical element with the symbol Tc and atomic number 43. It is the lightest element with no stable form, and is used in medical scans.'],
    ['element-ruthenium', 'Ruthenium', 'elements', 'what is ruthenium; symbol for ruthenium; chemical symbol for ruthenium; atomic number of ruthenium; what is ruthenium used for; element 44', 'Ruthenium is a chemical element with the symbol Ru and atomic number 44. It is a rare metal of the platinum group, used in electrical contacts.'],
    ['element-rhodium', 'Rhodium', 'elements', 'what is rhodium; symbol for rhodium; chemical symbol for rhodium; atomic number of rhodium; what is rhodium used for; element 45', 'Rhodium is a chemical element with the symbol Rh and atomic number 45. It is one of the rarest and most valuable metals, used in catalytic converters.'],
    ['element-palladium', 'Palladium', 'elements', 'what is palladium; symbol for palladium; chemical symbol for palladium; atomic number of palladium; what is palladium used for; element 46', 'Palladium is a chemical element with the symbol Pd and atomic number 46. It is used in catalytic converters and can absorb large amounts of hydrogen.'],
    ['element-silver', 'Silver', 'elements', 'what is silver; symbol for silver; chemical symbol for silver; atomic number of silver; what is silver used for; element 47', 'Silver is a chemical element with the symbol Ag and atomic number 47. Its symbol comes from argentum. It conducts electricity better than any other metal.'],
    ['element-cadmium', 'Cadmium', 'elements', 'what is cadmium; symbol for cadmium; chemical symbol for cadmium; atomic number of cadmium; what is cadmium used for; element 48', 'Cadmium is a chemical element with the symbol Cd and atomic number 48. It is a toxic metal once common in rechargeable batteries.'],
    ['element-indium', 'Indium', 'elements', 'what is indium; symbol for indium; chemical symbol for indium; atomic number of indium; what is indium used for; element 49', 'Indium is a chemical element with the symbol In and atomic number 49. It is used in the transparent conducting layer of touchscreens.'],
    ['element-tin', 'Tin', 'elements', 'what is tin; symbol for tin; chemical symbol for tin; atomic number of tin; what is tin used for; element 50', 'Tin is a chemical element with the symbol Sn and atomic number 50. Its symbol comes from stannum. Mixed with copper it makes bronze.'],
    ['element-antimony', 'Antimony', 'elements', 'what is antimony; symbol for antimony; chemical symbol for antimony; atomic number of antimony; what is antimony used for; element 51', 'Antimony is a chemical element with the symbol Sb and atomic number 51. Its symbol comes from stibium. It is used in flame retardants and lead batteries.'],
    ['element-tellurium', 'Tellurium', 'elements', 'what is tellurium; symbol for tellurium; chemical symbol for tellurium; atomic number of tellurium; what is tellurium used for; element 52', 'Tellurium is a chemical element with the symbol Te and atomic number 52. It is a rare element used in solar panels.'],
    ['element-iodine', 'Iodine', 'elements', 'what is iodine; symbol for iodine; chemical symbol for iodine; atomic number of iodine; what is iodine used for; element 53', 'Iodine is a chemical element with the symbol I and atomic number 53. The thyroid needs it to make hormones, so it is added to salt.'],
    ['element-xenon', 'Xenon', 'elements', 'what is xenon; symbol for xenon; chemical symbol for xenon; atomic number of xenon; what is xenon used for; element 54', 'Xenon is a chemical element with the symbol Xe and atomic number 54. It is a noble gas used in flash lamps and in ion engines for spacecraft.'],
    ['element-caesium', 'Caesium', 'elements', 'what is caesium; symbol for caesium; chemical symbol for caesium; atomic number of caesium; what is caesium used for; element 55', 'Caesium is a chemical element with the symbol Cs and atomic number 55. The second is defined by the ticking of its atoms in atomic clocks.'],
    ['element-barium', 'Barium', 'elements', 'what is barium; symbol for barium; chemical symbol for barium; atomic number of barium; what is barium used for; element 56', 'Barium is a chemical element with the symbol Ba and atomic number 56. Its sulfate is swallowed before some X-rays, and it colours fireworks green.'],
    ['element-lanthanum', 'Lanthanum', 'elements', 'what is lanthanum; symbol for lanthanum; chemical symbol for lanthanum; atomic number of lanthanum; what is lanthanum used for; element 57', 'Lanthanum is a chemical element with the symbol La and atomic number 57. It gives its name to the lanthanides, the first row set below the periodic table.'],
    ['element-cerium', 'Cerium', 'elements', 'what is cerium; symbol for cerium; chemical symbol for cerium; atomic number of cerium; what is cerium used for; element 58', 'Cerium is a chemical element with the symbol Ce and atomic number 58. It is the most common of the rare-earth elements and is used in lighter flints.'],
    ['element-neodymium', 'Neodymium', 'elements', 'what is neodymium; symbol for neodymium; chemical symbol for neodymium; atomic number of neodymium; what is neodymium used for; element 60', 'Neodymium is a chemical element with the symbol Nd and atomic number 60. It is used in the strongest common type of permanent magnet.'],
    ['element-samarium', 'Samarium', 'elements', 'what is samarium; symbol for samarium; chemical symbol for samarium; atomic number of samarium; what is samarium used for; element 62', 'Samarium is a chemical element with the symbol Sm and atomic number 62. It is used in magnets that keep working at high temperatures.'],
    ['element-europium', 'Europium', 'elements', 'what is europium; symbol for europium; chemical symbol for europium; atomic number of europium; what is europium used for; element 63', 'Europium is a chemical element with the symbol Eu and atomic number 63. It is named after Europe and made the red colour in television screens.'],
    ['element-gadolinium', 'Gadolinium', 'elements', 'what is gadolinium; symbol for gadolinium; chemical symbol for gadolinium; atomic number of gadolinium; what is gadolinium used for; element 64', 'Gadolinium is a chemical element with the symbol Gd and atomic number 64. It is used as a contrast agent in MRI scans.'],
    ['element-hafnium', 'Hafnium', 'elements', 'what is hafnium; symbol for hafnium; chemical symbol for hafnium; atomic number of hafnium; what is hafnium used for; element 72', 'Hafnium is a chemical element with the symbol Hf and atomic number 72. It absorbs neutrons well, so it is used in nuclear control rods.'],
    ['element-tantalum', 'Tantalum', 'elements', 'what is tantalum; symbol for tantalum; chemical symbol for tantalum; atomic number of tantalum; what is tantalum used for; element 73', 'Tantalum is a chemical element with the symbol Ta and atomic number 73. It is used in small capacitors in phones and computers.'],
    ['element-tungsten', 'Tungsten', 'elements', 'what is tungsten; symbol for tungsten; chemical symbol for tungsten; atomic number of tungsten; what is tungsten used for; element 74', 'Tungsten is a chemical element with the symbol W and atomic number 74. It has the highest melting point of any metal. Its symbol comes from wolfram.'],
    ['element-osmium', 'Osmium', 'elements', 'what is osmium; symbol for osmium; chemical symbol for osmium; atomic number of osmium; what is osmium used for; element 76', 'Osmium is a chemical element with the symbol Os and atomic number 76. It is the densest stable element.'],
    ['element-iridium', 'Iridium', 'elements', 'what is iridium; symbol for iridium; chemical symbol for iridium; atomic number of iridium; what is iridium used for; element 77', 'Iridium is a chemical element with the symbol Ir and atomic number 77. It resists corrosion better than almost any metal. A thin layer rich in it marks the end of the dinosaurs.'],
    ['element-platinum', 'Platinum', 'elements', 'what is platinum; symbol for platinum; chemical symbol for platinum; atomic number of platinum; what is platinum used for; element 78', 'Platinum is a chemical element with the symbol Pt and atomic number 78. It is a rare, unreactive metal used in jewellery and catalytic converters.'],
    ['element-gold', 'Gold', 'elements', 'what is gold; symbol for gold; chemical symbol for gold; atomic number of gold; what is gold used for; element 79', 'Gold is a chemical element with the symbol Au and atomic number 79. Its symbol comes from aurum. It does not rust and has been valued since ancient times.'],
    ['element-mercury (element)', 'Mercury (element)', 'elements', 'what is mercury (element); symbol for mercury (element); chemical symbol for mercury (element); atomic number of mercury (element); what is mercury (element) used for; element 80', 'Mercury (element) is a chemical element with the symbol Hg and atomic number 80. It is the only metal that is liquid at room temperature in standard conditions, and it is toxic.'],
    ['element-thallium', 'Thallium', 'elements', 'what is thallium; symbol for thallium; chemical symbol for thallium; atomic number of thallium; what is thallium used for; element 81', 'Thallium is a chemical element with the symbol Tl and atomic number 81. It is highly toxic and was once used in rat poison.'],
    ['element-lead', 'Lead', 'elements', 'what is lead; symbol for lead; chemical symbol for lead; atomic number of lead; what is lead used for; element 82', 'Lead is a chemical element with the symbol Pb and atomic number 82. Its symbol comes from plumbum. It is a soft, dense, toxic metal, once used in petrol and paint.'],
    ['element-bismuth', 'Bismuth', 'elements', 'what is bismuth; symbol for bismuth; chemical symbol for bismuth; atomic number of bismuth; what is bismuth used for; element 83', 'Bismuth is a chemical element with the symbol Bi and atomic number 83. It is used in stomach medicines and forms colourful stepped crystals.'],
    ['element-polonium', 'Polonium', 'elements', 'what is polonium; symbol for polonium; chemical symbol for polonium; atomic number of polonium; what is polonium used for; element 84', 'Polonium is a chemical element with the symbol Po and atomic number 84. Marie and Pierre Curie discovered it in 1898, and she named it after Poland.'],
    ['element-radon', 'Radon', 'elements', 'what is radon; symbol for radon; chemical symbol for radon; atomic number of radon; what is radon used for; element 86', 'Radon is a chemical element with the symbol Rn and atomic number 86. It is a radioactive gas that seeps from the ground, and is a leading cause of lung cancer after smoking.'],
    ['element-radium', 'Radium', 'elements', 'what is radium; symbol for radium; chemical symbol for radium; atomic number of radium; what is radium used for; element 88', 'Radium is a chemical element with the symbol Ra and atomic number 88. Marie and Pierre Curie discovered it in 1898. It was once used in glowing watch dials.'],
    ['element-thorium', 'Thorium', 'elements', 'what is thorium; symbol for thorium; chemical symbol for thorium; atomic number of thorium; what is thorium used for; element 90', 'Thorium is a chemical element with the symbol Th and atomic number 90. It is weakly radioactive, named after the Norse god Thor, and could be used as nuclear fuel.'],
    ['element-uranium', 'Uranium', 'elements', 'what is uranium; symbol for uranium; chemical symbol for uranium; atomic number of uranium; what is uranium used for; element 92', 'Uranium is a chemical element with the symbol U and atomic number 92. It is the main fuel of nuclear power stations. Martin Klaproth discovered it in 1789.'],
    ['element-plutonium', 'Plutonium', 'elements', 'what is plutonium; symbol for plutonium; chemical symbol for plutonium; atomic number of plutonium; what is plutonium used for; element 94', 'Plutonium is a chemical element with the symbol Pu and atomic number 94. It was first made in 1940 and was used in the bomb dropped on Nagasaki.'],
    ['element-americium', 'Americium', 'elements', 'what is americium; symbol for americium; chemical symbol for americium; atomic number of americium; what is americium used for; element 95', 'Americium is a chemical element with the symbol Am and atomic number 95. A tiny amount of it is used in many smoke detectors.'],
    ['element-einsteinium', 'Einsteinium', 'elements', 'what is einsteinium; symbol for einsteinium; chemical symbol for einsteinium; atomic number of einsteinium; what is einsteinium used for; element 99', 'Einsteinium is a chemical element with the symbol Es and atomic number 99. It was discovered in the debris of the first hydrogen bomb test in 1952.'],
    ['element-oganesson', 'Oganesson', 'elements', 'what is oganesson; symbol for oganesson; chemical symbol for oganesson; atomic number of oganesson; what is oganesson used for; element 118', 'Oganesson is a chemical element with the symbol Og and atomic number 118. It has the highest atomic number of any known element, and only a few atoms have been made.'],
    ['state-alabama', 'Alabama', 'us states', 'capital of alabama; what is the capital of alabama; when did alabama become a state; tell me about alabama', 'Alabama is a state of the United States with Montgomery as its capital. It joined the Union in 1819 as the 22nd state. The Montgomery bus boycott of 1955 to 1956 took place there.'],
    ['state-alaska', 'Alaska', 'us states', 'capital of alaska; what is the capital of alaska; when did alaska become a state; tell me about alaska', 'Alaska is a state of the United States with Juneau as its capital. It joined the Union in 1959 as the 49th state. It is the largest state by area. The United States bought it from Russia in 1867.'],
    ['state-arizona', 'Arizona', 'us states', 'capital of arizona; what is the capital of arizona; when did arizona become a state; tell me about arizona', 'Arizona is a state of the United States with Phoenix as its capital. It joined the Union in 1912 as the 48th state. The Grand Canyon is there.'],
    ['state-arkansas', 'Arkansas', 'us states', 'capital of arkansas; what is the capital of arkansas; when did arkansas become a state; tell me about arkansas', 'Arkansas is a state of the United States with Little Rock as its capital. It joined the Union in 1836 as the 25th state. Bill Clinton was its governor before he became president.'],
    ['state-california', 'California', 'us states', 'capital of california; what is the capital of california; when did california become a state; tell me about california', 'California is a state of the United States with Sacramento as its capital. It joined the Union in 1850 as the 31st state. It has more people than any other state, and Los Angeles is its largest city.'],
    ['state-colorado', 'Colorado', 'us states', 'capital of colorado; what is the capital of colorado; when did colorado become a state; tell me about colorado', 'Colorado is a state of the United States with Denver as its capital. It joined the Union in 1876 as the 38th state. The Rocky Mountains run through it.'],
    ['state-connecticut', 'Connecticut', 'us states', 'capital of connecticut; what is the capital of connecticut; when did connecticut become a state; tell me about connecticut', 'Connecticut is a state of the United States with Hartford as its capital. It joined the Union in 1788 as the 5th state. Yale University is there, in New Haven.'],
    ['state-delaware', 'Delaware', 'us states', 'capital of delaware; what is the capital of delaware; when did delaware become a state; tell me about delaware', 'Delaware is a state of the United States with Dover as its capital. It joined the Union in 1787 as the 1st state. It was the first state to ratify the Constitution.'],
    ['state-florida', 'Florida', 'us states', 'capital of florida; what is the capital of florida; when did florida become a state; tell me about florida', 'Florida is a state of the United States with Tallahassee as its capital. It joined the Union in 1845 as the 27th state. Walt Disney World, Miami and the Kennedy Space Center are there.'],
    ['state-georgia-u-s-state', 'Georgia (U.S. state)', 'us states', 'capital of georgia (u.s. state); what is the capital of georgia (u.s. state); when did georgia (u.s. state) become a state; tell me about georgia (u.s. state)', 'Georgia (U.S. state) is a state of the United States with Atlanta as its capital. It joined the Union in 1788 as the 4th state. Martin Luther King Jr. was born in its capital.'],
    ['state-hawaii', 'Hawaii', 'us states', 'capital of hawaii; what is the capital of hawaii; when did hawaii become a state; tell me about hawaii', 'Hawaii is a state of the United States with Honolulu as its capital. It joined the Union in 1959 as the 50th state. It is made up of islands in the Pacific, and Japan attacked Pearl Harbor there in 1941.'],
    ['state-idaho', 'Idaho', 'us states', 'capital of idaho; what is the capital of idaho; when did idaho become a state; tell me about idaho', 'Idaho is a state of the United States with Boise as its capital. It joined the Union in 1890 as the 43rd state. It is known for growing potatoes.'],
    ['state-illinois', 'Illinois', 'us states', 'capital of illinois; what is the capital of illinois; when did illinois become a state; tell me about illinois', 'Illinois is a state of the United States with Springfield as its capital. It joined the Union in 1818 as the 21st state. Chicago is its largest city, and Abraham Lincoln lived in its capital.'],
    ['state-indiana', 'Indiana', 'us states', 'capital of indiana; what is the capital of indiana; when did indiana become a state; tell me about indiana', 'Indiana is a state of the United States with Indianapolis as its capital. It joined the Union in 1816 as the 19th state. The Indianapolis 500 car race is held there.'],
    ['state-iowa', 'Iowa', 'us states', 'capital of iowa; what is the capital of iowa; when did iowa become a state; tell me about iowa', 'Iowa is a state of the United States with Des Moines as its capital. It joined the Union in 1846 as the 29th state. It lies between the Mississippi and Missouri rivers.'],
    ['state-kansas', 'Kansas', 'us states', 'capital of kansas; what is the capital of kansas; when did kansas become a state; tell me about kansas', 'Kansas is a state of the United States with Topeka as its capital. It joined the Union in 1861 as the 34th state. Dorothy\'s home in The Wizard of Oz is there.'],
    ['state-kentucky', 'Kentucky', 'us states', 'capital of kentucky; what is the capital of kentucky; when did kentucky become a state; tell me about kentucky', 'Kentucky is a state of the United States with Frankfort as its capital. It joined the Union in 1792 as the 15th state. It is known for bourbon and for the Kentucky Derby horse race.'],
    ['state-louisiana', 'Louisiana', 'us states', 'capital of louisiana; what is the capital of louisiana; when did louisiana become a state; tell me about louisiana', 'Louisiana is a state of the United States with Baton Rouge as its capital. It joined the Union in 1812 as the 18th state. New Orleans, the birthplace of jazz, is there.'],
    ['state-maine', 'Maine', 'us states', 'capital of maine; what is the capital of maine; when did maine become a state; tell me about maine', 'Maine is a state of the United States with Augusta as its capital. It joined the Union in 1820 as the 23rd state. It is the easternmost state on the mainland.'],
    ['state-maryland', 'Maryland', 'us states', 'capital of maryland; what is the capital of maryland; when did maryland become a state; tell me about maryland', 'Maryland is a state of the United States with Annapolis as its capital. It joined the Union in 1788 as the 7th state. It gave land for Washington, D.C., and Baltimore is its largest city.'],
    ['state-massachusetts', 'Massachusetts', 'us states', 'capital of massachusetts; what is the capital of massachusetts; when did massachusetts become a state; tell me about massachusetts', 'Massachusetts is a state of the United States with Boston as its capital. It joined the Union in 1788 as the 6th state. The Pilgrims landed at Plymouth in 1620, and Harvard University is there.'],
    ['state-michigan', 'Michigan', 'us states', 'capital of michigan; what is the capital of michigan; when did michigan become a state; tell me about michigan', 'Michigan is a state of the United States with Lansing as its capital. It joined the Union in 1837 as the 26th state. Detroit, the centre of the American car industry, is there.'],
    ['state-minnesota', 'Minnesota', 'us states', 'capital of minnesota; what is the capital of minnesota; when did minnesota become a state; tell me about minnesota', 'Minnesota is a state of the United States with Saint Paul as its capital. It joined the Union in 1858 as the 32nd state. It is called the Land of 10,000 Lakes.'],
    ['state-mississippi', 'Mississippi', 'us states', 'capital of mississippi; what is the capital of mississippi; when did mississippi become a state; tell me about mississippi', 'Mississippi is a state of the United States with Jackson as its capital. It joined the Union in 1817 as the 20th state. Elvis Presley was born there, in Tupelo.'],
    ['state-missouri', 'Missouri', 'us states', 'capital of missouri; what is the capital of missouri; when did missouri become a state; tell me about missouri', 'Missouri is a state of the United States with Jefferson City as its capital. It joined the Union in 1821 as the 24th state. The Gateway Arch stands in St. Louis there.'],
    ['state-montana', 'Montana', 'us states', 'capital of montana; what is the capital of montana; when did montana become a state; tell me about montana', 'Montana is a state of the United States with Helena as its capital. It joined the Union in 1889 as the 41st state. Glacier National Park is there.'],
    ['state-nebraska', 'Nebraska', 'us states', 'capital of nebraska; what is the capital of nebraska; when did nebraska become a state; tell me about nebraska', 'Nebraska is a state of the United States with Lincoln as its capital. It joined the Union in 1867 as the 37th state. Its legislature is the only one among the states with a single chamber.'],
    ['state-nevada', 'Nevada', 'us states', 'capital of nevada; what is the capital of nevada; when did nevada become a state; tell me about nevada', 'Nevada is a state of the United States with Carson City as its capital. It joined the Union in 1864 as the 36th state. Las Vegas is there.'],
    ['state-new-hampshire', 'New Hampshire', 'us states', 'capital of new hampshire; what is the capital of new hampshire; when did new hampshire become a state; tell me about new hampshire', 'New Hampshire is a state of the United States with Concord as its capital. It joined the Union in 1788 as the 9th state. Its motto is Live Free or Die.'],
    ['state-new-jersey', 'New Jersey', 'us states', 'capital of new jersey; what is the capital of new jersey; when did new jersey become a state; tell me about new jersey', 'New Jersey is a state of the United States with Trenton as its capital. It joined the Union in 1787 as the 3rd state. It is the most densely populated state.'],
    ['state-new-mexico', 'New Mexico', 'us states', 'capital of new mexico; what is the capital of new mexico; when did new mexico become a state; tell me about new mexico', 'New Mexico is a state of the United States with Santa Fe as its capital. It joined the Union in 1912 as the 47th state. The first atomic bomb was tested there in July 1945.'],
    ['state-new-york-state', 'New York (state)', 'us states', 'capital of new york (state); what is the capital of new york (state); when did new york (state) become a state; tell me about new york (state)', 'New York (state) is a state of the United States with Albany as its capital. It joined the Union in 1788 as the 11th state. New York City, the largest city in the country, is there.'],
    ['state-north-carolina', 'North Carolina', 'us states', 'capital of north carolina; what is the capital of north carolina; when did north carolina become a state; tell me about north carolina', 'North Carolina is a state of the United States with Raleigh as its capital. It joined the Union in 1789 as the 12th state. The Wright brothers made the first powered aeroplane flight there in 1903.'],
    ['state-north-dakota', 'North Dakota', 'us states', 'capital of north dakota; what is the capital of north dakota; when did north dakota become a state; tell me about north dakota', 'North Dakota is a state of the United States with Bismarck as its capital. It joined the Union in 1889 as the 39th state. It is one of the least populated states and borders Canada.'],
    ['state-ohio', 'Ohio', 'us states', 'capital of ohio; what is the capital of ohio; when did ohio become a state; tell me about ohio', 'Ohio is a state of the United States with Columbus as its capital. It joined the Union in 1803 as the 17th state. Neil Armstrong was born there, in Wapakoneta.'],
    ['state-oklahoma', 'Oklahoma', 'us states', 'capital of oklahoma; what is the capital of oklahoma; when did oklahoma become a state; tell me about oklahoma', 'Oklahoma is a state of the United States with Oklahoma City as its capital. It joined the Union in 1907 as the 46th state. Many Native American nations were forced to move there in the 19th century.'],
    ['state-oregon', 'Oregon', 'us states', 'capital of oregon; what is the capital of oregon; when did oregon become a state; tell me about oregon', 'Oregon is a state of the United States with Salem as its capital. It joined the Union in 1859 as the 33rd state. Crater Lake, the deepest lake in the country, is there.'],
    ['state-pennsylvania', 'Pennsylvania', 'us states', 'capital of pennsylvania; what is the capital of pennsylvania; when did pennsylvania become a state; tell me about pennsylvania', 'Pennsylvania is a state of the United States with Harrisburg as its capital. It joined the Union in 1787 as the 2nd state. The Declaration of Independence was signed there, in Philadelphia.'],
    ['state-rhode-island', 'Rhode Island', 'us states', 'capital of rhode island; what is the capital of rhode island; when did rhode island become a state; tell me about rhode island', 'Rhode Island is a state of the United States with Providence as its capital. It joined the Union in 1790 as the 13th state. It is the smallest state by area.'],
    ['state-south-carolina', 'South Carolina', 'us states', 'capital of south carolina; what is the capital of south carolina; when did south carolina become a state; tell me about south carolina', 'South Carolina is a state of the United States with Columbia as its capital. It joined the Union in 1788 as the 8th state. The first shots of the Civil War were fired there, at Fort Sumter, in 1861.'],
    ['state-south-dakota', 'South Dakota', 'us states', 'capital of south dakota; what is the capital of south dakota; when did south dakota become a state; tell me about south dakota', 'South Dakota is a state of the United States with Pierre as its capital. It joined the Union in 1889 as the 40th state. Mount Rushmore is there.'],
    ['state-tennessee', 'Tennessee', 'us states', 'capital of tennessee; what is the capital of tennessee; when did tennessee become a state; tell me about tennessee', 'Tennessee is a state of the United States with Nashville as its capital. It joined the Union in 1796 as the 16th state. It is known for country music, and Elvis Presley\'s home, Graceland, is in Memphis.'],
    ['state-texas', 'Texas', 'us states', 'capital of texas; what is the capital of texas; when did texas become a state; tell me about texas', 'Texas is a state of the United States with Austin as its capital. It joined the Union in 1845 as the 28th state. It is the second-largest state by both area and population, and was an independent republic before it joined.'],
    ['state-utah', 'Utah', 'us states', 'capital of utah; what is the capital of utah; when did utah become a state; tell me about utah', 'Utah is a state of the United States with Salt Lake City as its capital. It joined the Union in 1896 as the 45th state. It is the centre of the Church of Jesus Christ of Latter-day Saints.'],
    ['state-vermont', 'Vermont', 'us states', 'capital of vermont; what is the capital of vermont; when did vermont become a state; tell me about vermont', 'Vermont is a state of the United States with Montpelier as its capital. It joined the Union in 1791 as the 14th state. It is the largest producer of maple syrup in the country.'],
    ['state-virginia', 'Virginia', 'us states', 'capital of virginia; what is the capital of virginia; when did virginia become a state; tell me about virginia', 'Virginia is a state of the United States with Richmond as its capital. It joined the Union in 1788 as the 10th state. Jamestown, the first permanent English settlement in America, was founded there in 1607.'],
    ['state-washington-state', 'Washington (state)', 'us states', 'capital of washington (state); what is the capital of washington (state); when did washington (state) become a state; tell me about washington (state)', 'Washington (state) is a state of the United States with Olympia as its capital. It joined the Union in 1889 as the 42nd state. Seattle is its largest city.'],
    ['state-west-virginia', 'West Virginia', 'us states', 'capital of west virginia; what is the capital of west virginia; when did west virginia become a state; tell me about west virginia', 'West Virginia is a state of the United States with Charleston as its capital. It joined the Union in 1863 as the 35th state. It split from Virginia during the Civil War.'],
    ['state-wisconsin', 'Wisconsin', 'us states', 'capital of wisconsin; what is the capital of wisconsin; when did wisconsin become a state; tell me about wisconsin', 'Wisconsin is a state of the United States with Madison as its capital. It joined the Union in 1848 as the 30th state. It is known for cheese and dairy farming.'],
    ['state-wyoming', 'Wyoming', 'us states', 'capital of wyoming; what is the capital of wyoming; when did wyoming become a state; tell me about wyoming', 'Wyoming is a state of the United States with Cheyenne as its capital. It joined the Union in 1890 as the 44th state. It has the fewest people of any state, and most of Yellowstone is there.'],
    ['fact-canberra', 'Canberra', 'facts', 'when was canberra founded; who designed canberra; why is canberra the capital', 'Canberra is the capital of Australia. The site was chosen in 1908 as a compromise between Sydney and Melbourne, and the city was designed by Walter Burley Griffin and Marion Mahony Griffin.'],
    ['fact-sydney', 'Sydney', 'facts', 'tell me about sydney; what state is sydney in; when was sydney founded', 'Sydney is the capital of New South Wales and Australia\'s most populous city. It began as a British penal colony in 1788, when the First Fleet arrived.'],
    ['fact-melbourne', 'Melbourne', 'facts', 'tell me about melbourne; what state is melbourne in; when was melbourne founded', 'Melbourne is the capital of Victoria, Australia. It was founded in 1835, was the seat of the federal government until 1927, and hosted the 1956 Summer Olympics.'],
    ['fact-brisbane', 'Brisbane', 'facts', 'tell me about brisbane; what state is brisbane in; who is brisbane named after', 'Brisbane is the capital of Queensland and Australia\'s third most populous city. It is named after the Brisbane River, which was named after Sir Thomas Brisbane, and it will host the 2032 Summer Olympics.'],
    ['fact-perth', 'Perth', 'facts', 'tell me about perth; what state is perth in; when was perth founded', 'Perth is the capital of Western Australia. Captain James Stirling founded it in 1829 as part of the Swan River Colony.'],
    ['fact-adelaide', 'Adelaide', 'facts', 'tell me about adelaide; what state is adelaide in; when was adelaide founded', 'Adelaide is the capital of South Australia. It was founded in 1836 as the planned capital of a colony of free settlers, and it is named after Queen Adelaide.'],
    ['fact-hobart', 'Hobart', 'facts', 'tell me about hobart; what state is hobart in; when was hobart founded', 'Hobart is the capital of Tasmania and Australia\'s second oldest capital city, after Sydney. It was founded in 1804 as a British penal colony.'],
    ['fact-darwin-northern-territory', 'Darwin, Northern Territory', 'facts', 'tell me about darwin city; capital of the northern territory; what destroyed darwin', 'Darwin is the capital of Australia\'s Northern Territory. It was bombed by Japan on 19 February 1942 and largely destroyed by Cyclone Tracy on Christmas Day 1974.'],
    ['fact-queensland', 'Queensland', 'facts', 'tell me about queensland; when was queensland founded; capital of queensland', 'Queensland is a state in north-eastern Australia with Brisbane as its capital. It separated from New South Wales on 6 June 1859, and it is the second-largest Australian state by area.'],
    ['fact-new-south-wales', 'New South Wales', 'facts', 'capital of new south wales; tell me about new south wales; most populous state in australia', 'New South Wales is a state in south-eastern Australia with Sydney as its capital. It was founded as a British penal colony in 1788 and is Australia\'s most populous state.'],
    ['fact-victoria-state', 'Victoria (state)', 'facts', 'capital of victoria; tell me about victoria australia', 'Victoria is a state in south-eastern Australia with Melbourne as its capital. It separated from New South Wales in 1851 and is the second-smallest state, after Tasmania.'],
    ['fact-western-australia', 'Western Australia', 'facts', 'capital of western australia; largest state in australia; biggest state in australia', 'Western Australia is the largest state in Australia, covering about the western third of the country. Its capital is Perth.'],
    ['fact-south-australia', 'South Australia', 'facts', 'capital of south australia; tell me about south australia', 'South Australia is a state in the southern central part of Australia, and its capital is Adelaide. Unlike most of the other Australian colonies, it was freely settled and was never a penal colony.'],
    ['fact-tasmania', 'Tasmania', 'facts', 'capital of tasmania; smallest state in australia; what was tasmania called before', 'Tasmania is Australia\'s smallest state, an island about 240 km south of the mainland across Bass Strait. Its capital is Hobart, and it was called Van Diemen\'s Land until 1856.'],
    ['fact-northern-territory', 'Northern Territory', 'facts', 'tell me about the northern territory', 'The Northern Territory is an Australian federal territory in the central and northern part of the country. Its capital is Darwin, and it includes Uluru and Kakadu National Park.'],
    ['fact-uluru', 'Uluru', 'facts', 'what is uluru; ayers rock; how tall is uluru; can you climb uluru', 'Uluru, also called Ayers Rock, is a large sandstone rock formation in the southern part of the Northern Territory. It stands 348 metres high and is sacred to the Pitjantjatjara Anangu people. Climbing it was banned from October 2019.'],
    ['fact-sydney-opera-house', 'Sydney Opera House', 'facts', 'who designed the sydney opera house; when did the sydney opera house open; tell me about the sydney opera house', 'The Sydney Opera House was designed by Danish architect Jørn Utzon and formally opened on 20 October 1973 by Queen Elizabeth II. It became a UNESCO World Heritage Site in 2007.'],
    ['fact-sydney-harbour-bridge', 'Sydney Harbour Bridge', 'facts', 'when did the sydney harbour bridge open; tell me about the sydney harbour bridge; what is the coathanger', 'The Sydney Harbour Bridge is a steel arch bridge that opened on 19 March 1932. It is nicknamed the Coathanger because of its arch shape.'],
    ['fact-first-fleet', 'First Fleet', 'facts', 'what was the first fleet; when did the first fleet arrive; who led the first fleet', 'The First Fleet was the group of 11 British ships that brought the first British colonists and convicts to Australia. It left Portsmouth in May 1787 and reached Botany Bay in January 1788 under Captain Arthur Phillip.'],
    ['fact-australia-day', 'Australia Day', 'facts', 'when is australia day; what is australia day; what is invasion day', 'Australia Day is the national day of Australia, held every year on 26 January. It marks the landing of the First Fleet at Sydney Cove in 1788, and many Indigenous Australians and supporters call it Invasion Day.'],
    ['fact-james-cook', 'James Cook', 'facts', 'who was captain cook; what ship did captain cook sail; how did captain cook die', 'James Cook was a British explorer and Royal Navy captain, born in 1728. He mapped New Zealand and the east coast of Australia in 1770 on HMS Endeavour, and was killed in Hawaii in 1779.'],
    ['fact-eureka-rebellion', 'Eureka Rebellion', 'facts', 'when was the eureka stockade; eureka rebellion', 'The Eureka Rebellion was an uprising by gold miners at Ballarat, Victoria, in 1854 against the British administration, mainly over mining licences. It ended with the Battle of the Eureka Stockade on 3 December 1854.'],
    ['fact-stolen-generations', 'Stolen Generations', 'facts', 'what were the stolen generations; who apologised to the stolen generations; when was the national apology', 'The Stolen Generations were Aboriginal and Torres Strait Islander children taken from their families by Australian government agencies and church missions, mostly between about 1905 and 1967. Prime Minister Kevin Rudd made a formal national apology on 13 February 2008.'],
    ['fact-1967-australian-referendum-aboriginals', '1967 Australian referendum (Aboriginals)', 'facts', 'what was the 1967 referendum; 1967 referendum australia', 'In the referendum of 27 May 1967, more than 90 per cent of Australian voters agreed to change the constitution so that Aboriginal people would be counted in the population and the federal parliament could make laws for them.'],
    ['fact-mabo-v-queensland-no-2', 'Mabo v Queensland (No 2)', 'facts', 'what was the mabo case; mabo decision; who was eddie mabo; what is native title', 'The Mabo decision was a 1992 High Court of Australia judgment that recognised native title and rejected the idea of terra nullius. It is named after Eddie Mabo, a Torres Strait Islander man.'],
    ['fact-harold-holt', 'Harold Holt', 'facts', 'which australian prime minister disappeared; who was harold holt; how did harold holt die', 'Harold Holt was the 17th Prime Minister of Australia. He disappeared on 17 December 1967 while swimming at Cheviot Beach, Victoria, and was presumed drowned.'],
    ['fact-edmund-barton', 'Edmund Barton', 'facts', 'first prime minister of australia; who was edmund barton', 'Edmund Barton was the first Prime Minister of Australia, in office from 1901 to 1903. He later became a founding judge of the High Court.'],
    ['fact-robert-menzies', 'Robert Menzies', 'facts', 'longest serving prime minister of australia; who was robert menzies', 'Robert Menzies was Australia\'s longest-serving prime minister, with more than 18 years in office over two periods, 1939 to 1941 and 1949 to 1966. He founded the Liberal Party.'],
    ['fact-gough-whitlam', 'Gough Whitlam', 'facts', 'who was gough whitlam; what was the dismissal; 1975 australian constitutional crisis', 'Gough Whitlam was the 21st Prime Minister of Australia, from 1972 to 1975. He was dismissed by the Governor-General, Sir John Kerr, on 11 November 1975.'],
    ['fact-julia-gillard', 'Julia Gillard', 'facts', 'first female prime minister of australia; who is julia gillard', 'Julia Gillard was the 27th Prime Minister of Australia, from 2010 to 2013, and the first woman to hold the office.'],
    ['fact-emu-war', 'Emu War', 'facts', 'what was the emu war; who won the emu war; when was the emu war', 'The Emu War was a military operation in Western Australia in late 1932, when soldiers with Lewis guns tried to cut the number of emus damaging crops. The birds mostly escaped and the operation was withdrawn.'],
    ['fact-snowy-mountains-scheme', 'Snowy Mountains Scheme', 'facts', 'what is the snowy mountains scheme; snowy hydro; when was the snowy scheme built', 'The Snowy Mountains Scheme is a hydroelectricity and irrigation complex in south-east Australia, built between 1949 and 1974. More than 100,000 people from over 30 countries worked on it.'],
    ['fact-mount-kosciuszko', 'Mount Kosciuszko', 'facts', 'highest mountain in australia; tallest mountain in australia; how tall is mount kosciuszko', 'Mount Kosciuszko is the highest mountain on mainland Australia, at 2,228 metres. It is in the Snowy Mountains of New South Wales and was named by Polish explorer Paweł Strzelecki in 1840.'],
    ['fact-murray-river', 'Murray River', 'facts', 'longest river in australia; how long is the murray river; tell me about the murray river', 'The Murray is Australia\'s longest river, at about 2,508 km. It rises in the Australian Alps, forms much of the border between New South Wales and Victoria, and reaches the sea in South Australia.'],
    ['fact-kangaroo', 'Kangaroo', 'facts', 'what is a kangaroo; what is a group of kangaroos called; what is a baby kangaroo called', 'Kangaroos are marsupials native to Australia and New Guinea. They move by hopping on large hind legs, carry their young, called joeys, in a pouch, and live in groups called mobs.'],
    ['fact-koala', 'Koala', 'facts', 'is a koala a bear; what do koalas eat; how long do koalas sleep; tell me about koalas', 'The koala is a tree-dwelling marsupial native to Australia. It eats mostly eucalyptus leaves, sleeps up to 20 hours a day, and is not a bear.'],
    ['fact-platypus', 'Platypus', 'facts', 'what is a platypus; is the platypus venomous; what mammals lay eggs', 'The platypus is an egg-laying mammal from eastern Australia with a duck-like bill, a beaver-like tail and webbed feet. Males have a venomous spur on the hind foot. It is one of the monotremes, along with the echidnas.'],
    ['fact-tasmanian-devil', 'Tasmanian devil', 'facts', 'what is a tasmanian devil; what is killing tasmanian devils; largest carnivorous marsupial', 'The Tasmanian devil is the largest living carnivorous marsupial, found in Tasmania. Its numbers have fallen since the 1990s because of a contagious cancer called devil facial tumour disease.'],
    ['fact-thylacine', 'Thylacine', 'facts', 'what was the tasmanian tiger; when did the tasmanian tiger go extinct; thylacine', 'The thylacine, or Tasmanian tiger, was a carnivorous marsupial. The last known one died in captivity in 1936 at Hobart Zoo.'],
    ['fact-saltwater-crocodile', 'Saltwater crocodile', 'facts', 'largest reptile; how big do saltwater crocodiles get; where do saltwater crocodiles live', 'The saltwater crocodile is the largest living reptile. Males can grow to about 6 metres and weigh over 1,000 kg. It lives in northern Australia, Southeast Asia and the east coast of India.'],
    ['fact-inland-taipan', 'Inland taipan', 'facts', 'most venomous snake; what is the most venomous snake in the world; inland taipan', 'The inland taipan is an extremely venomous snake from semi-arid central east Australia. Drop for drop its venom is by far the most toxic of any snake.'],
    ['fact-vegemite', 'Vegemite', 'facts', 'what is vegemite; who invented vegemite; what is vegemite made of', 'Vegemite is a dark, salty Australian spread made from leftover brewers\' yeast extract. Cyril Callister developed it in Melbourne in 1922.'],
    ['fact-lamington', 'Lamington', 'facts', 'what is a lamington; lamingtons', 'A lamington is an Australian cake made from squares of sponge cake coated in chocolate sauce and rolled in desiccated coconut.'],
    ['fact-pavlova', 'Pavlova', 'facts', 'what is pavlova; who invented pavlova; who is pavlova named after', 'Pavlova is a meringue dessert with a crisp crust and soft centre, usually topped with whipped cream and fruit. It is named after the Russian ballerina Anna Pavlova, and both Australia and New Zealand claim it.'],
    ['fact-bunnings', 'Bunnings', 'facts', 'what is bunnings; who owns bunnings', 'Bunnings is an Australian household hardware and garden centre chain. It has been owned by Wesfarmers since 1994 and is known for its weekend sausage sizzles.'],
    ['fact-melbourne-cup', 'Melbourne Cup', 'facts', 'when is the melbourne cup; how long is the melbourne cup; what is the race that stops a nation', 'The Melbourne Cup is an annual thoroughbred horse race over 3,200 metres at Flemington Racecourse. It is held on the first Tuesday in November and was first run in 1861.'],
    ['fact-phar-lap', 'Phar Lap', 'facts', 'who was phar lap; when did phar lap win the melbourne cup', 'Phar Lap was a champion racehorse born in New Zealand and trained in Australia. He won the 1930 Melbourne Cup and died in California in 1932.'],
    ['fact-don-bradman', 'Don Bradman', 'facts', 'who was don bradman; don bradman batting average; greatest cricketer', 'Sir Donald Bradman was an Australian cricketer widely regarded as the greatest batsman of all time. His career Test batting average was 99.94.'],
    ['fact-australian-rules-football', 'Australian rules football', 'facts', 'what is afl; how many players in an afl team; how many points is a goal in afl', 'Australian rules football is played between two teams of 18 players on an oval field. A goal kicked between the two tall posts is worth six points and a behind is worth one.'],
    ['fact-state-of-origin-series', 'State of Origin series', 'facts', 'what is state of origin; who plays in state of origin', 'State of Origin is an annual best-of-three rugby league series between New South Wales, the Blues, and Queensland, the Maroons. The first Origin match was played in 1980.'],
    ['fact-great-ocean-road', 'Great Ocean Road', 'facts', 'what is the great ocean road; how long is the great ocean road; who built the great ocean road', 'The Great Ocean Road is a 240 km road along the south-east coast of Victoria between Torquay and Allansford. Returned soldiers built it between 1919 and 1932 as a memorial to those killed in the First World War.'],
    ['fact-bondi-beach', 'Bondi Beach', 'facts', 'where is bondi beach; tell me about bondi beach', 'Bondi Beach is a popular beach and suburb in Sydney, about 7 km east of the city centre.'],
    ['fact-k-gari', 'K\'gari', 'facts', 'what is k\'gari; largest sand island; fraser island', 'K\'gari, formerly Fraser Island, is a World Heritage-listed island off Queensland and the world\'s largest sand island.'],
    ['fact-gold-coast-queensland', 'Gold Coast, Queensland', 'facts', 'tell me about the gold coast; where is the gold coast', 'The Gold Coast is a coastal city south-east of Brisbane in Queensland, known for its surfing beaches, theme parks and high-rise skyline. It hosted the 2018 Commonwealth Games.'],
    ['fact-port-arthur-tasmania', 'Port Arthur, Tasmania', 'facts', 'what happened at port arthur; port arthur massacre; why did australia change its gun laws', 'Port Arthur is a former convict settlement in Tasmania. On 28 April 1996 a gunman killed 35 people there, and Australia then tightened its gun laws.'],
    ['fact-fall-of-singapore', 'Fall of Singapore', 'facts', 'when did singapore fall; fall of singapore; largest british surrender', 'Singapore fell to Japan on 15 February 1942 after a week of fighting. About 80,000 British, Indian and Australian troops became prisoners of war, the largest British surrender in history.'],
    ['fact-kokoda-track-campaign', 'Kokoda Track campaign', 'facts', 'what was the kokoda track; kokoda campaign; when was kokoda', 'The Kokoda Track campaign was fought between Japanese and mainly Australian forces in Papua from July to November 1942. The Australians stopped the Japanese advance on Port Moresby.'],
    ['fact-black-saturday-bushfires', 'Black Saturday bushfires', 'facts', 'what was black saturday; black saturday bushfires; deadliest bushfire in australia', 'The Black Saturday bushfires burned across Victoria, Australia, from Saturday 7 February 2009. They killed 173 people, the most ever lost to a bushfire in Australia.'],
    ['fact-cyclone-tracy', 'Cyclone Tracy', 'facts', 'what was cyclone tracy; when did cyclone tracy hit darwin', 'Cyclone Tracy destroyed more than 70 per cent of the buildings in Darwin, Australia, on 24 and 25 December 1974. It killed 66 people.'],
    ['fact-aboriginal-australians', 'Aboriginal Australians', 'facts', 'how long have aboriginal people lived in australia; who are aboriginal australians', 'Aboriginal Australians are the Indigenous peoples of the Australian mainland and many of its islands. Their ancestors have lived there for at least 50,000 years.'],
    ['fact-didgeridoo', 'Didgeridoo', 'facts', 'what is a didgeridoo; how is a didgeridoo made', 'The didgeridoo is a wind instrument developed by Aboriginal peoples of northern Australia at least 1,000 years ago. It is traditionally made from hardwood, often eucalyptus hollowed out by termites.'],
    ['fact-boomerang', 'Boomerang', 'facts', 'what is a boomerang; why does a boomerang come back', 'A boomerang is a thrown tool, typically built as an airfoil that spins as it flies. Aboriginal Australians used them for hunting, sport and fighting, and only some kinds are made to return.'],
    ['fact-black-swan', 'Black swan', 'facts', 'where do black swans live; what is a black swan bird', 'The black swan is a large waterbird that breeds mainly in south-east and south-west Australia. It is the state emblem of Western Australia.'],
    ['fact-southern-cassowary', 'Southern cassowary', 'facts', 'what is a cassowary; most dangerous bird; is a cassowary dangerous', 'The southern cassowary is a large flightless black bird with a horn-like casque, found in north-eastern Australia, New Guinea and Indonesia. It is often called one of the most dangerous birds because of its dagger-like claws.'],
    ['fact-emu', 'Emu', 'facts', 'what is an emu; how fast can an emu run; how tall is an emu', 'The emu is a flightless bird endemic to Australia, where it is the tallest native bird. It can reach 1.9 metres and sprint at 48 km/h.'],
    ['fact-wombat', 'Wombat', 'facts', 'what is a wombat; which animal has cube shaped poop', 'Wombats are short-legged, burrowing marsupials from Australia. They are known for producing cube-shaped droppings.'],
    ['fact-quokka', 'Quokka', 'facts', 'what is a quokka; where do quokkas live', 'The quokka is a small macropod about the size of a domestic cat. It lives mainly on Rottnest Island and Bald Island off Western Australia.'],
    ['fact-dingo', 'Dingo', 'facts', 'what is a dingo; are dingoes native to australia', 'The dingo is a wild dog found in Australia. It arrived thousands of years ago with people from Asia.'],
    ['fact-dingo-fence', 'Dingo Fence', 'facts', 'what is the dingo fence; longest fence in the world', 'The Dingo Fence is a pest-exclusion fence in south-east Australia built to keep dingoes away from sheep. It stretches about 5,614 km and is one of the longest structures in the world.'],
    ['fact-2000-summer-olympics', '2000 Summer Olympics', 'facts', 'when were the sydney olympics; who lit the flame at the sydney olympics; 2000 olympics', 'The 2000 Summer Olympics were held in Sydney, Australia, from 15 September to 1 October 2000. Cathy Freeman lit the cauldron and later won the 400 metres.'],
    ['fact-cathy-freeman', 'Cathy Freeman', 'facts', 'who is cathy freeman; what did cathy freeman win', 'Cathy Freeman is an Australian former sprinter. She won gold in the 400 metres at the 2000 Summer Olympics in Sydney after lighting the Olympic flame.'],
    ['fact-steve-irwin', 'Steve Irwin', 'facts', 'who was steve irwin; how did steve irwin die; who was the crocodile hunter', 'Steve Irwin was an Australian zookeeper and conservationist known as the Crocodile Hunter. He died on 4 September 2006 after being injured by a stingray.'],
    ['fact-waltzing-matilda', 'Waltzing Matilda', 'facts', 'who wrote waltzing matilda; what is waltzing matilda about', 'Waltzing Matilda is an Australian bush ballad with words written by the poet Banjo Paterson in 1895. It tells of a swagman who steals a sheep and drowns himself in a billabong.'],
    ['fact-advance-australia-fair', 'Advance Australia Fair', 'facts', 'what is the national anthem of australia; who wrote advance australia fair', 'Advance Australia Fair has been the national anthem of Australia since 1984, when it replaced God Save the Queen. Peter Dodds McCormick wrote it, and it was first performed in 1878.'],
    ['fact-flag-of-australia', 'Flag of Australia', 'facts', 'what do the stars on the australian flag mean; how many stars on the australian flag', 'The Australian flag has the Union Jack in one corner, a large seven-pointed Commonwealth Star below it, and the five stars of the Southern Cross. It was first flown on 3 September 1901.'],
    ['fact-parliament-of-australia', 'Parliament of Australia', 'facts', 'how many senators in australia; how does the australian parliament work; houses of parliament australia', 'The Parliament of Australia has two houses, the Senate, with 76 members, and the House of Representatives, with 150 members. It sits in Canberra.'],
    ['fact-compulsory-voting', 'Compulsory voting', 'facts', 'is voting compulsory in australia; when did australia introduce compulsory voting', 'Compulsory voting is a law that requires eligible citizens to register and vote. Australia introduced it for federal elections in 1924.'],
    ['fact-medicare-australia', 'Medicare (Australia)', 'facts', 'what is medicare in australia; when did medicare start in australia', 'Medicare is Australia\'s publicly funded universal health care insurance scheme. It began in 1984 and grew out of Medibank, which the Whitlam government started in 1975.'],
    ['fact-cochlear-implant', 'Cochlear implant', 'facts', 'what is a cochlear implant; bionic ear; how does a cochlear implant work', 'A cochlear implant is a surgically implanted electronic device that gives a person with severe hearing loss a sense of sound by stimulating the hearing nerve directly.'],
    ['fact-mercury-planet', 'Mercury (planet)', 'facts', 'smallest planet; closest planet to the sun; how long is a year on mercury; tell me about mercury the planet', 'Mercury is the smallest planet in the Solar System and the closest to the Sun. A year there lasts about 88 Earth days, and it has no moons.'],
    ['fact-venus', 'Venus', 'facts', 'hottest planet; why is venus so hot; how hot is venus', 'Venus is the second planet from the Sun and the hottest, with a surface temperature of about 464 °C because of its thick carbon dioxide atmosphere. It spins in the opposite direction to most planets.'],
    ['fact-earth', 'Earth', 'facts', 'how old is the earth; how much of the earth is water; what planet is earth from the sun', 'Earth is the third planet from the Sun and the only place known to have life. About 71 per cent of its surface is ocean, and it is about 4.5 billion years old.'],
    ['fact-mars', 'Mars', 'facts', 'why is mars red; how many moons does mars have; what are the moons of mars; tell me about mars', 'Mars is the fourth planet from the Sun, called the Red Planet because of iron oxide on its surface. It has two small moons, Phobos and Deimos, and the tallest volcano known, Olympus Mons.'],
    ['fact-jupiter', 'Jupiter', 'facts', 'largest planet; biggest planet; what is the great red spot; tell me about jupiter', 'Jupiter is the fifth planet from the Sun and the largest in the Solar System, with more than two and a half times the mass of all the other planets combined. Its Great Red Spot is a giant storm.'],
    ['fact-saturn', 'Saturn', 'facts', 'what are saturn\'s rings made of; largest moon of saturn; tell me about saturn', 'Saturn is the sixth planet from the Sun and the second largest, known for its bright rings of ice and rock. Its largest moon is Titan, and the planet is less dense than water.'],
    ['fact-uranus', 'Uranus', 'facts', 'who discovered uranus; when was uranus discovered; why is uranus tilted', 'Uranus is the seventh planet from the Sun. William Herschel discovered it in 1781, and it spins tipped on its side at about 98 degrees.'],
    ['fact-neptune', 'Neptune', 'facts', 'furthest planet from the sun; who discovered neptune; when was neptune discovered', 'Neptune is the eighth and most distant planet from the Sun. It was found in 1846 where mathematics had predicted it would be, and it has the strongest winds of any planet.'],
    ['fact-pluto', 'Pluto', 'facts', 'why is pluto not a planet; who discovered pluto; is pluto a planet', 'Pluto is a dwarf planet in the Kuiper belt, discovered by Clyde Tombaugh in 1930. It counted as the ninth planet until the International Astronomical Union redefined the word planet in 2006.'],
    ['fact-moon', 'Moon', 'facts', 'how far away is the moon; how long does the moon take to orbit the earth; why do we see the same side of the moon', 'The Moon is Earth\'s only natural satellite, about 384,400 km away on average. It goes round the Earth in about 27.3 days and always shows the same side.'],
    ['fact-sun', 'Sun', 'facts', 'how hot is the sun; what is the sun made of; is the sun a star; how big is the sun', 'The Sun is the star at the centre of the Solar System, made mostly of hydrogen and helium. Its surface is about 5,500 °C, and it holds about 99.86 per cent of the Solar System\'s mass.'],
    ['fact-asteroid-belt', 'Asteroid belt', 'facts', 'where is the asteroid belt; what is the largest object in the asteroid belt', 'The asteroid belt is a ring of rocky bodies between the orbits of Mars and Jupiter. Its largest object is the dwarf planet Ceres.'],
    ['fact-halley-s-comet', 'Halley\'s Comet', 'facts', 'when is halley\'s comet coming back; how often does halley\'s comet appear; what is halley\'s comet', 'Halley\'s Comet can be seen from Earth about every 72 to 80 years. It last appeared in 1986 and will next appear in mid-2061.'],
    ['fact-milky-way', 'Milky Way', 'facts', 'what galaxy are we in; how many stars are in the milky way; tell me about the milky way', 'The Milky Way is the galaxy that includes our Solar System. It is a barred spiral galaxy with an estimated 100 to 400 billion stars.'],
    ['fact-andromeda-galaxy', 'Andromeda Galaxy', 'facts', 'nearest galaxy; how far is the andromeda galaxy; what is andromeda', 'The Andromeda Galaxy is the nearest large galaxy to the Milky Way, about 2.5 million light-years from Earth. It is also known as Messier 31.'],
    ['fact-proxima-centauri', 'Proxima Centauri', 'facts', 'nearest star to earth; closest star to the sun; how far is proxima centauri', 'Proxima Centauri is the nearest star to Earth after the Sun, about 4.25 light-years away in the constellation Centaurus.'],
    ['fact-light-year', 'Light-year', 'facts', 'what is a light year; how far is a light year; is a light year time or distance', 'A light-year is the distance light travels in one year in a vacuum, about 9.46 trillion kilometres. It measures distance, not time.'],
    ['fact-hubble-space-telescope', 'Hubble Space Telescope', 'facts', 'when was hubble launched; what is the hubble telescope; who is hubble named after', 'The Hubble Space Telescope was launched into low Earth orbit in 1990 and is still in operation. It is named after the astronomer Edwin Hubble.'],
    ['fact-voyager-1', 'Voyager 1', 'facts', 'furthest man made object; when was voyager 1 launched; what is voyager 1', 'Voyager 1 is a NASA space probe launched on 5 September 1977 to study the outer Solar System. It entered interstellar space in 2012 and is the most distant human-made object from Earth.'],
    ['fact-yuri-gagarin', 'Yuri Gagarin', 'facts', 'first person in space; first human in space; who was yuri gagarin', 'Yuri Gagarin was a Soviet cosmonaut and the first human in outer space. On 12 April 1961 he completed one orbit of Earth in Vostok 1.'],
    ['fact-valentina-tereshkova', 'Valentina Tereshkova', 'facts', 'first woman in space; who is valentina tereshkova', 'Valentina Tereshkova is a Russian cosmonaut and the first woman in space. She flew a solo mission on Vostok 6 on 16 June 1963.'],
    ['fact-sputnik-1', 'Sputnik 1', 'facts', 'first satellite; when was sputnik launched; what was sputnik', 'Sputnik 1 was the first artificial Earth satellite. The Soviet Union launched it on 4 October 1957, which began the Space Race.'],
    ['fact-laika', 'Laika', 'facts', 'first dog in space; who was laika; what happened to laika', 'Laika was a Soviet space dog and one of the first animals in space. She was launched on Sputnik 2 on 3 November 1957 and did not survive the flight.'],
    ['fact-apollo-13', 'Apollo 13', 'facts', 'what happened to apollo 13; when was apollo 13; did apollo 13 land on the moon', 'Apollo 13 was launched on 11 April 1970 to land on the Moon, but an oxygen tank in the service module failed two days into the flight. The crew looped around the Moon and returned safely on 17 April.'],
    ['fact-neil-armstrong', 'Neil Armstrong', 'facts', 'first person on the moon; who was the first man on the moon; who was neil armstrong', 'Neil Armstrong was an American astronaut who in 1969 became the first person to walk on the Moon, as commander of Apollo 11.'],
    ['fact-buzz-aldrin', 'Buzz Aldrin', 'facts', 'second person on the moon; who is buzz aldrin', 'Buzz Aldrin is an American former astronaut who was the second person to walk on the Moon, after Neil Armstrong, on the 1969 Apollo 11 mission.'],
    ['fact-space-shuttle-challenger-disaster', 'Space Shuttle Challenger disaster', 'facts', 'what happened to the challenger; when did the challenger explode; why did challenger explode', 'The Space Shuttle Challenger broke apart 73 seconds into its flight on 28 January 1986, killing all seven crew members. The cause was the failure of O-ring seals in the right solid rocket booster in cold weather.'],
    ['fact-space-shuttle-columbia-disaster', 'Space Shuttle Columbia disaster', 'facts', 'what happened to columbia; space shuttle columbia disaster; when did columbia break up', 'The Space Shuttle Columbia broke apart as it re-entered the atmosphere on 1 February 2003, killing all seven astronauts. Foam had struck and damaged its wing during launch.'],
    ['fact-spacex', 'SpaceX', 'facts', 'who founded spacex; what is spacex; when was spacex founded', 'SpaceX is an American space technology company founded by Elon Musk in 2002. Its Falcon 9 rocket was the first orbital rocket to land and be flown again.'],
    ['fact-nasa', 'NASA', 'facts', 'what does nasa stand for; when was nasa founded; what is nasa', 'NASA is the United States agency responsible for the civil space programme and for aeronautics and space research. It was established in 1958.'],
    ['fact-european-space-agency', 'European Space Agency', 'facts', 'what is the esa; where is the european space agency; when was esa founded', 'The European Space Agency is an intergovernmental organisation for space exploration. It was founded in 1975 and has its headquarters in Paris.'],
    ['fact-red-giant', 'Red giant', 'facts', 'what is a red giant; what will happen to the sun; when will the sun die', 'A red giant is a star of low or intermediate mass in a late phase of its life, with a swollen, cooler outer atmosphere. The Sun is expected to become one in about 5 billion years.'],
    ['fact-white-dwarf', 'White dwarf', 'facts', 'what is a white dwarf; what will the sun become', 'A white dwarf is the very dense core left after a star like the Sun runs out of fuel. It has about the mass of the Sun packed into a volume like the Earth\'s.'],
    ['fact-pulsar', 'Pulsar', 'facts', 'what is a pulsar; who discovered pulsars', 'A pulsar is a highly magnetised, spinning neutron star that sends beams of radiation from its poles. Jocelyn Bell Burnell discovered the first one in 1967.'],
    ['fact-meteoroid', 'Meteoroid', 'facts', 'difference between a meteor and a meteorite; what is a meteor; what is a shooting star', 'A meteoroid is a small rocky or metallic body in space. When it burns up in the atmosphere the streak of light is called a meteor, and a piece that reaches the ground is a meteorite.'],
    ['fact-aurora', 'Aurora', 'facts', 'what causes the northern lights; what is an aurora; what are the southern lights', 'An aurora is a natural light display seen mostly near the poles. It happens when charged particles from the solar wind disturb Earth\'s magnetosphere and hit the upper atmosphere.'],
    ['fact-kuiper-belt', 'Kuiper belt', 'facts', 'what is the kuiper belt; where is the kuiper belt', 'The Kuiper belt is a disc of icy bodies in the outer Solar System, beyond the orbit of Neptune. Pluto is in it.'],
    ['fact-titan-moon', 'Titan (moon)', 'facts', 'which moon has an atmosphere; tell me about titan the moon', 'Titan is the largest moon of Saturn and the only moon known to have a dense atmosphere. Lakes of liquid methane and ethane lie on its surface.'],
    ['fact-europa-moon', 'Europa (moon)', 'facts', 'which moon might have life; what is europa the moon; does europa have water', 'Europa is one of Jupiter\'s four Galilean moons. It has a smooth icy crust with what is thought to be an ocean of liquid water beneath it.'],
    ['fact-ganymede-moon', 'Ganymede (moon)', 'facts', 'largest moon in the solar system; biggest moon; what is ganymede', 'Ganymede, a moon of Jupiter, is the largest natural satellite in the Solar System. It is larger than the planet Mercury.'],
    ['fact-olympus-mons', 'Olympus Mons', 'facts', 'tallest volcano in the solar system; tallest mountain in the solar system; how tall is olympus mons', 'Olympus Mons is a large shield volcano on Mars, about 21.3 km high, roughly two and a half times the height of Mount Everest above sea level.'],
    ['fact-isaac-newton', 'Isaac Newton', 'facts', 'who was isaac newton; what did isaac newton discover; when was newton born', 'Isaac Newton was an English scientist, born on 25 December 1642 by the calendar then used in England. His Principia of 1687 set out the laws of motion and universal gravitation.'],
    ['fact-albert-einstein', 'Albert Einstein', 'facts', 'who was albert einstein; what did einstein win the nobel prize for; when was einstein born; where was einstein born', 'Albert Einstein was a German-born physicist, born in Ulm in 1879, who developed the theory of relativity. He won the 1921 Nobel Prize in Physics for explaining the photoelectric effect, and died in 1955.'],
    ['fact-galileo-galilei', 'Galileo Galilei', 'facts', 'who was galileo; what did galileo discover; why was galileo put on trial', 'Galileo Galilei was an Italian astronomer and physicist, born in Pisa in 1564. He used a telescope to discover Jupiter\'s four largest moons, and the Roman Inquisition tried him in 1633 for supporting the view that the Earth goes round the Sun.'],
    ['fact-nicolaus-copernicus', 'Nicolaus Copernicus', 'facts', 'who was copernicus; who said the earth goes around the sun; what did copernicus discover', 'Nicolaus Copernicus was a Renaissance astronomer who placed the Sun rather than the Earth at the centre of the universe. His book was published in 1543, the year he died.'],
    ['fact-johannes-kepler', 'Johannes Kepler', 'facts', 'who was kepler; what are kepler\'s laws; who discovered that planets move in ellipses', 'Johannes Kepler was a German astronomer known for his three laws of planetary motion, including that planets move in ellipses with the Sun at one focus.'],
    ['fact-marie-curie', 'Marie Curie', 'facts', 'who was marie curie; what did marie curie discover; how many nobel prizes did marie curie win', 'Marie Curie was a Polish and naturalised-French physicist and chemist who did pioneering research on radioactivity. She was the first person to win Nobel Prizes in two scientific fields, physics in 1903 and chemistry in 1911.'],
    ['fact-nikola-tesla', 'Nikola Tesla', 'facts', 'who was nikola tesla; what did tesla invent; when was nikola tesla born', 'Nikola Tesla was a Serbian-American engineer and inventor, born in 1856, known for his work on the alternating current electricity supply system.'],
    ['fact-thomas-edison', 'Thomas Edison', 'facts', 'who was thomas edison; what did edison invent; who invented the phonograph', 'Thomas Edison was an American inventor and businessman, born in 1847. He developed the phonograph, the motion picture camera and early practical electric light bulbs.'],
    ['fact-michael-faraday', 'Michael Faraday', 'facts', 'who was michael faraday; what did faraday discover; who discovered electromagnetic induction', 'Michael Faraday was an English scientist who discovered electromagnetic induction in 1831, the principle behind the electric generator and transformer.'],
    ['fact-james-clerk-maxwell', 'James Clerk Maxwell', 'facts', 'who was james clerk maxwell; what did maxwell discover', 'James Clerk Maxwell was a Scottish physicist who worked out the classical theory of electromagnetic radiation, showing that electricity, magnetism and light are one phenomenon.'],
    ['fact-stephen-hawking', 'Stephen Hawking', 'facts', 'who was stephen hawking; what did stephen hawking discover; when did stephen hawking die', 'Stephen Hawking was an English theoretical physicist who predicted that black holes emit radiation. He wrote A Brief History of Time, lived with motor neurone disease for more than 50 years, and died on 14 March 2018.'],
    ['fact-ernest-rutherford', 'Ernest Rutherford', 'facts', 'who discovered the nucleus; who was ernest rutherford; who split the atom', 'Ernest Rutherford was a New Zealand physicist known as the father of nuclear physics. He discovered the atomic nucleus and won the 1908 Nobel Prize in Chemistry.'],
    ['fact-niels-bohr', 'Niels Bohr', 'facts', 'who was niels bohr; what is the bohr model', 'Niels Bohr was a Danish physicist who developed a model of the atom with electrons in fixed energy levels. He won the Nobel Prize in Physics in 1922.'],
    ['fact-dmitri-mendeleev', 'Dmitri Mendeleev', 'facts', 'who invented the periodic table; who was mendeleev; when was the periodic table invented', 'Dmitri Mendeleev was a Russian chemist who published a version of the periodic table in 1869 and used it to predict elements that had not yet been discovered.'],
    ['fact-gregor-mendel', 'Gregor Mendel', 'facts', 'who was gregor mendel; who is the father of genetics; what did mendel discover', 'Gregor Mendel was an Austrian biologist and Augustinian friar who worked out the basic laws of inheritance by crossing pea plants between 1856 and 1863.'],
    ['fact-alexander-fleming', 'Alexander Fleming', 'facts', 'who discovered penicillin; when was penicillin discovered; who was alexander fleming', 'Alexander Fleming was a Scottish physician and microbiologist who discovered penicillin in 1928. He shared the 1945 Nobel Prize in Physiology or Medicine.'],
    ['fact-rosalind-franklin', 'Rosalind Franklin', 'facts', 'who was rosalind franklin; what did rosalind franklin discover; what is photo 51', 'Rosalind Franklin was a British chemist whose X-ray images of DNA, above all Photo 51, helped reveal its double helix structure. She died in 1958, before the Nobel Prize for the discovery was awarded.'],
    ['fact-francis-crick', 'Francis Crick', 'facts', 'who discovered the structure of dna; who discovered the double helix; when was the structure of dna discovered', 'Francis Crick was an English molecular biologist who, with James Watson, worked out the double helix structure of DNA in 1953. They shared the 1962 Nobel Prize with Maurice Wilkins.'],
    ['fact-ada-lovelace', 'Ada Lovelace', 'facts', 'who was ada lovelace; first computer programmer; who was the first programmer', 'Ada Lovelace was an English mathematician and writer known for her work on Charles Babbage\'s proposed Analytical Engine. She is often called the first computer programmer and was the daughter of the poet Lord Byron.'],
    ['fact-charles-babbage', 'Charles Babbage', 'facts', 'who invented the computer; who was charles babbage; what is the difference engine', 'Charles Babbage was an English mathematician and inventor who came up with the idea of a programmable digital computer. He designed the Difference Engine and the Analytical Engine.'],
    ['fact-grace-hopper', 'Grace Hopper', 'facts', 'who was grace hopper; who invented the compiler', 'Grace Hopper was an American computer scientist and US Navy rear admiral. She was a pioneer of compilers, and her work led to the language COBOL.'],
    ['fact-tim-berners-lee', 'Tim Berners-Lee', 'facts', 'who invented the world wide web; who invented the web; who invented the internet and the web; when was the world wide web invented', 'Tim Berners-Lee is an English computer scientist who invented the World Wide Web in 1989 while working at CERN.'],
    ['fact-alexander-graham-bell', 'Alexander Graham Bell', 'facts', 'who invented the telephone; when was the telephone invented; who was alexander graham bell', 'Alexander Graham Bell was a Scottish-born inventor credited with patenting the first practical telephone in 1876.'],
    ['fact-wright-brothers', 'Wright brothers', 'facts', 'who invented the aeroplane; when was the first flight; who were the wright brothers; who invented the airplane', 'Orville and Wilbur Wright made the first controlled, sustained flight of an engine-powered, heavier-than-air aircraft on 17 December 1903 near Kitty Hawk, North Carolina.'],
    ['fact-johannes-gutenberg', 'Johannes Gutenberg', 'facts', 'who invented the printing press; when was the printing press invented; who was gutenberg', 'Johannes Gutenberg was a German inventor who developed the movable-type printing press in Europe in the 15th century. The Gutenberg Bible was printed in the 1450s.'],
    ['fact-james-watt', 'James Watt', 'facts', 'who improved the steam engine; who was james watt; what is the watt named after', 'James Watt was a Scottish inventor who greatly improved the Newcomen steam engine by adding a separate condenser. The unit of power, the watt, is named after him.'],
    ['fact-carl-benz', 'Carl Benz', 'facts', 'who invented the car; first car ever made; when was the car invented', 'Carl (or Karl) Benz was a German engine designer whose Benz Patent-Motorwagen of 1885 is considered the first practical modern automobile. He patented it in January 1886.'],
    ['fact-henry-ford', 'Henry Ford', 'facts', 'who was henry ford; who invented the assembly line; when was ford founded', 'Henry Ford was an American industrialist who founded the Ford Motor Company in 1903. He made cars affordable with the Model T of 1908 and the moving assembly line.'],
    ['fact-alfred-nobel', 'Alfred Nobel', 'facts', 'who invented dynamite; who started the nobel prize', 'Alfred Nobel was a Swedish chemist and businessman who invented dynamite. He left his fortune to set up the Nobel Prizes, first awarded in 1901.'],
    ['fact-leonardo-da-vinci', 'Leonardo da Vinci', 'facts', 'who painted the last supper; who was leonardo da vinci; when was leonardo da vinci born', 'Leonardo da Vinci was an Italian artist and inventor of the Renaissance, born in 1452. He painted the Mona Lisa and The Last Supper, and died in France in 1519.'],
    ['fact-archimedes', 'Archimedes', 'facts', 'who was archimedes; what is archimedes\' principle; why do things float', 'Archimedes of Syracuse was an Ancient Greek mathematician and engineer. His principle says that an object in a fluid is pushed up by a force equal to the weight of the fluid it displaces.'],
    ['fact-pythagoras', 'Pythagoras', 'facts', 'who was pythagoras; what is the pythagorean theorem; pythagoras theorem', 'Pythagoras of Samos was an ancient Greek philosopher. The Pythagorean theorem, named after him, says that in a right triangle the square on the longest side equals the sum of the squares on the other two.'],
    ['fact-euclid', 'Euclid', 'facts', 'who was euclid; who is the father of geometry', 'Euclid was an ancient Greek mathematician, often called the father of geometry. His Elements laid out geometry step by step and was used for more than 2,000 years.'],
    ['fact-florence-nightingale', 'Florence Nightingale', 'facts', 'who was florence nightingale; who founded modern nursing; who was the lady with the lamp', 'Florence Nightingale was an English social reformer and the founder of modern nursing. She became famous for organising care for wounded soldiers during the Crimean War.'],
    ['fact-edward-jenner', 'Edward Jenner', 'facts', 'who invented the first vaccine; who was edward jenner; when was the first vaccine', 'Edward Jenner was an English physician who created the first vaccine, against smallpox, in 1796, using material from cowpox.'],
    ['fact-jonas-salk', 'Jonas Salk', 'facts', 'who invented the polio vaccine; who was jonas salk; when was the polio vaccine invented', 'Jonas Salk was an American virologist who developed one of the first successful polio vaccines. It came into use in 1955.'],
    ['fact-smallpox', 'Smallpox', 'facts', 'when was smallpox eradicated; what was smallpox; what disease has been eradicated', 'Smallpox was an infectious disease caused by the variola virus. The last natural case was in 1977, and the World Health Organization certified it eradicated in 1980.'],
    ['fact-katherine-johnson', 'Katherine Johnson', 'facts', 'who was katherine johnson; who were the hidden figures', 'Katherine Johnson was an American mathematician at NASA whose orbital calculations were critical to the first US crewed spaceflights. The film Hidden Figures tells part of her story.'],
    ['fact-carl-sagan', 'Carl Sagan', 'facts', 'who was carl sagan; who made cosmos', 'Carl Sagan was an American astronomer and science communicator. He co-wrote and presented the 1980 television series Cosmos and wrote the novel Contact.'],
    ['fact-j-robert-oppenheimer', 'J. Robert Oppenheimer', 'facts', 'who was oppenheimer; who invented the atomic bomb; who is the father of the atomic bomb', 'J. Robert Oppenheimer was an American physicist who directed the Los Alamos Laboratory of the Manhattan Project during the Second World War. He is often called the father of the atomic bomb.'],
    ['fact-manhattan-project', 'Manhattan Project', 'facts', 'what was the manhattan project; when was the first nuclear test; what was the trinity test', 'The Manhattan Project was the American-led programme of the Second World War that produced the first nuclear weapons. The first test, Trinity, was on 16 July 1945 in New Mexico.'],
    ['fact-socrates', 'Socrates', 'facts', 'who was socrates; how did socrates die; what did socrates teach', 'Socrates was a Greek philosopher from Athens, credited as a founder of Western philosophy. He wrote nothing himself, and in 399 BC he was sentenced to death and drank hemlock.'],
    ['fact-plato', 'Plato', 'facts', 'who was plato; what did plato write; who taught plato', 'Plato was an ancient Greek philosopher, a student of Socrates and the teacher of Aristotle. He founded the Academy in Athens and wrote The Republic.'],
    ['fact-aristotle', 'Aristotle', 'facts', 'who was aristotle; who taught alexander the great; who taught aristotle', 'Aristotle was an ancient Greek philosopher born in 384 BC. He studied under Plato, founded the Lyceum in Athens and taught Alexander the Great.'],
    ['fact-confucius', 'Confucius', 'facts', 'who was confucius; what did confucius teach; what are the analects', 'Confucius was a Chinese philosopher, traditionally born in 551 BC. His teachings on family, respect and good government are collected in the Analects.'],
    ['fact-rene-descartes', 'René Descartes', 'facts', 'who said i think therefore i am; who was descartes; who invented coordinates', 'René Descartes was a French philosopher and mathematician, born in 1596. He is known for the line "I think, therefore I am" and for the Cartesian coordinate system.'],
    ['fact-sigmund-freud', 'Sigmund Freud', 'facts', 'who was sigmund freud; who founded psychoanalysis; what is psychoanalysis', 'Sigmund Freud was an Austrian neurologist, born in 1856, who founded psychoanalysis. His book The Interpretation of Dreams was dated 1900.'],
    ['fact-carl-jung', 'Carl Jung', 'facts', 'who was carl jung; what is the collective unconscious; who founded analytical psychology', 'Carl Jung was a Swiss psychiatrist who founded analytical psychology. He introduced ideas such as the collective unconscious, archetypes, and introversion and extraversion.'],
    ['fact-ivan-pavlov', 'Ivan Pavlov', 'facts', 'who was pavlov; what is classical conditioning; pavlov\'s dogs', 'Ivan Pavlov was a Russian physiologist known for discovering classical conditioning through his experiments with dogs. He won the Nobel Prize in 1904.'],
    ['fact-voltaire', 'Voltaire', 'facts', 'who was voltaire; who wrote candide; voltaire real name', 'Voltaire was the pen name of François-Marie Arouet, a French Enlightenment writer and philosopher. He wrote Candide and argued for freedom of speech and religion.'],
    ['fact-jean-jacques-rousseau', 'Jean-Jacques Rousseau', 'facts', 'who was rousseau; who wrote the social contract', 'Jean-Jacques Rousseau was a philosopher born in Geneva in 1712. He wrote The Social Contract, which influenced the French Revolution.'],
    ['fact-john-locke', 'John Locke', 'facts', 'who was john locke; what did john locke believe; who is the father of liberalism', 'John Locke was an English philosopher, born in 1632, often called the father of liberalism. He argued that people have natural rights to life, liberty and property.'],
    ['fact-thomas-hobbes', 'Thomas Hobbes', 'facts', 'who was thomas hobbes; who wrote leviathan; what is leviathan about', 'Thomas Hobbes was an English philosopher best known for his 1651 book Leviathan, which argued for a strong sovereign to prevent a war of all against all.'],
    ['fact-adam-smith', 'Adam Smith', 'facts', 'who was adam smith; who wrote the wealth of nations; who is the father of economics', 'Adam Smith was a Scottish economist and philosopher who wrote The Wealth of Nations, published in 1776. He is called the father of economics.'],
    ['fact-john-maynard-keynes', 'John Maynard Keynes', 'facts', 'who was keynes; what is keynesian economics', 'John Maynard Keynes was an English economist who argued that governments should spend more in recessions to raise demand. His main book was The General Theory of 1936.'],
    ['fact-niccolo-machiavelli', 'Niccolò Machiavelli', 'facts', 'who was machiavelli; who wrote the prince; what does machiavellian mean', 'Niccolò Machiavelli was a Florentine diplomat and philosopher who wrote The Prince around 1513. His name gave us the word Machiavellian.'],
    ['fact-jane-goodall', 'Jane Goodall', 'facts', 'who was jane goodall; who studied chimpanzees', 'Jane Goodall was an English primatologist who studied wild chimpanzees in Gombe, Tanzania, from 1960. She found that chimpanzees make and use tools.'],
    ['fact-queen-victoria', 'Queen Victoria', 'facts', 'how long did queen victoria reign; when did queen victoria die; who was queen victoria', 'Queen Victoria reigned over the United Kingdom from 20 June 1837 until her death in January 1901. Her reign of more than 63 years is known as the Victorian era.'],
    ['fact-elizabeth-ii', 'Elizabeth II', 'facts', 'how long did queen elizabeth reign; when did queen elizabeth die; longest reigning british monarch', 'Elizabeth II was Queen of the United Kingdom and other Commonwealth realms from 6 February 1952 until her death on 8 September 2022. Her reign of 70 years is the longest of any British monarch.'],
    ['fact-charles-iii', 'Charles III', 'facts', 'who is the king of england; when was king charles crowned; who is the king of australia', 'Charles III has been King of the United Kingdom and the other Commonwealth realms since 8 September 2022, when his mother Elizabeth II died. He was crowned on 6 May 2023.'],
    ['fact-henry-viii', 'Henry VIII', 'facts', 'how many wives did henry viii have; who was henry viii; why did henry viii leave the catholic church', 'Henry VIII was King of England from 1509 until his death in 1547. He had six wives and broke the Church of England away from the Pope\'s authority.'],
    ['fact-wives-of-henry-viii', 'Wives of Henry VIII', 'facts', 'who were the wives of henry viii; which wives of henry viii were beheaded; name henry viii\'s wives', 'The six wives of Henry VIII were Catherine of Aragon, Anne Boleyn, Jane Seymour, Anne of Cleves, Catherine Howard and Catherine Parr. Anne Boleyn and Catherine Howard were beheaded.'],
    ['fact-elizabeth-i', 'Elizabeth I', 'facts', 'who was elizabeth i; who was the last tudor monarch; who was the virgin queen', 'Elizabeth I was Queen of England from 1558 until her death in 1603, the last Tudor monarch. She was the daughter of Henry VIII and Anne Boleyn, and England defeated the Spanish Armada in 1588 during her reign.'],
    ['fact-spanish-armada', 'Spanish Armada', 'facts', 'what was the spanish armada; when was the spanish armada; why did the spanish armada fail', 'The Spanish Armada was a fleet of about 130 ships that sailed in 1588 to invade England under the Duke of Medina Sidonia. The English fleet attacked it with fireships off Calais, and storms wrecked many ships on the way home.'],
    ['fact-william-the-conqueror', 'William the Conqueror', 'facts', 'who was william the conqueror; who won the battle of hastings; first norman king of england', 'William the Conqueror was Duke of Normandy and became the first Norman king of England in 1066 after winning the Battle of Hastings. He ordered the Domesday Book.'],
    ['fact-battle-of-hastings', 'Battle of Hastings', 'facts', 'when was the battle of hastings; what happened in 1066; who lost the battle of hastings', 'The Battle of Hastings was fought on 14 October 1066 between the Norman army of William and the English army of King Harold Godwinson. Harold was killed and the Norman conquest of England followed.'],
    ['fact-wars-of-the-roses', 'Wars of the Roses', 'facts', 'what were the wars of the roses; when were the wars of the roses; who fought in the wars of the roses', 'The Wars of the Roses were civil wars fought for the English throne from 1455 to 1487 between the houses of Lancaster and York. Henry Tudor won at Bosworth in 1485 and became Henry VII.'],
    ['fact-great-fire-of-london', 'Great Fire of London', 'facts', 'when was the great fire of london; how did the great fire of london start; where did the great fire of london start', 'The Great Fire of London burned from 2 to 6 September 1666. It started in a bakery on Pudding Lane and destroyed more than 13,000 houses and Old St Paul\'s Cathedral.'],
    ['fact-black-death', 'Black Death', 'facts', 'what was the black death; when was the black death; how many people died in the black death; what caused the black death', 'The Black Death was a bubonic plague pandemic that reached Europe in 1347 and lasted until about 1353. It killed as much as half of Europe\'s population.'],
    ['fact-gunpowder-plot', 'Gunpowder Plot', 'facts', 'what was the gunpowder plot; who was guy fawkes; why do we celebrate bonfire night', 'The Gunpowder Plot of 1605 was a failed attempt by English Catholics led by Robert Catesby to blow up the House of Lords and kill King James I. Guy Fawkes was found guarding the gunpowder on 5 November.'],
    ['fact-english-civil-war', 'English Civil War', 'facts', 'when was the english civil war; who won the english civil war; what was the english civil war about', 'The English Civil War was fought between Royalists and Parliamentarians from 1642 to 1651. King Charles I was executed in January 1649, and Oliver Cromwell later ruled as Lord Protector.'],
    ['fact-oliver-cromwell', 'Oliver Cromwell', 'facts', 'who was oliver cromwell; what did oliver cromwell do', 'Oliver Cromwell was an English general and statesman who led Parliament\'s armies against King Charles I. He ruled as Lord Protector from 1653 until his death in 1658.'],
    ['fact-crusades', 'Crusades', 'facts', 'what were the crusades; who started the crusades; when was the first crusade', 'The Crusades were religious wars started and supported by the Latin Church in the medieval period. The First Crusade, called by Pope Urban II in 1095, captured Jerusalem in 1099.'],
    ['fact-hundred-years-war', 'Hundred Years\' War', 'facts', 'how long was the hundred years war; who won the hundred years war; when was the hundred years war', 'The Hundred Years\' War was a series of conflicts between England and France from 1337 to 1453. France won in the end, and England kept only Calais on the continent.'],
    ['fact-joan-of-arc', 'Joan of Arc', 'facts', 'who was joan of arc; how did joan of arc die; when did joan of arc die', 'Joan of Arc was a French peasant girl who led troops that lifted the siege of Orléans in 1429 during the Hundred Years\' War. She was burned at the stake in Rouen in 1431 and made a saint in 1920.'],
    ['fact-vikings', 'Vikings', 'facts', 'who were the vikings; where did the vikings come from; when was the viking age; did vikings reach america', 'Vikings were seafaring people from Scandinavia who raided, traded and settled across Europe from the late 8th to the late 11th century. They also reached Iceland, Greenland and Newfoundland.'],
    ['fact-leif-erikson', 'Leif Erikson', 'facts', 'who was leif erikson; who discovered america before columbus; first european in america', 'Leif Erikson was a Norse explorer thought to have been the first European to set foot on continental North America, about half a millennium before Christopher Columbus.'],
    ['fact-christopher-columbus', 'Christopher Columbus', 'facts', 'when did columbus reach america; who discovered america; who was christopher columbus; where was columbus from', 'Christopher Columbus was an Italian explorer from Genoa who made four voyages across the Atlantic, paid for by Spain. He first reached the Americas on 12 October 1492.'],
    ['fact-ferdinand-magellan', 'Ferdinand Magellan', 'facts', 'who first sailed around the world; who was magellan; how did magellan die', 'Ferdinand Magellan was a Portuguese explorer who led the 1519 Spanish expedition that made the first voyage around the world. He was killed in the Philippines in 1521, and Juan Sebastián Elcano finished the voyage in 1522.'],
    ['fact-vasco-da-gama', 'Vasco da Gama', 'facts', 'who was vasco da gama; who discovered the sea route to india', 'Vasco da Gama was a Portuguese explorer who was the first European to reach India by sea, arriving in 1498.'],
    ['fact-marco-polo', 'Marco Polo', 'facts', 'who was marco polo; where did marco polo travel', 'Marco Polo was a Venetian merchant and explorer who travelled through Asia along the Silk Road between 1271 and 1295 and served Kublai Khan. His travels were recorded in a book.'],
    ['fact-kublai-khan', 'Kublai Khan', 'facts', 'who was kublai khan; who founded the yuan dynasty', 'Kublai Khan was a grandson of Genghis Khan who founded the Yuan dynasty of China in 1271 and ruled it until his death in 1294.'],
    ['fact-great-wall-of-china', 'Great Wall of China', 'facts', 'who built the great wall of china; why was the great wall of china built; how long is the great wall of china', 'The Great Wall of China is a series of fortifications built across the north of China. The best-known parts were built by the Ming dynasty, and the first emperor, Qin Shi Huang, joined earlier walls in the 3rd century BC.'],
    ['fact-qin-shi-huang', 'Qin Shi Huang', 'facts', 'first emperor of china; who was qin shi huang', 'Qin Shi Huang was the founder of the Qin dynasty and the first emperor of a unified China, from 221 BC. The Terracotta Army was buried near his tomb.'],
    ['fact-terracotta-army', 'Terracotta Army', 'facts', 'what is the terracotta army; when was the terracotta army discovered; who found the terracotta army', 'The Terracotta Army is a collection of clay sculptures of the armies of Qin Shi Huang, the first emperor of China, buried with him. Farmers discovered it in 1974 near Xi\'an.'],
    ['fact-ancient-egypt', 'Ancient Egypt', 'facts', 'when did ancient egypt begin; when did ancient egypt end; tell me about ancient egypt', 'Ancient Egypt was a civilisation along the lower Nile that came together around 3150 BC under the first pharaoh. It ended as an independent power in 30 BC, when it became a Roman province.'],
    ['fact-great-pyramid-of-giza', 'Great Pyramid of Giza', 'facts', 'who built the great pyramid; how old are the pyramids; which wonder of the ancient world still exists; why were the pyramids built', 'The Great Pyramid of Giza was built as the tomb of the pharaoh Khufu around 2600 BC. It is the oldest of the Seven Wonders of the Ancient World and the only one that still largely stands.'],
    ['fact-tutankhamun', 'Tutankhamun', 'facts', 'who was tutankhamun; who discovered king tut\'s tomb; when was tutankhamun\'s tomb discovered', 'Tutankhamun was an Egyptian pharaoh who took the throne as a child and died aged about 18. Howard Carter found his nearly intact tomb in the Valley of the Kings in 1922.'],
    ['fact-rosetta-stone', 'Rosetta Stone', 'facts', 'what is the rosetta stone; why is the rosetta stone important; where is the rosetta stone', 'The Rosetta Stone is a stele with a decree from 196 BC in hieroglyphic, Demotic and Ancient Greek. It was the key to reading Egyptian hieroglyphs and is in the British Museum.'],
    ['fact-seven-wonders-of-the-ancient-world', 'Seven Wonders of the Ancient World', 'facts', 'what are the seven wonders of the ancient world; list the seven wonders; seven wonders of the world', 'The Seven Wonders of the Ancient World were the Great Pyramid of Giza, the Hanging Gardens of Babylon, the Temple of Artemis, the Statue of Zeus at Olympia, the Mausoleum at Halicarnassus, the Colossus of Rhodes and the Lighthouse of Alexandria.'],
    ['fact-mesopotamia', 'Mesopotamia', 'facts', 'what is mesopotamia; where was mesopotamia; cradle of civilization', 'Mesopotamia is a historical region of West Asia between the Tigris and Euphrates rivers, mostly in today\'s Iraq. The Sumerians there developed one of the first writing systems, cuneiform.'],
    ['fact-cuneiform', 'Cuneiform', 'facts', 'first writing system; who invented writing; what is cuneiform', 'Cuneiform is one of the earliest writing systems, first developed to write the Sumerian language of southern Mesopotamia. It is named after the wedge-shaped marks pressed into clay.'],
    ['fact-code-of-hammurabi', 'Code of Hammurabi', 'facts', 'what is the code of hammurabi; who was hammurabi', 'The Code of Hammurabi is a Babylonian legal text written in the 18th century BC. It is carved on a stone stele now in the Louvre.'],
    ['fact-roman-empire', 'Roman Empire', 'facts', 'when did the roman empire begin; when did the roman empire fall; who was the first roman emperor', 'The Roman Empire began when Augustus became the first emperor in 27 BC. The western half fell in 476 AD, and the eastern half, the Byzantine Empire, lasted until 1453.'],
    ['fact-augustus', 'Augustus', 'facts', 'first roman emperor; who was augustus; who was octavian', 'Augustus, born Octavian, was the founder of the Roman Empire and its first emperor, from 27 BC until his death in AD 14. He was the great-nephew and adopted heir of Julius Caesar.'],
    ['fact-nero', 'Nero', 'facts', 'who was nero; when was the great fire of rome; did nero burn rome', 'Nero was the Roman emperor from AD 54 to 68, the last of the Julio-Claudian dynasty. The Great Fire of Rome happened in his reign in AD 64.'],
    ['fact-marcus-aurelius', 'Marcus Aurelius', 'facts', 'who was marcus aurelius; who wrote meditations', 'Marcus Aurelius was Roman emperor from 161 to 180 and a Stoic philosopher. His private writings are known as the Meditations.'],
    ['fact-constantine-the-great', 'Constantine the Great', 'facts', 'who was constantine; first christian emperor; who founded constantinople', 'Constantine the Great was Roman emperor from AD 306 to 337 and the first to convert to Christianity. He issued the Edict of Milan in 313 and founded Constantinople.'],
    ['fact-fall-of-constantinople', 'Fall of Constantinople', 'facts', 'when did constantinople fall; who conquered constantinople; end of the byzantine empire', 'Constantinople, the capital of the Byzantine Empire, fell to the Ottoman army of Sultan Mehmed II on 29 May 1453 after a 53-day siege.'],
    ['fact-byzantine-empire', 'Byzantine Empire', 'facts', 'what was the byzantine empire; when did the byzantine empire end; capital of the byzantine empire', 'The Byzantine Empire was the continuation of the Roman Empire in the east, centred on Constantinople. It ended when the Ottomans took the city in 1453.'],
    ['fact-justinian-i', 'Justinian I', 'facts', 'who was justinian; who built hagia sophia', 'Justinian I was the Byzantine emperor from 527 to 565. He had Roman law collected in the Corpus Juris Civilis and built Hagia Sophia.'],
    ['fact-hagia-sophia', 'Hagia Sophia', 'facts', 'what is hagia sophia; is hagia sophia a mosque; when was hagia sophia built', 'Hagia Sophia is a building in Istanbul completed in 537 as the cathedral of Constantinople. It became a mosque in 1453, a museum in 1935, and a mosque again in 2020.'],
    ['fact-pompeii', 'Pompeii', 'facts', 'what happened to pompeii; when was pompeii destroyed; what volcano destroyed pompeii', 'Pompeii was a city in what is now Campania, Italy, buried under volcanic ash and pumice when Mount Vesuvius erupted in AD 79.'],
    ['fact-colosseum', 'Colosseum', 'facts', 'when was the colosseum built; who built the colosseum; what was the colosseum used for', 'The Colosseum is an elliptical amphitheatre in the centre of Rome. Building began under the emperor Vespasian in AD 72 and finished in AD 80 under Titus.'],
    ['fact-punic-wars', 'Punic Wars', 'facts', 'what were the punic wars; who won the punic wars; when were the punic wars', 'The Punic Wars were three wars between Rome and Carthage fought from 264 to 146 BC. Hannibal invaded Italy in the second, and Carthage was destroyed at the end of the third.'],
    ['fact-peloponnesian-war', 'Peloponnesian War', 'facts', 'what was the peloponnesian war; who won the peloponnesian war', 'The Peloponnesian War was fought between Athens and Sparta and their allies from 431 to 404 BC. Sparta won.'],
    ['fact-battle-of-thermopylae', 'Battle of Thermopylae', 'facts', 'what happened at thermopylae; who led the 300 spartans; when was the battle of thermopylae', 'The Battle of Thermopylae was fought in 480 BC between the Persian Empire under Xerxes I and a Greek force led by King Leonidas I of Sparta. The Greeks held the pass for three days before they were outflanked.'],
    ['fact-battle-of-marathon', 'Battle of Marathon', 'facts', 'when was the battle of marathon; who won the battle of marathon; why is a marathon called a marathon', 'The Battle of Marathon took place in 490 BC, when the Athenians, helped by Plataea, defeated a Persian invasion force. The marathon race is inspired by the story of a messenger who ran to Athens with the news.'],
    ['fact-parthenon', 'Parthenon', 'facts', 'what is the parthenon; who was the parthenon built for; when was the parthenon built', 'The Parthenon is a former temple on the Acropolis in Athens, dedicated to the goddess Athena. Building started in 447 BC.'],
    ['fact-aztecs', 'Aztecs', 'facts', 'who were the aztecs; who conquered the aztecs; capital of the aztec empire', 'The Aztecs were a Mesoamerican civilisation in central Mexico from about 1300 to 1521. Their capital Tenochtitlan stood where Mexico City is today, and Hernán Cortés and his allies conquered it in 1521.'],
    ['fact-inca-empire', 'Inca Empire', 'facts', 'who were the incas; who conquered the incas; where was the inca empire', 'The Inca Empire was the largest empire in pre-Columbian America, centred on Cusco in today\'s Peru. The Spanish under Francisco Pizarro began its conquest in 1532.'],
    ['fact-machu-picchu', 'Machu Picchu', 'facts', 'what is machu picchu; who built machu picchu; where is machu picchu', 'Machu Picchu is a 15th-century Inca citadel in the Andes of southern Peru, at 2,430 metres. It was probably built as an estate for the emperor Pachacuti.'],
    ['fact-maya-civilization', 'Maya civilization', 'facts', 'who were the maya; where did the mayans live; what were the maya known for', 'The Maya civilisation was a Mesoamerican civilisation in today\'s south-eastern Mexico, Guatemala, Belize, and parts of Honduras and El Salvador. It is known for its writing, calendar, mathematics and pyramids.'],
    ['fact-moai', 'Moai', 'facts', 'who built the easter island heads; what are the easter island statues; moai', 'Moai are huge stone human figures carved by the Rapa Nui people on Easter Island in eastern Polynesia. They were mostly carved between about 1250 and 1500.'],
    ['fact-stonehenge', 'Stonehenge', 'facts', 'who built stonehenge; how old is stonehenge; where is stonehenge', 'Stonehenge is a prehistoric stone monument on Salisbury Plain in Wiltshire, England. It was built in several phases from about 3100 BC to 1600 BC.'],
    ['fact-boston-tea-party', 'Boston Tea Party', 'facts', 'what was the boston tea party; when was the boston tea party; why did the boston tea party happen', 'The Boston Tea Party was a protest on 16 December 1773 in which American colonists threw 342 chests of East India Company tea into Boston Harbor over the Tea Act.'],
    ['fact-united-states-declaration-of-independenc', 'United States Declaration of Independence', 'facts', 'who wrote the declaration of independence; when was the declaration of independence signed; when did america become independent', 'The United States Declaration of Independence was adopted on 4 July 1776 by the Second Continental Congress. Thomas Jefferson was its main author.'],
    ['fact-american-revolutionary-war', 'American Revolutionary War', 'facts', 'when was the american revolution; who won the american revolutionary war; what treaty ended the american revolution', 'The American Revolutionary War was fought from 1775 to 1783 between Great Britain and its thirteen American colonies. The British surrender at Yorktown in 1781 decided it, and the Treaty of Paris ended it.'],
    ['fact-george-washington', 'George Washington', 'facts', 'first president of the united states; who was george washington; when was george washington president', 'George Washington was the first president of the United States, from 1789 to 1797. He commanded the Continental Army in the American Revolutionary War.'],
    ['fact-thomas-jefferson', 'Thomas Jefferson', 'facts', 'who was thomas jefferson; third president of the united states', 'Thomas Jefferson was the third president of the United States, from 1801 to 1809, and the main author of the Declaration of Independence.'],
    ['fact-abraham-lincoln', 'Abraham Lincoln', 'facts', 'who was abraham lincoln; who killed abraham lincoln; when was lincoln assassinated; 16th president', 'Abraham Lincoln was the 16th president of the United States, from 1861 until John Wilkes Booth shot him at Ford\'s Theatre in April 1865. He led the Union through the Civil War and issued the Emancipation Proclamation.'],
    ['fact-gettysburg-address', 'Gettysburg Address', 'facts', 'what was the gettysburg address; who gave the gettysburg address', 'The Gettysburg Address is a short speech Abraham Lincoln gave on 19 November 1863 at the dedication of the Soldiers\' National Cemetery in Gettysburg, Pennsylvania. It opens with the words "Four score and seven years ago".'],
    ['fact-theodore-roosevelt', 'Theodore Roosevelt', 'facts', 'who was theodore roosevelt; who is the teddy bear named after; 26th president', 'Theodore Roosevelt was the 26th president of the United States, from 1901 to 1909. He pushed conservation and national parks, and the teddy bear is named after him.'],
    ['fact-franklin-d-roosevelt', 'Franklin D. Roosevelt', 'facts', 'who was franklin d roosevelt; what was the new deal; who was the only president to serve more than two terms', 'Franklin D. Roosevelt was the 32nd president of the United States, from 1933 until his death on 12 April 1945. He led the country through the Depression with the New Deal, and he is the only president to serve more than two terms.'],
    ['fact-harry-s-truman', 'Harry S. Truman', 'facts', 'who was harry truman; who ordered the atomic bomb; 33rd president', 'Harry S. Truman was the 33rd president of the United States, from 1945 to 1953. He approved the atomic bombings of Hiroshima and Nagasaki.'],
    ['fact-john-f-kennedy', 'John F. Kennedy', 'facts', 'when was jfk assassinated; who shot jfk; who was john f kennedy; where was jfk shot', 'John F. Kennedy was the 35th president of the United States, from 1961 until he was assassinated in Dallas, Texas, on 22 November 1963. Lee Harvey Oswald was arrested for the killing.'],
    ['fact-richard-nixon', 'Richard Nixon', 'facts', 'why did nixon resign; only us president to resign; who was richard nixon', 'Richard Nixon was the 37th president of the United States, from 1969 to 1974. He resigned on 9 August 1974 because of the Watergate scandal, the only US president to resign.'],
    ['fact-watergate-scandal', 'Watergate scandal', 'facts', 'what was watergate; what happened at watergate; when was watergate', 'The Watergate scandal began with a break-in at the Democratic National Committee offices in the Watergate building in Washington on 17 June 1972. The cover-up led to President Richard Nixon\'s resignation in 1974.'],
    ['fact-ronald-reagan', 'Ronald Reagan', 'facts', 'who was ronald reagan; 40th president; which president was an actor', 'Ronald Reagan was the 40th president of the United States, from 1981 to 1989. He had been a film actor and the governor of California.'],
    ['fact-barack-obama', 'Barack Obama', 'facts', 'who is barack obama; first black president; 44th president', 'Barack Obama was the 44th president of the United States, from 2009 to 2017, and the first African American president. He won the 2009 Nobel Peace Prize.'],
    ['fact-martin-luther-king-jr', 'Martin Luther King Jr.', 'facts', 'who was martin luther king; when was martin luther king assassinated; who gave the i have a dream speech', 'Martin Luther King Jr. was an American Baptist minister and civil rights leader. He gave the "I Have a Dream" speech in Washington in 1963, won the 1964 Nobel Peace Prize, and was assassinated in Memphis on 4 April 1968.'],
    ['fact-rosa-parks', 'Rosa Parks', 'facts', 'who was rosa parks; what did rosa parks do; when did rosa parks refuse to give up her seat', 'Rosa Parks was an American civil rights activist. Her refusal to give up her bus seat in Montgomery, Alabama, on 1 December 1955 set off the Montgomery bus boycott.'],
    ['fact-nelson-mandela', 'Nelson Mandela', 'facts', 'who was nelson mandela; how long was nelson mandela in prison; first black president of south africa', 'Nelson Mandela was a South African anti-apartheid activist who spent 27 years in prison and was president of South Africa from 1994 to 1999, the country\'s first black head of state.'],
    ['fact-mahatma-gandhi', 'Mahatma Gandhi', 'facts', 'who was gandhi; how did gandhi die; who killed gandhi', 'Mahatma Gandhi was an Indian lawyer who led the nonviolent campaign for India\'s independence from Britain. Nathuram Godse shot him in New Delhi on 30 January 1948.'],
    ['fact-partition-of-india', 'Partition of India', 'facts', 'when did india become independent; what was the partition of india; when was pakistan created', 'The Partition of India in August 1947 split British India into two independent dominions, India and Pakistan. Between 12 and 20 million people were displaced along religious lines.'],
    ['fact-world-war-i', 'World War I', 'facts', 'when did world war 1 start; when did world war 1 end; what started world war 1; world war 1', 'The First World War lasted from 28 July 1914 to 11 November 1918. It was fought between the Allies and the Central Powers, and followed the assassination of Archduke Franz Ferdinand in Sarajevo.'],
    ['fact-assassination-of-archduke-franz-ferdinan', 'Assassination of Archduke Franz Ferdinand', 'facts', 'who killed franz ferdinand; who was franz ferdinand; where was franz ferdinand killed', 'Archduke Franz Ferdinand, heir to the Austro-Hungarian throne, was shot dead by Gavrilo Princip in Sarajevo on 28 June 1914. The crisis that followed led to the First World War.'],
    ['fact-battle-of-the-somme', 'Battle of the Somme', 'facts', 'when was the battle of the somme; how many died at the somme; what happened at the somme', 'The Battle of the Somme was fought from 1 July to 18 November 1916 in France. More than one million men were killed or wounded, and the British suffered 57,470 casualties on the first day.'],
    ['fact-battle-of-verdun', 'Battle of Verdun', 'facts', 'longest battle of world war 1; when was the battle of verdun; who won the battle of verdun', 'The Battle of Verdun was fought between France and Germany from 21 February to 18 December 1916. It was the longest battle of the First World War.'],
    ['fact-russian-revolution', 'Russian Revolution', 'facts', 'when was the russian revolution; what caused the russian revolution; who led the bolsheviks', 'The Russian Revolution took place in 1917. The February Revolution ended the rule of Tsar Nicholas II, and in October the Bolsheviks led by Vladimir Lenin took power.'],
    ['fact-nicholas-ii', 'Nicholas II', 'facts', 'last tsar of russia; who was nicholas ii; what happened to the romanovs', 'Nicholas II was the last Emperor of Russia, from 1894 until he abdicated in March 1917. The Bolsheviks killed him and his family in Yekaterinburg in July 1918.'],
    ['fact-grigori-rasputin', 'Grigori Rasputin', 'facts', 'who was rasputin; how did rasputin die', 'Grigori Rasputin was a Russian mystic who gained influence with the family of Tsar Nicholas II, partly through his apparent help for their haemophiliac son Alexei. Nobles murdered him in December 1916.'],
    ['fact-peter-the-great', 'Peter the Great', 'facts', 'who was peter the great; who founded saint petersburg; first emperor of russia', 'Peter the Great was Tsar and then the first Emperor of Russia, and ruled until his death in 1725. He modernised the country and founded Saint Petersburg in 1703.'],
    ['fact-catherine-the-great', 'Catherine the Great', 'facts', 'who was catherine the great; when did catherine the great rule', 'Catherine the Great was the reigning empress of Russia from 1762 to 1796. She came to power after overthrowing her husband, Peter III.'],
    ['fact-ivan-the-terrible', 'Ivan the Terrible', 'facts', 'who was ivan the terrible; first tsar of russia', 'Ivan IV, called Ivan the Terrible, was Grand Prince of Moscow from 1533 and the first crowned Tsar of all Russia, from 1547 until his death in 1584.'],
    ['fact-dissolution-of-the-soviet-union', 'Dissolution of the Soviet Union', 'facts', 'when did the soviet union collapse; when did the ussr end; how many countries came from the soviet union', 'The Soviet Union was formally dissolved on 26 December 1991, a day after Mikhail Gorbachev resigned as president. Fifteen independent countries replaced it.'],
    ['fact-mikhail-gorbachev', 'Mikhail Gorbachev', 'facts', 'last leader of the soviet union; who was gorbachev; what was perestroika', 'Mikhail Gorbachev was the last leader of the Soviet Union, from 1985 to 1991. He brought in glasnost and perestroika and won the 1990 Nobel Peace Prize.'],
    ['fact-cuban-missile-crisis', 'Cuban Missile Crisis', 'facts', 'what was the cuban missile crisis; when was the cuban missile crisis; how long did the cuban missile crisis last', 'The Cuban Missile Crisis was a 13-day confrontation between the United States and the Soviet Union in October 1962 over Soviet nuclear missiles placed in Cuba.'],
    ['fact-chernobyl-disaster', 'Chernobyl disaster', 'facts', 'what happened at chernobyl; when was the chernobyl disaster; where is chernobyl', 'The Chernobyl disaster began on 26 April 1986 when reactor No. 4 of the Chernobyl Nuclear Power Plant, near Pripyat in Soviet Ukraine, exploded during a safety test.'],
    ['fact-fukushima-nuclear-accident', 'Fukushima nuclear accident', 'facts', 'what happened at fukushima; when was the fukushima disaster', 'The Fukushima nuclear accident happened at the Fukushima Daiichi power plant in Japan on 11 March 2011, after the Tōhoku earthquake and tsunami cut off the power that cooled its reactors.'],
    ['fact-september-11-attacks', 'September 11 attacks', 'facts', 'what happened on 9/11; when was 9/11; how many people died in 9/11', 'The September 11 attacks were four coordinated suicide attacks by al-Qaeda against the United States in 2001. Hijacked planes hit the World Trade Center and the Pentagon and a fourth crashed in Pennsylvania, killing nearly 3,000 people.'],
    ['fact-sinking-of-the-titanic', 'Sinking of the Titanic', 'facts', 'when did the titanic sink; how many people died on the titanic; why did the titanic sink; where was the titanic going', 'RMS Titanic sank in the North Atlantic on 15 April 1912 on her maiden voyage from Southampton to New York, after hitting an iceberg. About 1,500 people died.'],
    ['fact-hindenburg-disaster', 'Hindenburg disaster', 'facts', 'what was the hindenburg; when did the hindenburg crash; how many people died on the hindenburg', 'The German airship Hindenburg caught fire while landing at Lakehurst, New Jersey, on 6 May 1937. Of the 97 people on board 35 died, along with one worker on the ground.'],
    ['fact-spanish-flu', 'Spanish flu', 'facts', 'what was the spanish flu; when was the spanish flu; how many people had the spanish flu', 'The Spanish flu was a very deadly influenza pandemic from 1918 to 1920 caused by an H1N1 virus. It infected about a third of the world\'s population.'],
    ['fact-great-famine-ireland', 'Great Famine (Ireland)', 'facts', 'what was the irish potato famine; when was the irish potato famine; how many died in the irish famine', 'The Great Famine was a period of mass starvation and disease in Ireland from 1845 to 1852, set off by potato blight. About one million people died and more than a million left the country.'],
    ['fact-suez-canal', 'Suez Canal', 'facts', 'what does the suez canal connect; when did the suez canal open; who built the suez canal', 'The Suez Canal is an artificial waterway in Egypt linking the Mediterranean Sea to the Red Sea. It opened in November 1869 and was built under Ferdinand de Lesseps.'],
    ['fact-panama-canal', 'Panama Canal', 'facts', 'when did the panama canal open; what does the panama canal connect; how long is the panama canal', 'The Panama Canal is an 82 km waterway in Panama that links the Atlantic and Pacific oceans. It opened on 15 August 1914.'],
    ['fact-trail-of-tears', 'Trail of Tears', 'facts', 'what was the trail of tears; when was the trail of tears', 'The Trail of Tears was the forced removal of about 60,000 people of the Five Civilized Tribes from the south-eastern United States between 1830 and 1850.'],
    ['fact-atlantic-slave-trade', 'Atlantic slave trade', 'facts', 'what was the atlantic slave trade; how many africans were enslaved', 'The Atlantic slave trade carried an estimated 12 million or more enslaved Africans across the Atlantic to the Americas between the 16th and 19th centuries.'],
    ['fact-emmeline-pankhurst', 'Emmeline Pankhurst', 'facts', 'who was emmeline pankhurst; who led the suffragettes', 'Emmeline Pankhurst was a British political activist who organised the suffragette movement and founded the Women\'s Social and Political Union in 1903.'],
    ['fact-women-s-suffrage', 'Women\'s suffrage', 'facts', 'first country to give women the vote; when did women get the vote; when could women vote in australia', 'New Zealand was the first self-governing country to give all women the right to vote in national elections, in 1893. Australia followed in 1902 for most women, and the United States in 1920.'],
    ['fact-che-guevara', 'Che Guevara', 'facts', 'who was che guevara; how did che guevara die', 'Che Guevara was an Argentine Marxist revolutionary who was a major figure of the Cuban Revolution. He was captured and executed in Bolivia in October 1967.'],
    ['fact-margaret-thatcher', 'Margaret Thatcher', 'facts', 'first female prime minister of the uk; who was margaret thatcher; who was the iron lady', 'Margaret Thatcher was Prime Minister of the United Kingdom from 1979 to 1990, the first woman to hold the office. She was nicknamed the Iron Lady.'],
    ['fact-falklands-war', 'Falklands War', 'facts', 'when was the falklands war; who won the falklands war; what was the falklands war', 'The Falklands War was a ten-week undeclared war between Argentina and the United Kingdom in 1982 over the Falkland Islands. It ended with an Argentine surrender on 14 June.'],
    ['fact-anne-frank', 'Anne Frank', 'facts', 'who was anne frank; where did anne frank hide; how did anne frank die', 'Anne Frank was a German-born Jewish girl who kept a diary while hiding from the Nazis in Amsterdam. She died in the Bergen-Belsen concentration camp in 1945, aged 15.'],
    ['fact-oskar-schindler', 'Oskar Schindler', 'facts', 'who was oskar schindler; how many people did schindler save', 'Oskar Schindler was a German industrialist and Nazi Party member credited with saving the lives of 1,200 Jews during the Holocaust by employing them in his factories.'],
    ['fact-attila', 'Attila', 'facts', 'who was attila the hun; when did attila the hun die', 'Attila was the ruler of the Huns from 434 until his death in 453. He was one of the most feared enemies of the Western and Eastern Roman Empires.'],
    ['fact-charlemagne', 'Charlemagne', 'facts', 'who was charlemagne; when was charlemagne crowned emperor', 'Charlemagne was King of the Franks from 768 and was crowned emperor by Pope Leo III on Christmas Day 800. He united most of western and central Europe.'],
    ['fact-saladin', 'Saladin', 'facts', 'who was saladin; who recaptured jerusalem from the crusaders', 'Saladin was the founder of the Ayyubid dynasty and Sultan of Egypt and Syria. He recaptured Jerusalem from the Crusaders in 1187.'],
    ['fact-suleiman-the-magnificent', 'Suleiman the Magnificent', 'facts', 'who was suleiman the magnificent; longest reigning ottoman sultan', 'Suleiman the Magnificent was the longest-reigning sultan of the Ottoman Empire, from 1520 to 1566.'],
    ['fact-mustafa-kemal-ataturk', 'Mustafa Kemal Atatürk', 'facts', 'who was ataturk; who founded modern turkey; first president of turkey', 'Mustafa Kemal Atatürk was the founder of the Republic of Turkey and its first president, from 1923 until his death in 1938.'],
    ['fact-meiji-restoration', 'Meiji Restoration', 'facts', 'what was the meiji restoration; when was the meiji restoration', 'The Meiji Restoration of 1868 restored imperial rule to Japan under Emperor Meiji and ended the Tokugawa shogunate. Japan then industrialised quickly.'],
    ['fact-samurai', 'Samurai', 'facts', 'who were the samurai; when did the samurai end', 'Samurai were members of the warrior class in Japan. They were abolished as a class in the 1870s during the Meiji era.'],
    ['fact-zheng-he', 'Zheng He', 'facts', 'who was zheng he; who led the chinese treasure voyages', 'Zheng He was a Chinese admiral who commanded seven treasure voyages to Asia and East Africa between 1405 and 1433 for the Ming dynasty.'],
    ['fact-boxer-rebellion', 'Boxer Rebellion', 'facts', 'what was the boxer rebellion; when was the boxer rebellion', 'The Boxer Rebellion was an anti-foreign and anti-Christian uprising in northern China between 1899 and 1901, put down by an Eight-Nation Alliance.'],
    ['fact-opium-wars', 'Opium Wars', 'facts', 'what were the opium wars; when were the opium wars; how did britain get hong kong', 'The Opium Wars were two wars between China and Western powers in the mid-19th century, the first from 1839 to 1842. China ceded Hong Kong Island to Britain after the first.'],
    ['fact-tiananmen-square-protests-and-massacre', 'Tiananmen Square protests and massacre', 'facts', 'what happened at tiananmen square; when was tiananmen square', 'The Tiananmen Square protests were student-led demonstrations in Beijing in 1989. On the night of 3 to 4 June the government sent in troops and tanks, and estimates of the dead run from hundreds to thousands.'],
    ['fact-rwandan-genocide', 'Rwandan genocide', 'facts', 'what was the rwandan genocide; when was the rwandan genocide', 'The Rwandan genocide took place between 7 April and 19 July 1994. Hutu militias killed an estimated 500,000 to 800,000 Tutsi, along with moderate Hutu.'],
    ['fact-yugoslav-wars', 'Yugoslav Wars', 'facts', 'what were the yugoslav wars; when did yugoslavia break up', 'The Yugoslav Wars were a series of related conflicts from 1991 to 2001 that led up to and followed the break-up of Yugoslavia.'],
    ['fact-reunification-of-germany', 'Reunification of Germany', 'facts', 'when was germany reunified; when did east and west germany unite', 'Germany was reunified on 3 October 1990, when the German Democratic Republic joined the Federal Republic of Germany. The day is now German Unity Day.'],
    ['fact-easter-rising', 'Easter Rising', 'facts', 'what was the easter rising; when was the easter rising', 'The Easter Rising was an armed insurrection in Ireland during Easter Week in April 1916 against British rule. Its leaders, including Patrick Pearse and James Connolly, were executed.'],
    ['fact-the-troubles', 'The Troubles', 'facts', 'what were the troubles; when did the troubles end; what was the good friday agreement', 'The Troubles were a conflict in Northern Ireland that lasted about 30 years from the late 1960s. It is usually said to have ended with the Good Friday Agreement of 1998.'],
    ['fact-mount-everest', 'Mount Everest', 'facts', 'who first climbed mount everest; how tall is mount everest; when was mount everest first climbed; where is mount everest', 'Mount Everest is Earth\'s highest mountain above sea level, at 8,848.86 metres, on the border of Nepal and China. Edmund Hillary and Tenzing Norgay made the first documented ascent on 29 May 1953.'],
    ['fact-k2', 'K2', 'facts', 'second highest mountain; how tall is k2; where is k2', 'K2 is the second-highest mountain on Earth, at 8,611 metres, on the border between Pakistan and China. An Italian expedition first reached the top in 1954.'],
    ['fact-mount-kilimanjaro', 'Mount Kilimanjaro', 'facts', 'highest mountain in africa; how tall is kilimanjaro; where is mount kilimanjaro', 'Mount Kilimanjaro is a dormant volcano in Tanzania and the highest mountain in Africa, at 5,895 metres.'],
    ['fact-denali', 'Denali', 'facts', 'highest mountain in north america; where is denali; how tall is denali', 'Denali, formerly called Mount McKinley, is the highest mountain in North America, at 6,190 metres. It is in Alaska.'],
    ['fact-aconcagua', 'Aconcagua', 'facts', 'highest mountain in south america; where is aconcagua', 'Aconcagua is the highest mountain in the Americas and outside Asia, at about 6,967 metres. It is in the Andes of Mendoza Province, Argentina.'],
    ['fact-mont-blanc', 'Mont Blanc', 'facts', 'highest mountain in the alps; where is mont blanc; how tall is mont blanc', 'Mont Blanc is the highest mountain in the Alps, at about 4,806 metres, on the border of France and Italy.'],
    ['fact-mount-elbrus', 'Mount Elbrus', 'facts', 'highest mountain in europe; where is mount elbrus', 'Mount Elbrus is the highest mountain in Russia and Europe, at 5,642 metres. It is a dormant volcano in the Caucasus.'],
    ['fact-ben-nevis', 'Ben Nevis', 'facts', 'highest mountain in the uk; highest mountain in scotland; how tall is ben nevis', 'Ben Nevis is the highest mountain in Scotland, the United Kingdom and the British Isles, at 1,345 metres.'],
    ['fact-mount-fuji', 'Mount Fuji', 'facts', 'highest mountain in japan; how tall is mount fuji; when did mount fuji last erupt', 'Mount Fuji is an active volcano on the Japanese island of Honshu and Japan\'s tallest peak, at 3,776 metres. It last erupted from 1707 to 1708.'],
    ['fact-andes', 'Andes', 'facts', 'longest mountain range; where are the andes; how long are the andes', 'The Andes are the longest continental mountain range in the world, about 8,900 km long, along the western edge of South America.'],
    ['fact-himalayas', 'Himalayas', 'facts', 'where are the himalayas; how were the himalayas formed', 'The Himalayas are a mountain range in Asia separating the plains of the Indian subcontinent from the Tibetan Plateau. They hold many of Earth\'s highest peaks, including Mount Everest.'],
    ['fact-alps', 'Alps', 'facts', 'what countries are the alps in; where are the alps; how long are the alps', 'The Alps are the highest and most extensive mountain ranges that are entirely in Europe. They stretch about 1,200 km across eight countries: Monaco, France, Switzerland, Italy, Liechtenstein, Germany, Austria and Slovenia.'],
    ['fact-mississippi-river', 'Mississippi River', 'facts', 'where does the mississippi river start; how long is the mississippi river', 'The Mississippi River is the main river of the largest drainage basin in the United States. It rises at Lake Itasca in Minnesota and flows about 3,766 km to the Gulf of Mexico.'],
    ['fact-yangtze', 'Yangtze', 'facts', 'longest river in asia; longest river in china', 'The Yangtze is the longest river in Asia and the third-longest in the world. It rises in the Tibetan Plateau and enters the East China Sea near Shanghai.'],
    ['fact-danube', 'Danube', 'facts', 'which river flows through the most countries; how many countries does the danube flow through; where does the danube start', 'The Danube is the second-longest river in Europe, after the Volga. It rises in Germany, flows through ten countries, more than any other river, and ends in the Black Sea.'],
    ['fact-volga', 'Volga', 'facts', 'longest river in europe; where does the volga flow', 'The Volga is the longest river in Europe, at about 3,531 km. It flows through Russia into the Caspian Sea.'],
    ['fact-river-thames', 'River Thames', 'facts', 'what river flows through london; how long is the thames', 'The Thames is a river that flows through southern England, including London. At 346 km it is the longest river entirely in England.'],
    ['fact-ganges', 'Ganges', 'facts', 'where is the ganges; why is the ganges sacred; how long is the ganges', 'The Ganges is a river of India and Bangladesh about 2,525 km long. It rises in the western Himalayas, flows into the Bay of Bengal, and is sacred to Hindus.'],
    ['fact-congo-river', 'Congo River', 'facts', 'deepest river in the world; where is the congo river', 'The Congo River is the second-longest river in Africa, after the Nile, and the world\'s deepest recorded river, with measured depths of around 220 metres.'],
    ['fact-lake-baikal', 'Lake Baikal', 'facts', 'deepest lake; where is lake baikal; how deep is lake baikal', 'Lake Baikal is a rift lake in Siberia, Russia. It is the world\'s deepest lake, at 1,642 metres, and holds more fresh water than any other lake.'],
    ['fact-caspian-sea', 'Caspian Sea', 'facts', 'largest lake in the world; where is the caspian sea; is the caspian sea a lake', 'The Caspian Sea is the world\'s largest inland body of water, often described as the world\'s largest lake. It lies between Europe and Asia.'],
    ['fact-lake-superior', 'Lake Superior', 'facts', 'largest freshwater lake; where is lake superior; largest of the great lakes', 'Lake Superior is the largest freshwater lake in the world by surface area. It is the northernmost and westernmost of the Great Lakes of North America.'],
    ['fact-lake-victoria', 'Lake Victoria', 'facts', 'largest lake in africa; where is lake victoria', 'Lake Victoria is Africa\'s largest lake by area. It is shared by Kenya, Uganda and Tanzania and is named after Queen Victoria.'],
    ['fact-great-lakes', 'Great Lakes', 'facts', 'what are the great lakes; name the five great lakes', 'The Great Lakes of North America are Superior, Michigan, Huron, Erie and Ontario. They lie on or near the border between Canada and the United States.'],
    ['fact-dead-sea', 'Dead Sea', 'facts', 'lowest place on earth; why can you float in the dead sea; where is the dead sea', 'The Dead Sea is a salt lake bordered by Jordan, Israel and the West Bank. Its shores are the lowest land-based elevation on Earth, almost 440 metres below sea level, and it is so salty that people float easily.'],
    ['fact-mariana-trench', 'Mariana Trench', 'facts', 'deepest part of the ocean; how deep is the mariana trench; where is the mariana trench', 'The Mariana Trench is the deepest oceanic trench on Earth, in the western Pacific Ocean. Its deepest known point is the Challenger Deep, at nearly 11,000 metres.'],
    ['fact-atacama-desert', 'Atacama Desert', 'facts', 'driest place on earth; where is the atacama desert; driest desert', 'The Atacama Desert is a desert plateau on the Pacific coast of South America, mostly in northern Chile. It is the driest nonpolar desert in the world.'],
    ['fact-antarctica', 'Antarctica', 'facts', 'coldest place on earth; tell me about antarctica; coldest temperature ever recorded', 'Antarctica is Earth\'s southernmost and coldest continent. The lowest natural air temperature measured on Earth, −89.2 °C, was recorded there at Vostok Station in 1983.'],
    ['fact-greenland', 'Greenland', 'facts', 'largest island in the world; who owns greenland; capital of greenland', 'Greenland is the world\'s largest island. It is an autonomous territory in the Kingdom of Denmark, and its capital is Nuuk.'],
    ['fact-russia', 'Russia', 'facts', 'largest country in the world; biggest country; how many time zones does russia have', 'Russia is the largest country in the world by area, covering more than 17 million square kilometres and spanning eleven time zones. Its capital is Moscow.'],
    ['fact-vatican-city', 'Vatican City', 'facts', 'smallest country in the world; who rules vatican city', 'Vatican City is the smallest country in the world by both area and population. It is a city-state inside Rome, governed by the Pope.'],
    ['fact-angel-falls', 'Angel Falls', 'facts', 'tallest waterfall; highest waterfall in the world; where is angel falls', 'Angel Falls in Venezuela is the world\'s tallest uninterrupted waterfall, with a height of 979 metres.'],
    ['fact-niagara-falls', 'Niagara Falls', 'facts', 'where is niagara falls; how many waterfalls are at niagara falls', 'Niagara Falls is a group of three waterfalls at the southern end of Niagara Gorge, on the border between Ontario in Canada and New York in the United States.'],
    ['fact-victoria-falls', 'Victoria Falls', 'facts', 'where is victoria falls; what river is victoria falls on', 'Victoria Falls is a waterfall on the Zambezi River, on the border between Zambia and Zimbabwe.'],
    ['fact-statue-of-liberty', 'Statue of Liberty', 'facts', 'who gave the statue of liberty to america; who designed the statue of liberty; when was the statue of liberty built', 'The Statue of Liberty is a copper-clad statue on Liberty Island in New York Harbor, a gift from the people of France dedicated on 28 October 1886. Frédéric Auguste Bartholdi designed it.'],
    ['fact-eiffel-tower', 'Eiffel Tower', 'facts', 'how tall is the eiffel tower; who built the eiffel tower; where is the eiffel tower', 'The Eiffel Tower is a wrought-iron lattice tower in Paris built from 1887 to 1889 for the 1889 World\'s Fair. It is 330 metres tall and named after the engineer Gustave Eiffel.'],
    ['fact-big-ben', 'Big Ben', 'facts', 'what is big ben; what is the tower of big ben called', 'Big Ben is the nickname for the Great Bell of the Great Clock of Westminster in London, and is often used for the whole clock tower. The tower has been called the Elizabeth Tower since 2012.'],
    ['fact-leaning-tower-of-pisa', 'Leaning Tower of Pisa', 'facts', 'why does the leaning tower of pisa lean; where is the leaning tower', 'The Leaning Tower of Pisa is the bell tower of Pisa Cathedral in Italy. It leans because its foundations were laid on soft ground, and it began to tilt during construction in the 12th century.'],
    ['fact-taj-mahal', 'Taj Mahal', 'facts', 'who built the taj mahal; why was the taj mahal built; where is the taj mahal', 'The Taj Mahal is an ivory-white marble mausoleum in Agra, India. The Mughal emperor Shah Jahan commissioned it in 1631 for the tomb of his wife Mumtaz Mahal.'],
    ['fact-burj-khalifa', 'Burj Khalifa', 'facts', 'tallest building in the world; how tall is the burj khalifa; where is the burj khalifa', 'The Burj Khalifa in Dubai is the world\'s tallest structure, with a total height of 829.8 metres. It opened in January 2010.'],
    ['fact-golden-gate-bridge', 'Golden Gate Bridge', 'facts', 'when did the golden gate bridge open; what colour is the golden gate bridge; where is the golden gate bridge', 'The Golden Gate Bridge is a suspension bridge in San Francisco, California. It opened in 1937 and is painted International Orange.'],
    ['fact-christ-the-redeemer-statue', 'Christ the Redeemer (statue)', 'facts', 'where is christ the redeemer; how tall is christ the redeemer; when was christ the redeemer built', 'Christ the Redeemer is an Art Deco statue of Jesus in Rio de Janeiro, Brazil. It was completed in 1931 and is 30 metres high without its pedestal.'],
    ['fact-petra', 'Petra', 'facts', 'what is petra; where is petra; who built petra', 'Petra is an ancient city in southern Jordan with buildings carved into rose-coloured rock. It was the capital of the Nabataeans.'],
    ['fact-angkor-wat', 'Angkor Wat', 'facts', 'what is angkor wat; who built angkor wat; largest religious building in the world', 'Angkor Wat is a temple complex in Cambodia, considered the largest religious structure in the world. The Khmer king Suryavarman II built it in the 12th century.'],
    ['fact-mount-rushmore', 'Mount Rushmore', 'facts', 'which presidents are on mount rushmore; where is mount rushmore', 'Mount Rushmore in South Dakota shows the carved heads of US presidents George Washington, Thomas Jefferson, Theodore Roosevelt and Abraham Lincoln.'],
    ['fact-yellowstone-national-park', 'Yellowstone National Park', 'facts', 'first national park; where is yellowstone; what is old faithful', 'Yellowstone National Park is in the western United States, mostly in the north-west corner of Wyoming. It became the first national park in the US in 1872 and is known for the Old Faithful geyser.'],
    ['fact-mount-vesuvius', 'Mount Vesuvius', 'facts', 'where is mount vesuvius; when did vesuvius last erupt', 'Mount Vesuvius is a volcano on the Gulf of Naples in Italy. It destroyed Pompeii and Herculaneum in AD 79 and last erupted in 1944.'],
    ['fact-1883-eruption-of-krakatoa', '1883 eruption of Krakatoa', 'facts', 'when did krakatoa erupt; how many people died at krakatoa; loudest sound in history', 'The 1883 eruption of Krakatoa in the Sunda Strait, Indonesia, peaked on 27 August 1883. At least 36,417 people died, and the sound was heard thousands of kilometres away.'],
    ['fact-1815-eruption-of-mount-tambora', '1815 eruption of Mount Tambora', 'facts', 'largest volcanic eruption; when did tambora erupt; what caused the year without a summer', 'Mount Tambora in what is now Indonesia erupted in April 1815, the most powerful volcanic eruption in recorded human history. It led to 1816 being known as the Year Without a Summer.'],
    ['fact-2004-indian-ocean-earthquake-and-tsunami', '2004 Indian Ocean earthquake and tsunami', 'facts', 'when was the boxing day tsunami; how many people died in the 2004 tsunami; what caused the 2004 tsunami', 'On 26 December 2004 a magnitude 9.2 to 9.3 earthquake off the west coast of Aceh in northern Sumatra set off a tsunami that killed about 227,898 people in 14 countries.'],
    ['fact-1960-valdivia-earthquake', '1960 Valdivia earthquake', 'facts', 'strongest earthquake ever recorded; biggest earthquake in history', 'The most powerful earthquake ever recorded struck southern Chile on 22 May 1960. Most studies put its magnitude at 9.4 to 9.6.'],
    ['fact-ring-of-fire', 'Ring of Fire', 'facts', 'what is the ring of fire; where is the ring of fire', 'The Ring of Fire is a belt around much of the rim of the Pacific Ocean where many volcanic eruptions and earthquakes happen. It is about 40,000 km long.'],
    ['fact-blue-whale', 'Blue whale', 'facts', 'largest animal in the world; how big is a blue whale; what do blue whales eat', 'The blue whale is the largest animal known to have ever existed, reaching a confirmed length of 29.9 metres and weighing up to 199 tonnes. It eats almost only krill.'],
    ['fact-african-bush-elephant', 'African bush elephant', 'facts', 'largest land animal; how big is an african elephant', 'The African bush elephant is the largest living land animal, with bulls reaching a shoulder height of up to about 4 metres.'],
    ['fact-cheetah', 'Cheetah', 'facts', 'fastest land animal; how fast can a cheetah run; where do cheetahs live', 'The cheetah is the fastest land animal, able to run at 93 to 104 km/h. It lives in Africa and central Iran.'],
    ['fact-peregrine-falcon', 'Peregrine falcon', 'facts', 'fastest animal in the world; fastest bird; how fast is a peregrine falcon', 'The peregrine falcon is the fastest animal on the planet when diving, reaching over 320 km/h in its hunting stoop.'],
    ['fact-giraffe', 'Giraffe', 'facts', 'tallest animal; how tall is a giraffe', 'The giraffe is the tallest living land animal, an African hoofed mammal. Fully grown giraffes stand 4.3 to 5.7 metres tall.'],
    ['fact-common-ostrich', 'Common ostrich', 'facts', 'largest bird; how fast can an ostrich run; which bird lays the largest egg', 'The ostrich is a flightless bird native to Africa and the largest living bird. It can run at up to about 70 km/h and lays the largest eggs of any living bird.'],
    ['fact-hummingbird', 'Hummingbird', 'facts', 'smallest bird; how do hummingbirds hover', 'Hummingbirds are birds native to the Americas. They can hover in mid-air by beating their wings rapidly, and the bee hummingbird is the smallest living bird.'],
    ['fact-tiger', 'Tiger', 'facts', 'largest cat; where do tigers live; how many species of tiger are there; biggest cat in the world', 'The tiger is a large cat native to Asia and the largest living cat species. Its dark vertical stripes are unique to each animal.'],
    ['fact-lion', 'Lion', 'facts', 'what is a group of lions called; where do lions live; tell me about lions', 'The lion is a large cat native to sub-Saharan Africa and India. Lions live in groups called prides, and adult males have a mane.'],
    ['fact-polar-bear', 'Polar bear', 'facts', 'where do polar bears live; what do polar bears eat; largest bear; do polar bears live in antarctica', 'The polar bear is a large bear native to the Arctic and nearby areas. It hunts seals and is the largest living bear species by body mass.'],
    ['fact-giant-panda', 'Giant panda', 'facts', 'what do pandas eat; where do pandas live; is a panda a bear', 'The giant panda is a bear species found only in China, with a black and white coat. It eats almost only bamboo.'],
    ['fact-great-white-shark', 'Great white shark', 'facts', 'how big is a great white shark; where do great white sharks live; what do great white sharks eat', 'The great white shark is a large predatory fish found in the coastal waters of all the major oceans. The largest females reach about 6 metres.'],
    ['fact-whale-shark', 'Whale shark', 'facts', 'largest fish; is a whale shark a whale; what do whale sharks eat; biggest shark', 'The whale shark is the largest living fish species, with the largest confirmed one 18.8 metres long. It is a slow filter feeder that eats plankton.'],
    ['fact-dolphin', 'Dolphin', 'facts', 'is a dolphin a mammal; are dolphins whales; how do dolphins breathe', 'Dolphins are aquatic mammals within the toothed whales. They breathe air through a blowhole and find prey by echolocation.'],
    ['fact-orca', 'Orca', 'facts', 'is a killer whale a dolphin; what is an orca; largest dolphin', 'The orca, or killer whale, is a toothed whale and the largest member of the oceanic dolphin family. It is known for its black-and-white pattern.'],
    ['fact-penguin', 'Penguin', 'facts', 'where do penguins live; can penguins fly; largest penguin', 'Penguins are flightless aquatic birds that live almost only in the Southern Hemisphere. The emperor penguin is the largest, and only the Galápagos penguin is found north of the equator.'],
    ['fact-bat', 'Bat', 'facts', 'only flying mammal; are bats blind; how do bats see in the dark', 'Bats are the only mammals capable of true and sustained flight. Most small bats find their way and their prey by echolocation.'],
    ['fact-spider', 'Spider', 'facts', 'how many legs does a spider have; is a spider an insect; what are spiders', 'Spiders are air-breathing arthropods with eight limbs, and most can inject venom through their fangs. They are arachnids and not insects.'],
    ['fact-honey-bee', 'Honey bee', 'facts', 'how do bees make honey; what does a queen bee do; tell me about honey bees', 'Honey bees are social flying insects known for building wax nests and storing honey. A colony usually has one queen, many worker females and some male drones.'],
    ['fact-butterfly', 'Butterfly', 'facts', 'what are the stages of a butterfly; how does a caterpillar become a butterfly; life cycle of a butterfly', 'Butterflies are winged insects whose life cycle has four stages: egg, larva, pupa and adult. The larva is called a caterpillar.'],
    ['fact-mosquito', 'Mosquito', 'facts', 'deadliest animal; why do mosquitoes bite; do male mosquitoes bite', 'Mosquitoes are small flies. Only females feed on blood, which they need to make eggs, and some species spread malaria, dengue and Zika.'],
    ['fact-chameleon', 'Chameleon', 'facts', 'why do chameleons change colour; how do chameleons change color; what is a chameleon', 'Chameleons are a family of Old World lizards, many of which can change colour. They have long tongues that shoot out, and eyes that move separately.'],
    ['fact-axolotl', 'Axolotl', 'facts', 'what is an axolotl; where do axolotls live; can axolotls regrow limbs', 'The axolotl is a salamander that keeps its gills and stays aquatic as an adult. It is native to the lakes of the Valley of Mexico and can regrow lost limbs.'],
    ['fact-dog', 'Dog', 'facts', 'when were dogs domesticated; what did dogs come from; are dogs descended from wolves', 'The dog is a domesticated descendant of the wolf. It was the first species that humans domesticated, more than 14,000 years ago.'],
    ['fact-cat', 'Cat', 'facts', 'when were cats domesticated; where did cats come from', 'The cat is a small domesticated carnivorous mammal. Cats were first domesticated in the Near East around 7500 BC.'],
    ['fact-horse', 'Horse', 'facts', 'when were horses domesticated; what is a baby horse called', 'The horse is a domesticated hoofed mammal. Humans began domesticating horses around 4000 BC in Central Asia.'],
    ['fact-coelacanth', 'Coelacanth', 'facts', 'what is a coelacanth; which fish was thought to be extinct', 'Coelacanths are lobe-finned fish that were thought to have died out around 66 million years ago, until a living one was found off South Africa in 1938.'],
    ['fact-tyrannosaurus', 'Tyrannosaurus', 'facts', 'when did t rex live; how big was t rex; where did tyrannosaurus rex live', 'Tyrannosaurus was a large theropod dinosaur that lived in what is now western North America at the end of the Cretaceous period, until about 66 million years ago. Its best-known species is Tyrannosaurus rex.'],
    ['fact-megalodon', 'Megalodon', 'facts', 'what was megalodon; when did megalodon go extinct; is megalodon still alive', 'Megalodon was an extinct species of giant mackerel shark that lived until about 3.6 million years ago. It is known mostly from its huge teeth.'],
    ['fact-woolly-mammoth', 'Woolly mammoth', 'facts', 'when did mammoths go extinct; what was the woolly mammoth', 'The woolly mammoth was a relative of the elephants with long hair and curved tusks. The last population survived on Wrangel Island in the Arctic until about 4,000 years ago.'],
    ['fact-dodo', 'Dodo', 'facts', 'when did the dodo go extinct; where did the dodo live; what was the dodo', 'The dodo was a flightless bird endemic to the island of Mauritius. The last widely accepted sighting was in 1662.'],
    ['fact-sequoia-sempervirens', 'Sequoia sempervirens', 'facts', 'tallest tree in the world; how tall are redwood trees', 'The coast redwood of California includes the tallest living trees on Earth, which reach up to about 116 metres. They can live for more than 1,000 years.'],
    ['fact-bamboo', 'Bamboo', 'facts', 'fastest growing plant; is bamboo a grass; how fast does bamboo grow', 'Bamboos are evergreen flowering plants in the grass family and include some of the fastest-growing plants in the world. Some species can grow 91 cm in a day.'],
    ['fact-venus-flytrap', 'Venus flytrap', 'facts', 'how does a venus flytrap work; where do venus flytraps grow', 'The Venus flytrap is a carnivorous plant native to the wetlands of North and South Carolina in the United States. Its leaves snap shut when prey touches tiny hairs inside them.'],
    ['fact-fungus', 'Fungus', 'facts', 'is a mushroom a plant; what is a fungus; are fungi plants', 'Fungi are a kingdom of organisms that includes yeasts, moulds and mushrooms. They are neither plants nor animals and feed by absorbing dissolved molecules.'],
    ['fact-human-skeleton', 'Human skeleton', 'facts', 'how many bones are in the human body; how many bones does a baby have', 'The adult human skeleton has about 206 bones. Babies are born with around 270, and some fuse together as they grow.'],
    ['fact-skin', 'Skin', 'facts', 'largest organ in the body; what does skin do', 'The skin is usually counted as the largest organ of the human body. It guards the body against germs and water loss, keeps temperature steady and gives the sense of touch.'],
    ['fact-femur', 'Femur', 'facts', 'longest bone in the body; strongest bone; what is the femur', 'The femur, or thigh bone, is the longest and strongest bone in the human body.'],
    ['fact-stapes', 'Stapes', 'facts', 'smallest bone in the body; what is the stapes', 'The stapes, or stirrup, is a bone in the middle ear. It is the smallest and lightest bone in the human body.'],
    ['fact-liver', 'Liver', 'facts', 'what does the liver do; can the liver grow back; largest internal organ', 'The liver is a large organ found only in vertebrates. It filters toxins from the blood, makes bile and proteins, and can regrow lost tissue.'],
    ['fact-kidney', 'Kidney', 'facts', 'what do kidneys do; how many kidneys do we have', 'The kidneys are two bean-shaped organs that filter the blood. They remove waste and extra water as urine and balance the body\'s salts.'],
    ['fact-pancreas', 'Pancreas', 'facts', 'what does the pancreas do; what makes insulin', 'The pancreas is an organ behind the stomach. It makes digestive enzymes and the hormones insulin and glucagon, which control blood sugar.'],
    ['fact-stomach', 'Stomach', 'facts', 'what does the stomach do; how does digestion work', 'The stomach is a muscular, hollow organ of the digestive system. It uses acid and enzymes to break food down before it passes to the small intestine.'],
    ['fact-red-blood-cell', 'Red blood cell', 'facts', 'why is blood red; what do red blood cells do; how long do red blood cells live', 'Red blood cells carry oxygen from the lungs to the body\'s tissues. They get their colour from haemoglobin, are made in the bone marrow, and live for about 100 to 120 days.'],
    ['fact-white-blood-cell', 'White blood cell', 'facts', 'what do white blood cells do; where are white blood cells made', 'White blood cells are cells of the immune system that protect the body against infectious disease and foreign invaders. They are made in the bone marrow.'],
    ['fact-blood-type', 'Blood type', 'facts', 'what are the blood types; what is the universal donor; which blood type can be given to anyone', 'The main human blood types are A, B, AB and O, each either Rh positive or Rh negative. O negative red cells can usually be given to anyone in an emergency.'],
    ['fact-insulin', 'Insulin', 'facts', 'what does insulin do; who discovered insulin; when was insulin discovered', 'Insulin is a hormone made by the beta cells of the pancreas that lets cells take up sugar from the blood. Frederick Banting and Charles Best first extracted it for treatment in 1921.'],
    ['fact-human-eye', 'Human eye', 'facts', 'how does the eye work; what does the retina do; parts of the eye', 'The human eye works a little like a camera: the cornea and lens focus light on the retina, which turns it into nerve signals for the brain. The iris controls how much light gets in.'],
    ['fact-color-blindness', 'Color blindness', 'facts', 'what is colour blindness; why are more men colour blind; is color blindness common', 'Colour blindness is a reduced ability to see colour or differences in colour. Red–green colour blindness is the most common kind and affects up to 1 in 12 males.'],
    ['fact-asthma', 'Asthma', 'facts', 'what is asthma; what are the symptoms of asthma', 'Asthma is a common long-term inflammatory disease of the airways of the lungs. It causes wheezing, coughing, chest tightness and shortness of breath.'],
    ['fact-malaria', 'Malaria', 'facts', 'what causes malaria; how is malaria spread; symptoms of malaria', 'Malaria is an infectious disease caused by Plasmodium parasites and spread by infected Anopheles mosquitoes. It causes fever, tiredness, vomiting and headaches.'],
    ['fact-tuberculosis', 'Tuberculosis', 'facts', 'what is tuberculosis; how does tuberculosis spread; what causes tb', 'Tuberculosis is a contagious disease usually caused by Mycobacterium tuberculosis bacteria. It mostly affects the lungs and spreads through the air.'],
    ['fact-rabies', 'Rabies', 'facts', 'what is rabies; how do you get rabies; is rabies fatal', 'Rabies is a viral disease that causes inflammation of the brain in mammals and is nearly always fatal once symptoms appear. It is usually spread by the bite or scratch of an infected animal.'],
    ['fact-hiv', 'HIV', 'facts', 'what is hiv; difference between hiv and aids; what does hiv stand for', 'HIV is a virus that attacks the immune system. Without treatment it can lead to AIDS, and antiretroviral treatment lets people with HIV live close to a normal lifespan.'],
    ['fact-covid-19', 'COVID-19', 'facts', 'what is covid 19; when did covid start; where did covid start; what causes covid', 'COVID-19 is a contagious disease caused by the coronavirus SARS-CoV-2. The first known case was found in Wuhan, China, in December 2019.'],
    ['fact-scurvy', 'Scurvy', 'facts', 'what causes scurvy; what is scurvy; why did sailors get scurvy', 'Scurvy is a disease caused by a lack of vitamin C. Early signs are weakness, tiredness and sore arms and legs, and without treatment gums bleed and wounds heal poorly.'],
    ['fact-migraine', 'Migraine', 'facts', 'what is a migraine; symptoms of a migraine', 'Migraine is a neurological disorder with attacks of moderate to severe headache, often on one side of the head, along with nausea and sensitivity to light and sound.'],
    ['fact-autism', 'Autism', 'facts', 'what is autism; what does autistic mean', 'Autism is a neurodevelopmental condition marked by differences in social communication and by a need for predictability, focused interests or repeated behaviours. It varies widely from person to person.'],
    ['fact-attention-deficit-hyperactivity-disorder', 'Attention deficit hyperactivity disorder', 'facts', 'what is adhd; what does adhd stand for; symptoms of adhd', 'ADHD is a neurodevelopmental disorder marked by inattention, hyperactivity and impulsivity that get in the way of daily life. It is often treated with medication and therapy.'],
    ['fact-hiccup', 'Hiccup', 'facts', 'what causes hiccups; why do we get hiccups; what is a hiccup', 'A hiccup is an involuntary contraction of the diaphragm. The rush of air into the lungs makes the vocal cords close, which gives the "hic" sound.'],
    ['fact-yawn', 'Yawn', 'facts', 'why do we yawn; why are yawns contagious', 'A yawn is a reflex of opening the mouth wide and breathing in. Yawning is contagious, and scientists have not agreed on why people do it.'],
    ['fact-dream', 'Dream', 'facts', 'why do we dream; when do dreams happen; what is rem sleep', 'Dreams happen mainly in the rapid eye movement stage of sleep, when the brain is about as active as when awake. People usually dream for more than two hours a night, and each dream lasts about 5 to 20 minutes.'],
    ['fact-jesus', 'Jesus', 'facts', 'who was jesus; when was jesus crucified; who crucified jesus', 'Jesus was a 1st-century Jewish preacher and religious leader who is the central figure of Christianity. Most Christians believe he is the Son of God, and that he was crucified under Pontius Pilate and rose from the dead.'],
    ['fact-christianity', 'Christianity', 'facts', 'largest religion in the world; what do christians believe; what is christianity', 'Christianity is an Abrahamic religion based on the life and teachings of Jesus. It is the world\'s largest religion, with over 2.3 billion followers.'],
    ['fact-bible', 'Bible', 'facts', 'what is the bible; who wrote the bible; what is the difference between the old and new testament', 'The Bible is a collection of religious texts sacred to Christianity and, in part, to Judaism and other faiths. The Christian Bible is divided into the Old Testament and the New Testament.'],
    ['fact-gospel', 'Gospel', 'facts', 'what are the four gospels; who wrote the gospels; what is a gospel', 'The four canonical gospels are Matthew, Mark, Luke and John. They tell of the life, death and resurrection of Jesus.'],
    ['fact-eastern-orthodox-church', 'Eastern Orthodox Church', 'facts', 'what is the orthodox church; how many orthodox christians are there; who leads the orthodox church', 'The Eastern Orthodox Church is the second-largest Christian church, with about 220 million members. It is a communion of self-governing churches, and the Ecumenical Patriarch of Constantinople is regarded as first among equals.'],
    ['fact-the-great-schism-1054', 'The Great Schism (1054)', 'facts', 'what was the great schism; when did the orthodox and catholic churches split; what was the schism of 1054', 'The East–West Schism of 1054 is the break of communion between the Roman Catholic and Eastern Orthodox churches. Disputes included the authority of the Pope and the addition of the Filioque to the creed.'],
    ['fact-filioque', 'Filioque', 'facts', 'what is the filioque; what does filioque mean', 'Filioque is a Latin word meaning "and from the Son", added to the Nicene Creed in the Western church. Its addition was one of the causes of the split between the Catholic and Orthodox churches.'],
    ['fact-nicene-creed', 'Nicene Creed', 'facts', 'what is the nicene creed; when was the nicene creed written', 'The Nicene Creed is the main statement of belief of Nicene Christianity. It was adopted at the First Council of Nicaea in 325 and amended at the First Council of Constantinople in 381.'],
    ['fact-first-council-of-nicaea', 'First Council of Nicaea', 'facts', 'what was the council of nicaea; who called the council of nicaea; when was the council of nicaea', 'The First Council of Nicaea was a council of bishops called by the Roman emperor Constantine I in 325. It rejected Arianism and produced the first form of the Nicene Creed.'],
    ['fact-arianism', 'Arianism', 'facts', 'what is arianism; who was arius', 'Arianism is a Christian teaching linked to Arius of Alexandria, which holds that the Son was created by God the Father and is not equal to him. The Council of Nicaea condemned it in 325.'],
    ['fact-russian-orthodox-church', 'Russian Orthodox Church', 'facts', 'what is the russian orthodox church; who is the head of the russian orthodox church; when did russia become christian', 'The Russian Orthodox Church is the largest self-governing Eastern Orthodox church. Its head is the Patriarch of Moscow and all Rus\', and it traces its start to the baptism of Kievan Rus\' in 988.'],
    ['fact-russian-orthodox-church-outside-of-russi', 'Russian Orthodox Church Outside of Russia', 'facts', 'what is rocor; what does rocor stand for; when did rocor reunite with moscow', 'The Russian Orthodox Church Outside of Russia, or ROCOR, was formed in the early 1920s by Russian communities abroad. It restored communion with the Moscow Patriarchate on 17 May 2007.'],
    ['fact-holy-trinity-monastery-jordanville-new-y', 'Holy Trinity Monastery (Jordanville, New York)', 'facts', 'what is jordanville; holy trinity monastery jordanville; when was jordanville monastery founded', 'Holy Trinity Monastery near Jordanville, New York, is a monastery of the Russian Orthodox Church Outside Russia, founded in 1930. A seminary stands on its grounds.'],
    ['fact-icon', 'Icon', 'facts', 'what is an orthodox icon; what is an icon in christianity', 'An icon is a religious work of art, most often a painting, in the cultures of the Eastern Orthodox and some other churches. Common subjects are Jesus, Mary, saints and angels.'],
    ['fact-divine-liturgy', 'Divine Liturgy', 'facts', 'what is the divine liturgy; what is an orthodox service called', 'The Divine Liturgy is the eucharistic service of the Byzantine Rite. The Liturgy of Saint John Chrysostom is the one celebrated most often in the Orthodox Church.'],
    ['fact-john-chrysostom', 'John Chrysostom', 'facts', 'who was john chrysostom; what does chrysostom mean', 'John Chrysostom was an early Church Father who served as Archbishop of Constantinople and died in 407. His name means "golden-mouthed" in Greek, for his preaching.'],
    ['fact-seraphim-of-sarov', 'Seraphim of Sarov', 'facts', 'who was seraphim of sarov; when was seraphim of sarov canonised', 'Seraphim of Sarov was one of the most renowned Russian saints, a monk and mystic who died in 1833. He was made a saint by the Russian Orthodox Church in 1903.'],
    ['fact-john-of-shanghai-and-san-francisco', 'John of Shanghai and San Francisco', 'facts', 'who was john maximovitch; who was saint john of shanghai', 'John Maximovitch was a bishop of the Russian Orthodox Church Outside Russia who served in Shanghai and San Francisco. He died in 1966 and was made a saint in 1994.'],
    ['fact-vladimir-the-great', 'Vladimir the Great', 'facts', 'who was vladimir the great; who brought christianity to russia', 'Vladimir the Great was Grand Prince of Kiev from 980 until his death in 1015. He converted to Christianity in 988 and made it the religion of Kievan Rus\'.'],
    ['fact-kievan-rus', 'Kievan Rus\'', 'facts', 'what was kievan rus; when did kievan rus fall', 'Kievan Rus\' was the first East Slavic state, lasting from the late 9th to the mid-13th century, when the Mongol invasion destroyed it. Belarus, Russia and Ukraine all trace cultural roots to it.'],
    ['fact-mount-athos', 'Mount Athos', 'facts', 'what is mount athos; how many monasteries are on mount athos; can women visit mount athos', 'Mount Athos is a mountain on a peninsula in north-eastern Greece and an important centre of Eastern Orthodox monasticism. It has 20 monasteries, and women are not allowed to enter.'],
    ['fact-hesychasm', 'Hesychasm', 'facts', 'what is hesychasm; what is the jesus prayer', 'Hesychasm is a contemplative monastic tradition in the Eastern Orthodox Church that seeks inner stillness through unbroken prayer, above all the Jesus Prayer.'],
    ['fact-theosis-eastern-christian-theology', 'Theosis (Eastern Christian theology)', 'facts', 'what is theosis; what does theosis mean', 'Theosis is the teaching in Eastern Christianity that a person can come into likeness to or union with God. It is seen as the purpose of human life.'],
    ['fact-easter', 'Easter', 'facts', 'what is easter; why does the date of easter change; why is orthodox easter on a different date', 'Easter is the Christian festival that marks the resurrection of Jesus. Its date moves each year, and Orthodox churches usually celebrate it on a different date because they use the Julian calendar to work it out.'],
    ['fact-great-lent', 'Great Lent', 'facts', 'what is great lent; when does great lent start', 'Great Lent is the most important fasting season of the church year in Eastern Christianity. It prepares for Pascha, or Easter, and starts on Clean Monday.'],
    ['fact-lent', 'Lent', 'facts', 'what is lent; how long is lent; when does lent start', 'Lent is the Christian season of prayer, fasting and charity before Easter. In Western churches it begins on Ash Wednesday and lasts about 40 days.'],
    ['fact-christmas', 'Christmas', 'facts', 'when is orthodox christmas; why is orthodox christmas on 7 january; what is christmas', 'Christmas is the yearly festival marking the birth of Jesus, celebrated mainly on 25 December. Some Orthodox churches keep it on 7 January because they use the Julian calendar.'],
    ['fact-catholic-church', 'Catholic Church', 'facts', 'largest christian church; who leads the catholic church; how many catholics are there', 'The Catholic Church is the largest Christian church, with an estimated 1.28 to 1.41 billion baptised members. It is led by the Pope, the Bishop of Rome.'],
    ['fact-protestantism', 'Protestantism', 'facts', 'what is protestantism; what do protestants believe', 'Protestantism is a branch of Christianity that began with the Reformation of the 16th century. It teaches justification by faith alone and the Bible as the highest authority.'],
    ['fact-reformation', 'Reformation', 'facts', 'what was the reformation; when did the reformation start; who started the reformation', 'The Reformation was a movement in 16th-century Western Christianity that challenged the Catholic Church. It is usually dated from Martin Luther\'s Ninety-five Theses of 1517.'],
    ['fact-martin-luther', 'Martin Luther', 'facts', 'who was martin luther; what were the 95 theses; who wrote the ninety-five theses', 'Martin Luther was a German priest and theologian who began the Protestant Reformation. His Ninety-five Theses of 1517 attacked the sale of indulgences, and he translated the Bible into German.'],
    ['fact-islam', 'Islam', 'facts', 'what is islam; second largest religion; what do muslims believe', 'Islam is an Abrahamic religion based on the Quran and the teachings of Muhammad. Its followers, called Muslims, number around 2 billion, which makes it the second-largest religion.'],
    ['fact-five-pillars-of-islam', 'Five Pillars of Islam', 'facts', 'what are the five pillars of islam; list the five pillars', 'The Five Pillars of Islam are the declaration of faith, prayer five times a day, charity, fasting in Ramadan and the pilgrimage to Mecca.'],
    ['fact-muhammad', 'Muhammad', 'facts', 'who was muhammad; who founded islam; when did muhammad die', 'Muhammad was an Arab religious and political leader and the founder of Islam. He was born in Mecca about 570 and died in Medina in 632.'],
    ['fact-quran', 'Quran', 'facts', 'what is the quran; how many chapters are in the quran', 'The Quran is the central religious text of Islam, believed by Muslims to be a revelation from God. It has 114 chapters, called surahs.'],
    ['fact-ramadan', 'Ramadan', 'facts', 'what is ramadan; why do muslims fast; what is eid', 'Ramadan is the ninth month of the Islamic calendar. Muslims around the world fast from dawn to sunset during it, and it ends with Eid al-Fitr.'],
    ['fact-judaism', 'Judaism', 'facts', 'what is judaism; what do jews believe; what is the torah', 'Judaism is an Abrahamic religion and one of the oldest that believe in a single God. Its foundational text is the Torah.'],
    ['fact-hinduism', 'Hinduism', 'facts', 'what is hinduism; what are the vedas; third largest religion', 'Hinduism is an umbrella term for a range of Indian religious traditions. It is the world\'s third-largest religion, with about 1.17 billion followers, and its oldest texts are the Vedas.'],
    ['fact-buddhism', 'Buddhism', 'facts', 'what is buddhism; what are the four noble truths; who founded buddhism', 'Buddhism is an Indian religion based on the teachings of the Buddha, who lived around the 6th or 5th century BC. Its core teachings include the Four Noble Truths and the Noble Eightfold Path.'],
    ['fact-sikhism', 'Sikhism', 'facts', 'what is sikhism; who founded sikhism', 'Sikhism is a religion that began in the Punjab region of the Indian subcontinent around the end of the 15th century. Guru Nanak was its founder and first guru.'],
    ['fact-taoism', 'Taoism', 'facts', 'what is taoism; who wrote the tao te ching; what is the tao', 'Taoism is a philosophical and religious tradition of China that stresses living in harmony with the Tao, or way. Its key text is the Tao Te Ching, traditionally credited to Laozi.'],
    ['fact-dead-sea-scrolls', 'Dead Sea Scrolls', 'facts', 'what are the dead sea scrolls; when were the dead sea scrolls found', 'The Dead Sea Scrolls are ancient Jewish manuscripts found between 1946 and 1956 in the Qumran Caves near the Dead Sea. They include some of the oldest surviving copies of books of the Hebrew Bible.'],
    ['fact-zeus', 'Zeus', 'facts', 'king of the greek gods; who is zeus; roman name for zeus', 'Zeus is the chief deity of the Greek pantheon, a sky and thunder god who rules as king of the gods on Mount Olympus. His Roman equivalent is Jupiter.'],
    ['fact-poseidon', 'Poseidon', 'facts', 'greek god of the sea; who is poseidon; roman god of the sea', 'Poseidon is the Greek god of the sea, storms, earthquakes and horses, and one of the Twelve Olympians. His Roman equivalent is Neptune.'],
    ['fact-hades', 'Hades', 'facts', 'greek god of the underworld; who is hades', 'Hades is the Greek god of the dead and the king of the underworld. He is a brother of Zeus and Poseidon.'],
    ['fact-athena', 'Athena', 'facts', 'greek goddess of wisdom; who is athena; what is athens named after', 'Athena is the Greek goddess of wisdom, warfare and handicraft. The city of Athens is named after her.'],
    ['fact-heracles', 'Heracles', 'facts', 'who was hercules; what were the labours of hercules', 'Heracles was a divine hero in Greek mythology, the son of Zeus and Alcmene, famous for his twelve labours. The Romans called him Hercules.'],
    ['fact-medusa', 'Medusa', 'facts', 'who was medusa; who killed medusa', 'Medusa was one of the three Gorgons of Greek mythology, a woman with snakes for hair whose gaze turned people to stone. Perseus beheaded her.'],
    ['fact-odyssey', 'Odyssey', 'facts', 'who wrote the odyssey; what is the odyssey about', 'The Odyssey is an ancient Greek epic poem attributed to Homer. It follows Odysseus, king of Ithaca, on his ten-year journey home after the Trojan War.'],
    ['fact-iliad', 'Iliad', 'facts', 'who wrote the iliad; what is the iliad about', 'The Iliad is an ancient Greek epic poem attributed to Homer, set toward the end of the Trojan War. It centres on the anger of the warrior Achilles.'],
    ['fact-odin', 'Odin', 'facts', 'who is odin; chief god in norse mythology', 'Odin is a widely revered god in Norse mythology, linked with wisdom, war, death and poetry. He gave up an eye for wisdom and is the father of Thor.'],
    ['fact-thor', 'Thor', 'facts', 'who is thor in mythology; what is thor\'s hammer called; what day is named after thor', 'Thor is a hammer-wielding god in Norse mythology linked with lightning, thunder and storms. His hammer is called Mjölnir, and Thursday is named after him.'],
    ['fact-king-arthur', 'King Arthur', 'facts', 'who was king arthur; was king arthur real; what was king arthur\'s sword called', 'King Arthur was a legendary king of Britain in medieval literature. The stories tell of his sword Excalibur, his wife Guinevere, the wizard Merlin and the Knights of the Round Table.'],
    ['fact-robin-hood', 'Robin Hood', 'facts', 'who was robin hood; where did robin hood live', 'Robin Hood is a legendary heroic outlaw of English folklore, a skilled archer said to rob the rich and give to the poor. He is linked with Sherwood Forest in Nottinghamshire.'],
    ['fact-dracula', 'Dracula', 'facts', 'who wrote dracula; when was dracula written', 'Dracula is an 1897 Gothic horror novel by the Irish author Bram Stoker. It is told through letters, diary entries and newspaper articles.'],
    ['fact-frankenstein', 'Frankenstein', 'facts', 'who wrote frankenstein; is frankenstein the monster; when was frankenstein written', 'Frankenstein; or, The Modern Prometheus is an 1818 novel by the English author Mary Shelley. Victor Frankenstein is the scientist, and the creature he makes has no name.'],
    ['fact-pride-and-prejudice', 'Pride and Prejudice', 'facts', 'who wrote pride and prejudice; when was pride and prejudice published; who are the main characters in pride and prejudice', 'Pride and Prejudice is a novel by the English author Jane Austen, published in 1813. It follows Elizabeth Bennet and Mr Darcy.'],
    ['fact-jane-austen', 'Jane Austen', 'facts', 'who was jane austen; what did jane austen write', 'Jane Austen was an English novelist, born in 1775. Her novels include Sense and Sensibility, Pride and Prejudice, Mansfield Park and Emma.'],
    ['fact-charles-dickens', 'Charles Dickens', 'facts', 'who was charles dickens; who wrote oliver twist; who wrote a christmas carol; who wrote great expectations', 'Charles Dickens was an English novelist, born in 1812. He wrote Oliver Twist, A Christmas Carol, David Copperfield, A Tale of Two Cities and Great Expectations.'],
    ['fact-moby-dick', 'Moby-Dick', 'facts', 'who wrote moby dick; what is moby dick about', 'Moby-Dick is an 1851 novel by the American writer Herman Melville. The sailor Ishmael tells of Captain Ahab\'s hunt for the white whale that bit off his leg.'],
    ['fact-don-quixote', 'Don Quixote', 'facts', 'who wrote don quixote; when was don quixote written', 'Don Quixote is a Spanish novel by Miguel de Cervantes, published in two parts in 1605 and 1615. It is considered a founding work of Western literature.'],
    ['fact-war-and-peace', 'War and Peace', 'facts', 'who wrote war and peace; what is war and peace about', 'War and Peace is a novel by the Russian author Leo Tolstoy, set during the Napoleonic Wars. It was published as a book in 1869.'],
    ['fact-leo-tolstoy', 'Leo Tolstoy', 'facts', 'who was leo tolstoy; who wrote anna karenina', 'Leo Tolstoy was a Russian writer, born in 1828, regarded as one of the greatest authors of all time. He wrote War and Peace and Anna Karenina.'],
    ['fact-fyodor-dostoevsky', 'Fyodor Dostoevsky', 'facts', 'who was dostoevsky; who wrote crime and punishment; who wrote the brothers karamazov', 'Fyodor Dostoevsky was a Russian novelist, born in 1821. His novels include Crime and Punishment, The Idiot, Demons and The Brothers Karamazov.'],
    ['fact-aleksandr-solzhenitsyn', 'Aleksandr Solzhenitsyn', 'facts', 'who was solzhenitsyn; who wrote the gulag archipelago', 'Aleksandr Solzhenitsyn was a Russian writer and Soviet dissident who told the world about the Gulag prison camps. He won the 1970 Nobel Prize in Literature.'],
    ['fact-anton-chekhov', 'Anton Chekhov', 'facts', 'who was chekhov; who wrote the cherry orchard', 'Anton Chekhov was a Russian playwright and short-story writer who was also a doctor. His plays include The Seagull, Uncle Vanya, Three Sisters and The Cherry Orchard.'],
    ['fact-alexander-pushkin', 'Alexander Pushkin', 'facts', 'who was pushkin; how did pushkin die; who wrote eugene onegin', 'Alexander Pushkin was a Russian poet, considered by many the greatest Russian poet and the founder of modern Russian literature. He died in 1837 after a duel.'],
    ['fact-george-orwell', 'George Orwell', 'facts', 'who was george orwell; who wrote 1984; who wrote animal farm; george orwell real name', 'George Orwell was the pen name of Eric Arthur Blair, an English writer born in 1903. He wrote Animal Farm and Nineteen Eighty-Four.'],
    ['fact-nineteen-eighty-four', 'Nineteen Eighty-Four', 'facts', 'what is 1984 about; when was 1984 written; who is big brother', 'Nineteen Eighty-Four is a dystopian novel by George Orwell, published on 8 June 1949. It follows Winston Smith, who lives under the Party and its leader, Big Brother.'],
    ['fact-animal-farm', 'Animal Farm', 'facts', 'what is animal farm about; when was animal farm published', 'Animal Farm is a satirical novella by George Orwell, published on 17 August 1945. Farm animals overthrow their farmer, and the story mirrors the Russian Revolution and Stalin\'s rule.'],
    ['fact-brave-new-world', 'Brave New World', 'facts', 'who wrote brave new world; when was brave new world written', 'Brave New World is a dystopian novel by the English author Aldous Huxley, published in 1932.'],
    ['fact-to-kill-a-mockingbird', 'To Kill a Mockingbird', 'facts', 'who wrote to kill a mockingbird; who is atticus finch', 'To Kill a Mockingbird is a novel by the American author Harper Lee, published in 1960. It won the Pulitzer Prize, and its lawyer hero is Atticus Finch.'],
    ['fact-the-great-gatsby', 'The Great Gatsby', 'facts', 'who wrote the great gatsby; what is the great gatsby about; when was the great gatsby written', 'The Great Gatsby is a 1925 novel by the American writer F. Scott Fitzgerald, set in the Jazz Age on Long Island. Nick Carraway tells the story of the millionaire Jay Gatsby.'],
    ['fact-the-catcher-in-the-rye', 'The Catcher in the Rye', 'facts', 'who wrote the catcher in the rye; who is holden caulfield', 'The Catcher in the Rye is a 1951 novel by the American author J. D. Salinger, told by the teenager Holden Caulfield.'],
    ['fact-lord-of-the-flies', 'Lord of the Flies', 'facts', 'who wrote lord of the flies; what is lord of the flies about', 'Lord of the Flies is a 1954 novel by the British author William Golding about a group of boys stranded on an uninhabited island who try to govern themselves.'],
    ['fact-dune-novel', 'Dune (novel)', 'facts', 'who wrote dune; what is dune about; when was dune written', 'Dune is a 1965 science fiction novel by the American author Frank Herbert. It is set on the desert planet Arrakis and follows Paul Atreides.'],
    ['fact-harry-potter', 'Harry Potter', 'facts', 'who wrote harry potter; how many harry potter books are there; when did the first harry potter book come out', 'Harry Potter is a series of seven fantasy novels by the British author J. K. Rowling. The first book came out in 1997 and the last in 2007.'],
    ['fact-the-hobbit', 'The Hobbit', 'facts', 'who wrote the hobbit; when was the hobbit published; what is the hobbit about', 'The Hobbit is a children\'s fantasy novel by J. R. R. Tolkien, published in 1937. It follows Bilbo Baggins on a quest with thirteen dwarves and the wizard Gandalf.'],
    ['fact-agatha-christie', 'Agatha Christie', 'facts', 'who was agatha christie; who created hercule poirot; how many books did agatha christie write', 'Agatha Christie was an English writer of detective novels, 66 in all, known for the detectives Hercule Poirot and Miss Marple.'],
    ['fact-edgar-allan-poe', 'Edgar Allan Poe', 'facts', 'who was edgar allan poe; who wrote the raven', 'Edgar Allan Poe was an American writer known for tales of mystery and the macabre. He wrote The Raven and died in Baltimore in 1849.'],
    ['fact-mark-twain', 'Mark Twain', 'facts', 'who was mark twain; mark twain real name; who wrote huckleberry finn', 'Mark Twain was the pen name of Samuel Langhorne Clemens, an American writer born in 1835. He wrote The Adventures of Tom Sawyer and Adventures of Huckleberry Finn.'],
    ['fact-ernest-hemingway', 'Ernest Hemingway', 'facts', 'who was ernest hemingway; who wrote the old man and the sea', 'Ernest Hemingway was an American novelist and short-story writer who won the 1954 Nobel Prize in Literature. He wrote The Old Man and the Sea and A Farewell to Arms.'],
    ['fact-franz-kafka', 'Franz Kafka', 'facts', 'who was franz kafka; who wrote the metamorphosis; who wrote the trial', 'Franz Kafka was a German-language writer from Prague, born in 1883. He wrote The Metamorphosis and The Trial.'],
    ['fact-hamlet', 'Hamlet', 'facts', 'who wrote hamlet; what is hamlet about; where is hamlet set', 'Hamlet is a tragedy by William Shakespeare, written between about 1599 and 1601. Prince Hamlet of Denmark seeks revenge on his uncle Claudius, who murdered Hamlet\'s father.'],
    ['fact-romeo-and-juliet', 'Romeo and Juliet', 'facts', 'who wrote romeo and juliet; where is romeo and juliet set; what are the families in romeo and juliet', 'Romeo and Juliet is a tragedy by William Shakespeare about two young lovers from feuding families, the Montagues and the Capulets, in Verona, Italy.'],
    ['fact-macbeth', 'Macbeth', 'facts', 'who wrote macbeth; what is macbeth about', 'Macbeth is a tragedy by William Shakespeare about a Scottish general who murders King Duncan to take the throne after three witches tell him that he will be king.'],
    ['fact-dante-alighieri', 'Dante Alighieri', 'facts', 'who was dante; who wrote the divine comedy; who wrote inferno', 'Dante Alighieri was an Italian poet from Florence who died in 1321. His Divine Comedy describes a journey through Hell, Purgatory and Paradise.'],
    ['fact-batman', 'Batman', 'facts', 'who created batman; what is batman\'s real name; when did batman first appear', 'Batman is a superhero in comics published by DC, created by Bob Kane and Bill Finger. He first appeared in Detective Comics issue 27 in 1939, and his real name is Bruce Wayne.'],
    ['fact-superman', 'Superman', 'facts', 'who created superman; what is superman\'s real name; when did superman first appear', 'Superman is a superhero created by the writer Jerry Siegel and the artist Joe Shuster. He first appeared in Action Comics issue 1 in 1938, and his birth name is Kal-El.'],
    ['fact-spider-man', 'Spider-Man', 'facts', 'who created spider man; what is spider man\'s real name; when did spider man first appear', 'Spider-Man is a superhero in Marvel comics, created by Stan Lee and Steve Ditko. He first appeared in Amazing Fantasy issue 15 in 1962, and his real name is Peter Parker.'],
    ['fact-stan-lee', 'Stan Lee', 'facts', 'who was stan lee; who created the x men; when did stan lee die', 'Stan Lee was an American comic book writer, editor and publisher at Marvel. He co-created Spider-Man, the X-Men, Iron Man, Thor, the Hulk and the Fantastic Four.'],
    ['fact-watchmen', 'Watchmen', 'facts', 'who wrote watchmen; what is watchmen', 'Watchmen is a comic book limited series by the writer Alan Moore, artist Dave Gibbons and colourist John Higgins. DC Comics published it in 1986 and 1987.'],
    ['fact-manga', 'Manga', 'facts', 'what is manga; how do you read manga', 'Manga are comics or graphic novels from Japan. They are usually read from right to left.'],
    ['fact-studio-ghibli', 'Studio Ghibli', 'facts', 'who founded studio ghibli; who made spirited away; what is studio ghibli', 'Studio Ghibli is a Japanese animation studio founded in 1985 by Hayao Miyazaki, Isao Takahata and Toshio Suzuki. Its films include My Neighbor Totoro and Spirited Away.'],
    ['fact-vincent-van-gogh', 'Vincent van Gogh', 'facts', 'who was van gogh; who painted the starry night; did van gogh cut off his ear; who painted sunflowers', 'Vincent van Gogh was a Dutch Post-Impressionist painter, born in 1853. He painted The Starry Night, cut off part of his ear in 1888, and died in France in 1890.'],
    ['fact-pablo-picasso', 'Pablo Picasso', 'facts', 'who was picasso; who painted guernica; who invented cubism', 'Pablo Picasso was a Spanish painter and sculptor, born in Málaga in 1881, who co-founded Cubism. He painted Guernica in 1937.'],
    ['fact-michelangelo', 'Michelangelo', 'facts', 'who painted the sistine chapel; who sculpted david; who was michelangelo', 'Michelangelo was an Italian sculptor, painter and architect of the High Renaissance, born in 1475. He made the statue David and painted the ceiling of the Sistine Chapel.'],
    ['fact-claude-monet', 'Claude Monet', 'facts', 'who was monet; who founded impressionism; who painted the water lilies', 'Claude Monet was a French painter and founder of Impressionism. The movement\'s name comes from his painting Impression, Sunrise, and he is known for his water lilies.'],
    ['fact-rembrandt', 'Rembrandt', 'facts', 'who was rembrandt; who painted the night watch', 'Rembrandt was a Dutch Golden Age painter and printmaker, born in 1606. He painted The Night Watch in 1642.'],
    ['fact-the-scream', 'The Scream', 'facts', 'who painted the scream; when was the scream painted', 'The Scream is a composition made by the Norwegian artist Edvard Munch in 1893.'],
    ['fact-salvador-dali', 'Salvador Dalí', 'facts', 'who was salvador dali; who painted the melting clocks; who painted the persistence of memory', 'Salvador Dalí was a Spanish surrealist artist, born in 1904. He painted The Persistence of Memory, known for its melting clocks.'],
    ['fact-girl-with-a-pearl-earring', 'Girl with a Pearl Earring', 'facts', 'who painted girl with a pearl earring; where is girl with a pearl earring', 'Girl with a Pearl Earring is an oil painting by the Dutch painter Johannes Vermeer, dated around 1665. It is in the Mauritshuis in The Hague.'],
    ['fact-ludwig-van-beethoven', 'Ludwig van Beethoven', 'facts', 'who was beethoven; was beethoven deaf; how many symphonies did beethoven write', 'Ludwig van Beethoven was a German composer, baptised in Bonn in 1770. He wrote nine symphonies and kept composing after he had become almost completely deaf.'],
    ['fact-wolfgang-amadeus-mozart', 'Wolfgang Amadeus Mozart', 'facts', 'who was mozart; where was mozart born; how old was mozart when he died', 'Wolfgang Amadeus Mozart was a composer of the Classical period, born in Salzburg in 1756. He wrote more than 800 works, including The Magic Flute, and died in Vienna aged 35.'],
    ['fact-johann-sebastian-bach', 'Johann Sebastian Bach', 'facts', 'who was bach; what did bach compose', 'Johann Sebastian Bach was a German composer of the late Baroque period, born in 1685. His works include the Brandenburg Concertos and The Well-Tempered Clavier.'],
    ['fact-pyotr-ilyich-tchaikovsky', 'Pyotr Ilyich Tchaikovsky', 'facts', 'who was tchaikovsky; who composed swan lake; who composed the nutcracker', 'Pyotr Ilyich Tchaikovsky was a Russian composer of the Romantic period. He wrote the ballets Swan Lake, The Sleeping Beauty and The Nutcracker, and the 1812 Overture.'],
    ['fact-frederic-chopin', 'Frédéric Chopin', 'facts', 'who was chopin; where was chopin from', 'Frédéric Chopin was a Polish composer and virtuoso pianist of the Romantic period, born in 1810. He wrote mainly for solo piano.'],
    ['fact-elvis-presley', 'Elvis Presley', 'facts', 'who was elvis presley; when did elvis die; who is the king of rock and roll', 'Elvis Presley was an American singer and actor known as the King of Rock and Roll. He died at Graceland, his home in Memphis, on 16 August 1977.'],
    ['fact-michael-jackson', 'Michael Jackson', 'facts', 'who was michael jackson; best selling album of all time; when did michael jackson die', 'Michael Jackson was an American singer and dancer known as the King of Pop. His 1982 album Thriller is the best-selling album of all time, and he died on 25 June 2009.'],
    ['fact-queen-band', 'Queen (band)', 'facts', 'who are the members of queen; who sang bohemian rhapsody; who was the singer of queen', 'Queen are a British rock band formed in London in 1970 by Freddie Mercury, Brian May and Roger Taylor, later joined by John Deacon. They recorded Bohemian Rhapsody and We Are the Champions.'],
    ['fact-ac-dc', 'AC/DC', 'facts', 'where are ac/dc from; who founded ac/dc; when was back in black released', 'AC/DC are an Australian rock band formed in Sydney in 1973 by the brothers Malcolm and Angus Young. Their album Back in Black came out in 1980.'],
    ['fact-pink-floyd', 'Pink Floyd', 'facts', 'who are pink floyd; who made the dark side of the moon; who wrote the wall', 'Pink Floyd were an English rock band formed in London in 1965. Their albums include The Dark Side of the Moon and The Wall.'],
    ['fact-led-zeppelin', 'Led Zeppelin', 'facts', 'who were led zeppelin; who sang stairway to heaven', 'Led Zeppelin were an English rock band formed in London in 1968, made up of Robert Plant, Jimmy Page, John Paul Jones and John Bonham.'],
    ['fact-nirvana-band', 'Nirvana (band)', 'facts', 'who were nirvana; who was the singer of nirvana; when was nevermind released', 'Nirvana was an American rock band formed in Aberdeen, Washington, in 1987 by Kurt Cobain and Krist Novoselic. Dave Grohl was its best-known drummer, and Nevermind came out in 1991.'],
    ['fact-taylor-swift', 'Taylor Swift', 'facts', 'who is taylor swift; highest grossing tour of all time; what was the eras tour', 'Taylor Swift is an American singer-songwriter, born in 1989. Her Eras Tour, which ran from 2023 to 2024, is the highest-grossing concert tour of all time.'],
    ['fact-piano', 'Piano', 'facts', 'how many keys does a piano have; who invented the piano', 'The piano is a keyboard instrument that makes sound when hammers strike its strings. A modern one has 88 keys, and Bartolomeo Cristofori invented it in Italy around 1700.'],
    ['fact-guitar', 'Guitar', 'facts', 'how many strings does a guitar have; how do you tune a guitar; standard guitar tuning', 'The guitar is a stringed instrument that usually has six strings. In standard tuning they are E, A, D, G, B and E from lowest to highest.'],
    ['fact-linux', 'Linux', 'facts', 'who created linux; when was linux released; what is linux', 'Linux is a family of open-source Unix-like operating systems based on the Linux kernel, first released on 17 September 1991 by Linus Torvalds.'],
    ['fact-linus-torvalds', 'Linus Torvalds', 'facts', 'who is linus torvalds; who created git', 'Linus Torvalds is a Finnish and American software engineer who created the Linux kernel and the version control system Git.'],
    ['fact-microsoft', 'Microsoft', 'facts', 'who founded microsoft; when was microsoft founded; where is microsoft based', 'Microsoft is an American technology company founded by Bill Gates and Paul Allen on 4 April 1975. It makes Windows and Microsoft Office and has its headquarters in Redmond, Washington.'],
    ['fact-bill-gates', 'Bill Gates', 'facts', 'who is bill gates; how did bill gates get rich', 'Bill Gates is an American businessman, born in 1955, who co-founded Microsoft with his childhood friend Paul Allen.'],
    ['fact-steve-jobs', 'Steve Jobs', 'facts', 'who was steve jobs; when did steve jobs die', 'Steve Jobs was an American businessman and inventor who co-founded Apple with Steve Wozniak and Ronald Wayne in 1976. He died on 5 October 2011.'],
    ['fact-iphone-1st-generation', 'iPhone (1st generation)', 'facts', 'when did the first iphone come out; when was the iphone released; first iphone', 'The first iPhone was announced by Steve Jobs on 9 January 2007 and went on sale in the United States on 29 June 2007.'],
    ['fact-android-operating-system', 'Android (operating system)', 'facts', 'when was android released; who makes android; what is android', 'Android is a mobile operating system based on a modified Linux kernel, developed by the Open Handset Alliance and led by Google. The first commercial version came out in September 2008.'],
    ['fact-amazon-company', 'Amazon (company)', 'facts', 'who founded amazon; when was amazon founded; what did amazon first sell', 'Amazon is an American technology company founded by Jeff Bezos on 5 July 1994 in Bellevue, Washington. It started as an online bookshop.'],
    ['fact-facebook', 'Facebook', 'facts', 'who created facebook; when was facebook created; who founded facebook', 'Facebook is a social network created in 2004 by Mark Zuckerberg with four other Harvard students and roommates: Eduardo Saverin, Andrew McCollum, Dustin Moskovitz and Chris Hughes.'],
    ['fact-youtube', 'YouTube', 'facts', 'who founded youtube; when was youtube created; who owns youtube', 'YouTube is a video sharing platform founded on 14 February 2005 by Chad Hurley, Jawed Karim and Steve Chen, three former PayPal employees. Google bought it in 2006 for US$1.65 billion.'],
    ['fact-x-social-network', 'X (social network)', 'facts', 'who created twitter; who bought twitter; when did twitter become x', 'Twitter was created in March 2006 by Jack Dorsey, Noah Glass, Biz Stone and Evan Williams. Elon Musk bought it in October 2022, and it was renamed X in 2023.'],
    ['fact-wikipedia', 'Wikipedia', 'facts', 'who founded wikipedia; when was wikipedia created; what is wikipedia', 'Wikipedia is a free online encyclopaedia written by volunteers. Jimmy Wales and Larry Sanger founded it on 15 January 2001.'],
    ['fact-openai', 'OpenAI', 'facts', 'when was openai founded; who made chatgpt; when did chatgpt come out', 'OpenAI is an American artificial intelligence organisation founded in December 2015. It released ChatGPT in November 2022.'],
    ['fact-nvidia', 'Nvidia', 'facts', 'who founded nvidia; when was nvidia founded; what does nvidia make', 'Nvidia is an American technology company founded in 1993 by Jensen Huang, Chris Malachowsky and Curtis Priem. It is best known for its graphics processing units.'],
    ['fact-intel', 'Intel', 'facts', 'who founded intel; when was intel founded', 'Intel is an American semiconductor company founded in 1968 by Gordon Moore and Robert Noyce. It is known for the x86 series of processors.'],
    ['fact-moore-s-law', 'Moore\'s law', 'facts', 'what is moore\'s law; who came up with moore\'s law', 'Moore\'s law is the observation that the number of transistors in an integrated circuit doubles about every two years. It is named after Gordon Moore, co-founder of Intel.'],
    ['fact-transistor', 'Transistor', 'facts', 'what is a transistor; who invented the transistor; when was the transistor invented', 'A transistor is a semiconductor device used to amplify or switch electrical signals. The first working one was built in 1947 at Bell Labs by John Bardeen and Walter Brattain, working under William Shockley.'],
    ['fact-eniac', 'ENIAC', 'facts', 'what was the first computer; what was eniac; when was eniac built', 'ENIAC was the first programmable, electronic, general-purpose digital computer, completed in 1945 in the United States.'],
    ['fact-colossus-computer', 'Colossus computer', 'facts', 'what was the colossus computer; who built colossus', 'Colossus was a set of computers developed by British codebreakers from 1943 to 1945 to help break the German Lorenz cipher. Tommy Flowers designed it, and it was used at Bletchley Park.'],
    ['fact-bletchley-park', 'Bletchley Park', 'facts', 'what happened at bletchley park; where was enigma broken', 'Bletchley Park is an English country house that was the main centre of Allied codebreaking in the Second World War. Alan Turing worked there on breaking the Enigma.'],
    ['fact-arpanet', 'ARPANET', 'facts', 'what was arpanet; how did the internet start; when was arpanet created', 'ARPANET was an early packet-switched computer network, one of the first to use the internet protocol suite. Its first computers were connected in 1969.'],
    ['fact-binary-number', 'Binary number', 'facts', 'what is binary; how does binary work; why do computers use binary', 'A binary number is written in base 2 with only two digits, 0 and 1. Computers use binary because it is easy to build with on and off switches.'],
    ['fact-byte', 'Byte', 'facts', 'how many bits are in a byte; what is a byte; what is a bit', 'A byte is a unit of digital information that usually consists of eight bits.'],
    ['fact-operating-system', 'Operating system', 'facts', 'what is an operating system; what does an operating system do', 'An operating system is the software that manages a computer\'s hardware and provides services for programs. Examples are Windows, macOS, Linux, Android and iOS.'],
    ['fact-central-processing-unit', 'Central processing unit', 'facts', 'what is a cpu; what does a cpu do; what does cpu stand for', 'The central processing unit, or CPU, is the main processor in a computer. It carries out the instructions of programs, such as arithmetic, logic and control.'],
    ['fact-compiler', 'Compiler', 'facts', 'what is a compiler; difference between a compiler and an interpreter', 'A compiler is a program that translates code written in one programming language into another, usually from a high-level language into machine code.'],
    ['fact-boolean-algebra', 'Boolean algebra', 'facts', 'what is a boolean; who invented boolean algebra; what is boolean logic', 'Boolean algebra is a branch of algebra whose variables have the values true and false. It uses the operations AND, OR and NOT and is named after George Boole.'],
    ['fact-c-programming-language', 'C (programming language)', 'facts', 'who created c; when was c created; what is the c programming language', 'C is a general-purpose programming language created in the 1970s by Dennis Ritchie at Bell Labs. It was used to rewrite the Unix kernel.'],
    ['fact-java-programming-language', 'Java (programming language)', 'facts', 'who created java; when was java released; is java the same as javascript', 'Java is a high-level, object-oriented programming language designed by James Gosling at Sun Microsystems and released in May 1995.'],
    ['fact-rust-programming-language', 'Rust (programming language)', 'facts', 'who created rust; what is rust the programming language', 'Rust is a general-purpose programming language that stresses performance, type safety and memory safety without a garbage collector. Graydon Hoare created it while working at Mozilla.'],
    ['fact-c', 'C++', 'facts', 'who created c++; what is c++', 'C++ is a high-level programming language created by the Danish computer scientist Bjarne Stroustrup, first released in 1985 as an extension of C.'],
    ['fact-qr-code', 'QR code', 'facts', 'who invented the qr code; what does qr stand for; how do qr codes work', 'A QR code is a two-dimensional matrix barcode invented in 1994 by Masahiro Hara of the Japanese company Denso Wave, for labelling car parts.'],
    ['fact-bluetooth', 'Bluetooth', 'facts', 'why is it called bluetooth; what is bluetooth; how does bluetooth work', 'Bluetooth is a short-range wireless standard for exchanging data between devices. It is named after Harald Bluetooth, a 10th-century king of Denmark.'],
    ['fact-global-positioning-system', 'Global Positioning System', 'facts', 'how does gps work; who owns gps; what does gps stand for', 'The Global Positioning System, or GPS, is a satellite navigation system owned by the United States Space Force. A receiver works out its position from the signals of four or more satellites.'],
    ['fact-usb', 'USB', 'facts', 'what does usb stand for; when was usb invented', 'USB stands for Universal Serial Bus. It is an industry standard for connecting computers with devices for data and power, first released in 1996.'],
    ['fact-bitcoin', 'Bitcoin', 'facts', 'who created bitcoin; when was bitcoin created; who is satoshi nakamoto', 'Bitcoin is the first decentralised cryptocurrency. An unknown person or group using the name Satoshi Nakamoto described it in a 2008 white paper, and the network started in 2009.'],
    ['fact-turing-test', 'Turing test', 'facts', 'who invented the turing test', 'The Turing test, proposed by Alan Turing in 1950, checks whether a machine can answer in writing so well that a person cannot tell it from a human.'],
    ['fact-emulator', 'Emulator', 'facts', 'what is an emulator; what is emulation; how do emulators work', 'An emulator is hardware or software that lets one computer system behave like another, so that it can run software made for that other system.'],
    ['fact-frame-rate', 'Frame rate', 'facts', 'what is fps; what is frame rate; what frame rate are films', 'Frame rate is how often a series of images is shown, given in frames per second or fps. Films are usually shown at 24 frames per second.'],
    ['fact-minecraft', 'Minecraft', 'facts', 'who created minecraft; best selling video game; when did minecraft come out', 'Minecraft is a sandbox video game created by Markus "Notch" Persson and developed by Mojang. It was fully released in 2011 and is the best-selling video game of all time.'],
    ['fact-tetris', 'Tetris', 'facts', 'who created tetris; when was tetris made', 'Tetris is a puzzle video game created in 1985 by Alexey Pajitnov, a Soviet software engineer.'],
    ['fact-pac-man', 'Pac-Man', 'facts', 'who made pac man; what are the pac man ghosts called; when did pac man come out', 'Pac-Man is a 1980 maze video game developed by Namco for arcades and designed by Toru Iwatani. The four ghosts are Blinky, Pinky, Inky and Clyde.'],
    ['fact-super-mario-bros', 'Super Mario Bros.', 'facts', 'when did super mario bros come out; who created mario; who made super mario bros', 'Super Mario Bros. is a 1985 platform game developed and published by Nintendo for the Famicom, or Nintendo Entertainment System. Shigeru Miyamoto directed it.'],
    ['fact-nintendo', 'Nintendo', 'facts', 'who founded nintendo; when was nintendo founded; what did nintendo make first', 'Nintendo is a Japanese video game company with its headquarters in Kyoto. Fusajiro Yamauchi founded it in 1889 to make hanafuda playing cards.'],
    ['fact-nintendo-switch', 'Nintendo Switch', 'facts', 'when did the nintendo switch come out; what is the nintendo switch', 'The Nintendo Switch is a video game console released worldwide on 3 March 2017. It works both as a home console and as a handheld.'],
    ['fact-playstation-console', 'PlayStation (console)', 'facts', 'when did the first playstation come out; who makes playstation', 'The first PlayStation is a home video game console made by Sony. It was released in Japan on 3 December 1994.'],
    ['fact-grand-theft-auto-v', 'Grand Theft Auto V', 'facts', 'when did gta 5 come out; who made gta 5; who are the main characters in gta 5', 'Grand Theft Auto V is a 2013 action-adventure game developed by Rockstar North and published by Rockstar Games. It is set in San Andreas and has three leads: Michael, Franklin and Trevor.'],
    ['fact-the-legend-of-zelda', 'The Legend of Zelda', 'facts', 'who created zelda; is link zelda; when did the first zelda come out', 'The Legend of Zelda is a video game series created by Shigeru Miyamoto and Takashi Tezuka. The first game came out in 1986, and the hero is called Link.'],
    ['fact-mortal-kombat', 'Mortal Kombat', 'facts', 'who created mortal kombat; when did mortal kombat come out', 'Mortal Kombat is a fighting game series created by Ed Boon and John Tobias. The first game was released in arcades in 1992 by Midway.'],
    ['fact-terraria', 'Terraria', 'facts', 'who made terraria; when did terraria come out', 'Terraria is a sandbox action-adventure game developed by Re-Logic and first released for Windows on 16 May 2011.'],
    ['fact-pokemon', 'Pokémon', 'facts', 'who created pokemon; when did pokemon start; what does pokemon mean', 'Pokémon is a Japanese media franchise created by Satoshi Tajiri. It began with the Game Boy games Pocket Monsters Red and Green, released in Japan in 1996.'],
    ['fact-doom-1993-video-game', 'Doom (1993 video game)', 'facts', 'when did doom come out; who made doom', 'Doom is a 1993 first-person shooter developed and published by id Software for MS-DOS. The player is a space marine who fights demons from Hell.'],
    ['fact-rubik-s-cube', 'Rubik\'s Cube', 'facts', 'who invented the rubik\'s cube; when was the rubik\'s cube invented', 'The Rubik\'s Cube is a 3D combination puzzle invented in 1974 by the Hungarian sculptor and professor of architecture Ernő Rubik.'],
    ['fact-monopoly-game', 'Monopoly (game)', 'facts', 'who invented monopoly; what was monopoly based on', 'Monopoly is a board game about buying and trading property. It derives from The Landlord\'s Game, created by Lizzie Magie in the United States in 1903.'],
    ['fact-lego', 'Lego', 'facts', 'what does lego mean; where is lego from; who invented lego', 'Lego is a line of plastic construction toys made by the Lego Group of Billund, Denmark. The name comes from the Danish words leg godt, which mean "play well".'],
    ['fact-the-godfather', 'The Godfather', 'facts', 'who directed the godfather; who played vito corleone; when did the godfather come out', 'The Godfather is a 1972 American crime film directed by Francis Ford Coppola, based on Mario Puzo\'s novel. Marlon Brando plays Vito Corleone and Al Pacino plays Michael.'],
    ['fact-citizen-kane', 'Citizen Kane', 'facts', 'who directed citizen kane; what is rosebud; when did citizen kane come out', 'Citizen Kane is a 1941 American film directed by and starring Orson Welles. It opens with the dying word "Rosebud" and is often called the greatest film ever made.'],
    ['fact-alfred-hitchcock', 'Alfred Hitchcock', 'facts', 'who was alfred hitchcock; who directed psycho; who directed the birds', 'Alfred Hitchcock was an English film director known as the Master of Suspense. His films include Psycho, Vertigo, Rear Window and The Birds.'],
    ['fact-stanley-kubrick', 'Stanley Kubrick', 'facts', 'who was stanley kubrick; who directed the shining; who directed 2001 a space odyssey', 'Stanley Kubrick was an American filmmaker, born in 1928. He directed 2001: A Space Odyssey, A Clockwork Orange, The Shining and Full Metal Jacket.'],
    ['fact-charlie-chaplin', 'Charlie Chaplin', 'facts', 'who was charlie chaplin; who made the great dictator', 'Charlie Chaplin was an English comic actor and filmmaker who rose to fame in the era of silent film as the Tramp. His films include Modern Times and The Great Dictator.'],
    ['fact-titanic-1997-film', 'Titanic (1997 film)', 'facts', 'who directed titanic; who starred in titanic; how many oscars did titanic win', 'Titanic is a 1997 American epic film written and directed by James Cameron, starring Leonardo DiCaprio and Kate Winslet. It won 11 Academy Awards.'],
    ['fact-avatar-2009-film', 'Avatar (2009 film)', 'facts', 'highest grossing film of all time; who directed avatar; when did avatar come out', 'Avatar is a 2009 science fiction film written and directed by James Cameron. It is the highest-grossing film of all time.'],
    ['fact-jurassic-park-film', 'Jurassic Park (film)', 'facts', 'who directed jurassic park; who wrote jurassic park; when did jurassic park come out', 'Jurassic Park is a 1993 American science fiction film directed by Steven Spielberg, based on Michael Crichton\'s 1990 novel.'],
    ['fact-the-matrix', 'The Matrix', 'facts', 'who directed the matrix; who played neo; when did the matrix come out', 'The Matrix is a 1999 science fiction film written and directed by the Wachowskis. Keanu Reeves plays Neo.'],
    ['fact-snow-white-and-the-seven-dwarfs-film', 'Snow White and the Seven Dwarfs (film)', 'facts', 'first disney film; what are the names of the seven dwarfs; name the seven dwarfs', 'Snow White and the Seven Dwarfs is a 1937 animated film by Walt Disney, Disney\'s first feature film. The dwarfs are Doc, Grumpy, Happy, Sleepy, Bashful, Sneezy and Dopey.'],
    ['fact-toy-story', 'Toy Story', 'facts', 'first computer animated film; when did toy story come out; who voices woody', 'Toy Story is a 1995 American animated film made by Pixar, the first feature film to be entirely computer-animated. Tom Hanks voices Woody and Tim Allen voices Buzz Lightyear.'],
    ['fact-breaking-bad', 'Breaking Bad', 'facts', 'who created breaking bad; who played walter white; what is breaking bad about', 'Breaking Bad is an American crime drama created by Vince Gilligan that ran from 2008 to 2013. Bryan Cranston plays Walter White, a chemistry teacher who makes methamphetamine.'],
    ['fact-the-simpsons', 'The Simpsons', 'facts', 'who created the simpsons; when did the simpsons start; longest running animated series', 'The Simpsons is an American animated sitcom created by Matt Groening. The first episode aired on 17 December 1989, and it is the longest-running American animated series.'],
    ['fact-doctor-who', 'Doctor Who', 'facts', 'what is doctor who about; when did doctor who start; what is the tardis', 'Doctor Who is a British science fiction television series broadcast by the BBC since 1963. It follows the Doctor, a Time Lord who travels in a time machine called the TARDIS.'],
    ['fact-muhammad-ali', 'Muhammad Ali', 'facts', 'who was muhammad ali; muhammad ali real name; how many times was muhammad ali champion', 'Muhammad Ali was an American boxer, born Cassius Clay in 1942 and nicknamed the Greatest. He won the world heavyweight title three times and died in 2016.'],
    ['fact-michael-jordan', 'Michael Jordan', 'facts', 'who is michael jordan; how many championships did michael jordan win', 'Michael Jordan is an American former basketball player who won six NBA championships with the Chicago Bulls.'],
    ['fact-lionel-messi', 'Lionel Messi', 'facts', 'who is lionel messi; how many ballon d\'or has messi won', 'Lionel Messi is an Argentine footballer who captained Argentina to win the 2022 FIFA World Cup. He has won a record eight Ballon d\'Or awards.'],
    ['fact-cristiano-ronaldo', 'Cristiano Ronaldo', 'facts', 'who is cristiano ronaldo; how many ballon d\'or has ronaldo won; what teams has ronaldo played for', 'Cristiano Ronaldo is a Portuguese footballer who has won five Ballon d\'Or awards. He played for Sporting CP, Manchester United, Real Madrid, Juventus and Al-Nassr.'],
    ['fact-pele', 'Pelé', 'facts', 'who was pele; who won three world cups', 'Pelé was a Brazilian footballer and the only player to win three FIFA World Cups, in 1958, 1962 and 1970.'],
    ['fact-usain-bolt', 'Usain Bolt', 'facts', 'fastest man in the world; what is the 100 metre world record; who is usain bolt', 'Usain Bolt is a Jamaican retired sprinter who holds the world records for the 100 metres, at 9.58 seconds, and the 200 metres, at 19.19 seconds.'],
    ['fact-michael-phelps', 'Michael Phelps', 'facts', 'who has the most olympic medals; how many gold medals does michael phelps have', 'Michael Phelps is an American former swimmer and the most decorated Olympian of all time, with 28 medals, 23 of them gold.'],
    ['fact-serena-williams', 'Serena Williams', 'facts', 'who is serena williams; how many grand slams did serena williams win', 'Serena Williams is an American former tennis player who won 23 Grand Slam singles titles, the most in the Open Era.'],
    ['fact-roger-federer', 'Roger Federer', 'facts', 'who is roger federer; how many grand slams did federer win; who won the most mens wimbledon titles', 'Roger Federer is a Swiss former tennis player who won 20 Grand Slam singles titles, including a record eight at Wimbledon.'],
    ['fact-tiger-woods', 'Tiger Woods', 'facts', 'how many majors has tiger woods won; who has won the most golf majors', 'Tiger Woods is an American golfer who has won 15 major championships, second to Jack Nicklaus, who won 18.'],
    ['fact-golf', 'Golf', 'facts', 'how many holes are in a round of golf; where was golf invented; how do you play golf', 'Golf is a sport in which players hit balls into a series of holes on a course using as few strokes as possible. A standard round is 18 holes, and the modern game began in 15th-century Scotland.'],
    ['fact-par-score', 'Par (score)', 'facts', 'what is par in golf; what is a birdie; what is an eagle in golf; what is a bogey', 'In golf, par is the number of strokes a skilled player is expected to need for a hole. One under par is a birdie, two under is an eagle, and one over is a bogey.'],
    ['fact-masters-tournament', 'Masters Tournament', 'facts', 'what is the masters; where is the masters played; what does the masters winner get', 'The Masters is one of the four men\'s major championships in golf. It is held every April at Augusta National Golf Club in Georgia, and the winner gets a green jacket.'],
    ['fact-association-football', 'Association football', 'facts', 'how many players in a football team; how long is a soccer match; how many players in soccer', 'Association football, or soccer, is played between two teams of 11 players. A match has two halves of 45 minutes.'],
    ['fact-wimbledon-championships', 'Wimbledon Championships', 'facts', 'oldest tennis tournament; what surface is wimbledon played on; when did wimbledon start', 'The Wimbledon Championships is the oldest tennis tournament in the world, held in London since 1877. It is the only major still played on grass.'],
    ['fact-marathon', 'Marathon', 'facts', 'how long is a marathon; how far is a marathon; how many km is a marathon', 'The marathon is a foot race with a distance of 42.195 kilometres.'],
    ['fact-super-bowl', 'Super Bowl', 'facts', 'what is the super bowl; when was the first super bowl', 'The Super Bowl is the annual championship game of the National Football League in the United States. The first was played in January 1967.'],
    ['fact-pizza', 'Pizza', 'facts', 'where was pizza invented; where does pizza come from; what is pizza', 'Pizza is an Italian dish of flattened dough usually topped with tomato and cheese and baked. The modern form comes from Naples.'],
    ['fact-chocolate', 'Chocolate', 'facts', 'what is chocolate made from; where does chocolate come from', 'Chocolate is made from roasted and ground cocoa beans, the seeds of the cacao tree. People in Mesoamerica were drinking it long before Europeans did.'],
    ['fact-coffee', 'Coffee', 'facts', 'where does coffee come from; which country produces the most coffee; what is coffee made from', 'Coffee is a drink brewed from roasted, ground coffee beans, the seeds of the Coffea plant\'s fruits. Brazil is the largest producer of coffee beans.'],
    ['fact-tea', 'Tea', 'facts', 'where does tea come from; difference between green tea and black tea; what plant does tea come from', 'Tea is a drink made by pouring hot water over the leaves of Camellia sinensis, an evergreen shrub native to East Asia. Black, green, white and oolong tea all come from the same plant.'],
    ['fact-honey', 'Honey', 'facts', 'does honey go bad; how is honey made; what is honey made of', 'Honey is a sweet substance made by bees, mostly from the nectar of flowers. It keeps for a very long time because it has little water, so microbes can hardly grow in it.'],
    ['fact-saffron', 'Saffron', 'facts', 'most expensive spice; what is saffron; where does saffron come from', 'Saffron is a spice made from the stigmas of Crocus sativus, the saffron crocus. It has long been the world\'s costliest spice by weight.'],
    ['fact-capsaicin', 'Capsaicin', 'facts', 'what makes chillies hot; why are chillies spicy; what is capsaicin', 'Capsaicin is the active part of chilli peppers that makes them hot. It gives a burning feeling to mammals because it binds to pain and heat receptors.'],
    ['fact-scoville-scale', 'Scoville scale', 'facts', 'what is the scoville scale; how is spiciness measured', 'The Scoville scale measures how hot chilli peppers are, in Scoville heat units. The American pharmacist Wilbur Scoville devised it in 1912.'],
    ['fact-cheese', 'Cheese', 'facts', 'how is cheese made; what is cheese made of', 'Cheese is a dairy product made by curdling the milk protein casein, usually with rennet or acid. The curds are separated from the whey and pressed.'],
    ['fact-tofu', 'Tofu', 'facts', 'what is tofu made of; what is tofu; where does tofu come from', 'Tofu is a food made by curdling soy milk and pressing the curds into solid white blocks. It comes from China.'],
    ['fact-pi', 'Pi', 'facts', 'what is pi; what is the value of pi; why is pi irrational', 'Pi is a mathematical constant, about 3.14159, that is the ratio of a circle\'s circumference to its diameter. It is an irrational number, so its digits never end or repeat.'],
    ['fact-prime-number', 'Prime number', 'facts', 'what is a prime number; is 1 a prime number; only even prime number', 'A prime number is a whole number greater than 1 that has no divisors except 1 and itself. There are infinitely many, and 2 is the only even one.'],
    ['fact-fibonacci-sequence', 'Fibonacci sequence', 'facts', 'what is the fibonacci sequence; what are the fibonacci numbers', 'The Fibonacci sequence is a series in which each number is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8, 13, 21 and so on.'],
    ['fact-golden-ratio', 'Golden ratio', 'facts', 'what is the golden ratio; what is phi in maths', 'The golden ratio is an irrational number, about 1.618. Two quantities are in it when their ratio is the same as the ratio of their sum to the larger one.'],
    ['fact-roman-numerals', 'Roman numerals', 'facts', 'how do roman numerals work; what are the roman numerals; what is m in roman numerals', 'Roman numerals use the letters I, V, X, L, C, D and M for 1, 5, 10, 50, 100, 500 and 1,000. A smaller letter before a larger one is subtracted, so IV is 4.'],
    ['fact-absolute-zero', 'Absolute zero', 'facts', 'what is absolute zero; coldest possible temperature; lowest possible temperature', 'Absolute zero is the lowest possible temperature, 0 kelvin, which is −273.15 °C.'],
    ['fact-speed-of-sound', 'Speed of sound', 'facts', 'how fast is sound; what is the speed of sound; does sound travel faster in water', 'The speed of sound in dry air at 20 °C is about 343 metres per second, or 1,235 km/h. Sound travels faster in water and faster still in solids.'],
    ['fact-newton-s-laws-of-motion', 'Newton\'s laws of motion', 'facts', 'what are newton\'s laws; what is newton\'s first law; what is newton\'s third law', 'Newton\'s laws of motion say that a body keeps still or moves steadily unless a force acts on it, that force equals mass times acceleration, and that every action has an equal and opposite reaction.'],
    ['fact-photon', 'Photon', 'facts', 'what is a photon; do photons have mass; what is light made of', 'A photon is an elementary particle that is a quantum of light. It has no mass and always moves at the speed of light in a vacuum.'],
    ['fact-higgs-boson', 'Higgs boson', 'facts', 'what is the higgs boson; when was the higgs boson discovered; what is the god particle', 'The Higgs boson is an elementary particle produced by the Higgs field, which gives other particles mass. It was discovered in 2012 at the Large Hadron Collider at CERN.'],
    ['fact-large-hadron-collider', 'Large Hadron Collider', 'facts', 'what is the large hadron collider; where is the large hadron collider; what does cern do', 'The Large Hadron Collider is the world\'s largest and highest-energy particle accelerator. CERN built it in a tunnel 27 kilometres around, beneath the French–Swiss border near Geneva.'],
    ['fact-nuclear-fission', 'Nuclear fission', 'facts', 'what is nuclear fission; how does nuclear power work; difference between fission and fusion', 'Nuclear fission is a reaction in which the nucleus of an atom splits into smaller nuclei and releases a very large amount of energy. It powers nuclear reactors and atomic bombs.'],
    ['fact-half-life', 'Half-life', 'facts', 'what is half life; how does radioactive half life work', 'Half-life is the time it takes for a quantity to fall to half of its starting value. It is used most for the radioactive decay of atoms.'],
    ['fact-radiocarbon-dating', 'Radiocarbon dating', 'facts', 'how does carbon dating work; who invented carbon dating; what is carbon dating', 'Radiocarbon dating finds the age of an object with organic material by measuring its carbon-14. Willard Libby developed it in the late 1940s.'],
    ['fact-rainbow', 'Rainbow', 'facts', 'what causes a rainbow; what are the colours of the rainbow; how is a rainbow formed', 'A rainbow is caused by the refraction, reflection and dispersion of light in water droplets. Its colours are red, orange, yellow, green, blue, indigo and violet.'],
    ['fact-rayleigh-scattering', 'Rayleigh scattering', 'facts', 'why is the sky blue; why is the sunset red; what is rayleigh scattering', 'The sky is blue because of Rayleigh scattering: the air scatters blue light, with its shorter wavelength, more than red light. At sunset the light crosses more air, so mostly reds and oranges are left.'],
    ['fact-lightning', 'Lightning', 'facts', 'what causes lightning; what causes thunder; how hot is lightning', 'Lightning is an electric discharge between areas of opposite charge in clouds or between a cloud and the ground. It heats the air so fast that it makes a shock wave heard as thunder.'],
    ['fact-tornado', 'Tornado', 'facts', 'what is a tornado; how do tornadoes form; what scale measures tornadoes', 'A tornado is a violently rotating column of air that touches both the Earth\'s surface and a cumulonimbus cloud. Its strength is rated on the Enhanced Fujita scale.'],
    ['fact-tropical-cyclone', 'Tropical cyclone', 'facts', 'difference between a hurricane and a cyclone; what is a cyclone; what is a hurricane', 'A tropical cyclone is a rotating storm system with a low-pressure centre that forms over warm tropical seas. It is called a hurricane in the Atlantic, a typhoon in the north-west Pacific and a cyclone around Australia.'],
    ['fact-diamond', 'Diamond', 'facts', 'what are diamonds made of; hardest natural material; how are diamonds formed', 'Diamond is a solid form of carbon with its atoms arranged in a crystal structure. It has the highest hardness of any natural material, 10 on the Mohs scale.'],
    ['fact-rust', 'Rust', 'facts', 'what is rust made of; why does metal rust; how does rust form', 'Rust is an iron oxide formed when iron reacts with oxygen in the presence of water or moist air.'],
    ['fact-electric-battery', 'Electric battery', 'facts', 'who invented the battery; how does a battery work', 'A battery turns chemical energy into electricity. Alessandro Volta described the first one, the voltaic pile, in 1800.'],
    ['fact-light-emitting-diode', 'Light-emitting diode', 'facts', 'what does led stand for; how does an led work', 'A light-emitting diode, or LED, is a semiconductor device that gives off light when current flows through it.'],
    ['fact-refrigerator', 'Refrigerator', 'facts', 'how does a fridge work; what temperature should a fridge be', 'A refrigerator moves heat from its insulated inside to the room around it with a heat pump. A good fridge temperature is 3 to 5 °C.'],
    ['fact-microwave-oven', 'Microwave oven', 'facts', 'how does a microwave work; who invented the microwave', 'A microwave oven heats food with microwaves that make polar molecules such as water rotate. The American engineer Percy Spencer invented it after the Second World War.'],
    ['fact-penicillin', 'Penicillin', 'facts', 'what is penicillin; what is penicillin made from', 'Penicillins are a group of antibiotics first obtained from Penicillium moulds. Alexander Fleming discovered penicillin in 1928.'],
    ['fact-aspirin', 'Aspirin', 'facts', 'what is aspirin made of; who invented aspirin; what does aspirin do', 'Aspirin is a drug used to reduce pain, fever and inflammation and to prevent blood clots. Its chemical name is acetylsalicylic acid, and Bayer gave it the name aspirin in 1899.'],
    ['fact-leap-year', 'Leap year', 'facts', 'why do we have leap years; how often is a leap year; was 1900 a leap year; what is a leap year', 'A leap year has an extra day, 29 February, to keep the calendar in step with the seasons. Years that divide by 4 are leap years, except century years that do not divide by 400, so 2000 was one and 1900 was not.'],
    ['fact-gregorian-calendar', 'Gregorian calendar', 'facts', 'who invented the calendar we use; when was the gregorian calendar introduced; difference between the julian and gregorian calendar', 'The Gregorian calendar is the calendar used in most of the world. Pope Gregory XIII introduced it in October 1582 to replace the Julian calendar.'],
    ['fact-daylight-saving-time', 'Daylight saving time', 'facts', 'what is daylight saving time; why do we have daylight saving; does queensland have daylight saving', 'Daylight saving time is the practice of moving clocks forward, usually by one hour, during the warmer months so that darkness falls later. Queensland does not use it.'],
    ['fact-esperanto', 'Esperanto', 'facts', 'what is esperanto; who invented esperanto', 'Esperanto is the world\'s most widely spoken constructed language. L. L. Zamenhof created it in 1887.'],
    ['fact-english-language', 'English language', 'facts', 'where does english come from; most spoken language in the world', 'English is a West Germanic language that began in early medieval England. It is the most spoken language in the world, counting people who speak it as a second language.'],
    ['fact-mandarin-chinese', 'Mandarin Chinese', 'facts', 'language with the most native speakers; what is mandarin', 'Mandarin is a group of Chinese dialects spoken across most of northern and south-western China. It is the language with the most native speakers in the world.'],
    ['fact-latin', 'Latin', 'facts', 'which languages come from latin; what are the romance languages; is latin a dead language', 'Latin is a classical language of the Italic branch of the Indo-European languages, first spoken around Rome. French, Spanish, Italian, Portuguese and Romanian developed from it.'],
    ['fact-cyrillic-script', 'Cyrillic script', 'facts', 'who invented the cyrillic alphabet; what languages use cyrillic; what is cyrillic', 'The Cyrillic script is a writing system used for Russian, Bulgarian, Serbian, Ukrainian and other languages. It was developed in the 9th century in the First Bulgarian Empire and is named after Saint Cyril.'],
    ['fact-braille', 'Braille', 'facts', 'who invented braille; what is braille; when was braille invented', 'Braille is a tactile writing system used by people who are blind or have low vision. Louis Braille developed it in 1824 in France.'],
    ['fact-morse-code', 'Morse code', 'facts', 'who invented morse code; what is sos in morse code; what is morse code', 'Morse code is a way of encoding text as sequences of dots and dashes. It is named after Samuel Morse, one of the developers of the telegraph, and SOS is three dots, three dashes, three dots.'],
    ['fact-united-nations-security-council', 'United Nations Security Council', 'facts', 'who are the permanent members of the un security council; which countries have a veto at the un', 'The United Nations Security Council has fifteen members. Five are permanent and can veto resolutions: China, France, Russia, the United Kingdom and the United States.'],
    ['fact-bill-law', 'Bill (law)', 'facts', 'what is a bill in parliament; how does a bill become a law', 'A bill is a proposal for a new law or a change to a law. It becomes law once the legislature passes it and, in most cases, the executive approves it.']
  ].map((r) => ({ id: r[0], q: r[3].split('; '), a: r[4], tags: [r[2]], src: ['https://en.wikipedia.org/wiki/' + encodeURIComponent(r[1].replace(/ /g, '_'))] }));

  /* ---- end of 7.2 facts ---- */
  window.ARCHIVER_KB = {
    version: '7.2',
    generated: '2026-12-27',
    cards: [...WW2, ...FIGURES, ...TECH, ...GENERAL, ...WORDS, ...SCIENCE, ...WORLD, ...LANGUAGE, ...EVERYDAY, ...MORE, ...MORE24, ...HIST25, ...LIGHT, ...OFFLINE31, ...MORE34, ...MORE43, ...SOPRANOS, ...MORE53, ...MORE55, ...FACTS72],
    note: 'Grounded offline corpus. Charges are not convictions; contested history is not a "side".'
  };
})();
