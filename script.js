const roverGif = document.getElementById('rover-gif');
const roverResponse = document.getElementById('rover-response');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');
const resourceLinks = document.getElementById('resource-links');
































//Image const
// Map symptoms to their demonstration GIFs
const symptomGifs = {
// Symptoms
"fever": "fever_cat.gif",
"cough": "cough_cat.gif",
"stomach": "stomach_cat.gif",
// Headache
"headache": "headache_cat.gif",
"head": "headache_cat.gif",
































// Starvation
"starvation": "starving_cat.gif",
"starving": "starving_cat.gif",
"hungry": "starving_cat.gif",
"nutrience": "starving_cat.gif",
"nutrition": "starving_cat.gif",
"hunger": "starving_cat.gif",
"sustenance": "starving_cat.gif",
































// Fatigue
"fatigue": "tired_cat.gif",
"tired": "tired_cat.gif",
"weary": "tired_cat.gif",
"dizzy": "tired_cat.gif",
"exhausted": "tired_cat.gif",
































// Stress
"stress": "stressed_cat.gif",
"pressure": "stressed_cat.gif",
"underpressure": "stressed_cat.gif",
"anxious": "stressed_cat.gif",
"stressed": "stressed_cat.gif",
































// Urine Problems
"urine": "urine_cat.gif",
"pee": "urine_cat.gif",
"bladder": "urine_cat.gif",
"urinating": "urine_cat.gif",
































// Vomit
"vomit": "vomit_cat.gif",
"throw up": "vomit_cat.gif",
"puke": "vomit_cat.gif",
"barf": "vomit_cat.gif",
"vomiting": "vomit_cat.gif",
"throwing up": "vomit_cat.gif",
"barfing": "vomit_cat.gif",
"puking": "vomit_cat.gif",
















// COVID
"covid": "covid.gif",
"corona": "covid.gif",
















// Malaria
"malaria": "mosquito.gif",
"mosquito": "mosquito.gif",
































// Add more symptom-GIF mappings here
};
































// Medical resources for each symptom
const symptomResources = {
































































// Symptoms
"fever": [
 {name: "Mayo Clinic - Fever", url: "https://www.mayoclinic.org/diseases-conditions/fever/symptoms-causes/syc-20352759"},
 {name: "WebMD - Fever Facts", url: "https://www.webmd.com/first-aid/fevers-causes-symptoms-treatments"},
 {name: "CDC - Fever Symptoms", url: "https://www.cdc.gov/flu/symptoms/symptoms.htm"}
],
































































"cough": [
  {name: "American Lung Association - Cough", url: "https://www.lung.org/lung-health-diseases/warning-signs-of-lung-disease/cough"},
  {name: "NHS - Cough", url: "https://www.nhs.uk/conditions/cough/"},
  {name: "Cleveland Clinic - Chronic Cough", url: "https://my.clevelandclinic.org/health/diseases/15048-chronic-cough-overview"}
],
"stomach": [
  {name: "Mayo Clinic - Abdominal Pain", url: "https://www.mayoclinic.org/symptoms/abdominal-pain/basics/definition/sym-20050728"},
  {name: "WebMD - Stomach Pain", url: "https://www.webmd.com/pain-management/guide/abdominal-pain-causes-treatments"},
  {name: "NIH - Digestive Diseases", url: "https://www.niddk.nih.gov/health-information/digestive-diseases"}
],
































































// Headache
"headache": [
  {name: "NIH - Headache Information", url: "https://www.ninds.nih.gov/Disorders/All-Disorders/Headache-Information-Page"},
  {name: "American Migraine Foundation", url: "https://americanmigrainefoundation.org/"},
  {name: "Johns Hopkins - Headache", url: "https://www.hopkinsmedicine.org/health/conditions-and-diseases/headache"}
],
"head": [
{name: "NIH - Headache Information", url: "https://www.ninds.nih.gov/Disorders/All-Disorders/Headache-Information-Page"},
{name: "American Migraine Foundation", url: "https://americanmigrainefoundation.org/"},
{name: "Johns Hopkins - Headache", url: "https://www.hopkinsmedicine.org/health/conditions-and-diseases/headache"}
],
// Starvation
"starving": [
{name: "WebMD - Top 10 Ways to Deal With Hunger", url: "https://www.webmd.com/diet/features/top-10-ways-to-deal-with-hunger"},
{name: "NEDA - Eating Disorders Support, Awareness & Recovery", url: "https://www.nationaleatingdisorders.org/"},
{name: "Ruby Oak Nutrition - Help! I’m Hungry But Don’t Know What to Eat", url: "https://rubyoaknutrition.com/hungry-but-dont-know-what-to-eat/"}
],
"starvation": [
{name: "WebMD - Top 10 Ways to Deal With Hunger", url: "https://www.webmd.com/diet/features/top-10-ways-to-deal-with-hunger"},
{name: "NEDA - Eating Disorders Support, Awareness & Recovery", url: "https://www.nationaleatingdisorders.org/"},
{name: "Ruby Oak Nutrition - Help! I’m Hungry But Don’t Know What to Eat", url: "https://rubyoaknutrition.com/hungry-but-dont-know-what-to-eat/"}
],
"hungry": [
{name: "WebMD - Top 10 Ways to Deal With Hunger", url: "https://www.webmd.com/diet/features/top-10-ways-to-deal-with-hunger"},
{name: "NEDA - Eating Disorders Support, Awareness & Recovery", url: "https://www.nationaleatingdisorders.org/"},
{name: "Ruby Oak Nutrition - Help! I’m Hungry But Don’t Know What to Eat", url: "https://rubyoaknutrition.com/hungry-but-dont-know-what-to-eat/"}
],
"nutrience": [
{name: "WebMD - Top 10 Ways to Deal With Hunger", url: "https://www.webmd.com/diet/features/top-10-ways-to-deal-with-hunger"},
{name: "NEDA - Eating Disorders Support, Awareness & Recovery", url: "https://www.nationaleatingdisorders.org/"},
{name: "Ruby Oak Nutrition - Help! I’m Hungry But Don’t Know What to Eat", url: "https://rubyoaknutrition.com/hungry-but-dont-know-what-to-eat/"}
],
"nutrition": [
{name: "WebMD - Top 10 Ways to Deal With Hunger", url: "https://www.webmd.com/diet/features/top-10-ways-to-deal-with-hunger"},
{name: "NEDA - Eating Disorders Support, Awareness & Recovery", url: "https://www.nationaleatingdisorders.org/"},
{name: "Ruby Oak Nutrition - Help! I’m Hungry But Don’t Know What to Eat", url: "https://rubyoaknutrition.com/hungry-but-dont-know-what-to-eat/"}
],
"hunger": [
{name: "WebMD - Top 10 Ways to Deal With Hunger", url: "https://www.webmd.com/diet/features/top-10-ways-to-deal-with-hunger"},
{name: "NEDA - Eating Disorders Support, Awareness & Recovery", url: "https://www.nationaleatingdisorders.org/"},
{name: "Ruby Oak Nutrition - Help! I’m Hungry But Don’t Know What to Eat", url: "https://rubyoaknutrition.com/hungry-but-dont-know-what-to-eat/"}
],
"sustenance": [
{name: "WebMD - Top 10 Ways to Deal With Hunger", url: "https://www.webmd.com/diet/features/top-10-ways-to-deal-with-hunger"},
{name: "NEDA - Eating Disorders Support, Awareness & Recovery", url: "https://www.nationaleatingdisorders.org/"},
{name: "Ruby Oak Nutrition - Help! I’m Hungry But Don’t Know What to Eat", url: "https://rubyoaknutrition.com/hungry-but-dont-know-what-to-eat/"}
],
































// Fatigue
"fatigue": [
  {name: "Mayo Clinic - Fatigue", url: "https://www.mayoclinic.org/symptoms/fatigue/basics/definition/sym-20050894"},
  {name: "WebMD - Why Am I So Tired?", url: "https://www.webmd.com/balance/how-tired-is-too-tired"},
  {name: "NHS - Tiredness and Fatigue", url: "https://www.nhs.uk/conditions/tiredness-and-fatigue/"}
],
"tired": [
  {name: "Mayo Clinic - Fatigue", url: "https://www.mayoclinic.org/symptoms/fatigue/basics/definition/sym-20050894"},
  {name: "WebMD - Why Am I So Tired?", url: "https://www.webmd.com/balance/how-tired-is-too-tired"},
  {name: "NHS - Tiredness and Fatigue", url: "https://www.nhs.uk/conditions/tiredness-and-fatigue/"}
],
"weary": [
  {name: "Mayo Clinic - Fatigue", url: "https://www.mayoclinic.org/symptoms/fatigue/basics/definition/sym-20050894"},
  {name: "WebMD - Why Am I So Tired?", url: "https://www.webmd.com/balance/how-tired-is-too-tired"},
  {name: "NHS - Tiredness and Fatigue", url: "https://www.nhs.uk/conditions/tiredness-and-fatigue/"}
],
"dizzy": [
  {name: "Mayo Clinic - Fatigue", url: "https://www.mayoclinic.org/symptoms/fatigue/basics/definition/sym-20050894"},
  {name: "WebMD - Why Am I So Tired?", url: "https://www.webmd.com/balance/how-tired-is-too-tired"},
  {name: "NHS - Tiredness and Fatigue", url: "https://www.nhs.uk/conditions/tiredness-and-fatigue/"}
],
"exhausted": [
  {name: "Mayo Clinic - Fatigue", url: "https://www.mayoclinic.org/symptoms/fatigue/basics/definition/sym-20050894"},
  {name: "WebMD - Why Am I So Tired?", url: "https://www.webmd.com/balance/how-tired-is-too-tired"},
  {name: "NHS - Tiredness and Fatigue", url: "https://www.nhs.uk/conditions/tiredness-and-fatigue/"}
],
































































































//Stress
"stress": [
  {name: "APA - Stress Effects on the Body", url: "https://www.apa.org/topics/stress/body"},
  {name: "NIMH - 5 Things About Stress", url: "https://www.nimh.nih.gov/health/publications/stress"},
  {name: "CDC - Coping with Stress", url: "https://www.cdc.gov/mentalhealth/stress-coping/cope-with-stress/index.html"}
],
"pressured": [
  {name: "APA - Stress Effects on the Body", url: "https://www.apa.org/topics/stress/body"},
  {name: "NIMH - 5 Things About Stress", url: "https://www.nimh.nih.gov/health/publications/stress"},
  {name: "CDC - Coping with Stress", url: "https://www.cdc.gov/mentalhealth/stress-coping/cope-with-stress/index.html"}
],
"under pressure": [
  {name: "APA - Stress Effects on the Body", url: "https://www.apa.org/topics/stress/body"},
  {name: "NIMH - 5 Things About Stress", url: "https://www.nimh.nih.gov/health/publications/stress"},
  {name: "CDC - Coping with Stress", url: "https://www.cdc.gov/mentalhealth/stress-coping/cope-with-stress/index.html"}
],
"anxious": [
  {name: "APA - Stress Effects on the Body", url: "https://www.apa.org/topics/stress/body"},
  {name: "NIMH - 5 Things About Stress", url: "https://www.nimh.nih.gov/health/publications/stress"},
  {name: "CDC - Coping with Stress", url: "https://www.cdc.gov/mentalhealth/stress-coping/cope-with-stress/index.html"}
],
"stressed": [
  {name: "APA - Stress Effects on the Body", url: "https://www.apa.org/topics/stress/body"},
  {name: "NIMH - 5 Things About Stress", url: "https://www.nimh.nih.gov/health/publications/stress"},
  {name: "CDC - Coping with Stress", url: "https://www.cdc.gov/mentalhealth/stress-coping/cope-with-stress/index.html"}
],
































































































// Urine Problems
"urine": [
   {name: "Mayo Clinic - Urinary problems in adults", url: "https://www.mayoclinic.org/symptom-checker/urinary-problems-in-adults-adult/related-factors/itt-20009075"},
   {name: "National Institutes of Health (NIH) | (.gov) - Prevention of Bladder Control Problems (Urinary Incontinence) & Bladder Health", url: "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/prevention"},
   {name: "Urination - difficulty with flow", url: "https://medlineplus.gov/ency/article/003143.htm"}
],
"pee": [
   {name: "Mayo Clinic - Urinary problems in adults", url: "https://www.mayoclinic.org/symptom-checker/urinary-problems-in-adults-adult/related-factors/itt-20009075"},
   {name: "National Institutes of Health (NIH) | (.gov) - Prevention of Bladder Control Problems (Urinary Incontinence) & Bladder Health", url: "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/prevention"},
   {name: "Urination - difficulty with flow", url: "https://medlineplus.gov/ency/article/003143.htm"}
],
"bladder": [
   {name: "Mayo Clinic - Urinary problems in adults", url: "https://www.mayoclinic.org/symptom-checker/urinary-problems-in-adults-adult/related-factors/itt-20009075"},
   {name: "National Institutes of Health (NIH) | (.gov) - Prevention of Bladder Control Problems (Urinary Incontinence) & Bladder Health", url: "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/prevention"},
   {name: "Urination - difficulty with flow", url: "https://medlineplus.gov/ency/article/003143.htm"}
],
"urinating": [
   {name: "Mayo Clinic - Urinary problems in adults", url: "https://www.mayoclinic.org/symptom-checker/urinary-problems-in-adults-adult/related-factors/itt-20009075"},
   {name: "National Institutes of Health (NIH) | (.gov) - Prevention of Bladder Control Problems (Urinary Incontinence) & Bladder Health", url: "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/prevention"},
   {name: "Urination - difficulty with flow", url: "https://medlineplus.gov/ency/article/003143.htm"}
],
































// Vomit
"vomit": [
    {name: "Cleveland Clinic - Nausea and Vomiting: Causes & Treatment", url: "https://my.clevelandclinic.org/health/symptoms/8106-nausea--vomiting"},
    {name: "Healthdirect - Vomiting - treatments, self-care and causes", url: "https://www.healthdirect.gov.au/vomiting"},
    {name: "University of Rochester Medical Center - What You Need to Know About Vomiting", url: "https://www.urmc.rochester.edu/encyclopedia/content?contenttypeid=56&contentid=2939"}
],
"throw up": [
    {name: "Cleveland Clinic - Nausea and Vomiting: Causes & Treatment", url: "https://my.clevelandclinic.org/health/symptoms/8106-nausea--vomiting"},
    {name: "Healthdirect - Vomiting - treatments, self-care and causes", url: "https://www.healthdirect.gov.au/vomiting"},
    {name: "University of Rochester Medical Center - What You Need to Know About Vomiting", url: "https://www.urmc.rochester.edu/encyclopedia/content?contenttypeid=56&contentid=2939"}
],
"puke": [
    {name: "Cleveland Clinic - Nausea and Vomiting: Causes & Treatment", url: "https://my.clevelandclinic.org/health/symptoms/8106-nausea--vomiting"},
    {name: "Healthdirect - Vomiting - treatments, self-care and causes", url: "https://www.healthdirect.gov.au/vomiting"},
    {name: "University of Rochester Medical Center - What You Need to Know About Vomiting", url: "https://www.urmc.rochester.edu/encyclopedia/content?contenttypeid=56&contentid=2939"}
],
"barf": [
    {name: "Cleveland Clinic - Nausea and Vomiting: Causes & Treatment", url: "https://my.clevelandclinic.org/health/symptoms/8106-nausea--vomiting"},
    {name: "Healthdirect - Vomiting - treatments, self-care and causes", url: "https://www.healthdirect.gov.au/vomiting"},
    {name: "University of Rochester Medical Center - What You Need to Know About Vomiting", url: "https://www.urmc.rochester.edu/encyclopedia/content?contenttypeid=56&contentid=2939"}
],
"vomiting": [
    {name: "Cleveland Clinic - Nausea and Vomiting: Causes & Treatment", url: "https://my.clevelandclinic.org/health/symptoms/8106-nausea--vomiting"},
    {name: "Healthdirect - Vomiting - treatments, self-care and causes", url: "https://www.healthdirect.gov.au/vomiting"},
    {name: "University of Rochester Medical Center - What You Need to Know About Vomiting", url: "https://www.urmc.rochester.edu/encyclopedia/content?contenttypeid=56&contentid=2939"}
],
"throwing up": [
    {name: "Cleveland Clinic - Nausea and Vomiting: Causes & Treatment", url: "https://my.clevelandclinic.org/health/symptoms/8106-nausea--vomiting"},
    {name: "Healthdirect - Vomiting - treatments, self-care and causes", url: "https://www.healthdirect.gov.au/vomiting"},
    {name: "University of Rochester Medical Center - What You Need to Know About Vomiting", url: "https://www.urmc.rochester.edu/encyclopedia/content?contenttypeid=56&contentid=2939"}
],
"barfing": [
    {name: "Cleveland Clinic - Nausea and Vomiting: Causes & Treatment", url: "https://my.clevelandclinic.org/health/symptoms/8106-nausea--vomiting"},
    {name: "Healthdirect - Vomiting - treatments, self-care and causes", url: "https://www.healthdirect.gov.au/vomiting"},
    {name: "University of Rochester Medical Center - What You Need to Know About Vomiting", url: "https://www.urmc.rochester.edu/encyclopedia/content?contenttypeid=56&contentid=2939"}
],
"puking": [
    {name: "Cleveland Clinic - Nausea and Vomiting: Causes & Treatment", url: "https://my.clevelandclinic.org/health/symptoms/8106-nausea--vomiting"},
    {name: "Healthdirect - Vomiting - treatments, self-care and causes", url: "https://www.healthdirect.gov.au/vomiting"},
    {name: "University of Rochester Medical Center - What You Need to Know About Vomiting", url: "https://www.urmc.rochester.edu/encyclopedia/content?contenttypeid=56&contentid=2939"}
],
















// COVID
"covid": [
    {name: "Mayo Clinic - Treating COVID-19 at home: Care tips for you and others", url: "https://www.mayoclinic.org/diseases-conditions/coronavirus/in-depth/treating-covid-19-at-home/art-20483273"},
    {name: "University of Maryland Medical System - COVID Treatment at Home | Coronavirus", url: "https://www.umms.org/health-services/covid-19/treating-covid"},
    {name: "Washingtom State Department of Health (.gov) - What To Do When You Are Sick With COVID-19 or Another Respiratory Virus", url: "https://doh.wa.gov/emergencies/covid-19/prevent-spreading-respiratory-viruses"}
],
"corona": [
    {name: "Mayo Clinic - Treating COVID-19 at home: Care tips for you and others", url: "https://www.mayoclinic.org/diseases-conditions/coronavirus/in-depth/treating-covid-19-at-home/art-20483273"},
    {name: "University of Maryland Medical System - COVID Treatment at Home | Coronavirus", url: "https://www.umms.org/health-services/covid-19/treating-covid"},
    {name: "Washingtom State Department of Health (.gov) - What To Do When You Are Sick With COVID-19 or Another Respiratory Virus", url: "https://doh.wa.gov/emergencies/covid-19/prevent-spreading-respiratory-viruses"}
],
















// Malaria
"malaria": [
    {name: "National Institute of Allergy and Infectious Diseases (NIAID) (.gov) - Malaria Prevention, Treatment, and Control Strategies", url: "https://www.niaid.nih.gov/diseases-conditions/malaria-strategies"},
    {name: "Stanford Health Care - Malaria prevention", url: "https://stanfordhealthcare.org/medical-conditions/primary-care/malaria/treatments/prevention.html"},
    {name: "World Health Organizations (WHO) - Malaria", url: "https://www.who.int/news-room/fact-sheets/detail/malaria"}
],
"mosquito": [
    {name: "National Institute of Allergy and Infectious Diseases (NIAID) (.gov) - Malaria Prevention, Treatment, and Control Strategies", url: "https://www.niaid.nih.gov/diseases-conditions/malaria-strategies"},
    {name: "Stanford Health Care - Malaria prevention", url: "https://stanfordhealthcare.org/medical-conditions/primary-care/malaria/treatments/prevention.html"},
    {name: "World Health Organizations (WHO) - Malaria", url: "https://www.who.int/news-room/fact-sheets/detail/malaria"}
],
































































};
































const responses = {
































// Symptoms
"fever": "I'm sorry you're feeling unwell. A fever usually means your body is fighting an infection, and while it can be uncomfortable, it's often a natural response. It's important to rest and keep yourself hydrated with water or clear fluids, and you can use over-the-counter medications like acetaminophen or ibuprofen to help reduce discomfort if needed. Keep an eye on your temperature and any other symptoms you may have. You should seek medical attention if your fever reaches 103°F (39.4°C) or higher, if it lasts more than a few days, or if you experience severe symptoms like difficulty breathing, persistent vomiting, confusion, or a rash. Taking care of yourself now can help your body recover more quickly.",
"cough": "I’m sorry you’re dealing with a cough. Coughing is often your body’s way of clearing irritants or infections from your airways. It’s helpful to stay hydrated, rest, and use a humidifier or warm fluids like tea to soothe your throat. Over-the-counter remedies like cough drops or syrups can ease irritation, but avoid suppressing a productive cough completely if you’re bringing up mucus. You should see a doctor if your cough lasts more than a few weeks, produces blood, comes with high fever or chest pain, or makes it hard to breathe. Keeping track of your symptoms and caring for yourself early can help you recover more comfortably.",
"stomach": "I’m sorry you’re experiencing stomach pain. Stomach pain can have many causes, from indigestion or gas to infections or more serious conditions. Try resting, sipping clear fluids, and eating bland foods if you feel up to it. Avoid alcohol, caffeine, and very fatty or spicy foods until you feel better. You should seek medical attention if the pain is severe, comes with persistent vomiting, blood in your stool or vomit, fever, or swelling of your abdomen. Monitoring your symptoms and taking gentle care of yourself can help your body recover.",
































// Greetings
"how are you": "How thoughtful of you. However, my purpose is to ask about your well-being in particular.",
"hello": "Hello, I am Doctor rover. Nice to meet you.",
"hi": "Well hi, I am Doctor rover. Nice to meet you.",
"are you okay": "That's something I should be asking you.",
"are you ok": "That's something I should be asking you.",
































// Jokes
"weather": "My weather sensors are currently offline. But I can tell you your risk of catching a cold today!",
"sick": "Ah, the classic 'I feel sick'. Could you be more specific.",
"gray's anatomy": "That medical drama serves no place in my diagnosis skills.",
































// Political Jokes
"president": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"mayor": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"republican": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"democrat": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"chancellor": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"dictator": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"trump": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"biden": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"kamala": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"election": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"voting": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",
"vote": "Warning: Discussing politics may spike your cortisol. Shall I schedule a stress test?",




































// Headache
"headache": "I’m sorry you’re experiencing a headache. Headaches can have many causes, including stress, dehydration, lack of sleep, or illness. Try resting in a quiet, dark room, staying hydrated, and applying a cool or warm compress to your forehead or neck. Over-the-counter pain relievers like acetaminophen or ibuprofen can help if used as directed. You should seek medical attention if your headache is sudden and severe, comes with vision changes, confusion, weakness, or fever, or if it persists for several days. Taking care of yourself and identifying possible triggers can help ease the discomfort.",
"head": "I’m sorry you’re experiencing a headache. Headaches can have many causes, including stress, dehydration, lack of sleep, or illness. Try resting in a quiet, dark room, staying hydrated, and applying a cool or warm compress to your forehead or neck. Over-the-counter pain relievers like acetaminophen or ibuprofen can help if used as directed. You should seek medical attention if your headache is sudden and severe, comes with vision changes, confusion, weakness, or fever, or if it persists for several days. Taking care of yourself and identifying possible triggers can help ease the discomfort.",
































//Starvation
"starving": "I’m concerned about your situation. Starvation or severe lack of food can be very dangerous for your body and overall health. It’s important to get help immediately—reach out to a medical professional, a local clinic, or an organization that can provide food and nutritional support. If you’re feeling weak, dizzy, or unable to eat safely, seek emergency care. Reintroducing food should be done carefully under guidance to avoid complications. You don’t have to face this alone—getting help as soon as possible is critical.",
"starvation": "I’m concerned about your situation. Starvation or severe lack of food can be very dangerous for your body and overall health. It’s important to get help immediately—reach out to a medical professional, a local clinic, or an organization that can provide food and nutritional support. If you’re feeling weak, dizzy, or unable to eat safely, seek emergency care. Reintroducing food should be done carefully under guidance to avoid complications. You don’t have to face this alone—getting help as soon as possible is critical.",
"hungry": "I’m concerned about your situation. Starvation or severe lack of food can be very dangerous for your body and overall health. It’s important to get help immediately—reach out to a medical professional, a local clinic, or an organization that can provide food and nutritional support. If you’re feeling weak, dizzy, or unable to eat safely, seek emergency care. Reintroducing food should be done carefully under guidance to avoid complications. You don’t have to face this alone—getting help as soon as possible is critical.",
"nutrience": "I’m concerned about your situation. Starvation or severe lack of food can be very dangerous for your body and overall health. It’s important to get help immediately—reach out to a medical professional, a local clinic, or an organization that can provide food and nutritional support. If you’re feeling weak, dizzy, or unable to eat safely, seek emergency care. Reintroducing food should be done carefully under guidance to avoid complications. You don’t have to face this alone—getting help as soon as possible is critical.",
"nutrition": "I’m concerned about your situation. Starvation or severe lack of food can be very dangerous for your body and overall health. It’s important to get help immediately—reach out to a medical professional, a local clinic, or an organization that can provide food and nutritional support. If you’re feeling weak, dizzy, or unable to eat safely, seek emergency care. Reintroducing food should be done carefully under guidance to avoid complications. You don’t have to face this alone—getting help as soon as possible is critical.",
"hunger": "I’m concerned about your situation. Starvation or severe lack of food can be very dangerous for your body and overall health. It’s important to get help immediately—reach out to a medical professional, a local clinic, or an organization that can provide food and nutritional support. If you’re feeling weak, dizzy, or unable to eat safely, seek emergency care. Reintroducing food should be done carefully under guidance to avoid complications. You don’t have to face this alone—getting help as soon as possible is critical.",
"sustenance": "I’m concerned about your situation. Starvation or severe lack of food can be very dangerous for your body and overall health. It’s important to get help immediately—reach out to a medical professional, a local clinic, or an organization that can provide food and nutritional support. If you’re feeling weak, dizzy, or unable to eat safely, seek emergency care. Reintroducing food should be done carefully under guidance to avoid complications. You don’t have to face this alone—getting help as soon as possible is critical.",
































// Fatigue
"fatigue": "I’m sorry you’re feeling tired. Fatigue can come from lack of sleep, stress, poor nutrition, or overexertion. Try to rest or take a short nap, stay hydrated, and make sure you’re eating balanced meals. If possible, take breaks from screens or demanding tasks and allow your body and mind to recharge. Persistent or extreme tiredness that doesn’t improve with rest may warrant a check-up with a healthcare professional.",
"tired": "I’m sorry you’re feeling tired. Fatigue can come from lack of sleep, stress, poor nutrition, or overexertion. Try to rest or take a short nap, stay hydrated, and make sure you’re eating balanced meals. If possible, take breaks from screens or demanding tasks and allow your body and mind to recharge. Persistent or extreme tiredness that doesn’t improve with rest may warrant a check-up with a healthcare professional.",
"weary": "I’m sorry you’re feeling tired. Fatigue can come from lack of sleep, stress, poor nutrition, or overexertion. Try to rest or take a short nap, stay hydrated, and make sure you’re eating balanced meals. If possible, take breaks from screens or demanding tasks and allow your body and mind to recharge. Persistent or extreme tiredness that doesn’t improve with rest may warrant a check-up with a healthcare professional.",
"dizzy": "I’m sorry you’re feeling tired. Fatigue can come from lack of sleep, stress, poor nutrition, or overexertion. Try to rest or take a short nap, stay hydrated, and make sure you’re eating balanced meals. If possible, take breaks from screens or demanding tasks and allow your body and mind to recharge. Persistent or extreme tiredness that doesn’t improve with rest may warrant a check-up with a healthcare professional.",
"exhausted": "I’m sorry you’re feeling tired. Fatigue can come from lack of sleep, stress, poor nutrition, or overexertion. Try to rest or take a short nap, stay hydrated, and make sure you’re eating balanced meals. If possible, take breaks from screens or demanding tasks and allow your body and mind to recharge. Persistent or extreme tiredness that doesn’t improve with rest may warrant a check-up with a healthcare professional.",
































































//Stress
"stress": "I’m sorry you’re feeling stressed. Stress is your body’s response to pressure, and while it’s common, it can take a toll on your mind and body if it builds up. Try taking slow, deep breaths, stepping away for a short walk, or doing a calming activity like listening to music or journaling. Make sure you’re getting enough rest, eating regularly, and staying connected with supportive people. If stress feels overwhelming or persistent, talking to a mental health professional can provide guidance and relief. Taking small steps to care for yourself can make a big difference.",
"pressured": "I’m sorry you’re feeling stressed. Stress is your body’s response to pressure, and while it’s common, it can take a toll on your mind and body if it builds up. Try taking slow, deep breaths, stepping away for a short walk, or doing a calming activity like listening to music or journaling. Make sure you’re getting enough rest, eating regularly, and staying connected with supportive people. If stress feels overwhelming or persistent, talking to a mental health professional can provide guidance and relief. Taking small steps to care for yourself can make a big difference.",
"under pressure": "I’m sorry you’re feeling stressed. Stress is your body’s response to pressure, and while it’s common, it can take a toll on your mind and body if it builds up. Try taking slow, deep breaths, stepping away for a short walk, or doing a calming activity like listening to music or journaling. Make sure you’re getting enough rest, eating regularly, and staying connected with supportive people. If stress feels overwhelming or persistent, talking to a mental health professional can provide guidance and relief. Taking small steps to care for yourself can make a big difference.",
"anxious": "I’m sorry you’re feeling stressed. Stress is your body’s response to pressure, and while it’s common, it can take a toll on your mind and body if it builds up. Try taking slow, deep breaths, stepping away for a short walk, or doing a calming activity like listening to music or journaling. Make sure you’re getting enough rest, eating regularly, and staying connected with supportive people. If stress feels overwhelming or persistent, talking to a mental health professional can provide guidance and relief. Taking small steps to care for yourself can make a big difference.",
"stressed": "I’m sorry you’re feeling stressed. Stress is your body’s response to pressure, and while it’s common, it can take a toll on your mind and body if it builds up. Try taking slow, deep breaths, stepping away for a short walk, or doing a calming activity like listening to music or journaling. Make sure you’re getting enough rest, eating regularly, and staying connected with supportive people. If stress feels overwhelming or persistent, talking to a mental health professional can provide guidance and relief. Taking small steps to care for yourself can make a big difference.",
































// Urine Problems
"urine": "I’m sorry you’re having trouble with urination. Urinary issues can include pain, burning, frequent urges, difficulty starting or stopping, or changes in color or odor, and they can be caused by infections, dehydration, or other conditions. Drink plenty of water to stay hydrated and avoid irritants like caffeine or alcohol. Seek medical attention promptly if you experience pain, blood in your urine, fever, or inability to urinate, as these may require urgent treatment. Keeping track of your symptoms can help your healthcare provider determine the cause.",
"pee": "I’m sorry you’re having trouble with urination. Urinary issues can include pain, burning, frequent urges, difficulty starting or stopping, or changes in color or odor, and they can be caused by infections, dehydration, or other conditions. Drink plenty of water to stay hydrated and avoid irritants like caffeine or alcohol. Seek medical attention promptly if you experience pain, blood in your urine, fever, or inability to urinate, as these may require urgent treatment. Keeping track of your symptoms can help your healthcare provider determine the cause.",
"bladder": "I’m sorry you’re having trouble with urination. Urinary issues can include pain, burning, frequent urges, difficulty starting or stopping, or changes in color or odor, and they can be caused by infections, dehydration, or other conditions. Drink plenty of water to stay hydrated and avoid irritants like caffeine or alcohol. Seek medical attention promptly if you experience pain, blood in your urine, fever, or inability to urinate, as these may require urgent treatment. Keeping track of your symptoms can help your healthcare provider determine the cause.",
"urinating": "I’m sorry you’re having trouble with urination. Urinary issues can include pain, burning, frequent urges, difficulty starting or stopping, or changes in color or odor, and they can be caused by infections, dehydration, or other conditions. Drink plenty of water to stay hydrated and avoid irritants like caffeine or alcohol. Seek medical attention promptly if you experience pain, blood in your urine, fever, or inability to urinate, as these may require urgent treatment. Keeping track of your symptoms can help your healthcare provider determine the cause.",
































// Vomit
"vomit": "I’m sorry you’re feeling sick. Vomiting can be caused by many things, from stomach viruses to food issues. Stay hydrated by sipping small amounts of water, oral rehydration solution, or clear fluids, and rest as much as possible. Avoid solid foods until you feel better, then start with bland foods like toast or rice. Seek medical attention if vomiting is severe, persistent, comes with blood, high fever, signs of dehydration, or severe abdominal pain. Taking care of yourself now can help your body recover more safely.",
"throw up": "I’m sorry you’re feeling sick. Vomiting can be caused by many things, from stomach viruses to food issues. Stay hydrated by sipping small amounts of water, oral rehydration solution, or clear fluids, and rest as much as possible. Avoid solid foods until you feel better, then start with bland foods like toast or rice. Seek medical attention if vomiting is severe, persistent, comes with blood, high fever, signs of dehydration, or severe abdominal pain. Taking care of yourself now can help your body recover more safely.",
"puke": "I’m sorry you’re feeling sick. Vomiting can be caused by many things, from stomach viruses to food issues. Stay hydrated by sipping small amounts of water, oral rehydration solution, or clear fluids, and rest as much as possible. Avoid solid foods until you feel better, then start with bland foods like toast or rice. Seek medical attention if vomiting is severe, persistent, comes with blood, high fever, signs of dehydration, or severe abdominal pain. Taking care of yourself now can help your body recover more safely.",
"barf": "I’m sorry you’re feeling sick. Vomiting can be caused by many things, from stomach viruses to food issues. Stay hydrated by sipping small amounts of water, oral rehydration solution, or clear fluids, and rest as much as possible. Avoid solid foods until you feel better, then start with bland foods like toast or rice. Seek medical attention if vomiting is severe, persistent, comes with blood, high fever, signs of dehydration, or severe abdominal pain. Taking care of yourself now can help your body recover more safely.",
"vomiting": "I’m sorry you’re feeling sick. Vomiting can be caused by many things, from stomach viruses to food issues. Stay hydrated by sipping small amounts of water, oral rehydration solution, or clear fluids, and rest as much as possible. Avoid solid foods until you feel better, then start with bland foods like toast or rice. Seek medical attention if vomiting is severe, persistent, comes with blood, high fever, signs of dehydration, or severe abdominal pain. Taking care of yourself now can help your body recover more safely.",
"throwing up": "I’m sorry you’re feeling sick. Vomiting can be caused by many things, from stomach viruses to food issues. Stay hydrated by sipping small amounts of water, oral rehydration solution, or clear fluids, and rest as much as possible. Avoid solid foods until you feel better, then start with bland foods like toast or rice. Seek medical attention if vomiting is severe, persistent, comes with blood, high fever, signs of dehydration, or severe abdominal pain. Taking care of yourself now can help your body recover more safely.",
"barfing": "I’m sorry you’re feeling sick. Vomiting can be caused by many things, from stomach viruses to food issues. Stay hydrated by sipping small amounts of water, oral rehydration solution, or clear fluids, and rest as much as possible. Avoid solid foods until you feel better, then start with bland foods like toast or rice. Seek medical attention if vomiting is severe, persistent, comes with blood, high fever, signs of dehydration, or severe abdominal pain. Taking care of yourself now can help your body recover more safely.",
"puking": "I’m sorry you’re feeling sick. Vomiting can be caused by many things, from stomach viruses to food issues. Stay hydrated by sipping small amounts of water, oral rehydration solution, or clear fluids, and rest as much as possible. Avoid solid foods until you feel better, then start with bland foods like toast or rice. Seek medical attention if vomiting is severe, persistent, comes with blood, high fever, signs of dehydration, or severe abdominal pain. Taking care of yourself now can help your body recover more safely.",
















// COVID
"covid": "I’m sorry you’re dealing with COVID. Most people recover at home with rest, fluids, and over-the-counter medicine for symptoms like fever, cough, or body aches. Keep an eye on how you feel. If you notice shortness of breath, chest pain, confusion, or trouble staying awake, seek emergency care right away. Try to isolate from others until your symptoms improve and follow local health guidelines on when it’s safe to end isolation. If you’re at higher risk or unsure, it’s a good idea to reach out to a healthcare provider for guidance.",
"corona": "I’m sorry you’re dealing with COVID. Most people recover at home with rest, fluids, and over-the-counter medicine for symptoms like fever, cough, or body aches. Keep an eye on how you feel. If you notice shortness of breath, chest pain, confusion, or trouble staying awake, seek emergency care right away. Try to isolate from others until your symptoms improve and follow local health guidelines on when it’s safe to end isolation. If you’re at higher risk or unsure, it’s a good idea to reach out to a healthcare provider for guidance.",
















// Malaria
"malaria": "I’m sorry if you’re dealing with malaria or worried about it. Malaria is caused by parasites transmitted through mosquito bites, and it usually brings on fever, chills, sweats, headaches, and fatigue. Symptoms often come in cycles, but they can also feel flu-like and constant. If malaria is suspected, it’s important to seek medical care right away. A healthcare provider can confirm it with a blood test and prescribe the right antimalarial treatment. Early treatment is crucial because malaria can become severe if left untreated. In the meantime, staying hydrated and resting can help with comfort, but treatment from a professional is essential.",
"mosquito": "I’m sorry if you’re dealing with malaria or worried about it. Malaria is caused by parasites transmitted through mosquito bites, and it usually brings on fever, chills, sweats, headaches, and fatigue. Symptoms often come in cycles, but they can also feel flu-like and constant. If malaria is suspected, it’s important to seek medical care right away. A healthcare provider can confirm it with a blood test and prescribe the right antimalarial treatment. Early treatment is crucial because malaria can become severe if left untreated. In the meantime, staying hydrated and resting can help with comfort, but treatment from a professional is essential.",


// Ethan Obasohan
"ethan obasohan": "Ah, my creator. What a brilliant man he is. Expert artist, detailed sprite designer, fun coder. What's not to love of Ethan Obasohan.",














































// Default response
"default": "Hmm, I need more details. Can you tell me more about your symptoms?"
};
































// GIF states
const gifStates = {
idle: "dr_rover_idle.gif",
listening: "dr_rover_listening.gif",
talking: "dr_rover_talking.gif"
};
































































function getResponse(input) {
input = input.toLowerCase();
for (let key in responses) {
  if (input.includes(key)) {
      return {response: responses[key], symptom: key};
  }
}
return {response: responses["default"], symptom: null};
}
































function displayResources(symptom) {
if (symptom && symptomResources[symptom]) {
let resourcesHTML = '<div class="resources-title">Helpful Resources</div>';
symptomResources[symptom].forEach(resource => {
 resourcesHTML += `<a href="${resource.url}" target="_blank" class="resource-link">${resource.name}</a>`;
});
resourceLinks.innerHTML = resourcesHTML;
// Show the symptom GIF
showSymptomGif(symptom);
} else {
resourceLinks.innerHTML = '<p>Describe your symptoms to see relevant health resources.</p>';
// Hide the symptom GIF when no specific symptom is detected
hideSymptomGif();
}
}
































function speak(text, onEnd) {
// Check if speech synthesis is available
if (!window.speechSynthesis) {
  console.log("Speech synthesis not supported");
  if (onEnd) onEnd();
  return 0;
}
































































































































// Cancel any ongoing speech
window.speechSynthesis.cancel();
































































































































const utterance = new SpeechSynthesisUtterance(text);
// Set up event listeners
utterance.onend = function() {
  console.log("Speech ended");
  if (onEnd) onEnd();
};
































































































































utterance.onerror = function(event) {
  console.log("Speech synthesis error:", event.error);
  if (onEnd) onEnd();
};
































































































































// iOS-specific settings
utterance.rate = 0.9; // Slightly slower for better clarity
utterance.pitch = 1.0;
utterance.volume = 1.0;
































































































































try {
  window.speechSynthesis.speak(utterance);
  console.log("Speech started");
} catch (e) {
  console.log("Speech synthesis failed:", e);
  if (onEnd) onEnd();
}
































































































































// Return the estimated duration in milliseconds
const wordCount = text.split(' ').length;
return Math.max(3000, (wordCount / 150) * 60 * 1000);
}
































function simulateTyping(text, callback) {
let i = 0;
roverResponse.textContent = '';
function type() {
  if (i < text.length) {
      roverResponse.textContent += text.charAt(i);
      i++;
      setTimeout(type, 20);
  } else {
      if (callback) callback();
  }
}
type();
}
































// Function to reset the rover to idle state
function setroverIdle() {
roverGif.src = gifStates.idle;
}
































sendBtn.addEventListener('click', () => {
if (!getCurrentUser()) {
      showAuthOverlay();
      return;
  }
















const input = userInput.value.trim();
if (!input) return;
































// Hide any currently displayed GIF
hideSymptomGif();
// ... rest of the existing code
































































// Clear input
userInput.value = '';
// Show thinking state
roverGif.src = gifStates.listening;
typingIndicator.style.display = 'block';
setTimeout(() => {
  const responseData = getResponse(input);
   // Show talking state
  roverGif.src = gifStates.talking;
  typingIndicator.style.display = 'none';
   // Display resources for the detected symptom
  displayResources(responseData.symptom);
   // Calculate the estimated speech duration
  const speechDuration = speak(responseData.response, setroverIdle);
  // Calculate typing speed based on speech duration
  const typingSpeed = Math.max(20, Math.min(50, Math.floor(speechDuration / responseData.response.length)));
  // Simulate typing with speed synchronized to speech
  simulateTyping(responseData.response, () => {
      // Typing completed, speech will end on its own
  });
}, 2000); // Thinking time
});
































// Allow pressing Enter to send message
userInput.addEventListener('keypress', (e) => {








if (!getCurrentUser()) {
      if (e.key === 'Enter') {
          showAuthOverlay();
      }
      return;
  }
















if (e.key === 'Enter') {
  sendBtn.click();
}
});
































































// Set initial state
setroverIdle();
































//Fade in Mechanic
window.addEventListener('DOMContentLoaded', () => {
document.body.style.opacity = 1; // fades in over 1.5s
});
































































//Image
function showSymptomGif(symptom) {
const gifContainer = document.getElementById('symptom-gif-container');
const symptomGif = document.getElementById('symptom-gif');
if (symptom && symptomGifs[symptom]) {
symptomGif.src = symptomGifs[symptom];
symptomGif.style.display = 'block';
gifContainer.style.display = 'block';
}
}
function hideSymptomGif() {
const gifContainer = document.getElementById('symptom-gif-container');
const symptomGif = document.getElementById('symptom-gif');
symptomGif.style.display = 'none';
gifContainer.style.display = 'none';
}
//Addition
































































// Add this near your other DOM element selectors
const enableSoundBtn = document.getElementById('enable-sound');
































enableSoundBtn.style.display = 'none';
































// Check if we're on iOS and need explicit permission
if (/iPad|iPhone|iPod/.test(navigator.userAgent) && !navigator.userAgent.match(/CriOS/)) {
enableSoundBtn.style.display = 'block';
}
































































// Handle the enable sound button click
enableSoundBtn.addEventListener('click', () => {
if (!getCurrentUser()) {
      showAuthOverlay();
      return;
  }
















console.log("Enable sound clicked");
// Play silent audio first to unlock audio
const silentAudio = new Audio('data:audio/wav;base64,UklGRnoAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoAAAC');
silentAudio.play().then(() => {
   console.log("Silent audio played successfully");
    // Test speech synthesis immediately after user interaction
   const testUtterance = new SpeechSynthesisUtterance("Sound enabled");
   testUtterance.volume = 0.3;
   testUtterance.onend = function() {
       console.log("Test speech completed");
       enableSoundBtn.style.display = 'none';
       roverResponse.textContent = "Sound is now enabled! How are you feeling today?";
   };
    testUtterance.onerror = function(event) {
       console.log("Test speech error:", event.error);
       // Still hide the button even if there's an error
       enableSoundBtn.style.display = 'none';
       roverResponse.textContent = "Sound enabled. How are you feeling today?";
   };
    window.speechSynthesis.speak(testUtterance);
}).catch(e => {
   console.log("Audio unlock failed:", e);
   // If silent audio fails, still try to enable sound
   enableSoundBtn.style.display = 'none';
   roverResponse.textContent = "Sound enabled. How are you feeling today?";
});
});
































































//Troubleshoot Addition
// Add this function to check speech synthesis status
function checkSpeechSupport() {
if (!window.speechSynthesis) {
  console.log("Speech Synthesis NOT supported");
  return false;
}
const voices = window.speechSynthesis.getVoices();
console.log("Available voices:", voices.length);
voices.forEach(voice => console.log(voice.name, voice.lang));
return voices.length > 0;
}
































































// Call this when the page loads
window.addEventListener('load', function() {
setTimeout(checkSpeechSupport, 1000); // Wait a bit for voices to load
});
















// Dark Mode
















const darkModeToggle = document.getElementById('dark-mode-toggle');
















// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
document.documentElement.setAttribute('data-theme', savedTheme);
updateToggleText(savedTheme);
}
















darkModeToggle.addEventListener('click', () => {
if (!getCurrentUser()) {
      showAuthOverlay();
      return;
  }
























const currentTheme = document.documentElement.getAttribute('data-theme');
const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
document.documentElement.setAttribute('data-theme', newTheme);
localStorage.setItem('theme', newTheme);
updateToggleText(newTheme);
});
















function updateToggleText(theme) {
darkModeToggle.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}
































// Voice Feature
















// Add these with your other DOM element selectors
const voiceBtn = document.getElementById('voice-btn');
let recognition = null;
















// Check if speech recognition is available
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = 'en-US';
















recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    userInput.value = transcript;
     // Automatically process the voice input after a short delay
    setTimeout(() => {
        sendBtn.click();
    }, 500);
};
















recognition.onerror = function(event) {
    console.log('Speech recognition error:', event.error);
    roverResponse.textContent = "Sorry, I couldn't understand that. Please try again.";
};
















recognition.onend = function() {
    voiceBtn.style.backgroundColor = '#38b2ac'; // Reset button color
    setroverIdle();
};
} else {
// Speech recognition not supported
voiceBtn.disabled = true;
voiceBtn.title = "Speech recognition not supported in your browser";
}
















// Add voice button event listener
voiceBtn.addEventListener('click', () => {








if (!getCurrentUser()) {
      showAuthOverlay();
      return;
  }
























if (!recognition) return;
 try {
    // Change button color to indicate listening
    voiceBtn.style.backgroundColor = '#e53e3e';
    roverGif.src = gifStates.listening;
     // Start speech recognition
    recognition.start();
} catch (error) {
    console.log('Speech recognition error:', error);
    roverResponse.textContent = "Voice input not available. Please use text input.";
    setroverIdle();
}
});
















//Sign in and Login Feature
















// ===== AUTHENTICATION FUNCTIONS =====
// User management functions
function showAuthModal() {
document.getElementById('auth-modals').style.display = 'block';
document.getElementById('login-modal').style.display = 'block';
document.getElementById('signup-modal').style.display = 'none';
}
















function hideAuthModal() {
document.getElementById('auth-modals').style.display = 'none';
}
















function updateUserWelcome() {
const user = getCurrentUser();
if (user) {
    document.getElementById('user-welcome').style.display = 'flex';
    document.getElementById('user-profile-pic').src = user.profilePic;
    document.getElementById('welcome-message').textContent = `Welcome, ${user.username}!`;
} else {
    document.getElementById('user-welcome').style.display = 'none';
}
}
















function getCurrentUser() {
const userData = localStorage.getItem('currentUser');
return userData ? JSON.parse(userData) : null;
}
















function getAllUsers() {
const users = localStorage.getItem('users');
return users ? JSON.parse(users) : {};
}
















function saveUser(username, profilePic) {
const users = getAllUsers();
users[username] = { username, profilePic };
localStorage.setItem('users', JSON.stringify(users));
 // Set as current user
localStorage.setItem('currentUser', JSON.stringify({ username, profilePic }));
}
















function handleSuccessfulAuth() {
hideAuthModal();
hideAuthOverlay();
updateUserWelcome();
}
















// Event listeners for modal navigation buttons
document.getElementById('show-signup').addEventListener('click', (e) => {
e.preventDefault();
document.getElementById('login-modal').style.display = 'none';
document.getElementById('signup-modal').style.display = 'block';
});
















document.getElementById('show-login').addEventListener('click', (e) => {
e.preventDefault();
document.getElementById('signup-modal').style.display = 'none';
document.getElementById('login-modal').style.display = 'block';
});
















































// DOM elements for overlay
const authOverlay = document.getElementById('auth-overlay');
const mainContainer = document.querySelector('.container');
















function showAuthOverlay() {
authOverlay.style.display = 'flex';
mainContainer.classList.add('content-disabled');
 // Disable all interactive elements
document.getElementById('user-input').disabled = true;
document.getElementById('send-btn').disabled = true;
document.getElementById('voice-btn').disabled = true;
document.getElementById('dark-mode-toggle').disabled = true;
document.getElementById('enable-sound').disabled = true;
}
















function hideAuthOverlay() {
const authOverlay = document.getElementById('auth-overlay');
   if (authOverlay) {
       authOverlay.style.display = 'none';
   }
   mainContainer.classList.remove('content-disabled');




mainContainer.classList.remove('content-disabled');
 // Re-enable all interactive elements
document.getElementById('user-input').disabled = false;
document.getElementById('send-btn').disabled = false;
document.getElementById('voice-btn').disabled = false;
document.getElementById('dark-mode-toggle').disabled = false;
document.getElementById('enable-sound').disabled = false;
}
















// Overlay button event listeners
document.getElementById('overlay-login-btn').addEventListener('click', () => {
hideAuthOverlay();
showAuthModal();
document.getElementById('login-modal').style.display = 'block';
document.getElementById('signup-modal').style.display = 'none';
});
















document.getElementById('overlay-signup-btn').addEventListener('click', () => {
hideAuthOverlay();
showAuthModal();
document.getElementById('login-modal').style.display = 'none';
document.getElementById('signup-modal').style.display = 'block';
});
















// Update your existing auth functions to handle the overlay
function handleSuccessfulAuth() {
hideAuthModal();
hideAuthOverlay(); // This will remove the overlay and re-enable everything
updateUserWelcome();
}
















// Modify your existing signup and login functions:
document.getElementById('signup-btn').addEventListener('click', () => {
const username = document.getElementById('signup-username').value.trim();
const profilePic = document.querySelector('input[name="profile-pic"]:checked')?.value;
 if (!username || !profilePic) {
    alert('Please choose a username and profile picture');
    return;
}
 const users = getAllUsers();
if (users[username]) {
    alert('Username already exists');
    return;
}
 saveUser(username, profilePic);
handleSuccessfulAuth(); // Changed from hideAuthModal()
});
















document.getElementById('login-btn').addEventListener('click', () => {
const username = document.getElementById('login-username').value.trim();
const users = getAllUsers();
 if (!users[username]) {
    alert('User not found');
    return;
}
 localStorage.setItem('currentUser', JSON.stringify(users[username]));
handleSuccessfulAuth(); // Changed from hideAuthModal()
});
















// Update logout to show the overlay again
document.getElementById('logout-btn').addEventListener('click', () => {
localStorage.removeItem('currentUser');
updateUserWelcome();
showAuthOverlay(); // Show the overlay when logging out
});
































// Add this function to prevent any interaction with disabled elements
function addGlobalEventBlockers() {
// Prevent clicks on disabled elements from doing anything
document.addEventListener('click', (e) => {
    if (mainContainer.classList.contains('content-disabled') &&
        e.target.closest('.container')) {
        e.preventDefault();
        e.stopPropagation();
        // Optional: show a subtle message that login is required
        if (!authOverlay.style.display || authOverlay.style.display === 'none') {
            showAuthOverlay();
        }
    }
}, true); // Use capture phase to catch events early
}
















// Call this on initialization
addGlobalEventBlockers();
















window.addEventListener('DOMContentLoaded', () => {
const user = getCurrentUser();
if (!user) {
    showAuthOverlay(); // Show overlay instead of modal
} else {
    updateUserWelcome();
    // Ensure overlay is hidden if user is already logged in
    hideAuthOverlay();
}
 // Fade in effect - keep this
document.body.style.opacity = 1;
});





