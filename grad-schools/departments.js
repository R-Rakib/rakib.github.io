// Research-active faculty copied from each department's own page. Format: name | title | email | areas
const DEPTS = [
{uni:"Hong Kong Polytechnic University",dept:"Industrial and Systems Engineering",country:"Hong Kong",url:"https://www.polyu.edu.hk/ise/Study/Research-Postgraduate-Programme-MPhil-PhD/Major-Research-Areas",tag:"open",status:"Funded PhD places",
 note:"Entry in September 2027 closes 31 May 2027. Zhiheng Zhao's page advertised 4 to 6 PhD positions for Fall 2026 to Spring 2027 and says admitted students are fully supported.",src:[["2027 entry page","https://www.polyu.edu.hk/study/pg/rpg/2027/ise"],["Zhiheng Zhao's page","https://billyzhiheng.github.io/"]],
 f:`J.Z. Ren|Professor|jzhren@polyu.edu.hk|Multi-criteria decision analysis, decision support, energy and sustainability modelling, sustainable transportation
Carman Lee|Associate Professor|ckm.lee@polyu.edu.hk|Green logistics, inventory, demand forecasting, sourcing, smart logistics
Nick S.H. Chung|Associate Professor|nick.sh.chung@polyu.edu.hk|Logistics and supply chain management, distribution scheduling, optimization
G.Q. Huang|Professor|gq.huang@polyu.edu.hk|Supply chain management, manufacturing digitalization, industrial blockchain
Xiaowen Fu|Chair Professor, Head|xiaowen.fu@polyu.edu.hk|Logistics, supply chain, transport modelling, aviation and maritime
Zhiheng Zhao|Assistant Professor|zhiheng.zhao@polyu.edu.hk|Digital twin, industrial IoT, smart logistics
Shuaiming Su|Dr|shuaiming.su@polyu.edu.hk|Logistics and supply chain management, digital twin, smart logistics
Li Zhang|Dr|leo-li.zhang@polyu.edu.hk|Logistics and supply chain management, transport modelling
M. Xu|Prof|min.m.xu@polyu.edu.hk|Logistics, supply chain optimization, sustainable transportation
K. Wang|Prof|allen-kun.wang@polyu.edu.hk|Logistics, supply chain optimization, transport modelling
Windy X. Wen|Prof|windy.wen@polyu.edu.hk|Supply chain optimization, aviation scheduling, data analytics
Zhe Peng|Prof|jeffrey-zhe.peng@polyu.edu.hk|Supply chain management, manufacturing digitalization, privacy computing
Ming Li|Prof|ming.li@polyu.edu.hk|Manufacturing digitalization, industrial blockchain
Pai Zheng|Prof|pai.zheng@polyu.edu.hk|Human-robot manufacturing, smart product-service systems, industrial AI
Lihui Wang|Prof|lihui.wang@polyu.edu.hk|Human-robot manufacturing, industrial AI
Xiaoge Zhang|Prof|xiaoge.zhang@polyu.edu.hk|Quality, reliability, safety
Liqiao Xia|Dr|li-qiao.xia@polyu.edu.hk|Quality, reliability, safety, industrial AI
Xingchen Liu|Dr|xingchen.liu@polyu.edu.hk|Quality, reliability, safety
Runsheng Li|Dr|runsheng.li@polyu.edu.hk|Additive manufacturing, quality, reliability
Benny Cheung|Prof|benny.cheung@polyu.edu.hk|Ultra-precision machining, precision manufacturing, knowledge and technology management
Sandy To|Prof|sandy.to@polyu.edu.hk|Ultra-precision machining, precision manufacturing
Chunjin Wang|Prof|chunjin.wang@polyu.edu.hk|Ultra-precision machining, precision manufacturing
Wai Sze Yip|Prof|lenny.ws.yip@polyu.edu.hk|Ultra-precision machining, precision manufacturing
K.C. Chan|Prof|kc.chan@polyu.edu.hk|Additive manufacturing, functional materials
Sitman Wen|Prof|xw.wen@polyu.edu.hk|Additive and precision manufacturing, functional materials`},
{uni:"University of Texas at Arlington",dept:"Industrial, Manufacturing and Systems Engineering",country:"USA",url:"https://www.uta.edu/academics/schools-colleges/engineering/academics/departments/industrial/faculty-directory",tag:"unknown",status:"Funding not stated",
 note:"The department says GRE scores are no longer required for master's applications. Its direct BS-to-PhD track is for UTA graduates only.",src:[["GRE update","https://www.uta.edu/imse"],["PhD program","https://www.uta.edu/academics/programs/industrial-engineering-phd"]],
 f:`Sampson Gholston|Professor, Chair|sampson.gholston@uta.edu|Lean Six Sigma, quality engineering and management, engineering statistics
Jay Rosenberger|Professor|jrosenbe@uta.edu|Operations research, data analytics, logistics, engineering statistics
Victoria Chen|Professor, Director of Doctoral Studies|vchen@uta.edu|Operations research, data analytics, engineering statistics
Erick C. Jones, Jr.|Assistant Professor|erick.jones@uta.edu|Operations research, data analytics, logistics, manufacturing
Julia Bitencourt|Assistant Professor|julia.bitencourt@uta.edu|Manufacturing, simulation, data analytics
Emma Yiran Yang|Associate Professor|yiran.yang@uta.edu|Advanced manufacturing
Shuchisnigdha Deb|Associate Professor|shuchi.deb@uta.edu|Human factors
Mahmudur Rahman|Assistant Professor|mrahman@uta.edu|Human factors
Paul Componation|Professor|componation@uta.edu|Engineering management
Susan Ferreira|Associate Professor|ferreira@uta.edu|Systems engineering, engineering management
Chen Kan|Associate Professor|chen.kan@uta.edu|Data analytics, operations research, engineering statistics
Shouyi Wang|Associate Professor|shouyiw@uta.edu|Data analytics, operations research, engineering statistics
Kwok Tsui|Professor|kwok.tsui@uta.edu|Data science, data analytics
Yuan Zhou|Associate Professor|yuan.zhou@uta.edu|Computer simulation, decision analytics
Caroline Krejci|Associate Professor of Research||`},
{uni:"KFUPM",dept:"Industrial and Systems Engineering",country:"Saudi Arabia",url:"https://ise.kfupm.edu.sa/people",tag:"closed",status:"Full scholarship, closed for 2027",
 note:"Thesis MS and PhD applications closed on 15 December 2026. The next round is not announced. The department page gives usernames, shown here with the kfupm.edu.sa domain.",src:[["Faculty list","https://ise.kfupm.edu.sa/people"]],
 f:`Yasser Almoghathawi|Associate Professor, Chairman|moghathawi@kfupm.edu.sa|Optimization, facility location, sequencing and scheduling
Ahmed Attia|Associate Professor|amattia@kfupm.edu.sa|Supply chain modeling and optimization, inventory, production control, quality control
Mohammad A. M. Abdel-Aal|Associate Professor|mabdelaal@kfupm.edu.sa|Supply chain modeling and design, production and inventory control, operations research
Ahmad Al-Hanbali|Associate Professor|ahmad.alhanbali@kfupm.edu.sa|Maintenance and reliability, supply chain modeling, stochastic operations research
Ismail Al-Maraj|Assistant Professor|almaraj@kfupm.edu.sa|Multi-criteria optimization, production and supply chain, quality engineering
Ahmet Kolus|Associate Professor|akolus@kfupm.edu.sa|Human factors, fuzzy systems modeling, multi-objective optimization
Khaled Al-Shareef|Assistant Professor|khaled@kfupm.edu.sa|Quality control, scheduling, supply chain management, ergonomics
Mohammad AlDurgam|Associate Professor|aldurgam@kfupm.edu.sa|Operations research, operations management
Syed Mujahid|Associate Professor|smujahid@kfupm.edu.sa|Mathematical programming, applied operations research, machine learning
Ahmad Baubaid|Assistant Professor|baubaid@kfupm.edu.sa|Transportation and logistics systems, network design, operations research
Anas AlGhazi|Assistant Professor|alghazi@kfupm.edu.sa|Production systems, operations research, supply chain, data science
Asif Iqbal|Assistant Professor|asifiqbal.malik@kfupm.edu.sa|Optimization, supply chain, inventory management
Sameer Al-Dahidi|Professor|sameer.dahidi@kfupm.edu.sa|Reliability, maintainability, safety, data-driven optimization
Hasan Masrur|Assistant Professor|hasan.masrur@kfupm.edu.sa|Optimization, resilience, energy systems economics
Mohammad Nabhan|Assistant Professor|nabhan@kfupm.edu.sa|Statistical modeling, manufacturing processes, machine learning
Mohammed Al-Yaqoub|Assistant Professor|mohyaqoub@kfupm.edu.sa|Operations research, network and stochastic optimization, maintenance planning
Haitham Saleh|Associate Professor|haithamhs@kfupm.edu.sa|Mathematical modeling, healthcare systems, AI, decision support
Esam Alhomaidhi|Assistant Professor||Production system design, scheduling, inventory control, supply chain design
Mansur Arief|Assistant Professor||AI verification, simulation, energy and critical minerals supply chains
Firas Al-Hindawi|Assistant Professor||Machine learning, computer vision
Md. Tasbirul Islam|Assistant Professor||`},
{uni:"University of Windsor",dept:"Mechanical, Automotive and Materials Engineering (industrial engineering group)",country:"Canada",url:"https://www.uwindsor.ca/engineering/mame/tags/faculty",tag:"unknown",status:"Funding not stated",
 note:"Strong in manufacturing systems, with an Intelligent Manufacturing Systems Centre. This covers the industrial engineering faculty found, not the whole department.",src:[["Production and Operations Analytics Lab","https://www.uwindsor.ca/pomresearchlab"],["IMS Centre","https://www.uwindsor.ca/intelligent-manufacturing-systems/297/faculty"]],
 f:`Mehdi Najafi|Assistant Professor|mnajafi@uwindsor.ca|Optimization, data analytics, machine learning in operations, logistics and supply chain, healthcare
Walid Abdul-Kader|Professor|Kader@uwindsor.ca|Sustainable manufacturing, remanufacturing, reverse logistics networks
Ahmed Azab|Professor||Production planning and scheduling, facility layout, operations research
Waguih ElMaraghy|Professor|wem@uwindsor.ca|Smart manufacturing, Industry 4.0, circular economy, product design
Hoda ElMaraghy|Distinguished University Professor|hae@uwindsor.ca|Reconfigurable and advanced manufacturing systems`},
{uni:"Mississippi State University",dept:"Industrial and Systems Engineering",country:"USA",url:"https://www.ise.msstate.edu/people/faculty/",tag:"likely",status:"Signs of funding",
 note:"A third-party listing shows fully funded PhD studentships in this department. Lesley Strawderman is graduate coordinator, so send general questions to her.",src:[["Studentship listing","https://www.applykite.com/positions/fully-funded-phd-studentships-in-industrial-systems-engineering-statistical-optimization-and-machine-learning-t8h3k9lwya"]],
 f:`Mohammad Marufuzzaman|Professor, Department Head|maruf@ise.msstate.edu|Supply chain optimization, stochastic programming, bioenergy
Lesley Strawderman|Professor, Graduate Coordinator|strawderman@ise.msstate.edu|
Nazanin Tajik|Associate Professor|tajik@ise.msstate.edu|
Brian Smith|Professor|smith@ise.msstate.edu|
Clayton Walden|Associate Professor|walden@cavs.msstate.edu|
Seunghan Lee|Assistant Professor|slee@ise.msstate.edu|
Jessica González Vargas|Assistant Professor|jessica@ise.msstate.edu|
Yingbin Hu|Assistant Professor|yingbin@ise.msstate.edu|
Dongmin Li|Assistant Professor|dl1578@msstate.edu|
Ryan Lin|Assistant Professor|fl280@msstate.edu|
Xinchao Liu|Assistant Professor|xinchao.liu@msstate.edu|`},
{uni:"West Virginia University",dept:"Industrial and Management Systems Engineering",country:"USA",url:"https://directory.statler.wvu.edu/industrial-and-management-systems-engineering-directory",tag:"open",status:"Funded PhD advertised",
 note:"Research covers smart manufacturing, operations research, production planning, data analytics, ergonomics and industrial hygiene. The directory lists more faculty than are shown here.",src:[["Program catalog","https://catalog.wvu.edu/graduate/collegeofengineeringandmineralresources/departmentofindustrialandmanagementsystemsengineering/"],["Research groups","https://imse.statler.wvu.edu/research"]],
 f:`Zeyu Liu|Assistant Professor|zeyu.liu@mail.wvu.edu|Optimization under uncertainty, reinforcement learning, operations research
Ashish Nimbarte|Professor, Chair, Graduate Coordinator|Ashish.Nimbarte@mail.wvu.edu|Ergonomics, human factors, energy efficiency, lean implementation, waste management
Zhichao Liu|Assistant Professor||Hybrid manufacturing, directed energy deposition, sustainable manufacturing
Imtiaz Ahmed|Assistant Professor||`},
{uni:"Auburn University",dept:"Industrial and Systems Engineering",country:"USA",url:"https://eng.auburn.edu/insy/people/index.html",tag:"unknown",status:"Funding not stated",
 note:"Department focus areas are advanced manufacturing, statistical quality control, safety and ergonomics, warehouse optimization and operations research. The faculty page does not list areas by person.",src:[["Research page","https://www.eng.auburn.edu/insy/research/index.html"]],
 f:`Mark Schall|Professor, Department Chair|mark-schall@auburn.edu|Occupational safety, ergonomics, human systems integration
Yadrianna Acosta-Sojo|Assistant Professor|yna0001@auburn.edu|Occupational safety and ergonomics
Gregory Harris|Professor, Director of ICAMS|gah0015@auburn.edu|Advanced manufacturing systems
Gregory Purdy|Associate Professor|greg.purdy@auburn.edu|Advanced manufacturing systems
John Evans|Professor|evansjl@auburn.edu|
Edward Huang|Professor|ezh0098@auburn.edu|
Jorge Valenzuela|Professor|valenjo@auburn.edu|
Richard Sesek|Professor|sesek@auburn.edu|
Aleksandr Vinel|Associate Professor|azv0019@auburn.edu|
Konstantinos Mykoniatis|Associate Professor|kmykoniatis@auburn.edu|
Haifeng Wang|Associate Professor|hfwang@auburn.edu|
Daniel Silva|Graduate Program Officer|dfs0008@auburn.edu|
Casey Eaton|Assistant Professor|cee0051@auburn.edu|
Myungeun Eom|Assistant Professor|mye0001@auburn.edu|
Missie Smith|Assistant Professor|mis0022@auburn.edu|
Rongxuan Wang|Assistant Professor|rzw0090@auburn.edu|
Christian Zamiela|Assistant Professor|cez0003@auburn.edu|`},
{uni:"Texas Tech University",dept:"Industrial, Manufacturing and Systems Engineering",country:"USA",url:"https://www.depts.ttu.edu/imse/faculty/",tag:"unknown",status:"Funding not stated",
 note:"Offers an MS in Industrial Engineering and an MS in Manufacturing Engineering. Graduate questions go to grad.imse@ttu.edu. This is a partial faculty list.",src:[["MS programs","https://www.depts.ttu.edu/imse/graduate/ms_degrees.php"],["Research page","https://www.depts.ttu.edu/imse/research"]],
 f:`Burak Eksioglu|Professor, Chair|burak.eksioglu@ttu.edu|Logistics, transportation, supply chain, healthcare optimization
Weilong Cong|Dr|Weilong.cong@ttu.edu|Laser additive manufacturing, ultrasonic machining, sustainable manufacturing
Changwon Son|Dr|Changwon.Son@ttu.edu|Safety, human factors, resilience engineering
Nade Liang|Dr|Nade.Liang@ttu.edu|Human factors, cognitive engineering, autonomous driving
Dongping Du|Dr|Dongping.du@ttu.edu|Process monitoring and control, optimization, healthcare
Changxue Xu|Dr|Changxue.xu@ttu.edu|Additive manufacturing, bioprinting
Mario Beruvides|AT&T Professor|mario.beruvides@ttu.edu|
Jennifer Cross|Graduate Committee Chair||`},
{uni:"Wayne State University",dept:"Industrial and Systems Engineering",country:"USA",url:"https://engineering.wayne.edu/industrial-systems/faculty",tag:"unknown",status:"Funding not stated",
 note:"Department strengths include supply chain management, freight logistics, product recovery, sustainability, analytics and healthcare systems. The faculty page does not list areas by person.",src:[["Department strengths","https://engineering.wayne.edu/ise/about/chair.php"]],
 f:`Ratna Babu Chinnam|Professor, Chair|Ratna.Chinnam@wayne.edu|
Qingyu Yang|Associate Professor, Graduate Program Director|qyang@wayne.edu|
Evrim Dalkiran|Associate Professor|ey5796@wayne.edu|
Ekrem Murat|Associate Professor|ay7268@wayne.edu|
Saravanan Venkatachalam|Associate Professor|saravanan.v@wayne.edu|
Yanchao Liu|Associate Professor|yanchaoliu@wayne.edu|
Jeremy Rickli|Associate Professor|jlrickli@wayne.edu|Manufacturing and remanufacturing systems
Sara Masoud|Associate Professor|saramasoud@wayne.edu|
Murat Yildirim|Associate Professor|murat@wayne.edu|Cyber-physical systems
Kyoung-Yun Kim|Professor|ay4142@wayne.edu|
Tin Nguyen|Professor|tin@wayne.edu|
Inas Khayal|Associate Professor|inas.khayal@wayne.edu|
Suzan Arslanturk|Associate Professor|suzan.arslanturk@wayne.edu|
Olugbenga Mejabi|Associate Professor|aa2292@wayne.edu|
Leslie Monplaisir|Professor, Associate Dean|ad5365@wayne.edu|
Melike Yildirim|Assistant Professor|melike.y@wayne.edu|`},
{uni:"Oklahoma State University",dept:"Industrial Engineering and Management",country:"USA",url:"https://ceat.okstate.edu/iem/people/faculty-staff.html",tag:"unknown",status:"Funding not stated",
 note:"Teaching covers operations research, quality control, supply chains, manufacturing systems and analytics. Austin Buchanan directs the graduate program. Emails are on the individual profiles.",src:[["Department summary","https://experts.okstate.edu/groups/26"]],
 f:`Austin Buchanan|Associate Professor, Graduate Program Director||
Linkan Bian|Professor, Head||
Baski Balasundaram|Professor|baski@okstate.edu|
Sunderesh Heragu|Regents Professor||
Manjunath Kamath|Professor||
Tieming Liu|Professor||
Katie Jurewicz|Associate Professor||Human-systems engineering, applied statistics
Chenang Liu|Associate Professor||
Wenmeng Tian|Associate Professor||
Akash Deep|Assistant Professor||
Joseph Nuamah|Assistant Professor||
Paritosh Ramanan|Assistant Professor||
Srikanthan Ramesh|Assistant Professor||
Pratima Saravanan|Assistant Professor||`},
{uni:"University of Michigan-Dearborn",dept:"Industrial and Manufacturing Systems Engineering",country:"USA",url:"https://www.umdearborn.edu/cecs/departments/industrial-and-manufacturing-systems-engineering/our-faculty-research",tag:"unknown",status:"Funding not stated",
 note:"Department interests are product design and ergonomics, intelligent manufacturing, simulation, quality engineering, and information and healthcare systems. Emails are on the individual profiles.",src:[],
 f:`Shan Bao|Professor, Chair||
Charu Chandra|Professor||
Jian Hu|Professor||
Yubao Chen|Professor||
Cheol Lee|Professor||
Onur Ulgen|Professor||
Georges Ayoub|Professor||
Armagan Bayram|Associate Professor||
Abdallah Chehade|Associate Professor||
Fred Feng|Associate Professor||
Zhen Hu|Associate Professor||
Bochen Jia|Associate Professor||
Sang-Hwan Kim|Associate Professor||
DeLean Tolbert Smith|Associate Professor||
Areen Alsaid|Assistant Professor||
Zheng Liu|Assistant Professor||`},
{uni:"National Taiwan University of Science and Technology",dept:"Industrial Management",country:"Taiwan",url:"https://im-r.ntust.edu.tw/p/412-1014-10694.php?Lang=en",tag:"likely",status:"Aid for international students",note:"The department handbook has a section on financial aid for international graduate students. Read it for current amounts.",src:[["Handbook", "https://im-r.ntust.edu.tw/var/file/14/1014/img/3224/472241525.pdf"]],f:`Vincent F. Yu|Professor|vincent@mail.ntust.edu.tw|Operations research, logistics, soft computing, AI, energy system optimization
Yu-Chung Tsao|Chair Professor|yctsao@mail.ntust.edu.tw|Decision-making, AI applications, supply chain, revenue management
Kung-Jeng Wang|Distinguished Professor|kjwang@mail.ntust.edu.tw|Supply chain management, operations management, computational intelligence
Tsai-Chi Kuo|Professor|tckuo@mail.ntust.edu.tw|Sustainable development, circular economy, smart manufacturing
Renan S. Maglasang|Assistant Professor|renan@mail.ntust.edu.tw|Vehicle routing, metaheuristics, retail space allocation
Shih-Hsien Tseng|Associate Professor|shtseng@mail.ntust.edu.tw|Lean manufacturing, quality engineering, design of experiments, simulation
Fu-Kwun Wang|Distinguished Professor|fukwun@mail.ntust.edu.tw|Reliability, applied statistics, supply chain management
Ren-Jieh Kuo|Distinguished Professor|rjkuo@mail.ntust.edu.tw|Data science, intelligent systems, operations management, global logistics
Shih-Che Lo|Associate Professor|sclo@mail.ntust.edu.tw|AI, big data, sustainable logistics, operations research
Robert Ruey-Huei Yeh|Distinguished Professor|hyeh@mail.ntust.edu.tw|Reliability and maintenance, warranty policy, quality management
Ping-Chen Chang|Professor|pcchang@mail.ntust.edu.tw|Network reliability, operations management, quality management
Shi-Woei Lin|Professor|shiwoei@mail.ntust.edu.tw|Risk analysis, decision analysis, game theory
Chiang-Sheng Lee|Assistant Professor|cslee@mail.ntust.edu.tw|Optimization, inventory theory, facility location, queuing
Po-Hsun Kuo|Assistant Professor|phkuo@mail.ntust.edu.tw|Material handling, warehousing, transportation, automation
Shuo-Yan Chou|Distinguished Professor|sychou@mail.ntust.edu.tw|IoT, AI, big data, intelligent transportation, digital manufacturing
Chao-Lung Yang|Professor, Chairman|clyang@mail.ntust.edu.tw|Data mining, machine learning, Industry 4.0
Chiuhsiang Joe Lin|Distinguished Professor|cjoelin@mail.ntust.edu.tw|Ergonomics, biomechanics, human-machine interface
Chia-Fen Chi|Distinguished Professor|chris@mail.ntust.edu.tw|Ergonomic design, root cause analysis, job analysis
Cheng-Jhe Lin|Associate Professor|robert_cjlin@mail.ntust.edu.tw|Human-computer interaction, behavior modeling
Eiji Mizutani|Associate Professor|eiji@mail.ntust.edu.tw|Dynamic programming, nonlinear optimization, machine learning
Yuan-Yuan Liu|Assistant Professor|yyuan@mail.ntust.edu.tw|AI, stochastic optimization, process control
Yu-Ling Hsu|Assistant Professor|yulinghsu@mail.ntust.edu.tw|Digital transformation, human-computer interaction, digital twins
Loke Kar Seng|Assistant Professor||AI, computer vision, blockchain
I-Pin Chang|Assistant Professor|ipin@mail.ntust.edu.tw|Data management, information security
Timon Du|Professor|timon@mail.ntust.edu.tw|Business intelligence, e-commerce`},
{uni:"National Taipei University of Technology",dept:"Industrial Engineering and Management",country:"Taiwan",url:"https://iem.ntut.edu.tw/p/412-1081-17321.php?Lang=en",tag:"unknown",status:"Funding not stated",note:"A broad industrial engineering department with strengths in decision analysis, scheduling, quality and ergonomics.",src:[],f:`Jiann-Haw Liou|Distinguished Professor|jhliou@ntut.edu.tw|Multi-objective decision analysis, supply chain management, risk, sustainable development
Hsin-Wei Hsu|Associate Professor|hwhsu@ntut.edu.tw|Optimization, heuristics, fuzzy theory, sustainable supply chain management
Zhen-Hua Che|Professor|zhche@ntut.edu.tw|Production management, supply chain management, multi-attribute decision methods
I-Chen Lin|Associate Professor|iclin@ntut.edu.tw|Supply chain collaboration, revenue management, inventory management
Kuo-Ching Ying|Distinguished Professor|kcying@ntut.edu.tw|Production scheduling
Chen-Yang Cheng|Professor|cycheng@ntut.edu.tw|Computer-integrated manufacturing, production scheduling
Pei-Fang Tsai|Associate Professor, Chairperson|ptsai@ntut.edu.tw|Optimization, simulation, production planning and scheduling
Tzu-Yen Hong|Associate Professor|tyhong@ntut.edu.tw|Smart manufacturing, simulation optimization, production planning, AI
Hendri Sutrisno|Assistant Professor|hendri@ntut.edu.tw|Large-scale optimization, machine learning, forecasting
Shu-Kai Fan|Distinguished Professor|morrisfan@ntut.edu.tw|Process control, quality engineering, optimization, deep learning
Chien-Yi Huang|Professor|jayhuang@ntut.edu.tw|Quality and reliability engineering, TRIZ
Long-Sheng Chen|Professor|lschen@ntut.edu.tw|Six Sigma, quality engineering, data mining
Kai-Ying Chen|Professor|kychen@ntut.edu.tw|Manufacturing automation, manufacturing execution systems
You-Jin Park|Professor|yjpark@ntut.edu.tw|Statistics, operations research, data mining
Fang-Chih Tien|Professor|fctien@ntut.edu.tw|Machine vision inspection, deep learning
Hsieh-Ching Chen|Professor|imhcchen@ntut.edu.tw|Ergonomics, human interface
Yu-Chi Lee|Associate Professor|yclee@ntut.edu.tw|Human factors engineering, labor safety
Sheau-Farn Liang|Associate Professor|maxliang@ntut.edu.tw|Decision systems, human-computer interaction
Rong-Ho Lin|Professor|rhlin@ntut.edu.tw|Operations decision analysis
Chin-Ching Yin|Assistant Professor|yinchinching@ntut.edu.tw|Technology management, sustainable consumption`},
{uni:"POSTECH",dept:"Industrial and Management Engineering",country:"South Korea",url:"https://ime.postech.ac.kr/en/?p=3778",tag:"unknown",status:"Funding not stated",note:"The page text did not include names, so each entry shows the lab and its professor's email. Open the page to see who leads it.",src:[],f:`Logistics Lab|Lab professor|bkim@postech.ac.kr|Logistics, vehicle routing, material handling, optimization, simulation
Management Science and Optimization Lab|Lab professor|kblee@postech.ac.kr|Supply chain management, management science, combinatorial optimization
Systems Integration and Innovation Lab|Lab professor|hcho@postech.ac.kr|Supply chain design, production and service systems, healthcare
Computational Heuristics Lab|Lab professor|syc@postech.ac.kr|Mathematical programming, scheduling, service science
Factory Intelligence Lab|Lab professor|dy.kim@postech.ac.kr|Smart factory, manufacturing systems
Quality Systems Lab|Lab professor|kjk@postech.ac.kr|Quality engineering, product-service systems
Stochastic Systems Lab|Lab professor|youngko@postech.ac.kr|Queueing theory, applied probability, optimization
Ergonomic Design Technology Lab|Lab professor|hcyou@postech.ac.kr|Ergonomic product design, digital human modeling
Analytics and Information Management Lab|Lab professor|mssong@postech.ac.kr|Data and process mining, business intelligence
System Analytics and Economic Decision Science Lab|Lab professor|dgchoi@postech.ac.kr|System analytics, economic decision science, energy and sustainability
Statistics and Data Science Lab|Lab professor|mchae@postech.ac.kr|Statistics, data science, machine learning
Experience Design and Engineering Lab|Lab professor|shan@postech.ac.kr|Human-computer interaction, usability`},
{uni:"KAIST",dept:"Industrial and Systems Engineering",country:"South Korea",url:"https://msslab.kaist.ac.kr/Professor/professor",tag:"unknown",status:"Funding not stated",note:"Partial list, taken from individual lab pages.",src:[["Applied statistics lab", "https://istat.kaist.ac.kr/professor"]],f:`Hyun-Jung Kim|Associate Professor|hyunjungkim@kaist.ac.kr|Semiconductor manufacturing automation, manufacturing and service systems
Heeyoung Kim|Associate Professor|heeyoungkim@kaist.ac.kr|Applied statistics, machine learning, data science, quality engineering`},
{uni:"Hiroshima University",dept:"Advanced Science and Engineering, Smart Innovation Program",country:"Japan",url:"https://seeds.office.hiroshima-u.ac.jp/profile/en.f09f5e0abee3916d520e17560c007669.html",tag:"unknown",status:"Funding not stated",note:"One close match found so far. MEXT is the usual funding route.",src:[],f:`Keisuke Nagasawa|Assistant Professor|nagasa-kei@hiroshima-u.ac.jp|Closed-loop supply chain network design, production and inventory management, logistics`},
{uni:"Waseda University",dept:"Graduate School of Information, Production and Systems",country:"Japan",url:"https://www.waseda.jp/fsci/gips/lab-introduction-video",tag:"closed",status:"MEXT nomination, 2027 round closed",note:"The latest MEXT round, with six places for September 2027, closed on 24 December 2026.",src:[["2027 MEXT guidelines", "https://www.waseda.jp/fsci/gips/assets/uploads/2026/12/a33aef7cbe6a469e3be40cbc54b8de59.pdf"]],f:`Shigeru Fujimura|Professor|fujimura@waseda.jp|Production planning and scheduling, smart factory, supply chain management
Masao Arakawa|Professor|Arakawa.masao@waseda.jp|Engineering design, production systems
Kenji Hashimoto|Professor|kenji.hashimoto@waseda.jp|Mobile robotics, production systems`},
{uni:"University of Toronto",dept:"Mechanical and Industrial Engineering",country:"Canada",url:"https://www.mie.utoronto.ca/faculty-staff/page/7/",tag:"unknown",status:"Funding not stated",note:"Partial list of the industrial engineering side. Highly competitive entry.",src:[["Healthcare engineering centre", "https://che.utoronto.ca/our-people/"]],f:`Dionne M. Aleman|Professor|dionne.aleman@utoronto.ca|Operations research, optimization, healthcare operations, machine learning
Roy H. Kwon|Professor|rkwon@mie.utoronto.ca|Operations research, financial optimization, risk
Scott Sanner|Professor|ssanner@mie.utoronto.ca|Data-driven decision making, machine learning
Vahid Sarhangian|Associate Professor||Stochastic modelling and optimization, queueing, healthcare operations
Isabelle Rao|Assistant Professor||Operations research
Greg A. Jamieson|Professor|greg.jamieson@utoronto.ca|
Myrtede Alfred|Assistant Professor|myrtede.alfred@utoronto.ca|`},
{uni:"University of Missouri",dept:"Industrial and Systems Engineering",country:"USA",url:"https://engineering.missouri.edu/departments/ise/ise-faculty",tag:"unknown",status:"Funding not stated",note:"Department areas include supply chain analytics, optimization, transportation, quality, advanced manufacturing and human-technology interaction. The page does not match them to people.",src:[],f:`James Noble|Professor, Chair|noblej@missouri.edu|
Sharan Srinivas|Associate Professor, Director of Graduate Studies|srinivassh@missouri.edu|
Suchi Rajendran|Associate Professor|rajendrans@missouri.edu|
Jung Hyup Kim|Associate Professor|kijung@missouri.edu|
Chaoran Dou|Assistant Professor|chaorandou@missouri.edu|
Hyeong Suk Na|Assistant Professor|hyeongsuk.na@missouri.edu|
Yi Wang|Assistant Professor|yiwang@missouri.edu|`},
{uni:"Iowa State University",dept:"Industrial and Manufacturing Systems Engineering",country:"USA",url:"https://www.imse.iastate.edu/",tag:"unknown",status:"Funding not stated",note:"Partial list. The full directory blocked automatic reading, so open the site.",src:[],f:`Matthew Frank|Professor, Department Chair||
Cameron MacKenzie|Associate Professor||Decision analysis, disruption management, risk analysis, resource allocation
Frank Peters|Associate Professor|fpeters@iastate.edu|
Michael Dorneich|Faculty||Human factors, cognitive engineering, adaptive automation`},
{uni:"University of Iowa",dept:"Industrial and Systems Engineering",country:"USA",url:"https://engineering.uiowa.edu/people/ise-people/industrial-and-systems-engineering-faculty",tag:"unknown",status:"Funding not stated",note:"Partial list. For graduate program questions, email Yuting Lu at yuting-lu@uiowa.edu.",src:[],f:`Yong Chen|Professor, Department Executive Officer||
Andrew Kusiak|Professor||Intelligent manufacturing
Jukrin Moon|Assistant Professor||
Thomas Schnell|Faculty||`},
{uni:"Politecnico di Milano",dept:"Management, Economics and Industrial Engineering",country:"Italy",url:"https://www.dig.polimi.it/",tag:"likely",status:"PhD calls through the year",note:"About 160 professors. Recent PhD topics covered decarbonized logistics, circular economy logistics, supply chain risk and human-machine work in production.",src:[["Recent PhD topic", "https://www.polimi.it/fileadmin/user_upload/dottorato/bandi/bandi_aggiuntivi/ciclo41/3_nov25/SCHEDA_5267_IG_DECARBONIZING_LOGISTICS_AND_SUPPLY_CHAINS.PDF"]],f:`Marco Melacini|Research director||Logistics, circular economy, warehousing
Federico Caniato|Faculty||Supply chain design for sustainability and resilience, supply chain finance
Antonella Moretto|Faculty||Supply chain management, sustainability, risk management
Sara Perotti|Faculty||Sustainable logistics, energy efficiency in warehouses
Elena Tappia|Faculty||Supply chain and logistics management`},
{uni:"Linköping University",dept:"Production Economics; Communications and Transport Systems",country:"Sweden",url:"https://liu.se/en/work-at-liu",tag:"likely",status:"Salaried PhD jobs when advertised",note:"PhD places are jobs with a salary. A past advert was for quantitative logistics and sustainable supply chains.",src:[["Past logistics PhD advert", "https://liu.se/en/work-at-liu/vacancies/28191"]],f:`Helene Lidestam|Professor, Head of Production Economics|helene.lidestam@liu.se|Production economics`},
{uni:"TU Darmstadt",dept:"Production and Supply Chain Management",country:"Germany",url:"https://phdfinder.com/2026/12/08/germany-phd-position-in-supply-chain-management-at-tu-darmstadt/",tag:"open",status:"Salaried PhD advertised",note:"Needs a master's and very good German. Closes 5 January 2027.",src:[],f:`Christoph Glock|Professor|glock@pscm.tu-darmstadt.de|Production and logistics modelling, optimization, supply chain management`}
];
DEPTS.forEach(d=>d.f=d.f.split("\n").map(l=>{const [name,title,email,areas]=l.split("|");return {name,title,email,areas}}));
