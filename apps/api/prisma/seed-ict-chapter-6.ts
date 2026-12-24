import type { PrismaClient } from '@prisma/client';
import type { ChapterLesson } from './ssc-chapter-kit';
import { ictChapter6CqAnswers } from './seed-ict-chapter-6-cq-answers';
import { batch1, kit } from './seed-ict-chapter-6-questions';
import { batch2 } from './seed-ict-chapter-6-questions-batch2';

/** Keeps backslashes as written. */
const r = String.raw;
/** Fenced Python program and its terminal output (a backtick cannot sit inside a raw template). */
const py = (code: string) => '```python\n' + code + '\n```';
const out = (text: string) => '```text\n' + text + '\n```';
const lab = (tab: string) => `ict-programming-lab.html#tab=${tab}`;

const lessons: ChapterLesson[] = [
  {
    title: '৬.১ সমস্যা সমাধান ও প্রোগ্রামিং ভাষা (Problem Solving and Programming Languages)',
    titleBangla: 'সমস্যা সমাধান, প্রোগ্রামিং ভাষা আর অনুবাদক',
    learningGoal: 'সমস্যা সমাধানের ধাপ, প্রোগ্রামিং ভাষা, মেশিন কোড এবং কম্পাইলার ও ইন্টারপ্রেটারের পার্থক্য বুঝতে পারা।',
    explanation: r`### ১. সমস্যা সমাধান
**সমস্যা সমাধান** হলো বাধাটি চিনে, তার প্রকৃতি বুঝে, পার হওয়ার উপায় বের করার প্রক্রিয়া। সাধারণ ধাপ:

1. সমস্যাটি সংজ্ঞায়িত করা।
2. সম্ভাব্য সমাধানগুলো ভাবা।
3. বিকল্প সমাধানগুলো মূল্যায়ন করা।
4. সেরা সমাধানটি বাস্তবায়ন করা।

আগে সমস্যা না বুঝে কোড লিখলে প্রোগ্রাম চললেও ভুল কাজের উত্তর দেয়। তাই প্রোগ্রামিং শুরু হয় সমস্যা বোঝা থেকে।

### ২. মেশিন ভাষা ও প্রোগ্রামিং ভাষা
কম্পিউটার সরাসরি বোঝে শুধু ০ আর ১ দিয়ে তৈরি **মেশিন কোড** (মেশিন ভাষা)। মানুষের পক্ষে ০ আর ১ দিয়ে নির্দেশ লেখা কঠিন। তাই আমরা নির্দিষ্ট নিয়ম মেনে **প্রোগ্রামিং ভাষায়** (সি, সি++, পাইথন, জাভা) লিখি। **অনুবাদক প্রোগ্রাম** সেই লেখাকে মেশিন কোডে রূপান্তর করে।

### ৩. কম্পাইলার ও ইন্টারপ্রেটার
| বিষয় | কম্পাইলার | ইন্টারপ্রেটার |
| :--- | :--- | :--- |
| কীভাবে রূপান্তর করে | সব নির্দেশ একসাথে | একটি একটি করে, ধারাবাহিকভাবে |
| কোথাও ভুল থাকলে | রূপান্তরই করতে পারে না | ভুল নির্দেশে পৌঁছে থেমে যায় |
| আগের সঠিক নির্দেশ | চলে না | চলে যায় |

বাস্তবে পাইথনের একটি সূক্ষ্ম ব্যাপার আছে। বন্ধনী বা কোলন বাদ পড়ার মতো **গঠনগত (syntax) ভুল** থাকলে পাইথন কোনো লাইনই চালায় না। অচেনা নাম ব্যবহারের মতো **চলার সময়ের ভুল** হলে আগের লাইনগুলো চলে, তারপর ভুল লাইনে থেমে যায়।

### ৪. কোন ভাষা শিখব
সব প্রোগ্রামিং ভাষার মূল গঠন একই রকম, পার্থক্য মূলত লেখার নিয়মে। যেমন সি ভাষায় নির্দেশের শেষে সেমিকোলন দিতে হয়, পাইথনে হয় না। তাই যেকোনো একটি ভালো করে শিখলে অন্যগুলো সহজ হয়। নতুনদের জন্য পাইথন ভালো সূচনা, কারণ এর লেখার নিয়ম সরল।

### ৫. যেসব ভুল হয়
- অনুবাদক আর প্রোগ্রামিং ভাষাকে এক মনে করা। পাইথন ভাষা, আর ইন্টারপ্রেটার সেই ভাষা রূপান্তরের প্রোগ্রাম।
- ইন্টারপ্রেটার ভুল পেলে ভুল লাইন বাদ দিয়ে পরেরটি চালায় ভাবা। সে সেখানেই থেমে যায়।`,
    importantTerms: [
      { termBangla: 'মেশিন কোড', termEnglish: 'Machine Code', definition: '০ ও ১ দিয়ে তৈরি বাইনারি নির্দেশ, যা কম্পিউটার সরাসরি বোঝে।' },
      { termBangla: 'প্রোগ্রামিং ভাষা', termEnglish: 'Programming Language', definition: 'নির্দিষ্ট নিয়মে কম্পিউটারের জন্য নির্দেশ লেখার ভাষা।' },
      { termBangla: 'কম্পাইলার', termEnglish: 'Compiler', definition: 'সব নির্দেশ একসাথে মেশিন কোডে রূপান্তরকারী অনুবাদক প্রোগ্রাম।' },
      { termBangla: 'ইন্টারপ্রেটার', termEnglish: 'Interpreter', definition: 'একটি একটি করে নির্দেশ রূপান্তরকারী অনুবাদক প্রোগ্রাম।' },
    ],
    workedExample: {
      problem: 'একটি প্রোগ্রামে তিনটি লাইন আছে। দ্বিতীয় লাইনে একটি অচেনা নাম ছাপাতে বলা হয়েছে। পাইথনে চালালে কী হবে?',
      stepByStepSolution: [
        'প্রোগ্রামটি:',
        py("print('Start')\nprint(total)\nprint('End')"),
        'আউটপুট:',
        out("Start\nNameError: name 'total' is not defined"),
        '1. প্রথম লাইন ঠিক, তাই `Start` ছাপা হয়।\n2. দ্বিতীয় লাইনে `total` নামে কিছু রাখা হয়নি, তাই ভুলের বার্তা আসে।\n3. প্রোগ্রাম সেখানেই থামে, তাই `End` ছাপা হয় না। (আসল বার্তায় আগে ফাইল ও লাইন নম্বরও থাকে।)',
      ].join('\n\n'),
    },
    memoryAid: 'কম্পাইলার "সব একসাথে", ইন্টারপ্রেটার "একটা একটা করে"।',
    lab: lab('translate'),
  },
  {
    title: '৬.২ পাইথনে শুরু ও চলক (Getting Started with Python and Variables)',
    titleBangla: 'Thonny, print() আর ভ্যারিয়েবল',
    learningGoal: 'print() দিয়ে লেখা দেখানো, সঠিক নিয়মে চলকের নাম দেওয়া এবং মান অ্যাসাইন করতে পারা।',
    explanation: r`### ১. প্রোগ্রাম লেখার পরিবেশ
প্রথমে পাইথন ইনস্টল করতে হয়, তারপর কোড লেখার জন্য পাঠ্যবই অনুযায়ী **Thonny** সফটওয়্যার। উপরের অংশে কোড লেখা হয়, **Run** বাটনে চালানো হয়, আর নিচের **Shell** অংশে আউটপুট আসে। Save বাটনে নাম দিয়ে ফাইল রাখা যায়।

### ২. print() ফাংশন
পর্দায় কিছু দেখাতে ${'`print()`'} ব্যবহার করা হয়। লেখা দেখাতে তাকে উদ্ধৃতি চিহ্নের ভেতরে রাখতে হয়। বাংলা লেখাও দেখানো যায়।

${py("print('Hello World!')\nprint('আমি বাংলাদেশকে ভালবাসি')")}

আউটপুট:

${out('Hello World!\nআমি বাংলাদেশকে ভালবাসি')}

### ৩. চলক বা ভ্যারিয়েবল
**ভ্যারিয়েবল** একটি বাক্সের মতো, যার ভেতরে একটি ডেটা রাখা যায়। ${'`=`'} চিহ্ন দিয়ে মান রাখাকে **অ্যাসাইন** করা বলে। নতুন মান রাখলে আগের মান মুছে যায়। পাইথনে আগে থেকে ডেটা টাইপ ঘোষণা করতে হয় না।

${py('value_now = 1\nprint(value_now)\nvalue_now = 2\nprint(value_now)\nvalue_now = 3\nprint(value_now)')}

আউটপুট:

${out('1\n2\n3')}

### ৪. নাম দেওয়ার নিয়ম
| নিয়ম | ভুল | সঠিক |
| :--- | :--- | :--- |
| নাম হবে একটিই শব্দ, ফাঁকা জায়গা নয় | National ID | National_ID |
| শুরু হবে অক্ষর বা আন্ডারস্কোর দিয়ে | 9abc | abc9 |
| অন্য প্রতীক চলবে না | z!yan | z_yan |
| কীওয়ার্ড নাম হবে না | class | class_name |

পাইথন **কেস সেনসিটিভ**: ${'`My_variable`'} আর ${'`my_variable`'} দুটি আলাদা চলক। পাঠ্যবই অনুযায়ী পাইথন ৩.১০ এ ৩৫টি কীওয়ার্ড আছে, যেমন False, True, None, and, if, else, while, for, break, continue।

পাঠ্যবই ${'`print`'} কেও নাম হিসেবে ব্যবহার করতে মানা করে। আসলে এটি কীওয়ার্ড নয়, পাইথনের তৈরি ফাংশনের নাম। নাম দিলে সাথে সাথে ভুল দেখায় না, কিন্তু পরে ${'`print()`'} আর কাজ করে না। তাই এমন নাম দিও না।

### ৫. যেসব ভুল হয়
- ${'`print(age)`'} আর ${'`print(\'age\')`'} এক ভাবা। প্রথমটি চলকের মান দেখায়, দ্বিতীয়টি age শব্দটি।
- ${'`=`'} কে "সমান কি না" পরীক্ষা ভাবা। এটি ডানের মান বামের চলকে রাখে।`,
    importantTerms: [
      { termBangla: 'চলক', termEnglish: 'Variable', definition: 'প্রোগ্রামে ডেটা রাখার নাম দেওয়া জায়গা, যার মান বদলানো যায়।' },
      { termBangla: 'ভ্যালু অ্যাসাইন', termEnglish: 'Value Assignment', definition: '= চিহ্ন দিয়ে চলকে মান রাখা।' },
      { termBangla: 'কীওয়ার্ড', termEnglish: 'Keyword', definition: 'ভাষার সংরক্ষিত শব্দ, যা চলক বা ফাংশনের নাম হতে পারে না।' },
    ],
    workedExample: {
      problem: 'age নামের চলকে 25 রেখে দেখাও, তারপর মান বদলে 26 করে আবার দেখাও।',
      stepByStepSolution: [
        py("age = 25\nprint(age)\nage = 26\nprint(age)\nprint('age')"),
        'আউটপুট:',
        out('25\n26\nage'),
        '1. প্রথমে age বাক্সে 25 থাকে।\n2. নতুন করে 26 রাখায় 25 মুছে যায়।\n3. শেষ লাইনে উদ্ধৃতি থাকায় মান নয়, age শব্দটিই ছাপা হয়।',
      ].join('\n\n'),
    },
    memoryAid: 'নামের শুরুতে অক্ষর বা _ , মাঝে ফাঁকা নয়, কীওয়ার্ড নয়।',
    lab: lab('variable'),
  },
  {
    title: '৬.৩ ডেটা টাইপ, কাস্টিং ও ইনপুট (Data Types, Casting and Input)',
    titleBangla: 'ডেটার ধরন বদলানো আর ইনপুট নেওয়া',
    learningGoal: 'int, float, str ও bool চিনতে, টাইপ কাস্টিং করতে এবং input() দিয়ে ডেটা নিতে পারা।',
    explanation: r`### ১. ডেটা টাইপ
ডেটার ধরনই ঠিক করে মেমরিতে তা কতটা জায়গা নেবে এবং তার ওপর কী কাজ করা যাবে।

| টাইপ | কী রাখে | উদাহরণ |
| :--- | :--- | :--- |
| int | পূর্ণসংখ্যা | EmpId_no = 5 |
| float | ভগ্নাংশযুক্ত সংখ্যা | Age = 45.50 |
| str | লেখা, উদ্ধৃতির ভেতরে | b = 'Dhaka' |
| bool | সত্য বা মিথ্যা | a = True |

${'`type()`'} দিয়ে চলকের টাইপ জানা যায়।

${py('test_variable = 73.07\nprint(test_variable)\nprint(type(test_variable))')}

আউটপুট:

${out("73.07\n<class 'float'>")}

### ২. টাইপ কাস্টিং
এক টাইপ থেকে অন্য টাইপে রূপান্তর হলো **কাস্টিং**। ${'`int()`'}, ${'`float()`'} ও ${'`str()`'} এই কাজ করে।

${py('print(int(2.8))\nprint(int("3"))\nprint(float(1))\nprint(float("4.2"))\nprint(str(3.0))')}

আউটপুট:

${out('2\n3\n1.0\n4.2\n3.0')}

${'`int(2.8)`'} গোল করে 3 বানায় না, দশমিকের পরের অংশ ফেলে দেয়।

### ৩. ইনপুট নেওয়া
${'`input()`'} এলে প্রোগ্রাম থেমে ব্যবহারকারীর লেখার অপেক্ষা করে। যা-ই লেখা হোক, তা **str** হিসেবে আসে। সংখ্যা দিয়ে হিসাব করতে হলে কাস্টিং লাগে। উদ্ধৃতির ভেতরে নির্দেশনাও লেখা যায়।

${py("test_input = int(input('Insert an integer number:'))\nprint('This is your integer number:', test_input)")}

আউটপুট (ব্যবহারকারী 1245 লিখলে):

${out('Insert an integer number:1245\nThis is your integer number: 1245')}

${'`print()`'} এ কমা দিয়ে একাধিক জিনিস দিলে মাঝে একটি করে ফাঁকা জায়গা বসে।

### ৪. যেসব ভুল হয়
- ইনপুটকে সরাসরি সংখ্যা ভাবা। ${"`'5' + '3'`"} এর ফল 53, কারণ লেখা পাশাপাশি জোড়া লাগে।
- ${'`int("2.8")`'} লেখা। এতে ভুল দেখায়; আগে ${'`float()`'} করতে হয়।
- True ও False কে ছোট হাতে লেখা।`,
    importantTerms: [
      { termBangla: 'ডেটা টাইপ', termEnglish: 'Data Type', definition: 'ডেটার ধরন, যেমন int, float, str, bool।' },
      { termBangla: 'টাইপ কাস্টিং', termEnglish: 'Type Casting', definition: 'ডেটাকে এক টাইপ থেকে অন্য টাইপে রূপান্তর।' },
      { termBangla: 'ইনপুট', termEnglish: 'Input', definition: 'প্রোগ্রাম চলার সময় ব্যবহারকারীর দেওয়া তথ্য।' },
    ],
    workedExample: {
      problem: 'দুটি পূর্ণসংখ্যা ইনপুট নিয়ে তাদের যোগফল দেখাও।',
      stepByStepSolution: [
        py("num1 = int(input('Insert the first integer:'))\nnum2 = int(input('Insert the second integer:'))\nresult = num1 + num2\nprint('The sum of', num1, 'and', num2, 'is', result)"),
        'আউটপুট:',
        out('Insert the first integer:50\nInsert the second integer:100\nThe sum of 50 and 100 is 150'),
        '1. int() না দিলে দুটি লেখা জুড়ে 50100 হতো।\n2. যোগফল result চলকে রাখা হয়।\n3. কমা দিয়ে লেখা ও চলক একসাথে ছাপা হয়।',
      ].join('\n\n'),
    },
    memoryAid: 'input() যা দেয় সবই str; হিসাবের আগে int() বা float()।',
    lab: lab('casting'),
  },
  {
    title: '৬.৪ গাণিতিক ও তুলনা অপারেটর (Arithmetic and Comparison Operators)',
    titleBangla: 'হিসাব আর তুলনার চিহ্ন',
    learningGoal: 'গাণিতিক ও রিলেশনাল অপারেটর দিয়ে হিসাব ও তুলনা করতে পারা।',
    explanation: r`### ১. গাণিতিক অপারেটর
| অপারেটর | কাজ | a = 17, b = 5 হলে |
| :--- | :--- | :--- |
| + | যোগ | 22 |
| - | বিয়োগ | 12 |
| * | গুণ | 85 |
| / | ভাগ | 3.4 |
| % | ভাগশেষ (মডুলো) | 2 |

পাইথনে ${'`/`'} সবসময় float দেয়, ভাগ মিলে গেলেও। তাই ${'`10 / 2`'} এর ফল 5.0। ${'`%`'} দেয় শুধু ভাগশেষ, তাই জোড়-বিজোড় বা বিভাজ্যতা যাচাইয়ে এটি কাজে লাগে।

${py('a = 17\nb = 5\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a % b)\nprint(10 / 2)')}

আউটপুট:

${out('22\n12\n85\n3.4\n2\n5.0')}

### ২. রিলেশনাল (তুলনা) অপারেটর
তুলনার ফল সবসময় True বা False।

| অপারেটর | অর্থ |
| :--- | :--- |
| == | সমান |
| != | অসমান |
| < | ছোট |
| <= | ছোট বা সমান |
| > | বড় |
| >= | বড় বা সমান |

অপারেটরের দুই পাশে চলক বা গাণিতিক রাশিও থাকতে পারে। তখন আগে হিসাব হয়, পরে তুলনা।

${py('x = 10\nprint(x == 10)\nprint(x != 10)\nprint(x >= 10)\nprint(x < 4 + 5)')}

আউটপুট:

${out('True\nFalse\nTrue\nFalse')}

### ৩. অগ্রাধিকার
গুণ, ভাগ ও ভাগশেষ আগে হয়, তারপর যোগ-বিয়োগ। বন্ধনী থাকলে সেটি সবার আগে।

### ৪. যেসব ভুল হয়
- ${'`=`'} আর ${'`==`'} গুলিয়ে ফেলা। প্রথমটি মান রাখে, দ্বিতীয়টি তুলনা করে।
- ${'`%`'} কে শতকরা ভাবা। পাইথনে এটি ভাগশেষ।
- ${'`=>`'} লেখা। সঠিক চিহ্ন ${'`>=`'}।`,
    importantTerms: [
      { termBangla: 'অপারেটর', termEnglish: 'Operator', definition: 'যে চিহ্ন দিয়ে হিসাব বা তুলনার কাজ করা হয়।' },
      { termBangla: 'অপারেন্ড', termEnglish: 'Operand', definition: 'অপারেটর যার ওপর কাজ করে।' },
      { termBangla: 'মডুলো', termEnglish: 'Modulo', definition: 'ভাগ করলে যে ভাগশেষ থাকে তা বের করার অপারেটর (%)।' },
    ],
    workedExample: {
      problem: '137 মিনিটে কত ঘণ্টা কত মিনিট?',
      stepByStepSolution: [
        py("total = 137\nminutes = total % 60\nhours = int((total - minutes) / 60)\nprint(hours, 'hour', minutes, 'minute')"),
        'আউটপুট:',
        out('2 hour 17 minute'),
        '1. 137 কে 60 দিয়ে ভাগ করলে ভাগশেষ 17, এটাই বাকি মিনিট।\n2. ভাগশেষ বাদ দিলে থাকে 120, যা 60 দিয়ে ভাগ করলে 2.0।\n3. / দশমিক সংখ্যা দেয় বলে int() করে 2 নেওয়া হলো।',
      ].join('\n\n'),
    },
    memoryAid: 'এক "=" রাখে, দুই "==" দেখে।',
    lab: lab('operator'),
  },
  {
    title: '৬.৫ শর্তের ব্যবহার (Conditional Statements)',
    titleBangla: 'if, if...else, elif আর match',
    learningGoal: 'শর্ত অনুযায়ী আলাদা কাজ করাতে if, if...else, elif ও match ব্যবহার করতে পারা।',
    explanation: r`### ১. if স্টেটমেন্ট
শর্ত সত্য হলেই ভেতরের অংশ (body) চলে। শর্তের শেষে **কোলন** দিতে হয়, আর ভেতরের লাইনগুলো ডানে সরিয়ে (indentation) লিখতে হয়। পাইথন এই ফাঁকা জায়গা দেখেই বোঝে কোনটি শর্তের ভেতরে।

### ২. কোনটি কখন
| গঠন | কখন ব্যবহার |
| :--- | :--- |
| if | শর্ত সত্য হলে কিছু করা, না হলে কিছু নয় |
| if...else | দুটি পথের ঠিক একটি |
| if...elif...else | তিন বা বেশি পথের একটি |
| match...case | একটি চলকের নির্দিষ্ট মান অনুযায়ী বাছাই |

### ৩. if...else: জোড় না বিজোড়
${py("num = int(input('Insert a number= '))\nif num % 2 != 0:\n    print('The number is odd')\nelse:\n    print('The number is even')")}

আউটপুট:

${out('Insert a number= 67\nThe number is odd')}

### ৪. elif: ধনাত্মক, ঋণাত্মক না শূন্য
উপর থেকে শর্ত যাচাই হয়। প্রথম যেটি সত্য, শুধু সেটি চলে; বাকিগুলো আর দেখা হয় না।

${py("num = int(input('Insert a number: '))\nif num > 0:\n    print('The number is positive')\nelif num < 0:\n    print('The number is negative')\nelse:\n    print('It is zero')")}

আউটপুট:

${out('Insert a number: 7\nThe number is positive')}

### ৫. match স্টেটমেন্ট
অনেক elif এর বদলে ${'`match`'} লেখা যায় (পাইথন ৩.১০ বা নতুন)। কোনো case না মিললে ${'`case _`'} চলে।

${py("char = input('Enter the letter: ')\nmatch char:\n    case 'a' | 'e' | 'i' | 'o' | 'u':\n        print(char, 'is a vowel')\n    case _:\n        print(char, 'is a consonant')")}

আউটপুট:

${out('Enter the letter: d\nd is a consonant')}

পাঠ্যবইয়ে match এর সাথে break এর কথা আছে, কিন্তু পাইথনে একটি case চলার পর match নিজেই শেষ হয়, break লাগে না। এই প্রোগ্রাম ইংরেজি ছোট হাতের অক্ষর ধরে নেয়; অন্য যেকোনো কিছুকে consonant বলবে।

### ৬. যেসব ভুল হয়
- কোলন বা indentation বাদ দেওয়া।
- ${'`else`'} এর পাশে শর্ত লেখা। else এর কোনো শর্ত থাকে না।
- ${'`mark > 40`'} লিখে ঠিক 40 পাওয়া শিক্ষার্থীকে ফেল করানো; হবে ${'`mark >= 40`'}।`,
    importantTerms: [
      { termBangla: 'শর্ত', termEnglish: 'Condition', definition: 'যে রাশির মান সত্য বা মিথ্যা হয় এবং যা দেখে কাজ ঠিক হয়।' },
      { termBangla: 'ইন্ডেন্টেশন', termEnglish: 'Indentation', definition: 'লাইনের শুরুতে ফাঁকা রেখে কোন অংশ কার ভেতরে তা বোঝানো।' },
      { termBangla: 'বডি', termEnglish: 'Body', definition: 'শর্ত সত্য হলে যে নির্দেশগুলো চলে।' },
    ],
    workedExample: {
      problem: 'কোনো বর্ষ অধিবর্ষ (Leap year) কিনা নির্ণয় করো।',
      stepByStepSolution: [
        '400 দিয়ে বিভাজ্য হলে অধিবর্ষ। নইলে 100 দিয়ে বিভাজ্য হলে নয়। নইলে 4 দিয়ে বিভাজ্য হলে অধিবর্ষ।',
        py("year = int(input('Enter the year (4 Digit) to check :'))\nif year % 400 == 0 or (year % 100 != 0 and year % 4 == 0):\n    print(year, 'is a leap year.')\nelse:\n    print(year, 'is not a leap year.')"),
        '2012 দিলে:',
        out('Enter the year (4 Digit) to check :2012\n2012 is a leap year.'),
        '1900 দিলে:',
        out('Enter the year (4 Digit) to check :1900\n1900 is not a leap year.'),
        '1900, 4 দিয়ে বিভাজ্য হলেও 100 দিয়ে বিভাজ্য এবং 400 দিয়ে নয়, তাই অধিবর্ষ নয়।',
      ].join('\n\n'),
    },
    memoryAid: 'if শুরু, elif মাঝে, else শেষে; প্রথম সত্যটিই জেতে।',
    lab: lab('condition'),
  },
  {
    title: '৬.৬ লুপের ব্যবহার (Loops)',
    titleBangla: 'for, while, continue আর break',
    learningGoal: 'for ও while লুপ দিয়ে একই কাজ বার বার করা এবং continue, break ব্যবহার করতে পারা।',
    explanation: r`### ১. লুপ কেন
একই কাজ বার বার করাতে বার বার লিখতে হয় না, **লুপ** ব্যবহার করলেই হয়।

### ২. for লুপ
কতবার চলবে জানা থাকলে ${'`for`'} সুবিধাজনক। ${'`range(start, stop, step)`'} start থেকে শুরু করে, step করে এগোয়, **stop এ পৌঁছানোর আগেই থামে**।

| লেখা | যে মানগুলো পাওয়া যায় |
| :--- | :--- |
| range(1, 6) | 1 2 3 4 5 |
| range(1, 10, 3) | 1 4 7 |
| range(6, 1, -1) | 6 5 4 3 2 |

${py("for i in range(1, 6):\n    print('ICT')")}

আউটপুট:

${out('ICT\nICT\nICT\nICT\nICT')}

পাঠ্যবইয়ের গঠন দেখানোর অংশে ${'`//`'}, সেমিকোলন ও দ্বিতীয় বন্ধনী আছে। এগুলো সি ভাষার ধরন; পাইথনে মন্তব্য লেখা হয় # দিয়ে, আর ব্লক বোঝানো হয় indentation দিয়ে।

### ৩. while লুপ
শর্ত সত্য থাকা পর্যন্ত ${'`while`'} চলে। শর্ত শুরুতেই যাচাই হয়, তাই শুরুতে মিথ্যা হলে একবারও চলে না। কাউন্টারের শুরুর মান, শর্ত আর বাড়ানো বা কমানো, তিনটিই লাগে। না বাড়ালে লুপ থামে না।

${py("count = 1\nwhile count <= 3:\n    print('ICT')\n    count = count + 1")}

আউটপুট:

${out('ICT\nICT\nICT')}

### ৪. continue, break ও pass
- ${'`continue`'}: চলতি পাকের বাকি অংশ বাদ দিয়ে পরের পাকে যায়।
- ${'`break`'}: লুপ থেকেই বেরিয়ে যায়।
- ${'`pass`'}: কিছুই করে না; খালি ব্লক রাখা যায় না বলে জায়গা ভরতে লাগে।

${py("for num in range(1, 11):\n    if num == 4:\n        continue\n    print(num, end=' ')")}

আউটপুট:

${out('1 2 3 5 6 7 8 9 10')}

পাঠ্যবইয়ের পৃষ্ঠা ১৩৩ এর নমুনা ফলাফলে 6 বাদ পড়েছে; আসল আউটপুটে 6 থাকে।

### ৫. নেস্টেড লুপ
লুপের ভেতরে লুপ হলো **নেস্টেড লুপ**। বাইরের লুপের এক পাকে ভেতরের লুপ পুরোটা শেষ হয়।

${py("for i in range(1, 4):\n    for j in range(1, i + 1):\n        print(j, end=' ')\n    print()")}

আউটপুট:

${out('1\n1 2\n1 2 3')}

### ৬. যেসব ভুল হয়
- ${'`range(1, 5)`'} এ 5 আসবে ভাবা।
- while এর ভেতরে কাউন্টার বাড়াতে ভুলে যাওয়া।
- continue আর break এক ভাবা।`,
    importantTerms: [
      { termBangla: 'লুপ', termEnglish: 'Loop', definition: 'একই নির্দেশ বার বার চালানোর ব্যবস্থা।' },
      { termBangla: 'কাউন্টার ভ্যারিয়েবল', termEnglish: 'Counter Variable', definition: 'যে চলক দিয়ে লুপের পাক গোনা হয়।' },
      { termBangla: 'নেস্টেড লুপ', termEnglish: 'Nested Loop', definition: 'একটি লুপের ভেতরে আরেকটি লুপ।' },
    ],
    workedExample: {
      problem: 'while লুপ দিয়ে 1 থেকে 100 পর্যন্ত সংখ্যার যোগফল বের করো।',
      stepByStepSolution: [
        py("sum = 0\ncount = 1\nwhile count <= 100:\n    sum = sum + count\n    count = count + 1\nprint('The sum of the value is', sum)"),
        'আউটপুট:',
        out('The sum of the value is 5050'),
        '1. sum শুরু হয় 0 থেকে।\n2. প্রতি পাকে count যোগ হয়, তারপর count এক বাড়ে।\n3. count 101 হলে শর্ত মিথ্যা হয়ে লুপ থামে। print লাইনটি লুপের বাইরে, তাই একবারই ছাপে।',
      ].join('\n\n'),
    },
    memoryAid: 'range এর stop বাদ; continue "এই পাক বাদ", break "লুপ শেষ"।',
    lab: lab('loop'),
  },
];

export const topicsWithoutLab: number[] = [];

export const seedChapter = (prisma: PrismaClient) =>
  kit.seed(prisma, lessons, [...batch1, ...batch2], ictChapter6CqAnswers);
