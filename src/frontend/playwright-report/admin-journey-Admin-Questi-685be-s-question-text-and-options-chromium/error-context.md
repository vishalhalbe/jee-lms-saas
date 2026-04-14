# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin-journey.spec.ts >> Admin: Question Preview Modal >> Preview modal shows question text and options
- Location: e2e/admin-journey.spec.ts:114:3

# Error details

```
Error: expect(received).toMatch(expected)

Expected pattern: /\(A\)|Option A|^A\.|A\)/m
Received string:  "JEE Prep
Admin Panel
Dashboard
Questions
Analytics
Settings
AD
Admin
Student View
Admin Dashboard
3 Pending·
Manage questions, uploads, and analytics·
Create New Question·
847·
Total Questions·
+12% this week·
23·
Pending Review·
+5 added today·
792·
Approved·
+8% this week·
3.8%·
Rejection Rate·
-0.5% this week·
87.4%·
Avg AI Confidence·
+2.1% this week·
PDF Upload & AI Extraction·
Drop PDF here or click to browse·
Supports JEE PYQ papers in PDF format·
Choose File·
Recent Uploads·
JEE_2024_Paper1.pdf·
Physics · 30 questions·
Done·
JEE_2023_Chemistry.pdf·
Chemistry · 25 questions·
Done·
JEE_Maths_2022.pdf·
Mathematics · 28 questions·
Processing
Questions by Subject
⚡
Physics
3 / 10
🧪
Chemistry
3 / 10
∑
Mathematics
4 / 10
Pending Actions
Create Question
Review Pending (3)
Question Management
10 total
All
Physics
Chemistry
Mathematics
All
Approved
Pending
Rejected
All
Easy
Medium
Hard
	ID·
Subject
	Topic·
Difficulty··
Status
	Submitted By	AI Score·
Year
	Actions
	PHY001	Physics	Capacitors	Easy·
Approved	AI Extractor v2	97%	2024··
	PHY002	Physics	Rotational Motion	Hard·
Approved	AI Extractor v2	95%	2024··
	PHY003	Physics	Wave Optics	Medium·
Pending	AI Extractor v2	88%	2024··
	CHEM001	Chemistry	Chemical Bonding	Easy·
Approved	AI Extractor v2	99%	2024··
	CHEM002	Chemistry	Organic Reactions	Medium·
Approved	AI Extractor v2	96%	2024··
	CHEM003	Chemistry	Coordination Compounds	Hard·
Rejected	AI Extractor v2	61%	2024··
	MATH001	Mathematics	Limits	Easy·
Approved	AI Extractor v2	98%	2024··
	MATH002	Mathematics	Integration	Medium·
Approved	AI Extractor v2	94%	2024··
	MATH003	Mathematics	Matrices	Hard·
Pending	AI Extractor v2	91%	2024··
	MATH004	Mathematics	Area Under Curves	Medium·
Pending	AI Extractor v2	93%	2024··
Showing 1–10 of 10 questions·
1
PHY001
Approved
Question Preview
Physics
Easy
2024·
A capacitor C is charged to voltage V and then connected to another identical uncharged capacitor. What is the final voltage across each capacitor?·
A
V
B
V/2
C
2V
D
V/4·
Topic·
Capacitors·
Submitted By·
AI Extractor v2·
Source File·
JEE_Main_2024_Jan27_Shift1.pdf·
AI Confidence·
97%·
AI Trick Solution
Close
Edit Question
Reject
Approve·
© 2026. Built with love using caffeine.ai"
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - link "JEE Prep" [ref=e7] [cursor=pointer]:
          - /url: /
          - img [ref=e9]
          - generic [ref=e11]: JEE Prep
        - img [ref=e12]
        - generic [ref=e14]:
          - img [ref=e15]
          - text: Admin Panel
      - navigation "Admin navigation" [ref=e17]:
        - link "Dashboard" [ref=e18] [cursor=pointer]:
          - /url: /admin
          - img [ref=e19]
          - text: Dashboard
        - link "Questions" [ref=e24] [cursor=pointer]:
          - /url: /admin/editor
          - img [ref=e25]
          - text: Questions
        - link "Analytics" [ref=e27] [cursor=pointer]:
          - /url: /admin/analytics
          - img [ref=e28]
          - text: Analytics
        - button "Settings" [ref=e30] [cursor=pointer]:
          - img [ref=e31]
          - text: Settings
      - generic [ref=e34]:
        - generic [ref=e35]:
          - generic [ref=e36]: AD
          - generic [ref=e37]: Admin
        - button "Student View" [ref=e38] [cursor=pointer]
  - main [ref=e39]:
    - generic [ref=e40]:
      - generic [ref=e41]:
        - generic [ref=e42]:
          - generic [ref=e43]:
            - heading "Admin Dashboard" [level=1] [ref=e44]
            - generic [ref=e45]:
              - img [ref=e46]
              - text: 3 Pending
          - paragraph [ref=e49]: Manage questions, uploads, and analytics
        - button "Create New Question" [ref=e50] [cursor=pointer]:
          - img [ref=e51]
          - text: Create New Question
      - generic [ref=e52]:
        - generic [ref=e53]:
          - img [ref=e55]
          - paragraph [ref=e57]: "847"
          - paragraph [ref=e58]: Total Questions
          - paragraph [ref=e59]: +12% this week
        - generic [ref=e60]:
          - img [ref=e62]
          - paragraph [ref=e65]: "23"
          - paragraph [ref=e66]: Pending Review
          - paragraph [ref=e67]: +5 added today
        - generic [ref=e68]:
          - img [ref=e70]
          - paragraph [ref=e73]: "792"
          - paragraph [ref=e74]: Approved
          - paragraph [ref=e75]: +8% this week
        - generic [ref=e76]:
          - img [ref=e78]
          - paragraph [ref=e81]: 3.8%
          - paragraph [ref=e82]: Rejection Rate
          - paragraph [ref=e83]: "-0.5% this week"
        - generic [ref=e84]:
          - img [ref=e86]
          - paragraph [ref=e88]: 87.4%
          - paragraph [ref=e89]: Avg AI Confidence
          - paragraph [ref=e90]: +2.1% this week
      - generic [ref=e91]:
        - generic [ref=e92]:
          - heading "PDF Upload & AI Extraction" [level=2] [ref=e93]:
            - img [ref=e94]
            - text: PDF Upload & AI Extraction
          - generic [ref=e97] [cursor=pointer]:
            - img [ref=e99]
            - paragraph [ref=e102]: Drop PDF here or click to browse
            - paragraph [ref=e103]: Supports JEE PYQ papers in PDF format
            - button "Choose File" [ref=e104]
          - generic [ref=e105]:
            - paragraph [ref=e106]: Recent Uploads
            - generic [ref=e107]:
              - generic [ref=e108]:
                - img [ref=e109]
                - generic [ref=e112]:
                  - paragraph [ref=e113]: JEE_2024_Paper1.pdf
                  - paragraph [ref=e114]: Physics · 30 questions
                - generic [ref=e115]:
                  - img [ref=e116]
                  - text: Done
              - generic [ref=e119]:
                - img [ref=e120]
                - generic [ref=e123]:
                  - paragraph [ref=e124]: JEE_2023_Chemistry.pdf
                  - paragraph [ref=e125]: Chemistry · 25 questions
                - generic [ref=e126]:
                  - img [ref=e127]
                  - text: Done
              - generic [ref=e130]:
                - img [ref=e131]
                - generic [ref=e134]:
                  - paragraph [ref=e135]: JEE_Maths_2022.pdf
                  - paragraph [ref=e136]: Mathematics · 28 questions
                - generic [ref=e137]:
                  - img [ref=e138]
                  - text: Processing
        - generic [ref=e141]:
          - generic [ref=e142]:
            - heading "Questions by Subject" [level=3] [ref=e143]:
              - img [ref=e144]
              - text: Questions by Subject
            - generic [ref=e146]:
              - generic [ref=e148]:
                - generic [ref=e149]:
                  - generic [ref=e150]: ⚡
                  - text: Physics
                - generic [ref=e151]: 3 / 10
              - generic [ref=e155]:
                - generic [ref=e156]:
                  - generic [ref=e157]: 🧪
                  - text: Chemistry
                - generic [ref=e158]: 3 / 10
              - generic [ref=e162]:
                - generic [ref=e163]:
                  - generic [ref=e164]: ∑
                  - text: Mathematics
                - generic [ref=e165]: 4 / 10
          - generic [ref=e168]:
            - heading "Pending Actions" [level=3] [ref=e169]:
              - img [ref=e170]
              - text: Pending Actions
            - generic [ref=e172]:
              - button "Create Question" [ref=e173] [cursor=pointer]:
                - img [ref=e174]
                - text: Create Question
              - button "Review Pending (3)" [ref=e175] [cursor=pointer]:
                - img [ref=e176]
                - text: Review Pending (3)
      - generic [ref=e178]:
        - generic [ref=e179]:
          - generic [ref=e180]:
            - heading "Question Management 10 total" [level=2] [ref=e181]:
              - img [ref=e182]
              - text: Question Management
              - generic [ref=e184]: 10 total
            - generic [ref=e185]:
              - img [ref=e186]
              - textbox "Search questions, topics, IDs…" [ref=e189]
          - generic [ref=e190]:
            - img [ref=e192]
            - generic [ref=e194]:
              - button "All" [ref=e195] [cursor=pointer]
              - button "Physics" [ref=e196] [cursor=pointer]
              - button "Chemistry" [ref=e197] [cursor=pointer]
              - button "Mathematics" [ref=e198] [cursor=pointer]
            - generic [ref=e200]:
              - button "All" [ref=e201] [cursor=pointer]
              - button "approved" [ref=e202] [cursor=pointer]
              - button "pending" [ref=e203] [cursor=pointer]
              - button "rejected" [ref=e204] [cursor=pointer]
            - generic [ref=e206]:
              - button "All" [ref=e207] [cursor=pointer]
              - button "Easy" [ref=e208] [cursor=pointer]
              - button "Medium" [ref=e209] [cursor=pointer]
              - button "Hard" [ref=e210] [cursor=pointer]
        - table [ref=e212]:
          - rowgroup [ref=e213]:
            - row "Select all ID Subject Topic Difficulty Status Submitted By AI Score Year Actions" [ref=e214]:
              - columnheader "Select all" [ref=e215]:
                - checkbox "Select all" [ref=e216] [cursor=pointer]
              - columnheader "ID" [ref=e217]
              - columnheader "Subject" [ref=e218]:
                - button "Subject" [ref=e219] [cursor=pointer]:
                  - text: Subject
                  - img [ref=e220]
              - columnheader "Topic" [ref=e222]
              - columnheader "Difficulty" [ref=e223]:
                - button "Difficulty" [ref=e224] [cursor=pointer]:
                  - text: Difficulty
                  - img [ref=e225]
              - columnheader "Status" [ref=e227]:
                - button "Status" [ref=e228] [cursor=pointer]:
                  - text: Status
                  - img [ref=e229]
              - columnheader "Submitted By" [ref=e231]
              - columnheader "AI Score" [ref=e232]
              - columnheader "Year" [ref=e233]:
                - button "Year" [ref=e234] [cursor=pointer]:
                  - text: Year
                  - img [ref=e235]
              - columnheader "Actions" [ref=e237]
          - rowgroup [ref=e238]:
            - row "Select PHY001 PHY001 Physics Capacitors Easy Approved AI Extractor v2 97% 2024 View question Edit question Delete question" [ref=e239]:
              - cell "Select PHY001" [ref=e240]:
                - checkbox "Select PHY001" [ref=e241] [cursor=pointer]
              - cell "PHY001" [ref=e242]
              - cell "Physics" [ref=e243]:
                - generic [ref=e244]: Physics
              - cell "Capacitors" [ref=e245]
              - cell "Easy" [ref=e246]:
                - generic [ref=e247]: Easy
              - cell "Approved" [ref=e248]:
                - generic [ref=e249]:
                  - img [ref=e250]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e253]
              - cell "97%" [ref=e254]:
                - generic [ref=e255]: 97%
              - cell "2024" [ref=e256]
              - cell "View question Edit question Delete question" [ref=e257]:
                - generic [ref=e258]:
                  - button "View question" [active] [ref=e259] [cursor=pointer]:
                    - img [ref=e260]
                  - button "Edit question" [ref=e263] [cursor=pointer]:
                    - img [ref=e264]
                  - button "Delete question" [ref=e267] [cursor=pointer]:
                    - img [ref=e268]
            - row "Select PHY002 PHY002 Physics Rotational Motion Hard Approved AI Extractor v2 95% 2024 View question Edit question Delete question" [ref=e271]:
              - cell "Select PHY002" [ref=e272]:
                - checkbox "Select PHY002" [ref=e273] [cursor=pointer]
              - cell "PHY002" [ref=e274]
              - cell "Physics" [ref=e275]:
                - generic [ref=e276]: Physics
              - cell "Rotational Motion" [ref=e277]
              - cell "Hard" [ref=e278]:
                - generic [ref=e279]: Hard
              - cell "Approved" [ref=e280]:
                - generic [ref=e281]:
                  - img [ref=e282]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e285]
              - cell "95%" [ref=e286]:
                - generic [ref=e287]: 95%
              - cell "2024" [ref=e288]
              - cell "View question Edit question Delete question" [ref=e289]:
                - generic [ref=e290]:
                  - button "View question" [ref=e291] [cursor=pointer]:
                    - img [ref=e292]
                  - button "Edit question" [ref=e295] [cursor=pointer]:
                    - img [ref=e296]
                  - button "Delete question" [ref=e299] [cursor=pointer]:
                    - img [ref=e300]
            - row "Select PHY003 PHY003 Physics Wave Optics Medium Pending AI Extractor v2 88% 2024 View question Edit question Delete question" [ref=e303]:
              - cell "Select PHY003" [ref=e304]:
                - checkbox "Select PHY003" [ref=e305] [cursor=pointer]
              - cell "PHY003" [ref=e306]
              - cell "Physics" [ref=e307]:
                - generic [ref=e308]: Physics
              - cell "Wave Optics" [ref=e309]
              - cell "Medium" [ref=e310]:
                - generic [ref=e311]: Medium
              - cell "Pending" [ref=e312]:
                - generic [ref=e313]:
                  - img [ref=e314]
                  - text: Pending
              - cell "AI Extractor v2" [ref=e317]
              - cell "88%" [ref=e318]:
                - generic [ref=e319]: 88%
              - cell "2024" [ref=e320]
              - cell "View question Edit question Delete question" [ref=e321]:
                - generic [ref=e322]:
                  - button "View question" [ref=e323] [cursor=pointer]:
                    - img [ref=e324]
                  - button "Edit question" [ref=e327] [cursor=pointer]:
                    - img [ref=e328]
                  - button "Delete question" [ref=e331] [cursor=pointer]:
                    - img [ref=e332]
            - row "Select CHEM001 CHEM001 Chemistry Chemical Bonding Easy Approved AI Extractor v2 99% 2024 View question Edit question Delete question" [ref=e335]:
              - cell "Select CHEM001" [ref=e336]:
                - checkbox "Select CHEM001" [ref=e337] [cursor=pointer]
              - cell "CHEM001" [ref=e338]
              - cell "Chemistry" [ref=e339]:
                - generic [ref=e340]: Chemistry
              - cell "Chemical Bonding" [ref=e341]
              - cell "Easy" [ref=e342]:
                - generic [ref=e343]: Easy
              - cell "Approved" [ref=e344]:
                - generic [ref=e345]:
                  - img [ref=e346]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e349]
              - cell "99%" [ref=e350]:
                - generic [ref=e351]: 99%
              - cell "2024" [ref=e352]
              - cell "View question Edit question Delete question" [ref=e353]:
                - generic [ref=e354]:
                  - button "View question" [ref=e355] [cursor=pointer]:
                    - img [ref=e356]
                  - button "Edit question" [ref=e359] [cursor=pointer]:
                    - img [ref=e360]
                  - button "Delete question" [ref=e363] [cursor=pointer]:
                    - img [ref=e364]
            - row "Select CHEM002 CHEM002 Chemistry Organic Reactions Medium Approved AI Extractor v2 96% 2024 View question Edit question Delete question" [ref=e367]:
              - cell "Select CHEM002" [ref=e368]:
                - checkbox "Select CHEM002" [ref=e369] [cursor=pointer]
              - cell "CHEM002" [ref=e370]
              - cell "Chemistry" [ref=e371]:
                - generic [ref=e372]: Chemistry
              - cell "Organic Reactions" [ref=e373]
              - cell "Medium" [ref=e374]:
                - generic [ref=e375]: Medium
              - cell "Approved" [ref=e376]:
                - generic [ref=e377]:
                  - img [ref=e378]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e381]
              - cell "96%" [ref=e382]:
                - generic [ref=e383]: 96%
              - cell "2024" [ref=e384]
              - cell "View question Edit question Delete question" [ref=e385]:
                - generic [ref=e386]:
                  - button "View question" [ref=e387] [cursor=pointer]:
                    - img [ref=e388]
                  - button "Edit question" [ref=e391] [cursor=pointer]:
                    - img [ref=e392]
                  - button "Delete question" [ref=e395] [cursor=pointer]:
                    - img [ref=e396]
            - row "Select CHEM003 CHEM003 Chemistry Coordination Compounds Hard Rejected AI Extractor v2 61% 2024 View question Edit question Delete question" [ref=e399]:
              - cell "Select CHEM003" [ref=e400]:
                - checkbox "Select CHEM003" [ref=e401] [cursor=pointer]
              - cell "CHEM003" [ref=e402]
              - cell "Chemistry" [ref=e403]:
                - generic [ref=e404]: Chemistry
              - cell "Coordination Compounds" [ref=e405]
              - cell "Hard" [ref=e406]:
                - generic [ref=e407]: Hard
              - cell "Rejected" [ref=e408]:
                - generic [ref=e409]:
                  - img [ref=e410]
                  - text: Rejected
              - cell "AI Extractor v2" [ref=e414]
              - cell "61%" [ref=e415]:
                - generic [ref=e416]: 61%
              - cell "2024" [ref=e417]
              - cell "View question Edit question Delete question" [ref=e418]:
                - generic [ref=e419]:
                  - button "View question" [ref=e420] [cursor=pointer]:
                    - img [ref=e421]
                  - button "Edit question" [ref=e424] [cursor=pointer]:
                    - img [ref=e425]
                  - button "Delete question" [ref=e428] [cursor=pointer]:
                    - img [ref=e429]
            - row "Select MATH001 MATH001 Mathematics Limits Easy Approved AI Extractor v2 98% 2024 View question Edit question Delete question" [ref=e432]:
              - cell "Select MATH001" [ref=e433]:
                - checkbox "Select MATH001" [ref=e434] [cursor=pointer]
              - cell "MATH001" [ref=e435]
              - cell "Mathematics" [ref=e436]:
                - generic [ref=e437]: Mathematics
              - cell "Limits" [ref=e438]
              - cell "Easy" [ref=e439]:
                - generic [ref=e440]: Easy
              - cell "Approved" [ref=e441]:
                - generic [ref=e442]:
                  - img [ref=e443]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e446]
              - cell "98%" [ref=e447]:
                - generic [ref=e448]: 98%
              - cell "2024" [ref=e449]
              - cell "View question Edit question Delete question" [ref=e450]:
                - generic [ref=e451]:
                  - button "View question" [ref=e452] [cursor=pointer]:
                    - img [ref=e453]
                  - button "Edit question" [ref=e456] [cursor=pointer]:
                    - img [ref=e457]
                  - button "Delete question" [ref=e460] [cursor=pointer]:
                    - img [ref=e461]
            - row "Select MATH002 MATH002 Mathematics Integration Medium Approved AI Extractor v2 94% 2024 View question Edit question Delete question" [ref=e464]:
              - cell "Select MATH002" [ref=e465]:
                - checkbox "Select MATH002" [ref=e466] [cursor=pointer]
              - cell "MATH002" [ref=e467]
              - cell "Mathematics" [ref=e468]:
                - generic [ref=e469]: Mathematics
              - cell "Integration" [ref=e470]
              - cell "Medium" [ref=e471]:
                - generic [ref=e472]: Medium
              - cell "Approved" [ref=e473]:
                - generic [ref=e474]:
                  - img [ref=e475]
                  - text: Approved
              - cell "AI Extractor v2" [ref=e478]
              - cell "94%" [ref=e479]:
                - generic [ref=e480]: 94%
              - cell "2024" [ref=e481]
              - cell "View question Edit question Delete question" [ref=e482]:
                - generic [ref=e483]:
                  - button "View question" [ref=e484] [cursor=pointer]:
                    - img [ref=e485]
                  - button "Edit question" [ref=e488] [cursor=pointer]:
                    - img [ref=e489]
                  - button "Delete question" [ref=e492] [cursor=pointer]:
                    - img [ref=e493]
            - row "Select MATH003 MATH003 Mathematics Matrices Hard Pending AI Extractor v2 91% 2024 View question Edit question Delete question" [ref=e496]:
              - cell "Select MATH003" [ref=e497]:
                - checkbox "Select MATH003" [ref=e498] [cursor=pointer]
              - cell "MATH003" [ref=e499]
              - cell "Mathematics" [ref=e500]:
                - generic [ref=e501]: Mathematics
              - cell "Matrices" [ref=e502]
              - cell "Hard" [ref=e503]:
                - generic [ref=e504]: Hard
              - cell "Pending" [ref=e505]:
                - generic [ref=e506]:
                  - img [ref=e507]
                  - text: Pending
              - cell "AI Extractor v2" [ref=e510]
              - cell "91%" [ref=e511]:
                - generic [ref=e512]: 91%
              - cell "2024" [ref=e513]
              - cell "View question Edit question Delete question" [ref=e514]:
                - generic [ref=e515]:
                  - button "View question" [ref=e516] [cursor=pointer]:
                    - img [ref=e517]
                  - button "Edit question" [ref=e520] [cursor=pointer]:
                    - img [ref=e521]
                  - button "Delete question" [ref=e524] [cursor=pointer]:
                    - img [ref=e525]
            - row "Select MATH004 MATH004 Mathematics Area Under Curves Medium Pending AI Extractor v2 93% 2024 View question Edit question Delete question" [ref=e528]:
              - cell "Select MATH004" [ref=e529]:
                - checkbox "Select MATH004" [ref=e530] [cursor=pointer]
              - cell "MATH004" [ref=e531]
              - cell "Mathematics" [ref=e532]:
                - generic [ref=e533]: Mathematics
              - cell "Area Under Curves" [ref=e534]
              - cell "Medium" [ref=e535]:
                - generic [ref=e536]: Medium
              - cell "Pending" [ref=e537]:
                - generic [ref=e538]:
                  - img [ref=e539]
                  - text: Pending
              - cell "AI Extractor v2" [ref=e542]
              - cell "93%" [ref=e543]:
                - generic [ref=e544]: 93%
              - cell "2024" [ref=e545]
              - cell "View question Edit question Delete question" [ref=e546]:
                - generic [ref=e547]:
                  - button "View question" [ref=e548] [cursor=pointer]:
                    - img [ref=e549]
                  - button "Edit question" [ref=e552] [cursor=pointer]:
                    - img [ref=e553]
                  - button "Delete question" [ref=e556] [cursor=pointer]:
                    - img [ref=e557]
        - generic [ref=e560]:
          - paragraph [ref=e561]: Showing 1–10 of 10 questions
          - generic [ref=e562]:
            - button "Previous page" [disabled] [ref=e563]:
              - img [ref=e564]
            - button "1" [ref=e566] [cursor=pointer]
            - button "Next page" [disabled] [ref=e567]:
              - img [ref=e568]
    - dialog [ref=e570]:
      - button "Close modal" [ref=e571] [cursor=pointer]
      - generic [ref=e572]:
        - button "Close modal" [ref=e573] [cursor=pointer]:
          - img [ref=e574]
        - generic [ref=e578]:
          - generic [ref=e579]:
            - generic [ref=e580]:
              - generic [ref=e581]:
                - generic [ref=e582]: PHY001
                - generic [ref=e583]:
                  - img [ref=e584]
                  - text: Approved
              - heading "Question Preview" [level=2] [ref=e587]
            - generic [ref=e588]:
              - generic [ref=e589]: Physics
              - generic [ref=e590]: Easy
              - generic [ref=e591]: "2024"
          - generic [ref=e593]:
            - img [ref=e595]
            - paragraph [ref=e597]: A capacitor C is charged to voltage V and then connected to another identical uncharged capacitor. What is the final voltage across each capacitor?
          - generic [ref=e598]:
            - generic [ref=e599]:
              - generic [ref=e600]: A
              - generic [ref=e601]: V
            - generic [ref=e602]:
              - generic [ref=e603]: B
              - generic [ref=e604]: V/2
              - img [ref=e605]
            - generic [ref=e608]:
              - generic [ref=e609]: C
              - generic [ref=e610]: 2V
            - generic [ref=e611]:
              - generic [ref=e612]: D
              - generic [ref=e613]: V/4
          - generic [ref=e614]:
            - generic [ref=e615]:
              - paragraph [ref=e616]: Topic
              - paragraph [ref=e617]: Capacitors
            - generic [ref=e618]:
              - paragraph [ref=e619]: Submitted By
              - paragraph [ref=e620]: AI Extractor v2
            - generic [ref=e621]:
              - paragraph [ref=e622]: Source File
              - paragraph [ref=e623]: JEE_Main_2024_Jan27_Shift1.pdf
            - generic [ref=e624]:
              - paragraph [ref=e625]: AI Confidence
              - paragraph [ref=e626]: 97%
          - button "AI Trick Solution" [ref=e628] [cursor=pointer]:
            - generic [ref=e629]:
              - img [ref=e631]
              - text: AI Trick Solution
            - img [ref=e633]
          - generic [ref=e635]:
            - button "Close" [ref=e636] [cursor=pointer]
            - generic [ref=e637]:
              - button "Edit Question" [ref=e638] [cursor=pointer]:
                - img [ref=e639]
                - text: Edit Question
              - button "Reject" [ref=e642] [cursor=pointer]:
                - img [ref=e643]
                - text: Reject
              - button "Approve" [disabled] [ref=e647]:
                - img [ref=e648]
                - text: Approve
  - contentinfo [ref=e651]:
    - paragraph [ref=e653]:
      - text: © 2026. Built with love using
      - link "caffeine.ai" [ref=e654] [cursor=pointer]:
        - /url: https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=localhost
```

# Test source

```ts
  22  |     await expect(page.locator("text=Approved").first()).toBeVisible();
  23  |   });
  24  | 
  25  |   test("Question table has correct columns", async ({ page }) => {
  26  |     const table = page.locator('[data-ocid="questions-table"]');
  27  |     const tableText = await table.innerText();
  28  |     // Should have Subject, Difficulty, Status columns
  29  |     expect(tableText).toMatch(/Subject|subject/);
  30  |     expect(tableText).toMatch(/Difficulty|difficulty/);
  31  |     expect(tableText).toMatch(/Status|status/);
  32  |   });
  33  | 
  34  |   test("Question table shows ONLY PDF-sourced question IDs (PHY/CHEM/MATH)", async ({ page }) => {
  35  |     const table = page.locator('[data-ocid="questions-table"]');
  36  |     const tableText = await table.innerText();
  37  | 
  38  |     // Must contain real PDF question IDs
  39  |     expect(tableText).toMatch(/PHY00[123]|CHEM00[123]|MATH00[1-4]/);
  40  | 
  41  |     // Must NOT contain old mock IDs
  42  |     expect(tableText).not.toContain("Q-001");
  43  |     expect(tableText).not.toContain("Q-002");
  44  |     expect(tableText).not.toContain("Q-003");
  45  |     expect(tableText).not.toContain("Q-004");
  46  |     expect(tableText).not.toContain("Q-005");
  47  |   });
  48  | 
  49  |   test("Search input accepts text", async ({ page }) => {
  50  |     const searchInput = page.locator('[data-ocid="question-search"]');
  51  |     await expect(searchInput).toBeVisible();
  52  |     await searchInput.fill("Physics");
  53  |     await page.waitForTimeout(600);
  54  | 
  55  |     // Table should filter — only physics questions visible
  56  |     const table = page.locator('[data-ocid="questions-table"]');
  57  |     const tableText = await table.innerText();
  58  |     expect(tableText).toContain("Physics");
  59  |   });
  60  | 
  61  |   test("Searching 'Physics' filters results to Physics questions", async ({ page }) => {
  62  |     const searchInput = page.locator('[data-ocid="question-search"]');
  63  |     await searchInput.fill("Physics");
  64  |     await page.waitForTimeout(600);
  65  | 
  66  |     // Row count in table should be reduced
  67  |     const rows = page.locator('tr[data-ocid^="question-row-"]');
  68  |     const count = await rows.count();
  69  |     // Should have some rows (at least PHY001, PHY002, PHY003)
  70  |     expect(count).toBeGreaterThan(0);
  71  |     expect(count).toBeLessThan(10);
  72  |   });
  73  | 
  74  |   test("Clearing search restores all questions", async ({ page }) => {
  75  |     const searchInput = page.locator('[data-ocid="question-search"]');
  76  |     await searchInput.fill("Physics");
  77  |     await page.waitForTimeout(600);
  78  | 
  79  |     const filteredRows = await page.locator('tr[data-ocid^="question-row-"]').count();
  80  | 
  81  |     await searchInput.clear();
  82  |     await page.waitForTimeout(600);
  83  | 
  84  |     const allRows = await page.locator('tr[data-ocid^="question-row-"]').count();
  85  |     expect(allRows).toBeGreaterThanOrEqual(filteredRows);
  86  |   });
  87  | 
  88  |   test("Create New Question button is visible", async ({ page }) => {
  89  |     const addBtn = page.locator('[data-ocid="add-question-btn"]').first();
  90  |     await expect(addBtn).toBeVisible();
  91  |   });
  92  | });
  93  | 
  94  | // ── Suite 2: Admin Question Preview Modal ─────────────────────────────────────
  95  | test.describe("Admin: Question Preview Modal", () => {
  96  |   test.beforeEach(async ({ page }) => {
  97  |     await navigateToAdmin(page);
  98  |     await waitForDarkMode(page);
  99  |     await page.locator('[data-ocid="questions-table"]').waitFor({ state: "visible", timeout: 15000 });
  100 |   });
  101 | 
  102 |   test("Clicking eye/view button opens preview modal", async ({ page }) => {
  103 |     const viewBtn = page.locator('[data-ocid^="view-btn-"]').first();
  104 |     await expect(viewBtn).toBeVisible();
  105 |     await viewBtn.click();
  106 |     await page.waitForTimeout(800);
  107 | 
  108 |     // At minimum the question text should appear in the modal
  109 |     await page.waitForTimeout(500);
  110 |     const bodyText = await page.locator("body").innerText();
  111 |     expect(bodyText).toMatch(/JEE|question|Physics|Chemistry|Mathematics/i);
  112 |   });
  113 | 
  114 |   test("Preview modal shows question text and options", async ({ page }) => {
  115 |     const viewBtn = page.locator('[data-ocid^="view-btn-"]').first();
  116 |     await viewBtn.click();
  117 |     await page.waitForTimeout(1000);
  118 | 
  119 |     // Modal content should have MCQ options A, B, C, D
  120 |     const pageText = await page.locator("body").innerText();
  121 |     // Options should be visible
> 122 |     expect(pageText).toMatch(/\(A\)|Option A|^A\.|A\)/m);
      |                      ^ Error: expect(received).toMatch(expected)
  123 |   });
  124 | 
  125 |   test("Preview modal close button closes the modal", async ({ page }) => {
  126 |     const viewBtn = page.locator('[data-ocid^="view-btn-"]').first();
  127 |     await viewBtn.click();
  128 |     await page.waitForTimeout(1000);
  129 | 
  130 |     // Find close button (X) in the modal
  131 |     const closeBtn = page.getByRole("button", { name: /close|✕|×/i }).first();
  132 |     await expect(closeBtn).toBeVisible({ timeout: 5000 });
  133 |     await closeBtn.click();
  134 |     await page.waitForTimeout(500);
  135 | 
  136 |     // Table should be visible again (modal closed)
  137 |     await expect(page.locator('[data-ocid="questions-table"]')).toBeVisible();
  138 |   });
  139 | });
  140 | 
  141 | // ── Suite 3: Create New Question ──────────────────────────────────────────────
  142 | test.describe("Admin: Create New Question", () => {
  143 |   test.beforeEach(async ({ page }) => {
  144 |     await navigateToAdmin(page);
  145 |     await waitForDarkMode(page);
  146 |     await waitForOcid(page, "add-question-btn");
  147 |   });
  148 | 
  149 |   test("Create New Question button navigates to /admin/editor", async ({ page }) => {
  150 |     await page.locator('[data-ocid="add-question-btn"]').click();
  151 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  152 |     await expect(page).toHaveURL(/\/admin\/editor/);
  153 |   });
  154 | 
  155 |   test("Editor opens in new question mode (empty form)", async ({ page }) => {
  156 |     await page.locator('[data-ocid="add-question-btn"]').click();
  157 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  158 |     await page.waitForLoadState("networkidle");
  159 | 
  160 |     const questionTextArea = page.locator('[data-ocid="editor-question-text"]');
  161 |     await expect(questionTextArea).toBeVisible({ timeout: 10000 });
  162 |     const value = await questionTextArea.inputValue();
  163 |     expect(value).toBe("");
  164 |   });
  165 | 
  166 |   test("Editor has all required form fields", async ({ page }) => {
  167 |     await page.locator('[data-ocid="add-question-btn"]').click();
  168 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  169 |     await page.waitForLoadState("networkidle");
  170 | 
  171 |     await expect(page.locator('[data-ocid="editor-question-text"]')).toBeVisible({ timeout: 10000 });
  172 |     await expect(page.locator('[data-ocid="editor-subject"]')).toBeVisible();
  173 |     await expect(page.locator('[data-ocid="editor-difficulty"]')).toBeVisible();
  174 |     await expect(page.locator('[data-ocid="editor-year"]')).toBeVisible();
  175 |   });
  176 | 
  177 |   test("MCQ option inputs are visible and radio buttons selectable", async ({ page }) => {
  178 |     await page.locator('[data-ocid="add-question-btn"]').click();
  179 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  180 |     await page.waitForLoadState("networkidle");
  181 | 
  182 |     for (const key of ["a", "b", "c", "d"] as const) {
  183 |       const optionInput = page.locator(`[data-ocid="editor-option-input-${key}"]`);
  184 |       await expect(optionInput).toBeVisible({ timeout: 10000 });
  185 |     }
  186 | 
  187 |     // Radio for correct answer
  188 |     const radioB = page.locator('[data-ocid="editor-correct-radio-b"]');
  189 |     await expect(radioB).toBeVisible();
  190 |     await radioB.click();
  191 |     await expect(radioB).toBeChecked();
  192 |   });
  193 | 
  194 |   test("Filling form and clicking Approve shows success toast", async ({ page }) => {
  195 |     await page.locator('[data-ocid="add-question-btn"]').click();
  196 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
  197 |     await page.waitForLoadState("networkidle");
  198 | 
  199 |     // Fill question text
  200 |     await page.locator('[data-ocid="editor-question-text"]').fill(
  201 |       "A uniform wire of resistance R is bent into a semicircle. The resistance between the two ends is:"
  202 |     );
  203 | 
  204 |     // Fill options
  205 |     await page.locator('[data-ocid="editor-option-input-a"]').fill("R/2");
  206 |     await page.locator('[data-ocid="editor-option-input-b"]').fill("R/4");
  207 |     await page.locator('[data-ocid="editor-option-input-c"]').fill("2R");
  208 |     await page.locator('[data-ocid="editor-option-input-d"]').fill("R");
  209 | 
  210 |     // Select correct answer
  211 |     await page.locator('[data-ocid="editor-correct-radio-a"]').click();
  212 | 
  213 |     // Click Approve
  214 |     await page.locator('[data-ocid="editor-approve-btn"]').click();
  215 | 
  216 |     // Toast should appear
  217 |     await expect(page.locator("text=approved").first()).toBeVisible({ timeout: 5000 });
  218 |   });
  219 | 
  220 |   test("Save Draft button shows draft saved toast", async ({ page }) => {
  221 |     await page.locator('[data-ocid="add-question-btn"]').click();
  222 |     await page.waitForURL(/\/admin\/editor/, { timeout: 10000 });
```