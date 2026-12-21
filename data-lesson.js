/* درس سؤال الـ Dialogue — من مذكرة الحوار (Mr. Mohammed Gamal) */
const LESSON = [
{
  n: 1, kicker: "الخطوة ١",
  title: "اقرأ الحوار الأول… كله",
  html: `
  <p class="lead">أول خطأ بيوقّع الطلبة: يبدأ يكتب في أول فراغ وهو لسه مش فاهم الحوار بيتكلم عن إيه.</p>
  <div class="box blue">
    <h4>اعمل إيه بالظبط؟</h4>
    <ul>
      <li>اقرأ من أول سطر لآخر سطر، مرة واحدة، من غير ما توقف عند الفراغات.</li>
      <li>حدّد ٣ حاجات: <b>مين</b> بيتكلم؟ <b>فين</b>؟ و<b>الموضوع</b> عن إيه؟</li>
      <li>بعد كده ارجع للفراغات واحد واحد.</li>
    </ul>
  </div>
  <div class="box">
    <h4>مثال</h4>
    <div class="ex"><span class="tag">السطر ١</span><span class="q en">Where is the library, please?</span></div>
    <div class="ex"><span class="tag">السطر ٢</span><span class="a en">It's next to the post office.</span></div>
    <p class="muted" style="margin-top:8px">من غير ما تقرا: الكلام عن <b>المكتبة</b> و<b>المكان</b>. أي فراغ هنا لازم يكون مكان، مش وقت ولا سعر.</p>
  </div>
  <div class="box amber">
    <h4>خلّي بالك</h4>
    <p>الحوار في الامتحان دايمًا موضوع واحد بسيط: المكتبة، السوق، الدكتور، الرحلة، الهواية، المدرسة. أول ما تعرف الموضوع، نص الإجابات بتبان.</p>
  </div>`
},
{
  n: 2, kicker: "الخطوة ٢",
  title: "الفراغ ده سؤال ولا إجابة؟",
  html: `
  <p class="lead">كل فراغ في الحوار يا إما <b>سؤال</b> ناقص، يا إما <b>إجابة</b> ناقصة. السطر اللي قبله واللي بعده هو اللي بيقولك.</p>
  <div class="box green">
    <h4>القاعدة</h4>
    <ul>
      <li>اللي قبله <b>سؤال</b> ← الفراغ <b>إجابة</b>.</li>
      <li>اللي بعده <b>إجابة</b> ← الفراغ <b>سؤال</b>.</li>
      <li>اللي قبله <b>سؤال</b> واللي بعده <b>إجابة</b> ← إنت في النص، خد بالك من الاتنين.</li>
    </ul>
  </div>
  <div class="box">
    <h4>إزاي تعرف إن اللي قبله سؤال؟</h4>
    <div class="ex"><span class="tag">علامة ١</span><span class="a en">علامة الاستفهام ( ? ) في آخر السطر.</span></div>
    <div class="ex"><span class="tag">علامة ٢</span><span class="a en">بيبدأ بأداة استفهام: <b class="en">Where / What / When / Why / Who / How</b>.</span></div>
    <div class="ex"><span class="tag">علامة ٣</span><span class="a en">بيبدأ بفعل مساعد: <b class="en">Do / Does / Did / Is / Are / Can / Have</b>.</span></div>
  </div>
  <div class="box amber">
    <h4>حيلة سريعة</h4>
    <p>لو السطر اللي جنب الفراغ <b>قصير جدًا</b> (كلمة أو اتنين) زي <span class="en">Yes, I do.</span> أو <span class="en">In Cairo.</span> — يبقى هو <b>الإجابة</b>، والفراغ <b>سؤال</b>.</p>
  </div>
  <div class="box green">
    <h4>مهم: في الامتحان بتكتب الجملة كاملة</h4>
    <p>سؤال الحوار في الامتحان مش تكملة بكلمة واحدة. الفراغ بيتكتب فيه <b>السؤال كامل</b> (بالفعل المساعد وعلامة الاستفهام)، أو <b>الإجابة كاملة</b> (بالفاعل والفعل والتكملة).</p>
    <div class="ex"><span class="tag">صح</span><span class="a en">Where did you buy it?</span></div>
    <div class="ex"><span class="tag">صح</span><span class="a en">Yes, I do.</span></div>
    <div class="ex"><span class="tag">ناقص</span><span class="a en">buy</span></div>
    <p class="muted" style="margin-top:8px">علشان كده التدريب الأساسي على الموقع بتكتب فيه الجملة كاملة، والكلمة الواحدة بقت تسخين بس.</p>
  </div>`
},
{
  n: 3, kicker: "الخطوة ٣",
  title: "السؤال بيتكون من ٥ أجزاء",
  html: `
  <p class="lead">دي أهم خطوة. لو عرفت أجزاء السؤال بالترتيب، هتعرف الفراغ عايز أنهي جزء بالظبط.</p>
  <div class="formula">
    <span>أداة استفهام</span><span class="plus">+</span>
    <span>فعل مساعد</span><span class="plus">+</span>
    <span>فاعل</span><span class="plus">+</span>
    <span>فعل أساسي</span><span class="plus">+</span>
    <span>تكملة السؤال</span><span class="plus">+</span>
    <span>?</span>
  </div>
  <div class="parts">
    <div class="part"><div class="n">١</div><div class="t"><b>أداة الاستفهام</b><span>الكلمة اللي السؤال بيبدأ بيها: <span class="en">Where, What, When, Why, Who, How, Which, Whose</span>. هي بتقول نوع الإجابة المطلوبة (مكان، وقت، سبب، شخص، عدد…).</span></div></div>
    <div class="part"><div class="n">٢</div><div class="t"><b>الفعل المساعد</b><span>اللي بييجي بعد الأداة على طول: <span class="en">am / is / are / was / were</span> — <span class="en">do / does / did</span> — <span class="en">have / has / had</span> — <span class="en">can / could / will / would / should / must</span>.</span></div></div>
    <div class="part"><div class="n">٣</div><div class="t"><b>الفاعل</b><span>اللي بيعمل الفعل: اسم أو ضمير — <span class="en">I, he, she, it, we, you, they</span>.</span></div></div>
    <div class="part"><div class="n">٤</div><div class="t"><b>الفعل الأساسي</b><span>بيتغير حسب الفعل المساعد: مصدر (<span class="en">play</span>) بعد <span class="en">do/does/did/can/will</span> — أو <span class="en">V-ing</span> بعد <span class="en">am/is/are</span> — أو التصريف التالت (<span class="en">V3</span>) بعد <span class="en">have/has/had</span>.</span></div></div>
    <div class="part"><div class="n">٥</div><div class="t"><b>تكملة السؤال</b><span>باقي الجملة: <span class="en">What time …?</span> / <span class="en">How many books …?</span> / <span class="en">Where … from?</span> — ودي اللي بتظهر في الفراغات كتير.</span></div></div>
  </div>
  <div class="box blue">
    <h4>الأجزاء على مثال</h4>
      <div class="prow"><span>Where</span><span>do</span><span>you</span><span>live</span><span>?</span></div>
      <div class="prow"><span>What</span><span>does</span><span>he</span><span>play</span><span>?</span></div>
      <div class="prow"><span>When</span><span>did</span><span>they</span><span>arrive</span><span>at the station?</span></div>
      <div class="prow"><span>What</span><span>are</span><span>you</span><span>doing</span><span>now?</span></div>
      <div class="prow"><span>How many</span><span>-</span><span>you</span><span>have got</span><span>sisters?</span></div>
    <p class="muted" style="margin-top:8px">ساعات الفعل المساعد بيغيب (زي <span class="en">How many sisters have you got?</span>) — بس الترتيب بيفضل هو هو.</p>
  </div>
  <div class="box green">
    <h4>والإجابة بتتكون من إيه؟</h4>
    <p><b>فاعل + فعل + تكملة</b>. مثال: <span class="en">I live in Cairo.</span> — الفاعل <span class="en">I</span>، الفعل <span class="en">live</span>، التكملة <span class="en">in Cairo</span>.</p>
    <p class="muted" style="margin-top:6px">علشان كده لما الفراغ يبقى إجابة، دوّر على <b>فاعل</b> الأول، بعدين <b>فعل</b>، بعدين <b>تكملة</b> من نوع الأداة اللي في السؤال.</p>
  </div>
  <div class="box amber">
    <h4>اربط الجزء بالفراغ</h4>
    <ul>
      <li>الفراغ في أول السطر؟ ← غالبًا <b>أداة استفهام</b>.</li>
      <li>الفراغ بعد الأداة؟ ← <b>فعل مساعد</b>.</li>
      <li>الفراغ بعد الفعل المساعد؟ ← <b>فاعل</b>.</li>
      <li>الفراغ بعد الفاعل؟ ← <b>فعل أساسي</b> أو <b>تكملة</b>.</li>
      <li>الفراغ في إجابة؟ ← <b>فاعل + فعل + تكملة</b>.</li>
    </ul>
  </div>`
},
{
  n: 4, kicker: "الخطوة ٤",
  title: "أدوات الاستفهام بتقولك نوع الإجابة",
  html: `
  <p class="lead">أول ما تشوف الأداة، اعرف الإجابة شكلها إيه قبل ما تفكر في الكلمات.</p>
  <div class="box">
    <table class="tbl">
      <tr><td>Where</td><td>فين — الإجابة مكان</td></tr>
      <tr><td>When</td><td>امتى — الإجابة وقت</td></tr>
      <tr><td>Why</td><td>ليه — الإجابة تبدأ بـ <span class="en">Because</span></td></tr>
      <tr><td>Who</td><td>مين — الإجابة شخص (فاعل)</td></tr>
      <tr><td>Whom</td><td>مين — للمفعول العاقل</td></tr>
      <tr><td>Whose</td><td>بتاع مين — الإجابة ملكية</td></tr>
      <tr><td>Which</td><td>أنهي / أيهم — اختيار من حاجة معروفة</td></tr>
      <tr><td>What</td><td>إيه / ماذا — الإجابة شيء أو معلومة</td></tr>
      <tr><td>How</td><td>إزاي / كام</td></tr>
      <tr><td>How old</td><td>كام سنة (عمر)</td></tr>
      <tr><td>How many</td><td>كام عدد — الإجابة رقم معدود</td></tr>
      <tr><td>How much</td><td>كام كمية / كام سعر</td></tr>
      <tr><td>How long</td><td>كام طول المدة</td></tr>
      <tr><td>How often</td><td>كام مرة — الإجابة <span class="en">twice a week</span></td></tr>
      <tr><td>How far</td><td>كام المسافة</td></tr>
      <tr><td>How fast</td><td>كام سرعة</td></tr>
      <tr><td>How deep / high / tall / wide / big</td><td>كام عمق / ارتفاع / طول / اتساع / حجم</td></tr>
      <tr><td>How good</td><td>ما مدى الإجادة</td></tr>
      <tr><td>What time</td><td>الساعة كام</td></tr>
      <tr><td>What colour</td><td>لون إيه</td></tr>
      <tr><td>What size</td><td>مقاس إيه</td></tr>
      <tr><td>What kind</td><td>نوع إيه</td></tr>
      <tr><td>What number</td><td>رقم كام</td></tr>
    </table>
  </div>
  <div class="box blue">
    <h4>أمثلة من المذكرة</h4>
    <div class="ex"><span class="q en">Where do you live?</span><span class="arrow">←</span><span class="a en">I live in Cairo.</span></div>
    <div class="ex"><span class="q en">How long will you stay here?</span><span class="arrow">←</span><span class="a en">I will stay for 3 weeks.</span></div>
    <div class="ex"><span class="q en">When did they arrive?</span><span class="arrow">←</span><span class="a en">They arrived at 3 o'clock.</span></div>
    <div class="ex"><span class="q en">How much water do you use every day?</span><span class="arrow">←</span><span class="a en">I use about 3 litres of water.</span></div>
  </div>`
},
{
  n: 5, kicker: "الخطوة ٥",
  title: "مفيش فعل مساعد؟ يبقى do / does / did",
  html: `
  <p class="lead">لو الجملة مفيهاش <span class="en">am / is / are / was / were / can / have</span>، بنسأل بـ <span class="en">do</span> أو <span class="en">does</span> أو <span class="en">did</span>، والفعل يرجع للمصدر.</p>
  <div class="box green">
    <ul>
      <li>فعل مضارع فيه <b class="en">s</b> ← نستخدم <b class="en">does</b> والفعل يرجع مصدر.<br><span class="en">He plays football.</span> ← <span class="en">What does he play?</span></li>
      <li>فعل مضارع من غير <b class="en">s</b> ← نستخدم <b class="en">do</b>.<br><span class="en">I go to school by bus.</span> ← <span class="en">How do you go to school?</span></li>
      <li>فعل ماضي ← نستخدم <b class="en">did</b> والفعل يرجع مصدر.<br><span class="en">They watched the film yesterday.</span> ← <span class="en">When did they watch the film?</span><br><span class="en">He went to the zoo.</span> ← <span class="en">Where did he go?</span></li>
    </ul>
  </div>
  <div class="box amber">
    <h4>خلّي بالك</h4>
    <p>لو الفراغ فيه <span class="en">does</span> والسطر بعده فيه <span class="en">plays / goes / likes</span> بالـ <b class="en">s</b> — يبقى الفراغ <span class="en">do</span> مش <span class="en">does</span>، لأن الـ <span class="en">s</span> بتروح مع <span class="en">does</span>.</p>
  </div>`
},
{
  n: 6, kicker: "الخطوة ٦",
  title: "Yes / No… ولا اختيار؟",
  html: `
  <p class="lead">فيه سؤال بيبدأ بفعل مساعد وإجابته <b class="en">Yes</b> أو <b class="en">No</b> بس. وفيه سؤال تاني فيه <b class="en">or</b> — ده اسمه سؤال التخيير، وإجابته <b>اختيار</b> من الاتنين.</p>
  <div class="box blue">
    <h4>سؤال Yes / No</h4>
    <div class="ex"><span class="q en">Have you visited Aswan?</span><span class="arrow">←</span><span class="a en">Yes, I have. / No, I haven't.</span></div>
    <div class="ex"><span class="q en">Did you watch TV?</span><span class="arrow">←</span><span class="a en">Yes, I did. / No, I didn't.</span></div>
    <div class="ex"><span class="q en">Does he like flowers?</span><span class="arrow">←</span><span class="a en">Yes, he does.</span></div>
  </div>
  <div class="box green">
    <h4>سؤال التخيير بـ or</h4>
    <div class="ex"><span class="q en">Do you like football or tennis?</span><span class="arrow">←</span><span class="a en">I like football.</span></div>
    <div class="ex"><span class="q en">Do you want it single or return?</span><span class="arrow">←</span><span class="a en">Single, please.</span></div>
    <p class="muted" style="margin-top:6px">لو فيه <span class="en">or</span> متجيبش <span class="en">Yes</span> ولا <span class="en">No</span> — اختار واحد بس.</p>
  </div>
  <div class="box amber">
    <h4>وفي حالة خاصة</h4>
    <p>لو الإجابة <span class="en">No</span> وفيها معلومة زيادة، السؤال بيسأل عن حاجة غير اللي في الجملة:<br>
    <span class="en">No, it is my first visit to Egypt.</span> ← <span class="en">Is it your second visit to Egypt?</span></p>
    <p style="margin-top:6px">وفيه أسئلة لازم تجاوب عليها <b>بمعنى</b> مش بـ <span class="en">Yes / No</span>:<br>
    <span class="en">Can I help you?</span> ← <span class="en">Yes, I want… / I would like…</span><br>
    <span class="en">Can I have…?</span> ← <span class="en">May I have…?</span></p>
  </div>
  <div class="box">
    <h4>السؤال المذيّل (أليس كذلك)</h4>
    <p><span class="en">You know him, don't you?</span> ← <span class="en">Yes, I do.</span> — الإجابة بتعتمد على الفعل المساعد في آخر السؤال.</p>
  </div>`
},
{
  n: 7, kicker: "الخطوة ٧",
  title: "الضمائر بتتقلب بين السؤال والإجابة",
  html: `
  <p class="lead">السؤال بيبقى بـ <span class="en">you</span>، والإجابة بتبقى بـ <span class="en">I</span>. لو مش خدت بالك من دي، بتخسر درجة سهلة.</p>
  <div class="box blue">
    <table class="tbl">
      <tr><td>you</td><td>← <b class="en">I / we</b></td></tr>
      <tr><td>you (مفعول)</td><td>← <b class="en">me / us</b></td></tr>
      <tr><td>your</td><td>← <b class="en">my / our</b></td></tr>
      <tr><td>yours</td><td>← <b class="en">mine / ours</b></td></tr>
      <tr><td>are you?</td><td>← <b class="en">I'm / We are</b></td></tr>
      <tr><td>were you?</td><td>← <b class="en">I was / We were</b></td></tr>
    </table>
  </div>
  <div class="box">
    <h4>أمثلة</h4>
    <div class="ex"><span class="q en">Where were you born?</span><span class="arrow">←</span><span class="a en">I was born in Giza.</span></div>
    <div class="ex"><span class="q en">What is your favourite sport?</span><span class="arrow">←</span><span class="a en">My favourite sport is football.</span></div>
    <div class="ex"><span class="q en">Is this bag yours?</span><span class="arrow">←</span><span class="a en">Yes, it's mine.</span></div>
  </div>
  <div class="box amber">
    <h4>أسئلة قصيرة تخرج عن القاعدة</h4>
    <p>مش كل سؤال بيبدأ بأداة استفهام. فيه أسئلة قصيرة في الحوار معناها واضح من اللي قبلها:</p>
    <div class="ex"><span class="tag en">And you?</span><span class="a">وأنت؟</span></div>
    <div class="ex"><span class="tag en">What about you?</span><span class="a">وإنت رأيك / وإنت إيه حكايتك؟</span></div>
    <div class="ex"><span class="tag en">Why not?</span><span class="a">ليه لأ؟</span></div>
    <div class="ex"><span class="tag en">What else?</span><span class="a">إيه كمان؟</span></div>
    <div class="ex"><span class="tag en">Where to?</span><span class="a">رايح فين؟</span></div>
    <div class="ex"><span class="tag en">Where from?</span><span class="a">جاي منين؟</span></div>
  </div>`
},
{
  n: 8, kicker: "الخطوة ٨",
  title: "فراغات مش سؤال ولا إجابة",
  html: `
  <p class="lead">مش كل فراغ عايز سؤال أو إجابة كاملة. فيه فراغات دي <b>كلام الحوار نفسه</b>: تحية، اعتذار، اقتراح، طلب، شكر، رأي.</p>
  <div class="box green">
    <table class="tbl">
      <tr><td>تحية</td><td><span class="en">Good morning / Hello / Hi</span></td></tr>
      <tr><td>رد التحية</td><td><span class="en">Good morning. How are you?</span></td></tr>
      <tr><td>اعتذار</td><td><span class="en">I'm sorry / I'm very sorry</span></td></tr>
      <tr><td>رد الاعتذار</td><td><span class="en">Never mind / That's all right</span></td></tr>
      <tr><td>اقتراح</td><td><span class="en">Let's … / How about …? / What about …?</span></td></tr>
      <tr><td>موافقة على اقتراح</td><td><span class="en">Great idea! / Good idea! / I agree.</span></td></tr>
      <tr><td>طلب</td><td><span class="en">Can I have …? / May I …? / Could you …?</span></td></tr>
      <tr><td>عرض مساعدة</td><td><span class="en">Can I help you? / Shall I …?</span></td></tr>
      <tr><td>شكر</td><td><span class="en">Thank you / Thanks a lot</span></td></tr>
      <tr><td>رد الشكر</td><td><span class="en">You're welcome / Not at all</span></td></tr>
      <tr><td>تمني</td><td><span class="en">Good luck / Have a nice time</span></td></tr>
      <tr><td>رأي</td><td><span class="en">I think … / In my opinion …</span></td></tr>
    </table>
  </div>
  <div class="box amber">
    <h4>إزاي تعرف نوع الفراغ؟</h4>
    <ul>
      <li>اقرأ السطر اللي بعده: لو فيه <span class="en">Thanks / Thank you</span> ← اللي قبله خدمة أو مساعدة.</li>
      <li>لو بعده <span class="en">Great idea</span> ← اللي قبله اقتراح.</li>
      <li>لو بعده <span class="en">I'm fine, thanks</span> ← اللي قبله <span class="en">How are you?</span></li>
      <li>لو بعده <span class="en">Nice to meet you too</span> ← اللي قبله <span class="en">Nice to meet you</span>.</li>
    </ul>
  </div>`
},
{
  n: 9, kicker: "الخطوة ٩",
  title: "مثال محلول… خطوة بخطوة",
  html: `
  <p class="lead">حوار من المذكرة، ونحلّه بنفس الترتيب اللي اتعلمناه.</p>
  <div class="box blue">
    <div class="ex"><span class="tag en">Nada</span><span class="a en">Have you got a mobile phone?</span></div>
    <div class="ex"><span class="tag en">Hana</span><span class="a en">(1) ………………………</span></div>
    <div class="ex"><span class="tag en">Nada</span><span class="a en">(2) ……………………… buy it?</span></div>
    <div class="ex"><span class="tag en">Hana</span><span class="a en">(3) ……………………… the market.</span></div>
    <div class="ex"><span class="tag en">Nada</span><span class="a en">(4) ……………………… did you pay for it?</span></div>
    <div class="ex"><span class="tag en">Hana</span><span class="a en">1500 pounds.</span></div>
  </div>
  <div class="box green">
    <h4>التفكير</h4>
    <ul>
      <li><b>الفراغ ١:</b> قبله سؤال <span class="en">Yes/No</span> (بيبدأ بـ <span class="en">Have</span>) ← إجابة. يبقى <span class="en">Yes, I have.</span></li>
      <li><b>الفراغ ٢:</b> بعده إجابة <span class="en">the market</span> (مكان) ← سؤال عن المكان، ومحتاج فعل مساعد <span class="en">did</span> لأنه ماضي ← <span class="en">Where did you</span>.</li>
      <li><b>الفراغ ٣:</b> إجابة عن المكان ← تبدأ بحرف جر ← <span class="en">From</span>.</li>
      <li><b>الفراغ ٤:</b> بعده سعر <span class="en">1500 pounds</span> ← أداة السعر <span class="en">How much</span>.</li>
    </ul>
  </div>
  <div class="box amber">
    <h4>قبل ما تسلّم الورقة</h4>
    <ul>
      <li>اقرأ الحوار كامل بعد ما تكتب — لازم يمشي منطقي.</li>
      <li>راجع الحروف الكبيرة في أول السطر، وعلامة الاستفهام في آخر السؤال.</li>
      <li>راجع الضمائر: <span class="en">you</span> في السؤال = <span class="en">I</span> في الإجابة.</li>
      <li>كل فراغ لازم يكون <b>جملة كاملة</b>: سؤال كامل بعلامة استفهام، أو إجابة كاملة بفاعل وفعل.</li>
    </ul>
  </div>`
}
];
