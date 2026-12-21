/* تدريب زي الامتحان — اكتب السؤال كامل أو الإجابة كاملة (من ورقة Dialogues Practice Sheet) */
const PRACTICE_FULL = {

1: [
 {id:"f1-1", title:"سائح في مصر", clue:"الفراغ الأول سؤال عن البلد (Britain)، والتاني إجابة Yes/No، والتالت سؤال عن الحاجة اللي زارها.",
  types:{1:"q",2:"a",3:"q"},
  turns:[["Nabil","Welcome to Egypt. ___1___"],["Tourist","Thank you. I'm from Britain."],["Nabil","Is this your first visit to Egypt?"],["Tourist","___2___"],["Nabil","___3___"],["Tourist","I visited the Grand Egyptian Museum."]],
  ans:{
   1:["Where are you from?","Where do you come from?","Where are you from","Where do you come from"],
   2:["Yes, it is.","Yes, it is","Yes, it's my first visit.","Yes, this is my first visit."],
   3:["What did you visit?","Where did you go?","What did you do?","Which places did you visit?","What did you visit"]
  }},

 {id:"f1-2", title:"جاكيت جديد", clue:"الفراغ الأول إجابة على Is it new?، والتاني سؤال عن المكان (City Stars)، والتالت سؤال عن السعر (1000 pounds).",
  types:{1:"a",2:"q",3:"q"},
  turns:[["Ahmed","What a fantastic jacket. Is it new?"],["Eyad","___1___"],["Ahmed","___2___"],["Eyad","I bought it at City Stars."],["Ahmed","___3___"],["Eyad","It's 1000 pounds."]],
  ans:{
   1:["Yes, it is.","Yes, it is","Yes, it's new.","Yes, it is new."],
   2:["Where did you buy it?","Where did you buy it from?","Where did you buy it"],
   3:["How much is it?","How much did it cost?","How much is it","How much does it cost?"]
  }},

 {id:"f1-3", title:"الذهاب للسوق", clue:"الفراغ الأول إجابة على Do you like…?، والتاني إجابة عن الشخص اللي بتروح معاه، والتالت سؤال عن عدد المرات (once a week).",
  types:{1:"a",2:"a",3:"q"},
  turns:[["Dina","Do you like going shopping?"],["Sara","___1___"],["Dina","Who do you go shopping with?"],["Sara","___2___"],["Dina","___3___"],["Sara","We go shopping once a week."]],
  ans:{
   1:["Yes, I do.","Yes, I do","Yes, I love going shopping.","Yes, I like going shopping."],
   2:["I go shopping with my sister.","I go shopping with my mother.","I go with my friends.","I go shopping with my friends."],
   3:["How often do you go shopping?","How often do you go shopping"]
  }},

 {id:"f1-4", title:"ألعاب الفيديو", clue:"الفراغ الأول إجابة عن What are you doing?، والتاني سؤال Yes/No عن الألعاب، والتالت سؤال عن الوقت (an hour every day).",
  types:{1:"a",2:"q",3:"q"},
  turns:[["Hany","What are you doing?"],["Fady","___1___ I always do it after school."],["Hany","Me, too. ___2___"],["Fady","Yes, I love playing video games."],["Hany","___3___"],["Fady","I spend an hour every day playing online games."]],
  ans:{
   1:["I'm playing video games.","I am playing video games.","I'm playing a video game.","I'm playing online games."],
   2:["Do you like playing video games?","Do you like video games?","Do you like playing video games"],
   3:["How long do you spend playing online games?","How much time do you spend playing online games?","How long do you play online games?"]
  }}
],

2: [
 {id:"f2-1", title:"خان الخليلي", clue:"الفراغ الأول إجابة على Have you ever…?، والتاني سؤال عن السبب (To buy souvenirs)، والتالت إجابة على Do you like…?",
  types:{1:"a",2:"q",3:"a"},
  turns:[["Maria","Have you ever visited Khan Al Khalili?"],["Mona","___1___ It's famous for bazaars."],["Maria","___2___"],["Mona","To buy souvenirs."],["Maria","Do you like to visit it?"],["Mona","___3___"]],
  ans:{
   1:["Yes, I have.","Yes, I have","Yes, I've visited it.","Yes, I have visited it."],
   2:["Why do you visit it?","Why did you go there?","Why do you go there?","Why do you visit it"],
   3:["Yes, I do.","Yes, I do","Yes, I like to visit it.","Yes, I love it."]
  }},

 {id:"f2-2", title:"الوظيفة اللي في الحلم", clue:"الفراغ الأول إجابة عن الوظيفة، والتاني سؤال عن السبب (To help sick people)، والتالت إجابة عن المهارات المطلوبة.",
  types:{1:"a",2:"q",3:"a"},
  turns:[["Sally","What is your dream job?"],["Noha","___1___"],["Sally","___2___"],["Noha","To help sick people get better."],["Sally","What skills do doctors need?"],["Noha","___3___"]],
  ans:{
   1:["I want to be a doctor.","My dream job is a doctor.","I'd like to be a doctor.","I want to be a doctor"],
   2:["Why do you want to be a doctor?","Why do you want to be a doctor","Why do you like this job?"],
   3:["They need to be patient and kind.","They should be patient and kind.","Doctors need to be patient and kind.","They need to be clever and kind."]
  }},

 {id:"f2-3", title:"آخر ويك إند", clue:"الفراغ الأول إجابة عن How was…?، والتاني سؤال عن المكان (an art gallery)، والتالت سؤال عن الحاجة اللي استمتع بيها (the sculptures).",
  types:{1:"a",2:"q",3:"q"},
  turns:[["Omar","How was your last weekend?"],["Nada","___1___"],["Omar","___2___"],["Nada","I went to an art gallery in Zamalek."],["Omar","___3___"],["Nada","I enjoyed the sculptures."]],
  ans:{
   1:["It was great.","It was wonderful.","It was very good.","It was nice.","It was great"],
   2:["Where did you go?","Where did you go","Which place did you visit?"],
   3:["What did you enjoy?","What did you see?","What did you like most?","What did you enjoy"]
  }},

 {id:"f2-4", title:"كتاب عن الماء", clue:"الفراغ الأول سؤال عن اللي بيقراه، والتاني سؤال عن موضوع الكتاب، والتالت إجابة على Do our bodies have water…?",
  types:{1:"q",2:"q",3:"a"},
  turns:[["Seif","___1___"],["Ali","I'm reading a book about water."],["Seif","___2___"],["Ali","It contains facts about water."],["Seif","Do our bodies have water inside them?"],["Ali","___3___"]],
  ans:{
   1:["What are you reading?","What are you reading","What is that book?"],
   2:["What is it about?","What is it about","What does it talk about?"],
   3:["Yes, they do.","Yes, they do","Yes, our bodies have water inside them."]
  }}
],

3: [
 {id:"f3-1", title:"يوم في البحر", clue:"الفراغ الأول إجابة عن How was…?، والتاني سؤال عن اللي عمله (sandcastles)، والتالت سؤال Yes/No عن الجو (a sunny day).",
  types:{1:"a",2:"q",3:"q"},
  turns:[["Reem","How was your trip to the beach?"],["Rana","___1___"],["Reem","___2___"],["Rana","I built nice sandcastles."],["Reem","___3___"],["Rana","Yes, it was a sunny day."]],
  ans:{
   1:["It was great.","It was wonderful.","It was amazing.","It was fantastic.","It was great"],
   2:["What did you do there?","What did you do?","What did you build there?","What did you do there"],
   3:["Was it a sunny day?","Was the weather sunny?","Was it a sunny day"]
  }},

 {id:"f3-2", title:"الموبايل ووقت الشاشة", clue:"الفراغ الأول إجابة عن What are you doing…?، والتاني سؤال عن اللي المفروض يعمله، والتالت إجابة عن عدد الساعات.",
  types:{1:"a",2:"q",3:"a"},
  turns:[["Mother","What are you doing with your phone?"],["Sara","___1___"],["Mother","But too much screen time isn't good for you."],["Sara","___2___"],["Mother","You should reduce it."],["Sara","How much time should I use my phone?"],["Mother","___3___"]],
  ans:{
   1:["I'm playing a game.","I'm watching videos.","I'm chatting with my friends.","I am playing a game."],
   2:["What should I do?","What can I do?","What should I do","What do you advise me to do?"],
   3:["You should use it for an hour a day.","You should use it for two hours a day.","You should use it for only one hour a day.","You should use it for an hour."]
  }},

 {id:"f3-3", title:"جيل ألفا", clue:"الفراغ الأول سؤال عن سنة الميلاد (2010)، والتاني سؤال عن الاسم (digital natives)، والتالت إجابة على Why…?",
  types:{1:"q",2:"q",3:"a"},
  turns:[["Omar","___1___"],["Ahmed","I was born in 2010."],["Omar","So, you are from Gen Alpha."],["Ahmed","Sure."],["Omar","___2___"],["Ahmed","They are called digital natives."],["Omar","Why are they called digital natives?"],["Ahmed","___3___"]],
  ans:{
   1:["When were you born?","When were you born","What year were you born in?"],
   2:["What are they called?","What are they called","What is their name?"],
   3:["Because they grew up with technology.","Because they were born with the internet.","Because they use technology all the time.","Because they grew up with the internet."]
  }},

 {id:"f3-4", title:"دكتور زويل", clue:"الفراغ الأول سؤال عن مكان الميلاد (Damanhur)، والتاني سؤال عن السبب (he discovered the femtosecond)، والتالت إجابة على Did he get…?",
  types:{1:"q",2:"q",3:"a"},
  turns:[["Rana","___1___"],["Sama","Dr Zewail was born in Damanhur."],["Rana","___2___"],["Sama","Because he discovered the femtosecond."],["Rana","Did he get any important prizes?"],["Sama","___3___"]],
  ans:{
   1:["Where was Dr Zewail born?","Where was Dr Zewail born","Where was he born?"],
   2:["Why is he famous?","Why do you admire him?","Why is he important?","Why is he famous"],
   3:["Yes, he did.","Yes, he did","Yes, he got the Nobel Prize.","Yes, he got many important prizes."]
  }}
]
};
