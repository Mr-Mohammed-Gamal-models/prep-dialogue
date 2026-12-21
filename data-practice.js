/* تدريبات الحوار — من مذكرة الحوار، مقسّمة على الصفوف حسب الصعوبة */
const PRACTICE = {

1: [
 {id:"p1-1", title:"الرأي", clue:"السؤال بـ What do you…؟ والإجابة فيها I think. الفراغ فعل الرأي.",
  turns:[["Amany","What do you ___1___ of city streets?"],["Amal","I think they are too busy."]],
  ans:{"1":["think"]}},

 {id:"p1-2", title:"البحث عن حاجة", clue:"السؤال What are you looking for؟ الفراغ بياخد نفس الفعل بتاع السؤال.",
  turns:[["Noura","What are you looking for?"],["Nehad","I'm ___1___ for some pictures of my party on the internet."]],
  ans:{"1":["looking","searching"]}},

 {id:"p1-3", title:"الماضي المستمر", clue:"السؤال بـ What were you doing؟ الإجابة بتبدأ بـ I was + فعل + ing.",
  turns:[["Ahmed","What were you doing yesterday evening?"],["Shady","I ___1___ watching the national team on TV."]],
  ans:{"1":["was"]}},

 {id:"p1-4", title:"المكان", clue:"الإجابة It's next to the post office = مكان. يبقى السؤال بأداة المكان.",
  turns:[["Noha","___1___ is the library, please?"],["Shadia","It's next to the post office."]],
  ans:{"1":["where"]}},

 {id:"p1-5", title:"الطلب المؤدب", clue:"would like = عايز. نفس الفعل موجود في السؤال.",
  turns:[["Mother","What would you like to have for lunch?"],["Omar","I would ___1___ to have some fish and rice."]],
  ans:{"1":["like"]}},

 {id:"p1-6", title:"السبب", clue:"الإجابة فيها because = سبب. يبقى الأداة Why.",
  turns:[["Teacher","___1___ are you late, Nada?"],["Nada","I'm late because I missed the bus."]],
  ans:{"1":["why"]}},

 {id:"p1-7", title:"الفعل المساعد", clue:"He builds… فيه s. الفعل الأساسي بعد الفعل المساعد بيرجع مصدر.",
  turns:[["Nabil","What ___1___ an engineer do?"],["Hany","He builds new bridges and dams."]],
  ans:{"1":["does"]}},

 {id:"p1-8", title:"نفس الكلمة في السطر اللي بعده", clue:"الإجابة فيها The post office. الفراغ نفس المكان.",
  turns:[["Ali","Excuse me, where is the ___1___?"],["Samy","The post office is opposite the library."]],
  ans:{"1":["post office"]}},

 {id:"p1-9", title:"سؤال Yes / No", clue:"الإجابة Yes, he likes… يبقى السؤال بيبدأ بـ Does.",
  turns:[["Mona","___1___ your brother like flowers?"],["Soha","Yes, he likes flowers very much."]],
  ans:{"1":["does"]}},

 {id:"p1-10", title:"الفعل المساعد do", clue:"you want — من غير s، ومفيش فعل مساعد تاني. يبقى do.",
  turns:[["Waiter","What ___1___ you want to eat?"],["You","I want some sandwiches."]],
  ans:{"1":["do"]}},

 {id:"p1-11", title:"الموافقة على اقتراح", clue:"قبله Let's = اقتراح. الإجابة موافقة: … idea.",
  turns:[["Tourist","Let's take some pictures."],["Ali","___1___ idea."]],
  ans:{"1":["good","great","nice"]}},

 {id:"p1-12", title:"الطقس", clue:"الإجابة It's cold and windy = الجو. السؤال What is the … like today?",
  turns:[["Ali","What is the ___1___ like today?"],["Sami","It's cold and windy."]],
  ans:{"1":["weather"]}},

 {id:"p1-13", title:"الاقتراح بـ should", clue:"الإجابة فيها We should clean our school. الفراغ نفس الفعل.",
  turns:[["Leila","Do you think we should ___1___ our school?"],["Amal","I agree with you. We should clean our school every day."]],
  ans:{"1":["clean"]}},

 {id:"p1-14", title:"الوظيفة", clue:"He helps patients = دكتور. السؤال What does a … do?",
  turns:[["Ramy","What does a ___1___ do?"],["Hady","He helps patients."]],
  ans:{"1":["doctor","physician"]}},

 {id:"p1-15", title:"حوار كامل: في المطبخ", clue:"خد بالك من اللي قبل كل فراغ: سؤال ولا إجابة، وإيه نوعه.",
  turns:[["Mother","Where are you, Dalia?"],["Dalia","___1___, mum."],["Mother","In the kitchen! What are you ___2___?"],["Dalia","I'm ___3___."],["Mother","Why?"],["Dalia","___4___ I'm hungry."],["Mother","___5___ I have lunch with you?"],["Dalia","Of course, mum."]],
  ans:{"1":["I'm in the kitchen","I am in the kitchen","in the kitchen"],"2":["doing"],"3":["making a sandwich","cooking","making lunch","cooking lunch"],"4":["because"],"5":["can","shall","may"]}},

 {id:"p1-16", title:"حوار كامل: إزاي حالك ووظيفة أبوك", clue:"أول فراغ بعده I'm fine, thanks. وآخر فراغ قبله سؤال Yes/No.",
  turns:[["Noha","___1___ you, Soha?"],["Sally","I'm fine, thanks."],["Noha","What's your ___2___?"],["Sally","My father ___3___."],["Noha","___4___ he work?"],["Sally","He works in a hospital."],["Noha","___5___ like your father?"],["Sally","Yes, I like him because he is very kind."]],
  ans:{"1":["how are"],"2":["father's job","fathers job","father job"],"3":["is a doctor","works in a hospital","is a nurse"],"4":["where does"],"5":["do you"]}}
],

2: [
 {id:"p2-1", title:"القدرة", clue:"الإجابة Yes, I can. يبقى السؤال بيبدأ بـ Can.",
  turns:[["Tourist","___1___ you speak English?"],["Ola","Yes, I can."]],
  ans:{"1":["can"]}},

 {id:"p2-2", title:"الشراء", clue:"الإجابة I can buy it. الفراغ نفس الفعل بعد can (مصدر).",
  turns:[["Salma","Where can you ___1___ vegetables?"],["Rana","I can buy it at the supermarket."]],
  ans:{"1":["buy","get"]}},

 {id:"p2-3", title:"اللعبة", clue:"الإجابة Yes, I can play tennis. الفراغ اسم اللعبة.",
  turns:[["Soha","Can you play ___1___?"],["Samira","Yes, I can play tennis."]],
  ans:{"1":["tennis","football","chess"]}},

 {id:"p2-4", title:"الفعل الأساسي بعد does", clue:"What does … …? الفعل بيرجع مصدر. الإجابة designs.",
  turns:[["Maha","What does an architect ___1___?"],["Nawal","He designs buildings."]],
  ans:{"1":["do"]}},

 {id:"p2-5", title:"إجابة من كلمتين", clue:"السؤال What are you doing؟ والإجابة ناقصة فاعل + فعل مساعد. مطلوب كلمتين.",
  turns:[["Yasmin","What are you doing?"],["Walaa","___1___ doing my homework."]],
  ans:{"1":["I am","I'm","im"]}},

 {id:"p2-6", title:"الماضي المستمر", clue:"السؤال عن الماضي (at nine o'clock last night) والإجابة I was. ناقص الفاعل والفعل المساعد.",
  turns:[["Sherif","What ___1___ doing at nine o'clock last night?"],["Nabil","I was having dinner."]],
  ans:{"1":["were you"]}},

 {id:"p2-7", title:"الميلاد", clue:"الإجابة I was born on January 22nd = تاريخ. الأداة + الفعل المساعد.",
  turns:[["Reham","___1___ you born?"],["Mahitab","I was born on January 22nd, 1998."]],
  ans:{"1":["when were"]}},

 {id:"p2-8", title:"الهواية المفضلة", clue:"الإجابة My favourite sport is football. الفراغ ملكية + صفة.",
  turns:[["Shimaa","What is ___1___ sport?"],["Asmaa","My favourite sport is football."]],
  ans:{"1":["your favourite","your favorite"]}},

 {id:"p2-9", title:"الساعة", clue:"الإجابة It's half past ten = وقت بالساعة. مش When (ده لتاريخ).",
  turns:[["Fady","___1___ is it now?"],["Taha","It's half past ten."]],
  ans:{"1":["what time"]}},

 {id:"p2-10", title:"الاختيار بين اتنين", clue:"فيه or = سؤال تخيير. الأداة Which + فعل مساعد.",
  turns:[["Sherif","___1___ faster a train or a taxi?"],["Magdy","A train is faster than a taxi."]],
  ans:{"1":["which is"]}},

 {id:"p2-11", title:"مكان الميلاد", clue:"الإجابة I was born in Giza. السؤال Where were …؟",
  turns:[["Nancy","Where were ___1___?"],["Dooa","I was born in Giza."]],
  ans:{"1":["you born"]}},

 {id:"p2-12", title:"اقتراح", clue:"الإجابة Great idea = موافقة على اقتراح. الأداة How about / What about + ing.",
  turns:[["Seif","___1___ going to the cinema?"],["Reda","Great idea."]],
  ans:{"1":["how about","what about"]}},

 {id:"p2-13", title:"السؤال عن الطريق", clue:"الإجابة Go along this street… = إرشادات طريق. السؤال إزاي أوصل.",
  turns:[["Nabil","___1___ the library?"],["You","Go along this street. It is on the right."]],
  ans:{"1":["how can I get to","how do I get to","where is"]}},

 {id:"p2-14", title:"الاسم والتهجئة", clue:"الفراغ الأول بعد Hello قبل your name، والفراغ التاني قبل you spell it.",
  turns:[["Samy","Hello, ___1___ your name?"],["Ali","It's Sultan."],["Samy","___2___ you spell it?"],["Ali","S.U.L.T.A.N"]],
  ans:{"1":["what's","what is"],"2":["can","how do","could"]}},

 {id:"p2-15", title:"حوار كامل: في السكرتارية", clue:"كل فراغ قبله سؤال — يعني الفراغ إجابة، إلا الفراغ الأخير قبله إجابة.",
  turns:[["Secretary","What's your name, please?"],["Visitor","___1___ is Anas."],["Secretary","What's ___2___?"],["Visitor","It's 21 Ramses St, Abbassiya."],["Secretary","And ___3___ you born?"],["Visitor","I was ___4___ March 1964."],["Secretary","___5___ your phone number?"],["Visitor","It's 0017080."]],
  ans:{"1":["my name"],"2":["your address"],"3":["when were"],"4":["born in"],"5":["what's","what is"]}},

 {id:"p2-16", title:"حوار كامل: موبايل جديد", clue:"حوار Yes/No، وبعده سؤال مكان، وبعده سؤال سعر.",
  turns:[["Nada","Have you got a mobile phone?"],["Hana","___1___"],["Nada","___2___ buy it?"],["Hana","___3___ the market."],["Nada","___4___ did you pay for it?"],["Hana","1500 pounds."]],
  ans:{"1":["yes, I have","yes I have"],"2":["where did you"],"3":["from","in"],"4":["how much"]}},

 {id:"p2-17", title:"حوار كامل: الهواية", clue:"أول فراغ إجابة عن الهواية، والتاني سؤال عن الوقت، والخامس سؤال عن السبب.",
  turns:[["Yara","What is your favourite hobby, Yasmin?"],["Yasmin","___1___"],["Yara","Wonderful! ___2___?"],["Yasmin","I play chess on Fridays. What about you?"],["Yara","___3___"],["Yasmin","What kind of books do you like reading?"],["Yara","___4___"],["Yasmin","___5___?"],["Yara","I like them because they are exciting."]],
  ans:{"1":["I like playing chess","my favourite hobby is playing chess","playing chess"],"2":["when do you play it","when do you play chess","when do you play"],"3":["I like reading books","I like reading","my favourite hobby is reading"],"4":["I like adventure books","adventure books","I like exciting books"],"5":["why do you like them","why do you like it"]}},

 {id:"p2-18", title:"حوار كامل: صاحبة جديدة", clue:"دينا بتعرّف مية بـ نها. الفراغات كلها عن القراءة والكتاب المفضل.",
  turns:[["Dina","Hi, Maya, This is my friend Noha."],["Maya","Hi, Noha. What do you have?"],["Noha","A book. ___1___"],["Maya","___2___?"],["Noha","Naguib Mahfouz is my favourite writer. ___3___, too?"],["Maya","Yes, I like reading."],["Noha","What's your favourite book?"],["Maya","___4___"],["Noha","The Days! Is it interesting?"],["Maya","___5___"]],
  ans:{"1":["I like reading","I like reading very much","I love reading"],"2":["who is your favourite writer","who's your favourite writer"],"3":["do you like reading"],"4":["the days","my favourite book is the days","it's the days"],"5":["yes, it is","yes it is","yes, it is very interesting"]}},

 {id:"p2-19", title:"حوار كامل: المادة المفضلة", clue:"آخر فراغ إجابة عن How do you go to school? — يعني وسيلة مواصلات.",
  turns:[["Marwa","What is your favourite subject?"],["Nada","___1___. I like studying it very much."],["Marwa","___2___?"],["Nada","My English teacher is called Mr Ali."],["Marwa","Is he a good teacher?"],["Nada","___3___"],["Marwa","___4___?"],["Nada","He is 40 years old."],["Marwa","How do you go to school?"],["Nada","___5___"]],
  ans:{"1":["my favourite subject is English","English","my favourite subject is english"],"2":["what is your English teacher called","what's your teacher called","who is your English teacher"],"3":["yes, he is","yes he is","yes, he is a good teacher"],"4":["how old is he"],"5":["I go to school by bus","by bus"]}},

 {id:"p2-20", title:"حوار كامل: رحلة الأقصر", clue:"حوار ماضي: Did you…؟ وبعده سؤال عن وسيلة السفر، وبعده مكان الإقامة.",
  turns:[["Salem","Did you visit Luxor?"],["Tarek","___1___"],["Salem","___2___?"],["Tarek","I went there by train."],["Salem","How much is the ticket?"],["Tarek","___3___"],["Salem","150 pounds! ___4___?"],["Tarek","I stayed in a nice hotel."],["Salem","Have a nice time."],["Tarek","___5___"]],
  ans:{"1":["yes, I did","yes I did"],"2":["how did you go there","how did you go","how did you travel"],"3":["it is 150 pounds","it's 150 pounds","150 pounds"],"4":["where did you stay"],"5":["thank you","thanks"]}}
],

3: [
 {id:"p3-1", title:"المكان القريب", clue:"السؤال Where is the school؟ والإجابة ناقصة مكان. جملة كاملة أو مكان قصير.",
  turns:[["Ahmed","Where is the school?"],["Yara","The school is ___1___."]],
  ans:{"1":["near here","over there","next to the post office","near my house"]}},

 {id:"p3-2", title:"الوقت", clue:"الإجابة at seven o'clock = وقت. أداة الوقت + فعل مساعد.",
  turns:[["Nadeen","___1___ you go to school?"],["Alaa","I go to school at seven o'clock."]],
  ans:{"1":["when do"]}},

 {id:"p3-3", title:"السعر", clue:"الإجابة thirty five pounds = فلوس. الأداة اللي بتسأل عن السعر.",
  turns:[["Fatma","___1___ is that, please?"],["Huda","It's thirty five pounds."]],
  ans:{"1":["how much"]}},

 {id:"p3-4", title:"الاسم", clue:"What is your sister called؟ الإجابة بتبدأ بالفاعل + is called.",
  turns:[["Wael","What is your sister called?"],["You","She ___1___ Huda."]],
  ans:{"1":["is called","is named"]}},

 {id:"p3-5", title:"الماضي المستمر + when", clue:"الإجابة I was studying when you phoned yesterday. الفراغ فيه الفاعل والفعل بعد when.",
  turns:[["Azza","What were you doing when ___1___ you yesterday?"],["You","I was studying when you phoned yesterday."]],
  ans:{"1":["I phoned"]}},

 {id:"p3-6", title:"الكمية", clue:"الإجابة I … about 3 litres … water. فعل الاستخدام + حرف الجر بتاع الكمية.",
  turns:[["Ali","How much water do you use every day?"],["Eman","I ___1___ about 3 litres ___2___ water."]],
  ans:{"1":["use","drink"],"2":["of"]}},

 {id:"p3-7", title:"المادة المصنوع منها", clue:"الإجابة It's made of leather. الفراغ بيكمل made.",
  turns:[["Akram","What is this bag ___1___?"],["Adel","It's made of leather."]],
  ans:{"1":["made of","made from"]}},

 {id:"p3-8", title:"الاختيار", clue:"الإجابة I … best. محتاجة المادة اللي بيفضلها.",
  turns:[["Yasser","Which subject do you prefer best?"],["Ashraf","I ___1___ best."]],
  ans:{"1":["like English","like science","like maths","like Arabic"]}},

 {id:"p3-9", title:"السبب", clue:"السؤال Why…؟ والإجابة ناقصة أداة السبب + فاعل.",
  turns:[["Reda","Why is the computer important?"],["Sherif","___1___ use it to surf the internet."]],
  ans:{"1":["because I","because we"]}},

 {id:"p3-10", title:"العيش في الريف", clue:"الإجابة I like living there… الفراغ بعد Why do you فيه الفعل.",
  turns:[["Zeinab","Why do you ___1___ in the country?"],["Seham","I like living there as it's very quiet."]],
  ans:{"1":["like living","like to live"]}},

 {id:"p3-11", title:"السبب + المفعول", clue:"الإجابة Because we use it to drink = عن حاجة بتتشرب. فراغين.",
  turns:[["Teacher","___1___ is ___2___ important?"],["Student","Because we use it to drink."]],
  ans:{"1":["why"],"2":["water"]}},

 {id:"p3-12", title:"الشكوى", clue:"الإجابة I have a headache. السؤال What's wrong with you؟",
  turns:[["Omar","___1___ wrong with you?"],["Samir","I have a headache."]],
  ans:{"1":["what's","what is"]}},

 {id:"p3-13", title:"وقت الفراغ", clue:"الإجابة I like painting in my free time. السؤال محتاج أداة + فعل مساعد.",
  turns:[["Soha","___1___ you like doing in your free time?"],["Hala","I like painting in my free time."]],
  ans:{"1":["what do"]}},

 {id:"p3-14", title:"بلد الصناعة", clue:"الإجابة This car is made in Japan. الفراغ فيه الاسم + made.",
  turns:[["Hassan","Where is this ___1___?"],["Karim","This car is made in Japan."]],
  ans:{"1":["car made"]}},

 {id:"p3-15", title:"حوار كامل: في حديقة الحيوان", clue:"حوار ماضي كله. راجع كل فراغ: سؤال ولا إجابة؟",
  turns:[["Ahmed","I phoned you yesterday but nobody answered."],["Khaled","Yes, we were all ___1___"],["Ahmed","What did you see there?"],["Khaled","We saw different animals."],["Ahmed","Did ___2___ the lion?"],["Khaled","Yes, I did. I was very scared when I saw it."],["Ahmed","What else did you see?"],["Khaled","We saw the giraffe. ___3___ a very long neck."],["Ahmed","___4___ a good day?"],["Khaled","Yes, it was very good. We decided to go ___5___"]],
  ans:{"1":["at the zoo","in the zoo","to the zoo"],"2":["you see","you see"],"3":["it has","it has got","the giraffe has"],"4":["did you have"],"5":["there again","again"]}},

 {id:"p3-16", title:"حوار كامل: بلاي ستيشن أونلاين", clue:"بيسأل عن الشطرنج أونلاين وصاحبه جون. خد بالك من Who و Yes/No.",
  turns:[["Basel","What are you doing, Wael?"],["Wael","___1___ online."],["Basel","Who are you playing with?"],["Wael","___2___"],["Basel","John! ___3___?"],["Wael","He is my English friend."],["Basel","Do you always play chess with him?"],["Wael","___4___. I have many friends online."],["Basel","___5___?"],["Wael","Yes, we always chat on facebook."]],
  ans:{"1":["I'm playing chess","I am playing chess","playing chess"],"2":["with John","I'm playing with John"],"3":["who is John","who's John"],"4":["no, I don't","no I don't"],"5":["do you always chat on facebook","do you chat on facebook","do you always chat"]}},

 {id:"p3-17", title:"حوار كامل: المادة والمدرس", clue:"آخر فراغ بعده Can we study together؟",
  turns:[["Manar","What is your favourite subject?"],["Nada","___1___"],["Manar","___2___?"],["Nada","Mr. Ayman."],["Manar","___3___?"],["Nada","We have got English on Monday and Thursday."],["Manar","Is English easy for you?"],["Nada","___4___"],["Manar","Can we study together?"],["Nada","___5___"]],
  ans:{"1":["my favourite subject is English","English"],"2":["who is your English teacher","who's your English teacher","what is your teacher's name"],"3":["when do you have English","when do you have it"],"4":["yes, it is","yes it is","yes, it is easy for me"],"5":["yes, we can","of course","yes, of course"]}},

 {id:"p3-18", title:"حوار كامل: رايحة فين؟", clue:"هدى بترد على Where are you going؟ وواحدة بتسأل عن فريق الكورة.",
  turns:[["Hoda","Hello, Hana. Where are you going?"],["Hana","Hi, Hoda. ___1___"],["Hoda","___2___?"],["Hana","To read a story. What about you?"],["Hoda","___3___"],["Hana","Why?"],["Hoda","To play a football match."],["Hana","___4___?"],["Hoda","Yes, I am in the school football team."],["Hana","I wish you good luck."],["Hoda","___5___"]],
  ans:{"1":["I'm going to the library","I am going to the library"],"2":["why are you going there","why"],"3":["I'm going to the playground","I am going to play football","I'm going to play football"],"4":["are you in the school football team","are you in the football team"],"5":["thank you","thanks"]}},

 {id:"p3-19", title:"حوار كامل: الرياضة المفضلة", clue:"تنس، وفي النادي، ومرتين في الأسبوع، ومع صاحبتها شهد.",
  turns:[["Abdu","What's your favourite sport, Asmaa?"],["Asmaa","___1___"],["Abdu","Tennis! ___2___?"],["Asmaa","In the club."],["Abdu","How often do you play it?"],["Asmaa","___3___"],["Abdu","___4___?"],["Asmaa","With my friend Shahd."],["Abdu","Can I come and play with you next time?"],["Asmaa","___5___. I'm sure you'll enjoy it."]],
  ans:{"1":["my favourite sport is tennis","tennis"],"2":["where do you play it","where do you play"],"3":["twice a week","three times a week","every day"],"4":["who do you play with"],"5":["yes, you can","of course","sure"]}},

 {id:"p3-20", title:"حوار كامل: إزاي بتروحي المدرسة", clue:"إجابة عن وسيلة المواصلات، وبعدها سبب التاكسي، وبعدها المدة.",
  turns:[["Samar","How do you go to school?"],["Aya","___1___. And you?"],["Samar","I usually go to school by taxi."],["Aya","___2___?"],["Samar","Because my school is far away."],["Aya","How long does it take to go to school?"],["Samar","___3___"],["Aya","Which is better to go to school in the car or in the taxi?"],["Samar","In the ___4___"],["Aya","Thanks, Samar."],["Samar","___5___"]],
  ans:{"1":["I go to school by bus","by bus"],"2":["why do you go by taxi","why do you go to school by taxi"],"3":["it takes about twenty minutes","it takes 20 minutes","about twenty minutes"],"4":["car"],"5":["you're welcome","not at all"]}},

 {id:"p3-21", kind:"build", title:"كوّن السؤال (١)", clue:"الجملة بتتكلم عن شخص (best friend). اسأل عن الشخص.",
  prompt:"Ibrahim is my best friend.", ans:{"1":["who is your best friend","who is your best friend?"]}},

 {id:"p3-22", kind:"build", title:"كوّن السؤال (٢)", clue:"studying at 5 = فعل + وقت. اسأل عن اللي كان بيعمله، أو عن الوقت.",
  prompt:"Sultan was studying his lessons at 5.", ans:{"1":["what was Sultan doing at 5","when was Sultan studying his lessons","what was sultan doing at five"]}},

 {id:"p3-23", kind:"build", title:"كوّن السؤال (٣)", clue:"eleven years old = عمر. الأداة How old.",
  prompt:"He is eleven years old.", ans:{"1":["how old is he","how old is he?"]}},

 {id:"p3-24", kind:"build", title:"كوّن السؤال (٤)", clue:"Cairo is the capital of Egypt. اسأل عن العاصمة.",
  prompt:"Cairo is the capital of Egypt.", ans:{"1":["what is the capital of Egypt","what is the capital of egypt?"]}},

 {id:"p3-25", kind:"build", title:"كوّن السؤال (٥)", clue:"الإجابة بتبدأ بـ No, he isn't. يبقى السؤال Yes/No بـ Is.",
  prompt:"No, he isn't. My father is a doctor.", ans:{"1":["is he a doctor","is he a doctor?"]}},

 {id:"p3-26", kind:"build", title:"كوّن السؤال (٦)", clue:"Twenty students = عدد. الأداة How many.",
  prompt:"Twenty students are in our class.", ans:{"1":["how many students are in your class","how many students are there in your class","how many students are in our class"]}},

 {id:"p3-27", kind:"build", title:"كوّن السؤال (٧)", clue:"Ahmed is a taxi driver = وظيفة. اسأل بـ What does … do؟",
  prompt:"Ahmed is a taxi driver.", ans:{"1":["what does Ahmed do","what is Ahmed's job","what does ahmed do?"]}},

 {id:"p3-28", kind:"build", title:"كوّن السؤال (٨)", clue:"five senses = عدد. الأداة How many + have got.",
  prompt:"I have got five senses.", ans:{"1":["how many senses have you got","how many senses do you have","how many senses have you got?"]}}
]
};
